package com.ai.app.service;

import org.springframework.ai.image.ImagePrompt;
import org.springframework.ai.image.ImageResponse;
import org.springframework.ai.openai.OpenAiImageModel;
import org.springframework.ai.openai.OpenAiImageOptions;
import org.springframework.stereotype.Service;

@Service
public class ImageService {

    private final OpenAiImageModel imageModel;

    public ImageService(OpenAiImageModel imageModel) {
        this.imageModel = imageModel;
    }

    public ImageResponse generateImage(String prompt, String quality, int n, int width, int height) {
        OpenAiImageOptions options = OpenAiImageOptions.builder()
                        .model("gpt-image-1")
                        .quality(quality)
                        .N(n)
                        .width(width)
                        .height(height)
                        .build();

        return imageModel.call(new ImagePrompt(prompt, options));
    }
}