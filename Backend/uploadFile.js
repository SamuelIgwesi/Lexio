import dotenv from "dotenv";
dotenv.config();
import { createPartFromUri, GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export default async function UploadFile(userMessage) {
  // console.log("User message received:", userMessage);

  // Upload file
  const file = await ai.files.upload({
    file: "./assets/Nigerian Constitution.pdf",
    config: {
      displayName: "Nigerian Constitution.pdf",
    },
  });

  // Wait for processing to finish
  let getFile = await ai.files.get({ name: file.name });
  while (getFile.state === "PROCESSING") {
    console.log(`File status: ${getFile.state}, retrying in 5s...`);

    await new Promise((resolve) => setTimeout(resolve, 5000));
    getFile = await ai.files.get({ name: file.name });
  }

  if (getFile.state === "FAILED") {
    throw new Error("File processing failed.");
  }

  const content = [
    `You are a law educator. Answer the following questions in simple language using references from the attached Nigerian Constitution PDF:
    ${userMessage}
    `,
  ];

  if (getFile.uri && getFile.mimeType) {
    const fileContent = createPartFromUri(getFile.uri, getFile.mimeType);
    content.push(fileContent);
  }

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: content,
    config: {
      systemInstruction:
        "Respond with clear, simple answers. No introductions, no greetings, no asterisks or markdown symbols, no long explanations unless required.",
    },
  });
  return response.text;
}
UploadFile();
