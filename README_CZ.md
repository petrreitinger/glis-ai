# GLIS — AI Platforma pro Generování Videa

Full-stack aplikace, která převádí textové a hlasové deníkové záznamy na AI-generovaná videa pomocí několika AI API.

## Technologie

**Backend:** Java 21, Spring Boot 3.4, Spring AI (Vertex AI Gemini), WebSocket (STOMP/SockJS)
**Frontend:** React 18, TypeScript, Vite, Tailwind CSS, Framer Motion
**API:** Kling AI (generování videa), Google Gemini (tvorba promptů, zpracování hlasu)

## Funkce

- **Story Studio** — Napište popis scény, vyberte vizuální styl a vygenerujte AI video (5s/10s/30s)
- **Můj Deník** — Hlasové nebo textové deníkové záznamy převedené na filmové scény
- **Identity Vault** — Nahrání fotek obličeje pro AI referenci postavy
- **Systém Režisérských Stylů** — 6 vizuálních předvoleb (Lo-Fi, 90s Anime, Filmový Realismus, atd.)
- **Real-time Aktualizace** — WebSocket notifikace se záložním pollingem
- **Automatické Prodlužování Videa** — Řetězení 10s klipů pro dosažení cílové délky (až 30s)
- **Mobile-first Responzivní UI** — Tmavý filmový designový systém

## Spuštění

### Backend

```bash
cd glis-backend
./mvnw spring-boot:run
```

Vyžaduje: Java 21, PostgreSQL, GCP projekt s Vertex AI, Kling AI API klíče.
Nastavte proměnné prostředí: `DB_USERNAME`, `DB_PASSWORD`, `GCP_PROJECT_ID`, `KLING_ACCESS_KEY`, `KLING_SECRET_KEY`.

### Frontend

```bash
cd glis-frontend
cp .env.example .env
npm install
npm run dev
```

### Spuštění Testů

```bash
# Backend
cd glis-backend && ./mvnw test

# Frontend
cd glis-frontend && npm test
```

## Architektura

```
Vstup uživatele -> InputController -> DirectorService (Gemini AI) -> Vizuální Prompt
Vizuální Prompt -> KlingController -> VideoStitcherService -> Kling AI API
Kling AI -> AsyncKlingPoller (interval 5s) -> WebSocket -> Frontend
```

## Účel

Vytvořeno jako učební projekt pro prozkoumání Reactu, Spring Bootu a integrace více AI API.
