package com.ai.app.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class RecipeRequest {
    @NotBlank(message = "Ingredients cannot be empty")
    private String ingredients;
    private String cuisine = "Any";
    private String dietaryRestriction = "";
}

//public record RecipeRequest(
//        String ingredients,
//        String cuisine,
//        String dietaryRestriction
//) { }