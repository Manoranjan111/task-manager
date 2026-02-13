import { z } from "zod";

export const linkSchema = z.object({
  url: z.string().url("Invalid URL"),
});

/* ------------------ ALLOWED FILE TYPES ------------------ */

const allowedMimeTypes = [
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/svg+xml",
  "application/pdf",
];

/* ------------------ CREATE TASK ------------------ */

export const createTaskSchema = z
  .object({
    title: z.string().min(1, "Title is required").max(200).trim(),

    description: z.string().max(2000).optional(),
    links: z.string().optional(),
    file: z.any().optional(),
  })
  .transform((data) => {
    let parsedLinks = [];

    if (data.links) {
      try {
        parsedLinks = JSON.parse(data.links);
      } catch {
        parsedLinks = [];
      }
    }

    return {
      ...data,
      links: parsedLinks,
    };
  })
  .refine(
    (data) => {
      if (!data.links) return true;
      return z.array(linkSchema).safeParse(data.links).success;
    },
    {
      message: "Invalid links format",
      path: ["links"],
    },
  )
  .refine(
    (data) => {
      if (!data.file) return true;

      return allowedMimeTypes.includes(data.file.mimetype);
    },
    {
      message: "Only png, jpeg, svg, pdf files are allowed",
      path: ["file"],
    },
  )
  .refine(
    (data) => {
      if (!data.file) return true;

      const maxSize = 5 * 1024 * 1024; // 5MB
      return data.file.size <= maxSize;
    },
    {
      message: "File size must be less than 5MB",
      path: ["file"],
    },
  );

/* ------------------ UPDATE TASK ------------------ */

export const updateTaskSchema = z.object({
  taskId: z.string().regex(/^[0-9a-fA-F]{24}$/),

  title: z.string().min(1).max(200).optional(),

  description: z.string().max(2000).optional(),

  position: z.number().int().min(0).optional(),
});

/* ------------------ DELETE MULTIPLE TASKS ------------------ */

export const deleteTasksSchema = z.object({
  taskIds: z
    .array(z.string().regex(/^[0-9a-fA-F]{24}$/))
    .min(1, "At least one task ID is required"),
});
