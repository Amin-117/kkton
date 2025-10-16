import { model, Schema } from "mongoose";

const UserSchema = new Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      minlength: 3,
      maxlength: 20,
    },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["user", "administrator"],
      default: "user",
    },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true, toJson: { virtuals: true }, toObject: { virtuals: true } }
);

UserSchema.virtual("publicaciones", {
  ref: "Publication",
  localField: "_id",
  foreignField: "author",
});

export const UserModel = model("User", UserSchema);
