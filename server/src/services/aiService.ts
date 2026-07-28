import { generateObject } from 'ai';
import { openai } from '@ai-sdk/openai';
import { google } from '@ai-sdk/google'; // Imported so you can easily swap!
import { z } from 'zod';

export const generateQuestionsWithAI = async (jobTitle: string, jobSkills: string[], type: string) => {
  try {
    const { object } = await generateObject({


      model: openai('gpt-4o-mini'),

      system: "You are a technical HR assessor.",
      prompt: `Generate a ${type} assessment for a ${jobTitle} role requiring: ${jobSkills.join(', ')}.`,


      schema: z.object({
        questions: z.array(z.object({
          prompt: z.string(),
          options: z.array(z.string()).optional(),
          correctAnswer: z.string(),
          difficulty: z.enum(["Easy", "Medium", "Hard"])
        }))
      })
    });

    return object.questions;

  } catch (error) {
    console.warn("⚠️ AI API failed or key missing. Using teammate's fallback mock data.");


    return [
      {
        prompt: "What is the primary purpose of React?",
        options: ["Database Management", "UI Rendering", "Server Routing", "OS Kernel"],
        correctAnswer: "UI Rendering",
        difficulty: "Easy"
      }
    ];
  }
};