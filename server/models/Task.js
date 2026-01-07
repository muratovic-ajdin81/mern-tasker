import mongoose from "mongoose";
const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    minlength: 3
  },
  completed: {
    type: Boolean,
    default: false
  }
});
export default mongoose.model("Task", taskSchema);