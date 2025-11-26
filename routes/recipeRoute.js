import { Router } from "express";
import { addRecipe, getAllRecipe } from "../controller/recipeController.js";

const recipeRoute = Router();

recipeRoute.post("/add", addRecipe);
recipeRoute.get("/all", getAllRecipe);

export default recipeRoute;
