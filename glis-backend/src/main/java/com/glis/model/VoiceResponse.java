package com.glis.model;

// Výsledek zpracování audia: přepis, nálada a vizuální prompt // Audio processing result: transcript, mood, and visual prompt
public record VoiceResponse(String transcript, String mood, String visualPrompt) {
}
