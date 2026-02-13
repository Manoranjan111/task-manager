import express from "express";
import { deleteTasksSchema } from "../entity/task";
import { SchemaValidater } from "../middlewares/valid-schema";
import { createTask, deleteTasks, getTaskDetail, getTasks } from "../controller/task";
import { upload } from "../middlewares/multer";

const router = express.Router();

router.route("/")
	.get(getTasks)
	.post(
  upload.array("attachments", 10),
  createTask
);
router.route("/:taskId")
	.get(getTaskDetail);

router.route("/delete-tasks")
	.post(SchemaValidater(deleteTasksSchema), deleteTasks);
	
export default router