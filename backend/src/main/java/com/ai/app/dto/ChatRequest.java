package com.ai.app.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ChatRequest {
    @NotBlank(message = "Prompt cannot be empty")
    private String prompt;
}

//public record ChatRequest(
//        @NotBlank(message = "Prompt cannot be empty")
//        String prompt
//) { }