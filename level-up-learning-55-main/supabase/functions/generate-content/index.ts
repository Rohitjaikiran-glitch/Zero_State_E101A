import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface ContentRequest {
  type: 'quiz' | 'study_material';
  topic: string;
  level?: 'beginner' | 'intermediate' | 'advanced';
  quizType?: 'pre' | 'post';
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { type, topic, level, quizType } = await req.json() as ContentRequest;
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    let systemPrompt = '';
    let userPrompt = '';

    if (type === 'quiz') {
      systemPrompt = `You are an expert educational assessment creator. Generate quizzes that accurately assess knowledge levels. Always respond with valid JSON only, no markdown.`;
      
      if (quizType === 'pre') {
        userPrompt = `Create a pre-assessment quiz for the topic: "${topic}".

Generate exactly 10 multiple choice questions that span all difficulty levels (beginner, intermediate, advanced) to determine the user's current knowledge level.

Questions 1-3: Beginner level (basic concepts, definitions)
Questions 4-6: Intermediate level (application, relationships between concepts)
Questions 7-10: Advanced level (analysis, complex problem-solving)

Return a JSON object with this exact structure:
{
  "questions": [
    {
      "id": 1,
      "question": "question text",
      "options": ["A) option1", "B) option2", "C) option3", "D) option4"],
      "correctAnswer": 0,
      "difficulty": "beginner",
      "explanation": "brief explanation of why this is correct"
    }
  ]
}`;
      } else {
        userPrompt = `Create a post-assessment quiz for the topic: "${topic}" at ${level} level.

Generate exactly 10 multiple choice questions that test mastery at the ${level} level.
The questions should verify the user has learned the material and is ready to advance.

Return a JSON object with this exact structure:
{
  "questions": [
    {
      "id": 1,
      "question": "question text",
      "options": ["A) option1", "B) option2", "C) option3", "D) option4"],
      "correctAnswer": 0,
      "difficulty": "${level}",
      "explanation": "brief explanation of why this is correct"
    }
  ]
}`;
      }
    } else if (type === 'study_material') {
      systemPrompt = `You are an expert educator creating comprehensive study materials. Use real-world knowledge from the internet. Always respond with valid JSON only, no markdown.`;
      
      userPrompt = `Create comprehensive study material for the topic: "${topic}" at ${level} level.

Include:
1. A detailed explanation (3-4 paragraphs appropriate for ${level} level)
2. 5-7 key points to remember
3. A practical example if applicable
4. 8 flashcards (question/answer pairs)
5. A mindmap structure (main concept with 4-6 branches, each with 2-3 sub-points)
6. A flowchart showing the learning/process steps (6-8 steps)
7. A cheat sheet with quick reference information

Return a JSON object with this exact structure:
{
  "explanation": "detailed explanation text",
  "keyPoints": ["point1", "point2", ...],
  "example": {
    "title": "Example Title",
    "content": "Example description and application"
  },
  "flashcards": [
    {"front": "question", "back": "answer"}
  ],
  "mindmap": {
    "center": "Main Topic",
    "branches": [
      {
        "name": "Branch 1",
        "children": ["sub-point 1", "sub-point 2"]
      }
    ]
  },
  "flowchart": [
    {"step": 1, "title": "Step Title", "description": "Step description"}
  ],
  "cheatSheet": {
    "title": "Quick Reference",
    "sections": [
      {
        "heading": "Section Heading",
        "items": ["item1", "item2"]
      }
    ]
  }
}`;
    }

    console.log(`Generating ${type} for topic: ${topic}, level: ${level}`);

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Usage limit reached. Please add credits to continue." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      throw new Error(`AI gateway error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      throw new Error("No content received from AI");
    }

    // Parse the JSON response
    let parsedContent;
    try {
      // Remove markdown code blocks if present
      const cleanedContent = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      parsedContent = JSON.parse(cleanedContent);
    } catch (parseError) {
      console.error("Failed to parse AI response:", content);
      throw new Error("Failed to parse AI response");
    }

    console.log(`Successfully generated ${type} content`);

    return new Response(JSON.stringify(parsedContent), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  } catch (error) {
    console.error("Error in generate-content:", error);
    return new Response(JSON.stringify({ 
      error: error instanceof Error ? error.message : "Unknown error occurred" 
    }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
