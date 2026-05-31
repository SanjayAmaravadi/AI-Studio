# Frontend - AI Studio

Modern React frontend for interacting with AI-powered services.

---

## Features

- AI Chat Interface
- AI Image Generator
- AI Recipe Generator
- Sidebar Navigation
- Responsive Dashboard Layout

---

## Technologies Used

- React
- Vite
- Axios
- React Router DOM
- React Icons
- CSS3

---

## Project Structure

```text
src

├── api
├── components
│   ├── chat
│   ├── image
│   ├── layout
│   ├── recipe
│   └── shared
│
├── pages
│
├── App.jsx
├── main.jsx
├── App.css
├── index.css
└── theme.css
```

---

## Installation

Install dependencies

```bash
npm install
```

Run development server

```bash
npm run dev
```

Application runs on:

```text
http://localhost:5173
```

---

## Backend Configuration

Update API URL if backend runs on a different port.

File:

```text
src/api/api.js
```

```javascript
baseURL: "http://localhost:8080";
```

---

## Available Pages

### Chat Assistant

```text
/
```

Allows users to communicate with AI.

### Image Generator

```text
/images
```

Generate images from text prompts.

### Recipe Generator

```text
/recipes
```

Generate recipes from ingredients and preferences.

---

## Future Enhancements

- Dark Mode
- Markdown Support
- Toast Notifications
- Image Download
- Chat History
- Authentication
- Mobile Optimization

---

## Author

AMARAVADI SANJAY