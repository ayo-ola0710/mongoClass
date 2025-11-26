import Recipe from "../models/recipe.js";

export const createRecipe = async ({
  recipeName,
  ingredent,
  duration,
  procedure,
  category,
}) => {
  try {
    if (!recipeName || !ingredent || !duration || !procedure || !category) {
      return new Error("All fields are required");
    }

    const recipe = await Recipe.create({
      recipeName,
      ingredent,
      duration,
      procedure,
      category,
    });

    return recipe.save();
  } catch (error) {
    console.log(error);
  }
};

export const getAll = async () => {
  try {
    const recipes = await Recipe.find();

    return recipes;
  } catch (error) {
    console.log(error);
    throw error;
  }
};
