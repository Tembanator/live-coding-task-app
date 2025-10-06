import Task from "@/app/models/Task";
import connectDB from "@/app/db/connect";

export const GET = async () => {
  try {
    await connectDB();
    const tasks = await Task.find();
    if (!tasks) {
      return new Response("No tasks found", { status: 404 });
    }
    return new Response(JSON.stringify(tasks), { status: 200 });
  } catch (error) {
    return new Response("Failed to fetch tasks", { status: 500 });
  }
};
export const POST = async (request) => {
  try {
    await connectDB();
    const { title, description } = await request.json();
    if (!description) {
      return new Response("Description is required", { status: 400 });
    }
    const newTask = new Task({ title, description });
    const savedTask = await newTask.save();
    return new Response(JSON.stringify(savedTask), { status: 201 });
  } catch (error) {
    return new Response("Failed to create task", { status: 500 });
  }
};
export const PATCH = async (request) => {
  try {
    await connectDB();
    const { completed } = await request.json();
    const updatedTask = await Task.findByIdAndUpdate(id, {
      completed,
    });
    return new Response(JSON.stringify(updatedTask), { status: 201 });
  } catch (error) {
    return new Response("Failed to update task", { status: 500 });
  }
};
