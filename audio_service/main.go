package main

import (
	"bytes"
	"context"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"io"
	"log"
	"net/http"
	"net/url"
	"os"
	"path/filepath"
	"sort"
	"strings"
	"sync"
	"time"
	"unicode/utf8"
)

type AudioClip struct {
	ID      string `json:"id"`
	Program string `json:"program"`
	Level   string `json:"level"`
	Text    string `json:"text"`
	Reading string `json:"reading"`
	Meaning string `json:"meaning"`
	FileURL string `json:"file_url,omitempty"`
	Speed   string `json:"speed"`
}

type ttsFetchFunc func(ctx context.Context, tl, text string) ([]byte, error)

type audioService struct {
	ttsMu        sync.Mutex
	ttsCache     map[string][]byte
	ttsOrder     []string
	maxEntries   int
	maxDiskFiles int
	diskCache    string
	cacheHits    int64
	cacheMisses  int64
	ttsFetchFn   ttsFetchFunc
}

const (
	maxTTSCacheEntries = 256
	maxTTSDiskFiles    = 512
)

var defaultClips = []AudioClip{
	{
		ID:      "jp-1",
		Program: "JLPT",
		Level:   "N5",
		Text:    "おはようございます。今日も頑張りましょう。",
		Reading: "Ohayou gozaimasu. Kyou mo ganbarimashou.",
		Meaning: "Selamat pagi. Hari ini juga mari bersemangat.",
		Speed:   "1.0x Native",
	},
	{
		ID:      "jp-2",
		Program: "JLPT",
		Level:   "N4",
		Text:    "お疲れ様でした。明日もよろしくお願いします。",
		Reading: "Otsukaresama deshita. Ashita mo yoroshiku onegaishimasu.",
		Meaning: "Terima kasih atas kerja kerasnya. Besok mohon bantuannya lagi.",
		Speed:   "1.0x Native",
	},
	{
		ID:      "jp-3",
		Program: "JLPT",
		Level:   "N3",
		Text:    "諦めないでください。あなたならできるから。",
		Reading: "Akiramenaide kudasai. Anata nara dekiru kara.",
		Meaning: "Jangan menyerah. Karena kamu pasti bisa.",
		Speed:   "1.0x Native",
	},
	{
		ID:      "cn-1",
		Program: "HSK",
		Level:   "HSK1",
		Text:    "早上好！今天我们学习汉语。",
		Reading: "Zǎoshang hǎo! Jīntiān wǒmen xuéxí hànyǔ.",
		Meaning: "Selamat pagi! Hari ini kita belajar bahasa Mandarin.",
		Speed:   "1.0x Native",
	},
	{
		ID:      "cn-2",
		Program: "HSK",
		Level:   "HSK3",
		Text:    "坚持就是胜利。每天训练十个小时。",
		Reading: "Jiānchí jiù shì shènglì. Měitiān xùnliàn shí gè xiǎoshí.",
		Meaning: "Konsistensi adalah kemenangan. Setiap hari berlatih sepuluh jam.",
		Speed:   "1.0x Native",
	},
	{
		ID:      "cn-3",
		Program: "HSK",
		Level:   "HSK5",
		Text:    "谋事在人，成事在天。努力就有回报。",
		Reading: "Móu shì zài rén, chéng shì zài tiān. Nǔlì jiù yǒu huíbào.",
		Meaning: "Manusia berikhtiar, Tuhan yang menentukan. Usaha pasti membuahkan hasil.",
		Speed:   "1.0x Native",
	},
}

func defaultTTSFetch(client *http.Client) ttsFetchFunc {
	return func(ctx context.Context, tl, text string) ([]byte, error) {
		ttsURL := fmt.Sprintf(
			"https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=%s&q=%s",
			url.QueryEscape(tl),
			url.QueryEscape(text),
		)
		req, err := http.NewRequestWithContext(ctx, http.MethodGet, ttsURL, nil)
		if err != nil {
			return nil, err
		}
		req.Header.Set("User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36")
		req.Header.Set("Referer", "https://translate.google.com/")
		resp, err := client.Do(req)
		if err != nil {
			return nil, err
		}
		defer resp.Body.Close()
		if resp.StatusCode == http.StatusTooManyRequests {
			return nil, fmt.Errorf("upstream rate-limited (429)")
		}
		if resp.StatusCode != http.StatusOK {
			return nil, fmt.Errorf("upstream status %d", resp.StatusCode)
		}
		ct := strings.ToLower(resp.Header.Get("Content-Type"))
		if strings.Contains(ct, "text/html") {
			return nil, fmt.Errorf("unexpected html response (%s)", ct)
		}
		body, err := io.ReadAll(io.LimitReader(resp.Body, 1<<20))
		if err != nil {
			return nil, err
		}
		if len(body) < 128 {
			return nil, fmt.Errorf("empty tts payload")
		}
		return body, nil
	}
}

func detectAudioContentType(data []byte) string {
	if len(data) >= 4 && string(data[:4]) == "RIFF" {
		return "audio/wav"
	}
	return "audio/mpeg"
}

func voicevoxTTSFetch(client *http.Client, baseURL, speaker string, fallback ttsFetchFunc) ttsFetchFunc {
	trimmed := strings.TrimRight(strings.TrimSpace(baseURL), "/")
	if speaker == "" {
		speaker = "1"
	}
	return func(ctx context.Context, tl, text string) ([]byte, error) {
		if tl == "ja" && trimmed != "" {
			qURL := fmt.Sprintf("%s/audio_query?speaker=%s&text=%s", trimmed, url.QueryEscape(speaker), url.QueryEscape(text))
			qReq, err := http.NewRequestWithContext(ctx, http.MethodPost, qURL, nil)
			if err == nil {
				qResp, err := client.Do(qReq)
				if err == nil {
					queryJSON, rErr := io.ReadAll(io.LimitReader(qResp.Body, 1<<20))
					qResp.Body.Close()
					if rErr == nil && qResp.StatusCode == http.StatusOK && len(queryJSON) > 2 {
						sURL := fmt.Sprintf("%s/synthesis?speaker=%s", trimmed, url.QueryEscape(speaker))
						sReq, err := http.NewRequestWithContext(ctx, http.MethodPost, sURL, bytes.NewReader(queryJSON))
						if err == nil {
							sReq.Header.Set("Content-Type", "application/json")
							sResp, err := client.Do(sReq)
							if err == nil {
								wav, wErr := io.ReadAll(io.LimitReader(sResp.Body, 4<<20))
								sResp.Body.Close()
								if wErr == nil && sResp.StatusCode == http.StatusOK && len(wav) > 44 {
									return wav, nil
								}
							}
						}
					}
				}
			}
		}
		if fallback != nil {
			return fallback(ctx, tl, text)
		}
		return nil, fmt.Errorf("no tts backend available")
	}
}

func localZhTTSFetch(client *http.Client, endpoint string, fallback ttsFetchFunc) ttsFetchFunc {
	trimmed := strings.TrimSpace(endpoint)
	return func(ctx context.Context, tl, text string) ([]byte, error) {
		if tl == "zh-CN" && trimmed != "" {
			payload, err := json.Marshal(map[string]string{
				"text": text,
				"lang": tl,
			})
			if err == nil {
				req, err := http.NewRequestWithContext(ctx, http.MethodPost, trimmed, bytes.NewReader(payload))
				if err == nil {
					req.Header.Set("Content-Type", "application/json")
					resp, err := client.Do(req)
					if err == nil {
						body, rErr := io.ReadAll(io.LimitReader(resp.Body, 4<<20))
						resp.Body.Close()
						if rErr == nil && resp.StatusCode == http.StatusOK && len(body) > 44 {
							return body, nil
						}
					}
				}
			}
		}
		if fallback != nil {
			return fallback(ctx, tl, text)
		}
		return nil, fmt.Errorf("no zh-CN tts backend available")
	}
}

func pruneDiskCache(dir string, maxFiles int) {
	if dir == "" || maxFiles <= 0 {
		return
	}
	entries, err := os.ReadDir(dir)
	if err != nil {
		return
	}
	type fileMeta struct {
		path    string
		modTime time.Time
	}
	files := make([]fileMeta, 0, len(entries))
	for _, entry := range entries {
		if entry.IsDir() || !strings.HasSuffix(entry.Name(), ".audio") && !strings.HasSuffix(entry.Name(), ".mp3") {
			continue
		}
		info, err := entry.Info()
		if err != nil {
			continue
		}
		files = append(files, fileMeta{
			path:    filepath.Join(dir, entry.Name()),
			modTime: info.ModTime(),
		})
	}
	if len(files) <= maxFiles {
		return
	}
	sort.Slice(files, func(i, j int) bool {
		return files[i].modTime.Before(files[j].modTime)
	})
	excess := len(files) - maxFiles
	for i := 0; i < excess; i++ {
		_ = os.Remove(files[i].path)
	}
}

func normalizeTTSLang(raw string) (string, bool) {
	switch strings.ToLower(strings.TrimSpace(raw)) {
	case "ja", "ja-jp", "jlpt":
		return "ja", true
	case "zh", "zh-cn", "hsk":
		return "zh-CN", true
	default:
		return "", false
	}
}

func diskCacheKeyPath(dir, key string) string {
	sum := sha256.Sum256([]byte(key))
	return filepath.Join(dir, hex.EncodeToString(sum[:])+".mp3")
}

func (s *audioService) promoteOrderLocked(key string) {
	for i, existing := range s.ttsOrder {
		if existing == key {
			s.ttsOrder = append(append(s.ttsOrder[:i], s.ttsOrder[i+1:]...), key)
			return
		}
	}
	s.ttsOrder = append(s.ttsOrder, key)
}

func (s *audioService) getCachedTTS(key string) ([]byte, bool) {
	s.ttsMu.Lock()
	if b, ok := s.ttsCache[key]; ok {
		s.promoteOrderLocked(key)
		s.ttsMu.Unlock()
		return b, true
	}
	dir := s.diskCache
	s.ttsMu.Unlock()

	if dir != "" {
		if b, err := os.ReadFile(diskCacheKeyPath(dir, key)); err == nil && len(b) > 0 {
			s.putCachedTTS(key, b)
			return b, true
		}
	}
	return nil, false
}

func (s *audioService) putCachedTTS(key string, data []byte) {
	s.ttsMu.Lock()
	limit := s.maxEntries
	if limit <= 0 {
		limit = maxTTSCacheEntries
	}
	if _, exists := s.ttsCache[key]; !exists {
		if len(s.ttsOrder) >= limit {
			evict := s.ttsOrder[0]
			s.ttsOrder = s.ttsOrder[1:]
			delete(s.ttsCache, evict)
		}
	}
	s.promoteOrderLocked(key)
	s.ttsCache[key] = data
	dir := s.diskCache
	maxDisk := s.maxDiskFiles
	s.ttsMu.Unlock()

	if dir != "" {
		_ = os.WriteFile(diskCacheKeyPath(dir, key), data, 0o600)
		pruneDiskCache(dir, maxDisk)
	}
}

func withCORS(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Access-Control-Allow-Origin", "*")
		w.Header().Set("Access-Control-Allow-Methods", "GET, OPTIONS")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type")
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusNoContent)
			return
		}
		next.ServeHTTP(w, r)
	})
}

func writeJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(v)
}

func newMux() http.Handler {
	httpClient := &http.Client{Timeout: 6 * time.Second}
	cacheDir := filepath.Join(os.TempDir(), "nihaonihongo-tts-cache")
	_ = os.MkdirAll(cacheDir, 0o700)
	fetcher := defaultTTSFetch(httpClient)
	if vvURL := strings.TrimSpace(os.Getenv("VOICEVOX_URL")); vvURL != "" {
		fetcher = voicevoxTTSFetch(httpClient, vvURL, strings.TrimSpace(os.Getenv("VOICEVOX_SPEAKER")), fetcher)
	}
	if zhURL := strings.TrimSpace(os.Getenv("LOCAL_ZH_TTS_URL")); zhURL != "" {
		fetcher = localZhTTSFetch(httpClient, zhURL, fetcher)
	}
	return newMuxWithOptions(fetcher, maxTTSCacheEntries, cacheDir)
}

func newMuxWithFetcher(fetchFn ttsFetchFunc) http.Handler {
	return newMuxWithOptions(fetchFn, maxTTSCacheEntries, "")
}

func newMuxWithOptions(fetchFn ttsFetchFunc, maxEntries int, diskCacheDir string) http.Handler {
	svc := &audioService{
		ttsCache:     make(map[string][]byte),
		maxEntries:   maxEntries,
		maxDiskFiles: maxTTSDiskFiles,
		diskCache:    diskCacheDir,
		ttsFetchFn:   fetchFn,
	}

	mux := http.NewServeMux()

	mux.HandleFunc("GET /health", func(w http.ResponseWriter, r *http.Request) {
		svc.ttsMu.Lock()
		hits := svc.cacheHits
		misses := svc.cacheMisses
		entries := len(svc.ttsCache)
		svc.ttsMu.Unlock()
		writeJSON(w, http.StatusOK, map[string]any{
			"status":       "ok",
			"service":      "audio-shadowing",
			"cache_hits":   hits,
			"cache_misses": misses,
			"cache_items":  entries,
		})
	})

	mux.HandleFunc("GET /api/shadowing/{lang}/{level}", func(w http.ResponseWriter, r *http.Request) {
		lang := strings.ToUpper(strings.TrimSpace(r.PathValue("lang")))
		level := strings.ToUpper(strings.TrimSpace(r.PathValue("level")))

		if lang != "JLPT" && lang != "HSK" && lang != "ALL" {
			writeJSON(w, http.StatusBadRequest, map[string]string{
				"error": "Parameter lang harus JLPT, HSK, atau ALL",
			})
			return
		}

		filtered := make([]AudioClip, 0)
		for _, clip := range defaultClips {
			langMatch := lang == "ALL" || strings.EqualFold(clip.Program, lang)
			levelMatch := level == "ALL" || strings.EqualFold(clip.Level, level)
			if langMatch && levelMatch {
				filtered = append(filtered, clip)
			}
		}
		writeJSON(w, http.StatusOK, filtered)
	})

	mux.HandleFunc("GET /api/tts", func(w http.ResponseWriter, r *http.Request) {
		tl, ok := normalizeTTSLang(r.URL.Query().Get("tl"))
		if !ok {
			writeJSON(w, http.StatusBadRequest, map[string]string{
				"error": "Parameter tl harus ja, ja-JP, zh, atau zh-CN",
			})
			return
		}
		text := strings.Join(strings.Fields(r.URL.Query().Get("q")), " ")
		if text == "" || utf8.RuneCountInString(text) > 240 {
			writeJSON(w, http.StatusBadRequest, map[string]string{
				"error": "Parameter q wajib diisi (maks 240 karakter)",
			})
			return
		}

		cacheKey := tl + "|" + text
		if cached, hit := svc.getCachedTTS(cacheKey); hit {
			svc.ttsMu.Lock()
			svc.cacheHits++
			svc.ttsMu.Unlock()
			w.Header().Set("Content-Type", detectAudioContentType(cached))
			w.Header().Set("Cache-Control", "public, max-age=86400")
			w.Header().Set("X-TTS-Cache", "HIT")
			w.WriteHeader(http.StatusOK)
			_, _ = w.Write(cached)
			return
		}
		svc.ttsMu.Lock()
		svc.cacheMisses++
		svc.ttsMu.Unlock()

		if svc.ttsFetchFn == nil {
			writeJSON(w, http.StatusBadGateway, map[string]string{"error": "TTS fetcher unavailable"})
			return
		}
		audioBytes, err := svc.ttsFetchFn(r.Context(), tl, text)
		if err != nil {
			writeJSON(w, http.StatusBadGateway, map[string]string{"error": err.Error()})
			return
		}
		svc.putCachedTTS(cacheKey, audioBytes)

		w.Header().Set("Content-Type", detectAudioContentType(audioBytes))
		w.Header().Set("Cache-Control", "public, max-age=86400")
		w.Header().Set("X-TTS-Cache", "MISS")
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write(audioBytes)
	})

	if info, err := os.Stat("./assets/audio"); err == nil && info.IsDir() {
		fs := http.FileServer(http.Dir("./assets/audio"))
		mux.Handle("/audio/", http.StripPrefix("/audio/", fs))
	} else {
		mux.HandleFunc("/audio/", func(w http.ResponseWriter, r *http.Request) {
			writeJSON(w, http.StatusNotFound, map[string]string{
				"error": "Folder ./assets/audio belum tersedia; gunakan Web Speech TTS atau tambahkan file audio lokal.",
			})
		})
	}

	return withCORS(mux)
}

func main() {
	host := os.Getenv("HOST")
	if host == "" {
		host = "127.0.0.1"
	}
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}
	addr := host + ":" + port
	srv := &http.Server{
		Addr:              addr,
		Handler:           newMux(),
		ReadHeaderTimeout: 5 * time.Second,
		WriteTimeout:      15 * time.Second,
		IdleTimeout:       60 * time.Second,
	}
	log.Printf("NihaoNihongo Audio Service berjalan di http://%s", addr)
	log.Fatal(srv.ListenAndServe())
}
