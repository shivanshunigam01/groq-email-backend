# Groq Lovable Email Generator - Backend

## Setup

1. Go to https://console.groq.com and create an API key.
2. Copy `.env.example` to `.env` and paste your key:

   ```bash
   GROQ_API_KEY=your_actual_key_here
   PORT=5000
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start server:

   ```bash
   npm run dev
   ```

Server will run at `http://localhost:5000` with endpoint:

- `POST /generate-emails` with JSON body `{ "prompt": "your text" }`
