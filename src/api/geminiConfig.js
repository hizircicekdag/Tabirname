import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("AIzaSyD2U9uW0UbDZZmWBHggngWXFAplTWUxkrA");
export const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });