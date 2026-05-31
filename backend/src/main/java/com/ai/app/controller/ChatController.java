package com.ai.app.controller;

import com.ai.app.dto.ChatRequest;
import com.ai.app.dto.ChatResponse;
import com.ai.app.service.ChatService;
import com.ai.app.util.ApiResponse;

import jakarta.validation.Valid;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/chat")
@CrossOrigin(origins = "http://localhost:5173")
public class ChatController {

    private final ChatService chatService;

    public ChatController(ChatService chatService) {
        this.chatService = chatService;
    }

    @PostMapping
    public ApiResponse<ChatResponse> askAI(@Valid @RequestBody ChatRequest request) {
        String response = chatService.askAI(request.getPrompt());
        return ApiResponse.success("Response generated successfully", new ChatResponse(response));
    }
}