import { Request, Response } from 'express';

export const handleContactForm = (req: Request, res: Response) => {
    const { name, email, subject, message } = req.body;
    
    // In a real app, you would save to database here
    console.log(`[BACKEND] Contact form submission:`, { name, email, subject, message });
    
    res.status(200).json({
        success: true,
        message: "Thank you for reaching out, Assefa will get back to you soon!"
    });
};
