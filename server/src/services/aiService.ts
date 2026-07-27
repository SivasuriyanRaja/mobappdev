import OpenAI from 'openai';

// This automatically uses the OPENAI_API_KEY from your .env file
const openai = new OpenAI(); 

export const generateQuestionsWithAI = async (jobTitle: string, jobSkills: string[], type: string) => {
  const prompt = `
    Generate a ${type} assessment for a ${jobTitle} role.
    The candidate must have the following skills: ${jobSkills.join(', ')}.

    Output ONLY a valid JSON object with a single key 'questions' containing an array of 3 questions.
    Each question object MUST have:
    - "prompt": The text of the question.
    - "options": An array of 4 strings (if type is MCQ).
    - "correctAnswer": The correct option.
    - "difficulty": "Easy", "Medium", or "Hard".
  `;

  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini", // Fast and cheap for testing
    response_format: { type: "json_object" }, // CRITICAL: Enforces strict JSON
    messages: [
      { role: "system", content: "You are a technical HR assessor outputting strict JSON." },
      { role: "user", content: prompt }
    ]
  });

  const responseContent = completion.choices[0].message.content;
  
  if (!responseContent) throw new Error("AI returned empty response");
  
  const parsedData = JSON.parse(responseContent);
  return parsedData.questions; 
};