package com.ai.app.service;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

@Service
public class RecipeService {

    private final ChatClient chatClient;

    public RecipeService(ChatClient.Builder builder) {
        this.chatClient = builder.build();
    }

    public String generateRecipe(String ingredients, String cuisine, String dietaryRestriction) {

        String prompt = """
                Create a professional recipe.
                Ingredients: %s
                Cuisine: %s
                Dietary Restriction: %s

                Format the response with:
                Recipe Name
                Preparation Time
                Cooking Time
                Difficulty Level
                Ingredients
                Instructions
                Tips
                Nutrition Summary
                """
                .formatted(ingredients, cuisine, dietaryRestriction);

        return chatClient.prompt(prompt).call().content();
    }
}