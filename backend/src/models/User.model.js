import mongoose from "mongoose";

const Schema = mongoose.Schema;

const userSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
    },
    name: {  
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    clerckId: {
      type: String,
      required: true,
      unique: true,
    },
  },
  {
    timeseries: true,
  }
);

export const User = mongoose.model("User", userSchema);
