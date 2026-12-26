import mongoose from "mongoose";
import { defineModel } from "@/lib/mongodb";

// One document per admin section
const ContentSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true },
    data: { type: Object, required: true },
    history: [{ type: Object }], // earlier versions as { data, savedAt }, newest last
  },
  { timestamps: true }
);

export default defineModel("Content", ContentSchema);
