import { GoogleGenAI } from "@google/genai";
import { Tool, ThemeConfig } from '../types';

let client: GoogleGenAI | null = null;
let customApiKey: string = '';
let currentModel: string = 'gemini-2.5-flash';

// Initialize or update the client
const getClient = () => {
  const keyToUse = customApiKey || process.env.API_KEY || '';
  
  // Always create a new client if the key might have changed, 
  // or simple singleton logic if we assume synchronous updates.
  // For safety with dynamic keys, we'll instantiate if key changes or client is null.
  if (!client) {
     client = new GoogleGenAI({ apiKey: keyToUse });
  }
  return client;
};

// Update configuration dynamically
export const configureGenAI = (apiKey: string, model: string) => {
  customApiKey = apiKey;
  currentModel = model;
  // Reset client to force recreation with new key on next call
  client = null;
};

// Validate the API connection
export const validateApiConnection = async (apiKey: string, model: string): Promise<boolean> => {
  try {
    const ai = new GoogleGenAI({ apiKey });
    // Lightweight check: Generate a single token response or similar
    const response = await ai.models.generateContent({
      model: model,
      contents: 'Test connection',
      config: {
        maxOutputTokens: 1
      }
    });
    return !!response.text;
  } catch (error) {
    console.error("API Validation Failed:", error);
    return false;
  }
};

export const getToolRecommendations = async (
  query: string, 
  availableTools: Tool[]
): Promise<string> => {
  const ai = getClient();
  
  // Create a simplified list of tools for context to save tokens and focus the model
  const toolsContext = availableTools.map(t => 
    `- ${t.name} (Category: ${t.category}, Pricing: ${t.pricing}): ${t.description}`
  ).join('\n');

  const systemInstruction = `
    You are an expert AI software consultant for a directory website called "AI-Bot Directory".
    Your goal is to help users find the best AI tools for their needs based on the following list of available tools.
    
    Here is the list of tools in our directory:
    ${toolsContext}

    Instructions:
    1. If the user asks for a recommendation, prioritize tools from the list above.
    2. If the user's request cannot be met by the tools in the list, use your general knowledge to recommend other popular tools, but mention they might not be in the directory.
    3. Keep responses concise, friendly, and helpful.
    4. Format key tool names in bold (e.g., **Tool Name**).
    5. If the query is unrelated to AI tools, politely steer the conversation back to AI tools.
  `;

  try {
    const response = await ai.models.generateContent({
      model: currentModel,
      contents: query,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    return response.text || "I'm sorry, I couldn't generate a recommendation at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "系统提示：API 连接失败或额度已用尽，请在顶部控制台检查您的 API Key 设置。";
  }
};

export const generateThemeConfig = async (prompt: string): Promise<Partial<ThemeConfig> | null> => {
  const ai = getClient();
  
  const systemInstruction = `
    You are an expert UI/UX designer capable of generating CSS themes based on abstract descriptions.
    The user will provide a theme description (e.g., "Cyberpunk", "Forest", "Minimalist").
    You must return a strictly valid JSON object representing the theme configuration.
    
    The JSON structure must be:
    {
      "primaryColor": "hex string (accent color)",
      "secondaryColor": "hex string (secondary accent)",
      "bgColor": "hex string (page background)",
      "customTextColor": "hex string (text color, ensure contrast)",
      "customBorderRadius": number (integer, 0-30),
      "cssParams": {
        "background": "valid css background property value (e.g. linear-gradient or color)",
        "--card-bg": "rgba color for card background (e.g. rgba(255,255,255,0.8))",
        "--shadow-color": "rgba color for shadows",
        "--border-color": "hex color"
      }
    }
    
    Do not include markdown formatting (like \`\`\`json). Return ONLY the raw JSON string.
  `;

  try {
    const response = await ai.models.generateContent({
      model: currentModel,
      contents: `Create a UI theme for: "${prompt}"`,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.8,
      }
    });

    const text = response.text || '';
    // Clean up potential markdown code blocks if the model adds them despite instructions
    const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("Theme Generation Error:", error);
    return null;
  }
};

export const analyzeMedia = async (
    prompt: string, 
    base64Data: string, 
    mimeType: string
): Promise<string> => {
    const ai = getClient();
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash', // Flash model is better for multimodal
            contents: {
                parts: [
                    {
                        inlineData: {
                            mimeType: mimeType,
                            data: base64Data
                        }
                    },
                    { text: prompt }
                ]
            }
        });
        return response.text || "分析失败，未能生成内容。";
    } catch (error) {
        console.error("Media Analysis Error:", error);
        return "API 错误：无法分析媒体内容。请检查文件大小（建议 < 10MB）或 API Key 设置。";
    }
};

export const polishText = async (text: string): Promise<string> => {
    const ai = getClient();
    const systemInstruction = `
      你是一名顶尖的提示词(Prompt)润色大师，精通 Stable Diffusion、Midjourney 和 Runway 等 AI 工具的提示词工程。
      
      你的任务是：
      1. 优化用户提供的提示词，使其更加精准、专业，能生成更高质量的图像或视频。
      2. 补充缺失的细节（如光影、材质、艺术风格、镜头语言）。
      3. 修正语法错误，提升表达的流畅度和逻辑性。
      4. 保持原意不变，但极大地提升描述的丰富度。
      5. 直接输出润色后的内容，不要包含任何解释性的话语。
    `;

    try {
        const response = await ai.models.generateContent({
            model: currentModel,
            contents: `请帮我润色以下提示词：\n\n${text}`,
            config: {
                systemInstruction: systemInstruction,
                temperature: 0.7,
            }
        });
        return response.text || text;
    } catch (error) {
        console.error("Polish Text Error:", error);
        return text;
    }
};