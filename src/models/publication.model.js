import mongoose from "mongoose";
import { type } from "os";

const publicationSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    author: {
      type: type.ObjectId,
      ref: "User",
      required: true,
    },
    image: {
      type: String, // URL o nombre del archivo
      default: null,
    },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true, toJson: { virtuals: true }, toObject: { virtuals: true } }
);

// Exportar el modelo
export const Publication = mongoose.model("Publication", publicationSchema);
