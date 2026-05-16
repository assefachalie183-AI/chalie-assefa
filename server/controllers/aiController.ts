import { Request, Response } from 'express';
import { getGemini } from '../gemini.js';

export const askAssistant = async (req: Request, res: Response) => {
    const { prompt } = req.body;
    
    if (!prompt) {
        return res.status(400).json({ error: "Prompt is required" });
    }

    try {
        const ai = getGemini();
        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: `You are an AI assistant for Assefa Chalie's portfolio website. 
            Assefa is an IT student passionate about Web Dev, AI, ML, and Cloud Computing from Ethiopia.
            Answer the following query about Assefa or technology in a professional, concise, and futuristic tone.
            
            Current query: ${prompt}`,
        });

        res.status(200).json({
            success: true,
            answer: response.text
        });
    } catch (error) {
        console.error("AI Error:", error);
        res.status(500).json({ 
            success: false, 
            error: "I'm having trouble thinking right now. Please try again later." 
        });
    }
};
