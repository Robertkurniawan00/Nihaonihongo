package main

import (
	"encoding/json"
	"log"
	"net/http"
	"os"
	"strings"
)

type AudioClip struct {
	ID       string `json:"id"`
	Program  string `json:"program"`
	Level    string `json:"level"`
	Text     string `json:"text"`
	Reading  string `json:"reading"`
	Meaning  string `json:"meaning"`
	FileURL  string `json:"file_url,omitempty"`
	Speed    string `json:"speed"`
}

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
	mux := http.NewServeMux()

	mux.HandleFunc("GET /health", func(w http.ResponseWriter, r *http.Request) {
		writeJSON(w, http.StatusOK, map[string]string{
			"status":  "ok",
			"service": "audio-shadowing",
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
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}
	log.Printf("Audio Shadowing Microservice berjalan di http://localhost:%s", port)
	log.Fatal(http.ListenAndServe(":"+port, newMux()))
}
