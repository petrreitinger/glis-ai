# GLIS — AI Video Generation Platform

Full-stack application that transforms text and voice diary entries into AI-generated videos using multiple AI APIs.

## Tech Stack

**Backend:** Java 21, Spring Boot 3.4, Spring AI (Vertex AI Gemini), WebSocket (STOMP/SockJS)
**Frontend:** React 18, TypeScript, Vite, Tailwind CSS, Framer Motion
**APIs:** Kling AI (video generation), Google Gemini (prompt engineering, voice processing)

## Features

- **Story Studio** — Write a scene description, pick a visual style, and generate AI video (5s/10s/30s)
- **My Diary** — Voice or text diary entries converted into cinematic scenes
- **Identity Vault** — Upload face photos for AI character reference
- **Director's Style System** — 6 visual presets (Lo-Fi, 90s Anime, Cinematic Realism, etc.)
- **Real-time Updates** — WebSocket notifications with polling fallback
- **Auto Video Extension** — Chains 10s clips to reach target duration (up to 30s)
- **Mobile-first Responsive UI** — Dark cinematic design system

## Getting Started

### Backend

```bash
cd glis-backend
./mvnw spring-boot:run
```

Requires: Java 21, PostgreSQL, GCP project with Vertex AI, Kling AI API keys.
Set environment variables: `DB_USERNAME`, `DB_PASSWORD`, `GCP_PROJECT_ID`, `KLING_ACCESS_KEY`, `KLING_SECRET_KEY`.

### Frontend

```bash
cd glis-frontend
cp .env.example .env
npm install
npm run dev
```

### Running Tests

```bash
# Backend
cd glis-backend && ./mvnw test

# Frontend
cd glis-frontend && npm test
```

## Architecture

```
User Input -> InputController -> DirectorService (Gemini AI) -> Visual Prompt
Visual Prompt -> KlingController -> VideoStitcherService -> Kling AI API
Kling AI -> AsyncKlingPoller (5s interval) -> WebSocket -> Frontend
```

## Purpose

Built as a learning project to explore React, Spring Boot, and multiple AI API integrations.
