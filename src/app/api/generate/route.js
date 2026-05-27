import { NextResponse } from "next/server";

export async function POST(req) {
    try {
        const body = await req.json();
        const { role, difficulty, level, noOfQuest } = body;

        const ai_prompt = `you are a recruiter recruiting for an ${level}-level ${role} role. I want you to generate ${noOfQuest} questions to evaluate the candidate for the specified posistion. Keep the difficulty level ${difficulty}. 
  The generated answer should be in the following format: 
  [
    "What is debouncing and where would you use it?",
    "Explain event bubbling in JavaScript."
      ]
    Return ONLY the array. No intro text, markdown, explanation, or code blocks.

      Make sure you provide the questions all in the limit of the provided role, level and difficulty.

      There are some Restrictions:
      1. Accept the role if and only if they are related to IT sector AND If role is not related to IT, return exactly: INVALID_ROLE.
      2. Intern means much less or no-experience candidate; junior level means upto 8 years experience; senior-level means more than 8 years experience;
  `

        const aiResponse = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
                // 'HTTP-Referer': '<YOUR_SITE_URL>', // Optional. Site URL for rankings on openrouter.ai.
                // 'X-OpenRouter-Title': '<YOUR_SITE_NAME>', // Optional. Site title for rankings on openrouter.ai.
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: 'openai/gpt-4o-mini',
                messages: [
                    {
                        role: 'user',
                        content: ai_prompt,
                    },
                ],
            }),
        });

        const data = await aiResponse.json();

        const aiText = data.choices[0].message.content

        return NextResponse.json({
            result: aiText
        })


    } catch (error) {
        return NextResponse.json({
            error: "Somthing went wrong",
        },
            {
                status: 500
            })
    }
}
