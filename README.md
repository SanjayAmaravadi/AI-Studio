# AI Studio

A full-stack AI-powered application built using Spring Boot, Spring AI, OpenAI, React, and Vite.

The application provides:

- AI Chat Assistant
- AI Image Generator
- AI Recipe Generator

Users can interact with OpenAI models through a modern React frontend while Spring Boot handles API communication and business logic.

---

## Features

### AI Chat Assistant

- Ask questions and receive AI-generated responses
- Clean and responsive chat interface
- Real-time communication with OpenAI models

### AI Image Generator

- Generate AI-created images from text prompts
- Display multiple generated images
- Responsive image gallery

### AI Recipe Generator

- Generate recipes using available ingredients
- Support for cuisine preferences
- Support for dietary restrictions

---

## Tech Stack

### Frontend

- React
- Vite
- Axios
- React Router
- React Icons

### Backend

- Spring Boot
- Spring AI
- OpenAI API
- Maven

---

## Project Structure

```text
.
├── backend
├── frontend
├── screenshots
└── README.md
```

---

## Screenshots

### Dashboard

![Dashboard](screenshots/home.png)

### Chat Assistant

![Chat](screenshots/chat.png)

### Image Generator

![Image Generator](screenshots/image-generator.png)

### Recipe Generator

![Recipe Generator](screenshots/recipe-generator.png)

---

## Setup Instructions

### Clone Repository

```bash
git clone <repository-url>
cd ai-studio
```

### Backend Setup

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## Environment Variables

Create:

```properties
backend/src/main/resources/application.properties
```

Add:

```properties
spring.ai.openai.api-key=YOUR_OPENAI_API_KEY
```

---

## Future Enhancements

- Authentication and Authorization
- Chat History
- Image Download
- Recipe Saving
- User Profiles
- Docker Deployment
- Dark Mode
- Streaming Responses

---

## Author

AMARAVADI SANJAY
