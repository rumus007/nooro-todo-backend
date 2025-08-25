import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { z } from "zod";

const prisma = new PrismaClient();
const router = Router();

const COLOR_ENUM = z.enum(["red","orange","yellow","green","blue","indigo","purple","pink","brown"]);

const CreateTaskSchema = z.object({
  title: z.string().min(1, "Title is required"),
  color: COLOR_ENUM.default("red"),
  completed: z.boolean().optional(),
});

const UpdateTaskSchema = z.object({
  title: z.string().min(1).optional(),
  color: COLOR_ENUM.optional(),
  completed: z.boolean().optional(),
});

// GET /tasks
router.get("/", async (_req, res, next) => {
  try {
    const tasks = await prisma.task.findMany({
      orderBy: { createdAt: "desc" },
    });
    res.json(tasks);
  } catch (err) {
    next(err);
  }
});

// POST /tasks
router.post("/", async (req, res, next) => {
  try {
    const parsed = CreateTaskSchema.parse(req.body);
    const newTask = await prisma.task.create({
      data: {
        title: parsed.title,
        color: parsed.color,
        completed: parsed.completed ?? false,
      },
    });
    res.status(201).json(newTask);
  } catch (err) {
    next(err);
  }
});

// PUT /tasks/:id
router.put("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) throw { status: 400, message: "Invalid id" };

    const parsed = UpdateTaskSchema.parse(req.body);
    const updated = await prisma.task.update({
      where: { id },
      data: parsed,
    });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

// DELETE /tasks/:id
router.delete("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) throw { status: 400, message: "Invalid id" };

    await prisma.task.delete({ where: { id } });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

export default router;
