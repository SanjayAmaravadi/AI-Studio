package com.ai.app.dto;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ImageRequest {
    @NotBlank(message = "Prompt cannot be empty")
    private String prompt;
    private String quality = "hd";
    private int n = 1;
    private int width = 1024;
    private int height = 1024;
}