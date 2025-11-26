import { createRecipe, getAll } from "../service/recipeService.js";

export const addRecipe = async (req, res) => {
  const { recipeName, ingredent, duration, procedure, category } = req.body;
  try {
    const recipe = await createRecipe({
      recipeName,
      ingredent,
      duration,
      procedure,
      category,
    });
    res.status(201).json({ message: "Recipe added successfully", recipe });
  } catch {
    res.status(500).json({ message: "Error adding recipe" });
  }
};

export const getAllRecipe = async (req, res) => {
  const category = req.params.category;
  try {
    const recipe = await getAll();
    console.log(recipe);
    res.status(200).json({ message: "Recipe fetched successfully", recipe });
  } catch (error) {
    res.status(500).json({ message: "Error fetching recipe", error });
  }
};
