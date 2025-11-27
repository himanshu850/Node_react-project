=== /server/README.md ===
Copy .env.example to .env and add your OPENAI_API_KEY.

=== /README-SETUP-STEPS.md ===
1. Ensure Node 18+ and npm installed.
2. In project root run `npm install` (installs concurrently).
3. `cd client && npm install` to install client deps.
4. `cd server && npm install` to install server deps.
5. Copy `server/.env.example` to `server/.env` and add your OpenAI API key.
6. From project root run `npm run dev`.

=== /NOTES.md ===
- The server uses `openai` official package. The model used is `gpt-4o-mini` — change to a model you have access to.
- For production, secure the server and rate-limit requests.

