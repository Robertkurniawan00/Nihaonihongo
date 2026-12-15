package main

import (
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
