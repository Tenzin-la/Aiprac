// import OpenAI from "openai";

// const openai = new OpenAI({
//     apiKey: process.env.OPENAI_API_KEY,
// });


// export async function POST(request: Request) {
//     try {
//         const { message } = await request.json();

//         const completion = openai.chat.completions.create({
//             model: "gpt-4o",
//             messages: [
//                 {
//                     role: "user",
//                     content: message,
//                 },
//             ],
//         });

//         return Response.json({
//             response: (await completion).choices[0].message.content,
//         });

//     } catch (error) {
//         console.error("OpenAI API error:", error);
//         return Response.json({
//             error: "An error occurred while processing your request.",
//         }, { status: 500 });
//     }
// }


import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
dotenv.config();

export async function POST(request: Request) {

  const geminiApiKey = process.env.GEMINI_API_KEY;
  if (!geminiApiKey) {
    throw new Error("GEMINI_API_KEY environment variable is not set.");
  }

  try {
    const { message } = await request.json();

    const genAI = new GoogleGenerativeAI(geminiApiKey);

    // pick the model
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // call the model
    const result = await model.generateContent(message);
    const text = result.response.text(); // Get the text content

    return Response.json({
      response: text
    });

  } catch (error) {
    console.error("Gemini API error:", error);
    return Response.json({
      error: "An error occurred while processing your request.",
    }, { status: 500 });
  }

}





