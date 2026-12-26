import mongoose from 'mongoose'
const PredictionSchema=new mongoose.Schema({
    matchId: { type: String, required: true },
  userId:  { type: String, required: true },
  innings: { type: Number, required: true },
  over:    { type: Number, required: true },
  bucket:  { type: String, enum: ['0-5', '6-10', '11+'], required: true },
  points:  { type: Number, default: null }, 
},{timestamps:true})
PredictionSchema.index({ matchId: 1, userId: 1, innings: 1, over: 1 }, { unique: true });

let Prediction=mongoose.model('Prediction',PredictionSchema)

export default Prediction;