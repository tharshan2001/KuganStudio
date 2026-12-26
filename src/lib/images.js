import mongoose from "mongoose";
import { connectDB } from "@/lib/mongodb";

// Frame photos are stored in MongoDB (GridFS), so they work on any host
// without a writable disk or a separate storage account.
export async function imageBucket() {
  return new mongoose.mongo.GridFSBucket((await connectDB()).db, {
    bucketName: "images",
  });
}
