import mongoose from "mongoose";
import { defineModel } from "@/lib/mongodb";

const AlbumSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    occasion: { type: String, default: "" },
    spreads: [{ type: String }], // in page order
    cover: { type: String, default: "" }, // one of the spreads
    published: { type: Boolean, default: false },
    consent: { type: Boolean, default: false }, // the family agreed to show the photos
  },
  { timestamps: true }
);

export default defineModel("Album", AlbumSchema);
