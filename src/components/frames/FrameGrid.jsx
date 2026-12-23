import { connectDB } from "@/lib/mongodb";
import FrameModel from "@/lib/model/FrameModel";
import FrameBrowser from "./FrameBrowser";

async function getFrames() {
  await connectDB();
  const frames = await FrameModel.find().sort({ "metadata.createdAt": -1 }).lean();
  // Client components only accept plain values
  return JSON.parse(JSON.stringify(frames));
}

export default async function FrameGrid() {
  const frames = await getFrames();

  if (!frames.length) {
    return (
      <div className="flex justify-center py-20">
        <p className="text-gray-500">No frames found</p>
      </div>
    );
  }

  return <FrameBrowser frames={frames} />;
}
