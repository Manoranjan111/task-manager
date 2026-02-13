import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: String,
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      require: true,
    },
    attachments: [
      {
        file_url: {
          type: String,
          required: true,
        },
        public_id: {
          type: String,
          required: true,
        },
        position: {
          type: Number,
          default: 0,
          min: 0,
          validate: {
            validator: Number.isInteger,
            message: "Position must be an integer",
          },
        },
      },
    ],
    links: [
      {
        url: {
          type: String,
          required: true,
        },
      },
    ],
    position: {
      type: Number,
      default: 0,
      min: 0,
      validate: {
        validator: Number.isInteger,
        message: "Position must be an integer",
      },
    },
  },

  { timestamps: true },
);

export const Task = mongoose.model("Task", taskSchema);
