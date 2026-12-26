import mongoose from 'mongoose';
const BallSchema = new mongoose.Schema({
  matchId:    { type: String, required: true, default: "demo" },
  seq:        { type: Number, required: true },
  innings:    { type: Number, required: true },   // small i
  over:       { type: Number, required: true },   // small o
  ball:       { type: Number, required: true },
  batsman:    { type: String, required: true },
  bowler:     { type: String, required: true },
  runs:       { type: Number, default: 0 },
  extra:      { type: String, enum: ["wide", "noball", null], default: null },
  wicket:     { type: Boolean, default: false },  // is ball par out?
  wickets:    { type: Number, default: 0 },       // total out (nayi field)
  score:      { type: Number, required: true },
  legalBalls: { type: Number, default: 0 },
  commentary: { type: String, default: "" },
}, { timestamps: true });

BallSchema.index({ matchId: 1, seq: 1 }, { unique: true });

const Ball = mongoose.model('Ball', BallSchema);
export default Ball;