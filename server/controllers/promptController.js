import Prompt from "../models/Prompt.js";

// GET all prompts
export const getAllPrompts = async (req, res) => {
  try {
    const prompts = await Prompt.find().sort({ createdAt: -1 });

    res.status(200).json(prompts);
  } catch (error) {
    console.error("GET ALL PROMPTS ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET single prompt
export const getPromptById = async (req, res) => {
  try {
    const prompt = await Prompt.findById(req.params.id);

    if (!prompt) {
      return res.status(404).json({
        success: false,
        message: "Prompt not found",
      });
    }

    res.status(200).json(prompt);
  } catch (error) {
    console.error("GET PROMPT ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// CREATE prompt
export const createPrompt = async (req, res) => {
  try {
    console.log("Incoming Request Body:");
    console.log(req.body);

    const prompt = await Prompt.create(req.body);

    res.status(201).json(prompt);
  } catch (error) {
    console.error("CREATE PROMPT ERROR:");
    console.error(error);

    res.status(400).json({
      success: false,
      message: error.message,
      errors: error.errors || null,
    });
  }
};

// UPDATE prompt
export const updatePrompt = async (req, res) => {
  try {
    const prompt = await Prompt.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!prompt) {
      return res.status(404).json({
        success: false,
        message: "Prompt not found",
      });
    }

    res.status(200).json(prompt);
  } catch (error) {
    console.error("UPDATE PROMPT ERROR:");
    console.error(error);

    res.status(400).json({
      success: false,
      message: error.message,
      errors: error.errors || null,
    });
  }
};

// DELETE prompt
export const deletePrompt = async (req, res) => {
  try {
    const prompt = await Prompt.findByIdAndDelete(req.params.id);

    if (!prompt) {
      return res.status(404).json({
        success: false,
        message: "Prompt not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Prompt deleted successfully",
    });
  } catch (error) {
    console.error("DELETE PROMPT ERROR:");
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};