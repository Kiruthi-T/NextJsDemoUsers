import mongoose from "mongoose";

const TodoSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number },
}, { timestamps: true });

export default mongoose.models.User || mongoose.model("User", TodoSchema);
