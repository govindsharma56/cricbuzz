import Prediction from "../Model/Prediction.js"
import Ball from '../Model/BallModel.js'
import User from '../Model/UserModel.js'
export const prediction = async (req, res) => {
    try {
        const matchId = req.params.id;

        if (matchId !== 'demo') {
            return res.status(404).json({
                message: 'Match not found'
            });
        }

        const { innings, over, bucket } = req.body;

        // Validation
        if (
            !Number.isInteger(innings) ||
            innings < 1 ||
            !Number.isInteger(over) ||
            over < 1 ||
            over > 20 ||
            !['0-5', '6-10', '11+'].includes(bucket)
        ) {
            return res.status(400).json({
                message: 'Invalid innings, over or bucket'
            });
        }

        const last = await Ball.findOne({ matchId }).sort({ seq: -1 });

        const curInnings = last?.innings ?? 1;
        const curOver = last?.over ?? 0;

        const inningsOver = last &&
            (last.wickets >= 10 || last.legalBalls >= 120);

        // Check next over
        const laterOver =
            !inningsOver &&
            innings === curInnings &&
            over > curOver;

        const nextInnings =
            inningsOver &&
            innings === curInnings + 1 &&
            over === 1;

        if (!laterOver && !nextInnings) {
            return res.status(409).json({
                message: 'This over is locked'
            });
        }

        // Save prediction
        const newPrediction = await Prediction.create({
            matchId,
            userId: req.user.id,
            innings,
            over,
            bucket
        });

        return res.status(201).json({
            message: 'Prediction saved successfully',
            prediction: newPrediction
        });

    } catch (error) {

        // Duplicate prediction
        if (error.code === 11000) {
            return res.status(409).json({
                message: 'You have already predicted this over'
            });
        }

        console.log('PREDICTION ERROR:', error);

        return res.status(500).json({
            message: 'Something went wrong'
        });
    }
};
export const getPrediction=async(req,res)=>{
        try {
               let data=await User.find().select('name points').sort({points:-1});
                  return res.status(200).json({message:data})
        } catch (error) {
                return res.status(500).json({message:error.message})
        }
}