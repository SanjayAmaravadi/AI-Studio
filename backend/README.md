# Backend - AI Studio

Spring Boot backend responsible for:

- AI Chat Processing
- AI Image Generation
- AI Recipe Generation
- OpenAI Integration

---

## Technologies Used

- Java 21
- Spring Boot
- Spring AI
- OpenAI API
- Maven

---

## Project Structure

```text
src/main/java/com/ai/app

├── config
├── controller
├── dto
├── exception
├── service
├── util
└── AppApplication.java
```

---

## API Endpoints

### Chat API

```http
POST /api/chat
```

Request

```json
{
  "prompt": "Explain Machine Learning"
}
```

Response

```json
{
  "success": true,
  "message": "Response generated successfully",
  "data": {
    "response": "..."
  }
}
```

---

### Image Generation API

```http
POST /api/images
```

Request

```json
{
  "prompt": "A futuristic city",
  "quality": "hd",
  "n": 4,
  "width": 1024,
  "height": 1024
}
```

---

### Recipe Generation API

```http
POST /api/recipes
```

Request

```json
{
  "ingredients": "rice, tomato, onion",
  "cuisine": "Indian",
  "dietaryRestriction": "Vegetarian"
}
```

---

## Running Backend

### Install Dependencies

```bash
mvn clean install
```

### Run Application

```bash
mvn spring-boot:run
```

Application starts on:

```text
http://localhost:8080
```

---

## Configuration

application.properties

```properties
spring.application.name=ai-studio
server.port=8080

spring.ai.openai.api-key=YOUR_OPENAI_API_KEY
spring.ai.openai.chat.options.model=gpt-4o-mini
spring.ai.openai.chat.options.temperature=0.7

spring.ai.openai.image.options.model=gpt-image-1

logging.level.org.springframework.ai=DEBUG
logging.level.com.ai.app=INFO
```

---

## Future Improvements

- JWT Authentication
- PostgreSQL Integration
- Chat Persistence
- Logging and Monitoring
- Rate Limiting
- Docker Support

---
## Author

AMARAVADI SANJAY