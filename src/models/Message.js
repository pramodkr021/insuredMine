import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  message: String,
  scheduledAt: Date,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model('Message', messageSchema);