import { Schema, model } from "mongoose";

const recipeSchema = new Schema({
  recipeName: {
    type: String,
    required: true,
    unique: true,
  },
  ingredent: {
    type: [String],
    required: true,
  },
  duration: {
    type: String,
    required: true,
  },
  procedure: {
    type: String,
  },
  category: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Recipe = model("Recipe", recipeSchema);

export default Recipe;
