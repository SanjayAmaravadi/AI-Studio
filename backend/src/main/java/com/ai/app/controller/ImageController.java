package com.ai.app.controller;

import com.ai.app.dto.ImageRequest;
import com.ai.app.util.ApiResponse;

import jakarta.validation.Valid;

import org.springframework.ai.image.ImageResponse;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/images")
@CrossOrigin(origins = "http://localhost:5173")
public class ImageController {

    private final com.ai.app.service.ImageService imageService;

    public ImageController(com.ai.app.service.ImageService imageService) {
        this.imageService = imageService;
    }

    @PostMapping
    public ApiResponse<List<String>> generateImage(@Valid @RequestBody ImageRequest request) {

        ImageResponse response = imageService.generateImage(
                        request.getPrompt(),
                        request.getQuality(),
                        request.getN(),
                        request.getWidth(),
                        request.getHeight()
                );

        List<String> imageUrls = response.getResults()
                        .stream()
                        .map(result -> result.getOutput().getUrl()).toList();

        return ApiResponse.success("Images generated successfully", imageUrls);
    }
}