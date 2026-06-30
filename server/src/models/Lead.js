import mongoose from "mongoose";

const leadSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    company: { type: String, default: "", trim: true },
    status: { type: String, enum: ["New", "Contacted", "Qualified", "Lost"], default: "New" },
    notes: { type: String, default: "", trim: true },
    isDeleted: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model("Lead", leadSchema);
