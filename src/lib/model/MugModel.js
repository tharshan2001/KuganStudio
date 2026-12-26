import mongoose from "mongoose";
import { defineModel } from "@/lib/mongodb";

// area: where the customer's photo is printed, in percent of the mug picture.
// bend: how far that print curves down in the middle, in percent of the height.
const MugSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    price: { type: Number, required: true },
    description: { type: String, default: "" },
    image: { type: String, required: true },
    area: { x: Number, y: Number, w: Number, h: Number, bend: Number },
    inStock: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default defineModel("Mug", MugSchema);
