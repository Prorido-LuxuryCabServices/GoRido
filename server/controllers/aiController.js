import { handleChatMessage } from "../services/geminiService.js";

export const chatWithAi = async (req, res) => {
  try {
    const { message, history } = req.body;

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "A non-empty message is required."
      });
    }

    const result = await handleChatMessage(Array.isArray(history) ? history : [], message.trim());

    return res.json({
      success: true,
      text: result.text,
      recommendedCars: result.recommendedCars || []
    });
  } catch (error) {
    console.error("AI Controller Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error occurred while processing AI chat.",
      error: error.message
    });
  }
};
