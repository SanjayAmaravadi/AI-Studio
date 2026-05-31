package com.ai.app.controller;

import com.ai.app.dto.RecipeRequest;
import com.ai.app.service.RecipeService;
import com.ai.app.util.ApiResponse;

import jakarta.validation.Valid;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/recipes")
@CrossOrigin(origins = "http://localhost:5173")
public class RecipeController {

    private final RecipeService recipeService;

    public RecipeController(RecipeService recipeService) {
        this.recipeService = recipeService;
    }

    @PostMapping
    public ApiResponse<String> generateRecipe(@Valid @RequestBody RecipeRequest request) {
        String recipe = recipeService.generateRecipe(request.getIngredients(), request.getCuisine(), request.getDietaryRestriction());
        return ApiResponse.success("Recipe generated successfully", recipe);
    }
}