import mongoose from 'mongoose';

const ChatSchema = new mongoose.Schema({
  matchId: { type: String, required: true },
  name:    { type: String, required: true },
  text:    { type: String, required: true },
}, { timestamps: true });

export default mongoose.model('Chat', ChatSchema);