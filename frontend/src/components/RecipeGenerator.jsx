import React, { useState } from "react";

function RecipeGenerator(){
    const [ingredients, setIngredients] = useState('');
    const [cuisine, setCuisine] = useState('any');
    const [dietaryRestrictions, setDietaryRestrictions] = useState('');
    const [recipe, setRecipe] = useState('');

    const createRecipe = async () => {
        try{
            const response = await fetch(`http://localhost:8080/recipe-creator?ingredients=${encodeURIComponent(ingredients)}&dietaryRestriction=${encodeURIComponent(dietaryRestrictions)}&cuisine=${encodeURIComponent(cuisine)}`);
            const data = await response.text();
            setRecipe(data);
        } catch(error) {
            console.error("Error generation Recipe : ",error);
        }
    }

    return (
        <div>
            <h2>Create Recipe</h2>
            <input 
                type='text'
                value={ingredients}
                onChange={(e) => setIngredients(e.target.value)}
                placeholder="Enter Ingredients (comma separate)"
            />
            <input 
                type='text'
                value={cuisine}
                onChange={(e) => setCuisine(e.target.value)}
                placeholder="Enter Cuisine type"
            />
            <input 
                type='text'
                value={dietaryRestrictions}
                onChange={(e) => setDietaryRestrictions(e.target.value)}
                placeholder="Enter dietary restrictions"
            />

            <button onClick={createRecipe}>Generate Recipe</button>

            <div className="output">
                <pre className="recipe-text">{recipe}</pre>
            </div>
        </div>
    );
}

export default RecipeGenerator;