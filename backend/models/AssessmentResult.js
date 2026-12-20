import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  topic: { type: String, default: 'Mixed Skills' },
  score: Number,
  total: Number,
  answers: [{ questionId: String, selected: Number, correct: Number, explanation: String }]
}, { timestamps: true });
export default mongoose.model('AssessmentResult', schema);
