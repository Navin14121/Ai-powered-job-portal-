import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  kind: { type: String, enum: ['resume','code'], required: true },
  fileName: String,
  score: Number,
  inputPreview: String,
  result: { type: mongoose.Schema.Types.Mixed, required: true }
}, { timestamps: true });
export default mongoose.model('Report', schema);
