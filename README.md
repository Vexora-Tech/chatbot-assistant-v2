# Chatbot Assistant v2

A floating AI chatbot widget built with React and Vite — a toggleable chat panel that talks to an LLM API and keeps the conversation in view as it grows.

## Features

- Floating chat icon that opens and closes the chat panel
- Chat history with user and model messages
- "Thinking..." state while waiting for the model response
- Auto-scroll to the latest message
- Error message if the API call fails

## Tech stack

- React 19
- Vite
- Tailwind CSS 4
- LLM chat API (model configured in `src/App.jsx`)

## Run locally

Set your API key as `API_KEY` in `src/components/Constants.js` (it ships empty), then:

```bash
npm install
npm run dev
```

## Project structure

```text
src/
  App.jsx                    Chat state and API call
  components/ChatbotIcon.jsx Floating toggle button
  components/Chatform.jsx    Message input form
  components/ChatMessage.jsx Message bubble
  components/Constants.js    API URL and key
```
