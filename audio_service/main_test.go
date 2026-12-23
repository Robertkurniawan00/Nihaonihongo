package main

import (
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"testing"
	"time"
)

func TestHealthEndpoint(t *testing.T) {
	req := httptest.NewRequest(http.MethodGet, "/health", nil)
	rec := httptest.NewRecorder()

	newMux().ServeHTTP(rec, req)

	if rec.Code != http.StatusOK {
		t.Fatalf("expected 200, got %d", rec.Code)
	}
	if rec.Header().Get("Access-Control-Allow-Origin") != "*" {
		t.Fatalf("expected CORS header *, got %q", rec.Header().Get("Access-Control-Allow-Origin"))
	}
}

func TestShadowingEndpointFiltering(t *testing.T) {
	req := httptest.NewRequest(http.MethodGet, "/api/shadowing/JLPT/N5", nil)
	rec := httptest.NewRecorder()
	newMux().ServeHTTP(rec, req)

	if rec.Code != http.StatusOK {
		t.Fatalf("expected 200, got %d", rec.Code)
	}
	var clips []AudioClip
	if err := json.Unmarshal(rec.Body.Bytes(), &clips); err != nil {
		t.Fatalf("invalid JSON: %v", err)
	}
	if len(clips) != 1 || clips[0].ID != "jp-1" {
		t.Fatalf("unexpected clips: %+v", clips)
	}
}

func TestShadowingInvalidLang(t *testing.T) {
	req := httptest.NewRequest(http.MethodGet, "/api/shadowing/UNKNOWN/all", nil)
	rec := httptest.NewRecorder()
	newMux().ServeHTTP(rec, req)

	if rec.Code != http.StatusBadRequest {
		t.Fatalf("expected 400, got %d", rec.Code)
	}
}

func TestTTSEndpointCachesAndValidates(t *testing.T) {
	calls := 0
	mockHandler := newMuxWithFetcher(func(ctx context.Context, tl, text string) ([]byte, error) {
		calls++
		return append([]byte("ID3MOCK:"), []byte(tl+"|"+text)...), nil
	})

	// Reject unsupported language
	badLang := httptest.NewRequest(http.MethodGet, "/api/tts?tl=fr&q=bonjour", nil)
	badRec := httptest.NewRecorder()
	mockHandler.ServeHTTP(badRec, badLang)
	if badRec.Code != http.StatusBadRequest {
		t.Fatalf("expected 400 for invalid tl, got %d", badRec.Code)
	}

	// First request -> MISS
	req1 := httptest.NewRequest(http.MethodGet, "/api/tts?tl=ja-JP&q=%E3%81%8A%E3%81%AF%E3%82%88%E3%81%86", nil)
	rec1 := httptest.NewRecorder()
	mockHandler.ServeHTTP(rec1, req1)
	if rec1.Code != http.StatusOK {
		t.Fatalf("expected 200 on first TTS fetch, got %d", rec1.Code)
	}
	if rec1.Header().Get("X-TTS-Cache") != "MISS" {
		t.Fatalf("expected X-TTS-Cache=MISS, got %q", rec1.Header().Get("X-TTS-Cache"))
	}

	// Second identical request (using normalized tl=ja) -> HIT without calling fetcher again
	req2 := httptest.NewRequest(http.MethodGet, "/api/tts?tl=ja&q=%E3%81%8A%E3%81%AF%E3%82%88%E3%81%86", nil)
	rec2 := httptest.NewRecorder()
	mockHandler.ServeHTTP(rec2, req2)
	if rec2.Code != http.StatusOK || rec2.Header().Get("X-TTS-Cache") != "HIT" {
		t.Fatalf("expected 200 cache HIT, got status=%d header=%q", rec2.Code, rec2.Header().Get("X-TTS-Cache"))
	}
	if calls != 1 {
		t.Fatalf("expected mock fetcher called once, got %d", calls)
	}
}

func TestTTSEndpointTrueLRUEviction(t *testing.T) {
	calls := 0
	h := newMuxWithOptions(func(ctx context.Context, tl, text string) ([]byte, error) {
		calls++
		return []byte("MP3:" + text), nil
	}, 2, "")

	// Populate A then B (cache limit = 2)
	for _, word := range []string{"A", "B"} {
		rec := httptest.NewRecorder()
		h.ServeHTTP(rec, httptest.NewRequest(http.MethodGet, "/api/tts?tl=ja&q="+word, nil))
		if rec.Code != http.StatusOK || rec.Header().Get("X-TTS-Cache") != "MISS" {
			t.Fatalf("expected MISS for %s", word)
		}
	}

	// Touch A -> A becomes most recently used, B becomes least recently used
	recA := httptest.NewRecorder()
	h.ServeHTTP(recA, httptest.NewRequest(http.MethodGet, "/api/tts?tl=ja&q=A", nil))
	if recA.Header().Get("X-TTS-Cache") != "HIT" {
		t.Fatalf("expected HIT for A")
	}

	// Insert C -> evicts B, keeps A
	recC := httptest.NewRecorder()
	h.ServeHTTP(recC, httptest.NewRequest(http.MethodGet, "/api/tts?tl=ja&q=C", nil))
	if recC.Header().Get("X-TTS-Cache") != "MISS" {
		t.Fatalf("expected MISS for C")
	}

	// Verify A is still cached (HIT) while B was evicted (MISS)
	recA2 := httptest.NewRecorder()
	h.ServeHTTP(recA2, httptest.NewRequest(http.MethodGet, "/api/tts?tl=ja&q=A", nil))
	if recA2.Header().Get("X-TTS-Cache") != "HIT" {
		t.Fatalf("expected A to remain cached after LRU promotion")
	}
	recB := httptest.NewRecorder()
	h.ServeHTTP(recB, httptest.NewRequest(http.MethodGet, "/api/tts?tl=ja&q=B", nil))
	if recB.Header().Get("X-TTS-Cache") != "MISS" {
		t.Fatalf("expected B to have been evicted by LRU")
	}
}

func TestPruneDiskCacheRemovesOldestFiles(t *testing.T) {
	dir := t.TempDir()
	now := time.Now()
	for i, name := range []string{"old.mp3", "mid.mp3", "new.mp3"} {
		p := filepath.Join(dir, name)
		if err := os.WriteFile(p, []byte("data"), 0o600); err != nil {
			t.Fatal(err)
		}
		mt := now.Add(time.Duration(i-3) * time.Minute)
		_ = os.Chtimes(p, mt, mt)
	}
	pruneDiskCache(dir, 2)
	if _, err := os.Stat(filepath.Join(dir, "old.mp3")); !os.IsNotExist(err) {
		t.Fatalf("expected old.mp3 to be pruned")
	}
	if _, err := os.Stat(filepath.Join(dir, "new.mp3")); err != nil {
		t.Fatalf("expected new.mp3 to remain")
	}
}

func TestVoicevoxAdapterAndFallback(t *testing.T) {
	wavPayload := append([]byte("RIFF\x24\x00\x00\x00WAVEfmt "), make([]byte, 48)...)
	vv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		switch r.URL.Path {
		case "/audio_query":
			w.Header().Set("Content-Type", "application/json")
			_, _ = w.Write([]byte(`{"accent_phrases":[]}`))
		case "/synthesis":
			w.Header().Set("Content-Type", "audio/wav")
			_, _ = w.Write(wavPayload)
		default:
			w.WriteHeader(http.StatusNotFound)
		}
	}))
	defer vv.Close()

	fallbackCalls := 0
	fetcher := voicevoxTTSFetch(vv.Client(), vv.URL, "1", func(ctx context.Context, tl, text string) ([]byte, error) {
		fallbackCalls++
		return []byte("MP3_FALLBACK"), nil
	})
	h := newMuxWithFetcher(fetcher)

	recJA := httptest.NewRecorder()
	h.ServeHTTP(recJA, httptest.NewRequest(http.MethodGet, "/api/tts?tl=ja&q=test", nil))
	if recJA.Code != http.StatusOK || recJA.Header().Get("Content-Type") != "audio/wav" {
		t.Fatalf("expected 200 audio/wav from VOICEVOX, got %d %q", recJA.Code, recJA.Header().Get("Content-Type"))
	}
	if fallbackCalls != 0 {
		t.Fatalf("expected zero fallback calls for ja, got %d", fallbackCalls)
	}

	recZH := httptest.NewRecorder()
	h.ServeHTTP(recZH, httptest.NewRequest(http.MethodGet, "/api/tts?tl=zh-CN&q=ni", nil))
	if recZH.Code != http.StatusOK || recZH.Header().Get("Content-Type") != "audio/mpeg" || fallbackCalls != 1 {
		t.Fatalf("expected zh-CN fallback to mp3, got status=%d ct=%q calls=%d", recZH.Code, recZH.Header().Get("Content-Type"), fallbackCalls)
	}
}

func TestLocalZhTTSAdapterAndFallback(t *testing.T) {
	wavPayload := append([]byte("RIFF\x24\x00\x00\x00WAVEfmt "), make([]byte, 48)...)
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodPost {
			w.WriteHeader(http.StatusMethodNotAllowed)
			return
		}
		w.Header().Set("Content-Type", "audio/wav")
		_, _ = w.Write(wavPayload)
	}))
	defer srv.Close()

	fallbackCalls := 0
	fetcher := localZhTTSFetch(srv.Client(), srv.URL, func(ctx context.Context, tl, text string) ([]byte, error) {
		fallbackCalls++
		return []byte("MP3_FALLBACK"), nil
	})
	h := newMuxWithFetcher(fetcher)

	recZH := httptest.NewRecorder()
	h.ServeHTTP(recZH, httptest.NewRequest(http.MethodGet, "/api/tts?tl=zh-CN&q=nihao", nil))
	if recZH.Code != http.StatusOK || recZH.Header().Get("Content-Type") != "audio/wav" || fallbackCalls != 0 {
		t.Fatalf("expected 200 audio/wav from local zh-CN TTS, got status=%d ct=%q calls=%d", recZH.Code, recZH.Header().Get("Content-Type"), fallbackCalls)
	}

	recJA := httptest.NewRecorder()
	h.ServeHTTP(recJA, httptest.NewRequest(http.MethodGet, "/api/tts?tl=ja&q=test", nil))
	if recJA.Code != http.StatusOK || recJA.Header().Get("Content-Type") != "audio/mpeg" || fallbackCalls != 1 {
		t.Fatalf("expected ja to bypass zh-CN adapter and fall back, got status=%d ct=%q calls=%d", recJA.Code, recJA.Header().Get("Content-Type"), fallbackCalls)
	}
}
