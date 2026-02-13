import { Request, Response } from "express";
import mongoose from "mongoose";
import { ApiError } from "../utils/api-error";
import { asyncHandler } from "../utils/async-handler";
import { ApiResponse } from "../utils/api-response";
import { encryptPayload } from "../utils/encrypt-payload";
import { Task } from "../models/task";
import { deleteImage, uploadImage } from "../utils/cloudinary";

import { createTaskSchema } from "../entity/task";
import { FormSchemaValidation } from "../utils";

const getTasks = asyncHandler(async (req: Request, res: Response) => {
  const user = req.user;
  const tasks = await Task.find({ user: user.user_id })
    .select("title description createdAt updatedAt")
    .sort({ createdAt: 1 })
    .lean();

  return res
    .status(200)
    .json(
      new ApiResponse(200, encryptPayload(tasks), "Tasks fetched successfully"),
    );
});

const getTaskDetail = asyncHandler(async (req: Request, res: Response) => {
  const user = req.user;
  const { taskId } = req.params as { taskId: string };

  if (!mongoose.Types.ObjectId.isValid(taskId)) {
    throw new ApiError(400, "Invalid Task ID");
  }

  const task = await Task.findOne({ _id: taskId, user: user.user_id })
    .select("title description createdAt updatedAt attachments links")
    .lean();
  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  return res
    .status(200)
    .json(
      new ApiResponse(200, encryptPayload(task), "Task fetched successfully"),
    );
});

const createTask = asyncHandler(async (req: any, res: Response) => {
  const user = req.user;
  const data = await FormSchemaValidation(createTaskSchema, req.body);
  const { title, description, links } = data;

  const newTask = await Task.create({
    title,
    description,
    user: user.user_id,
    links,
  });

  const taskAttachments: AttachmentType[] = [];

  if (Array.isArray(req.files)) {
    const uploadPromises = req.files.map((file: any) => {
      console.log("Processing file:", file);
      return uploadImage(file.path);
    });

    const results = await Promise.all(uploadPromises);

    results.forEach((result, index) => {
      if (result.secure_url) {
        taskAttachments.push({
          file_url: result.secure_url,
          public_id: result.public_id,
          position: index,
        });
      }
    });
  }

  if (taskAttachments.length > 0) {
    await Task.updateOne(
      { _id: newTask._id },
      { attachments: taskAttachments },
    );
  }

  return res
    .status(201)
    .json(new ApiResponse(201, null, "Task created successfully"));
});

const deleteTasks = asyncHandler(async (req: Request, res: Response) => {
  const user = req.user;
  const { taskIds } = req.body;

  if (!taskIds || !Array.isArray(taskIds)) {
    throw new ApiError(400, "Invalid task IDs");
  }

  const tasks = await Task.find({
    _id: { $in: taskIds },
    user: user.user_id,
  }).select("attachments");

  const publicIds: string[] = [];

  tasks.forEach((task) => {
    task.attachments?.forEach((attachment: any) => {
      if (attachment.public_id) {
        publicIds.push(attachment.public_id);
      }
    });
  });

  if (publicIds.length > 0) {
    await Promise.all(publicIds.map((id) => deleteImage(id)));
  }

  await Task.deleteMany({
    _id: { $in: taskIds },
    user: user.user_id,
  });

  return res
    .status(200)
    .json(new ApiResponse(200, null, "Tasks deleted successfully"));
});

export { getTasks, getTaskDetail, createTask, deleteTasks };

interface AttachmentType {
  file_url: string;
  public_id: string;
  position: number;
}
