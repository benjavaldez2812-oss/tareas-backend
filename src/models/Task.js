import mongoose from 'mongoose';
const schema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    status: { type: String, enum: ['pending', 'in_progress', 'done'], default: 'pending' },
    dueDate: { type: Date, default: null },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', default: null },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  },
  { timestamps: true }
);
export default mongoose.model('Task', schema);
