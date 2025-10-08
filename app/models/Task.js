import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  completed: {
    type: Boolean,
    default: false,
  },
});

// Create the Mongoose model from the schema
const Task = mongoose.models.Task || mongoose.model("Task", taskSchema);

export default Task;
