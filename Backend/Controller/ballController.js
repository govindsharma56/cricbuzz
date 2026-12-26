import Ball from "../Model/BallModel.js";
import {bowl} from './simulator.js'
export const getMatches=async(req,res)=>{
            return res.status(200).json({
    matches: [{ id: "demo", title: "Mumbai vs Delhi", status: "live" }],
  });
}

export const getBalls = async (req, res) => {
  try {
    if (req.params.id !== "demo") {
      return res.status(404).json({ message: "Match not found" });
    }
    const since = Number(req.query.since) || 0;
    const balls = await Ball.find({ matchId: "demo", seq: { $gt: since } })
      .sort({ seq: 1 });
    res.status(200).json({ balls });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const adminSimulator=async(req,res)=>{
      try {
           if (req.params.id !== 'demo') {
    return res.status(404).json({ message: 'Match not found' });
  }
      await bowl();                       // ek ball: banao, save, broadcast
    res.json({ message: 'Ball bowled' });
      } catch (error) {
           res.status(500).json({ message: error.message });
      }
}