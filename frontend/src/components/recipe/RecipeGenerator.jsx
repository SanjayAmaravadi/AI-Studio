import { useState } from "react";
import api from "../../api/api";
import Loader from "../shared/Loader";

function RecipeGenerator() {
  const [ingredients, setIngredients] = useState("");
  const [cuisine, setCuisine] = useState("Indian");
  const [dietaryRestriction, setDietaryRestriction] = useState("");
  const [recipe, setRecipe] = useState("");
  const [loading, setLoading] = useState(false);

  const generateRecipe = async () => {
    try {
      setLoading(true);

      const res = await api.post("/api/recipes", {
        ingredients,
        cuisine,
        dietaryRestriction,
      });

      setRecipe(res.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Recipe Generator</h2>

      <input
        type="text"
        placeholder="Ingredients"
        value={ingredients}
        onChange={(e) => setIngredients(e.target.value)}
      />

      <input
        type="text"
        placeholder="Cuisine"
        value={cuisine}
        onChange={(e) => setCuisine(e.target.value)}
      />

      <input
        type="text"
        placeholder="Dietary Restriction"
        value={dietaryRestriction}
        onChange={(e) => setDietaryRestriction(e.target.value)}
      />

      <button className="primary-btn" onClick={generateRecipe}>
        Generate Recipe
      </button>

      {loading && <Loader />}
      {recipe && <pre className="recipe-box">{recipe}</pre>}
    </div>
  );
}

export default RecipeGenerator;