import mongoose from "mongoose";
import { connectDB } from "@/lib/mongodb";

// Frame photos are stored in MongoDB (GridFS), so they work on any host
// without a writable disk or a separate storage account.
export async function imageBucket() {
  await connectDB();
  return new mongoose.mongo.GridFSBucket(mongoose.connection.db, {
    bucketName: "images",
  });
}
