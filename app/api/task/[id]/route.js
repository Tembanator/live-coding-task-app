import connectDB from "@/app/db/connect";
import Task from "@/app/models/Task";

export const PATCH = async (request, { params }) => {
  try {
    await connectDB();
    const updatedTask = await Task.findByIdAndUpdate(params.id, {
      completed: !completed,
    });
    return new Response(JSON.stringify(updatedTask), { status: 201 });
  } catch (error) {
    return new Response("Failed to update task", { status: 500 });
  }
};

export const DELETE = async (request, { params }) => {
  try {
    const { id } = await params;
    console.log(id);
    await connectDB();
    // console.log("deleting.....g", params.id);
    const deletedTask = await Task.findByIdAndDelete(id);
    if (!deletedTask) {
      return new Response("Task not found", { status: 404 });
    }
    return new Response(JSON.stringify(deletedTask), { status: 200 });
  } catch (error) {
    console.log(error);
    return new Response("Failed to delete task", { status: 500 });
  }
};
