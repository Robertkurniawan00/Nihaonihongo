package main

import (
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"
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
