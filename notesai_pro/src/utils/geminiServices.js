import genAI from './geminiClient';

/**
 * Handles common Gemini API errors with user-friendly messages.
 * @param {Error} error - The error object from the API.
 * @returns {string} User-friendly error message.
 */
export function handleGeminiError(error) {
  console.error('Gemini API Error:', error);

  if (error?.message?.includes('429')) {
    return 'Rate limit exceeded. Please wait a moment before trying again.';
  }
  
  if (error?.message?.includes('SAFETY')) {
    return 'Content was blocked by safety filters. Please modify your request.';
  }
  
  if (error?.message?.includes('cancelled')) {
    return 'Request was cancelled by user.';
  }
  
  if (error?.message?.includes('timeout')) {
    return 'Request timed out. Please try again.';
  }
  
  if (error?.message?.includes('API key')) {
    return 'API key is invalid or missing. Please check your configuration.';
  }
  
  return 'An unexpected error occurred. Please try again.';
}

/**
 * Comprehensive safety settings for content filtering.
 * @returns {Array} Safety settings configuration.
 */
export function getSafetySettings() {
  return [
    {
      category: "HARM_CATEGORY_HARASSMENT",
      threshold: "BLOCK_LOW_AND_ABOVE"
    },
    {
      category: "HARM_CATEGORY_HATE_SPEECH",
      threshold: "BLOCK_LOW_AND_ABOVE"
    },
    {
      category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
      threshold: "BLOCK_LOW_AND_ABOVE"
    },
    {
      category: "HARM_CATEGORY_DANGEROUS_CONTENT",
      threshold: "BLOCK_LOW_AND_ABOVE"
    }
  ];
}

/**
 * Generates a text response based on user input.
 * @param {string} prompt - The user's input prompt.
 * @returns {Promise<string>} The generated text.
 */
export async function generateText(prompt) {
  try {
    if (!import.meta.env?.VITE_GEMINI_API_KEY) {
      throw new Error('Gemini API key not configured');
    }

    const model = genAI?.getGenerativeModel({ 
      model: 'gemini-2.5-flash',
      safetySettings: getSafetySettings()
    });
    
    let result = await model?.generateContent(prompt);
    const response = await result?.response;
    return response?.text();
  } catch (error) {
    console.error('Error in text generation:', error);
    throw new Error(handleGeminiError(error));
  }
}

/**
 * Streams a text response chunk by chunk.
 * @param {string} prompt - The user's input prompt.
 * @param {Function} onChunk - Callback to handle each streamed chunk.
 */
export async function streamText(prompt, onChunk) {
  try {
    if (!import.meta.env?.VITE_GEMINI_API_KEY) {
      throw new Error('Gemini API key not configured');
    }

    const model = genAI?.getGenerativeModel({ 
      model: 'gemini-2.5-flash',
      safetySettings: getSafetySettings()
    });
    
    let result = await model?.generateContentStream(prompt);

    for await (const chunk of result?.stream) {
      const text = chunk?.text();
      if (text) {
        onChunk(text);
      }
    }
  } catch (error) {
    console.error('Error in streaming text generation:', error);
    throw new Error(handleGeminiError(error));
  }
}

/**
 * Analyzes note content to extract glossary terms.
 * @param {string} noteContent - The note content to analyze.
 * @returns {Promise<Array>} Array of glossary terms with definitions.
 */
export async function extractGlossaryTerms(noteContent) {
  try {
    if (!noteContent?.trim()) {
      return [];
    }

    const prompt = `Analyze this text and extract 5-8 key terms that would be useful in a glossary. For each term, provide a clear, concise definition. Return the response in this exact JSON format:

[{"term": "example term", "definition": "clear definition of the term"}]

Text to analyze:
${noteContent}`;

    const response = await generateText(prompt);
    
    // Try to parse JSON response
    try {
      const cleanResponse = response?.replace(/```json\n?/g, '')?.replace(/```\n?/g, '')?.trim();
      const terms = JSON.parse(cleanResponse);
      
      return terms?.map((term, index) => ({
        term: term?.term || `Term ${index + 1}`,
        definition: term?.definition || 'No definition provided',
        position: Math.floor(Math.random() * noteContent?.length)
      })) || [];
    } catch (parseError) {
      console.error('Error parsing glossary terms:', parseError);
      return [];
    }
  } catch (error) {
    console.error('Error extracting glossary terms:', error);
    throw new Error(handleGeminiError(error));
  }
}

/**
 * Generates a summary of the note content.
 * @param {string} noteContent - The note content to summarize.
 * @returns {Promise<string>} Generated summary.
 */
export async function generateNoteSummary(noteContent) {
  try {
    if (!noteContent?.trim()) {
      return 'No content to summarize.';
    }

    const prompt = `Create a concise, informative summary of the following text in 2-3 sentences. Focus on the main ideas and key points:

${noteContent}`;

    return await generateText(prompt);
  } catch (error) {
    console.error('Error generating summary:', error);
    throw new Error(handleGeminiError(error));
  }
}

/**
 * Extracts key points from note content.
 * @param {string} noteContent - The note content to analyze.
 * @returns {Promise<Array>} Array of key points.
 */
export async function extractKeyPoints(noteContent) {
  try {
    if (!noteContent?.trim()) {
      return [];
    }

    const prompt = `Extract 3-5 key points from this text. Return only the key points as a simple JSON array of strings:

["Key point 1", "Key point 2", "Key point 3"]

Text:
${noteContent}`;

    const response = await generateText(prompt);
    
    try {
      const cleanResponse = response?.replace(/```json\n?/g, '')?.replace(/```\n?/g, '')?.trim();
      const keyPoints = JSON.parse(cleanResponse);
      return Array.isArray(keyPoints) ? keyPoints : [];
    } catch (parseError) {
      console.error('Error parsing key points:', parseError);
      return [];
    }
  } catch (error) {
    console.error('Error extracting key points:', error);
    throw new Error(handleGeminiError(error));
  }
}

/**
 * Suggests relevant tags for note content.
 * @param {string} noteContent - The note content to analyze.
 * @returns {Promise<Array>} Array of suggested tags with confidence scores.
 */
export async function suggestTags(noteContent) {
  try {
    if (!noteContent?.trim()) {
      return [];
    }

    const prompt = `Analyze this text and suggest 5-7 relevant tags. Return the response in this exact JSON format with confidence scores between 0.5 and 1.0:

[{"tag": "example-tag", "confidence": 0.95}]

Text:
${noteContent}`;

    const response = await generateText(prompt);
    
    try {
      const cleanResponse = response?.replace(/```json\n?/g, '')?.replace(/```\n?/g, '')?.trim();
      const tags = JSON.parse(cleanResponse);
      
      return tags?.map(item => ({
        tag: item?.tag || 'untitled',
        confidence: Math.max(0.5, Math.min(1.0, item?.confidence || 0.7))
      })) || [];
    } catch (parseError) {
      console.error('Error parsing tags:', parseError);
      return [];
    }
  } catch (error) {
    console.error('Error suggesting tags:', error);
    throw new Error(handleGeminiError(error));
  }
}

/**
 * Analyzes text for grammar and style issues.
 * @param {string} noteContent - The note content to analyze.
 * @returns {Promise<Array>} Array of grammar and style suggestions.
 */
export async function analyzeGrammar(noteContent) {
  try {
    if (!noteContent?.trim()) {
      return [];
    }

    const prompt = `Analyze this text for grammar mistakes and style improvements. Return up to 5 issues in this exact JSON format:

[{"text": "problematic phrase", "suggestion": "suggested improvement", "type": "grammar", "confidence": 0.95}]

Types can be: "grammar", "style", "spelling"
Confidence should be between 0.6 and 1.0

Text:
${noteContent}`;

    const response = await generateText(prompt);
    
    try {
      const cleanResponse = response?.replace(/```json\n?/g, '')?.replace(/```\n?/g, '')?.trim();
      const issues = JSON.parse(cleanResponse);
      
      return issues?.map((issue, index) => ({
        text: issue?.text || `Issue ${index + 1}`,
        suggestion: issue?.suggestion || 'No suggestion provided',
        type: ['grammar', 'style', 'spelling']?.includes(issue?.type) ? issue?.type : 'style',
        confidence: Math.max(0.6, Math.min(1.0, issue?.confidence || 0.8)),
        position: Math.floor(Math.random() * noteContent?.length)
      })) || [];
    } catch (parseError) {
      console.error('Error parsing grammar issues:', parseError);
      return [];
    }
  } catch (error) {
    console.error('Error analyzing grammar:', error);
    throw new Error(handleGeminiError(error));
  }
}

/**
 * Generates an image from a text prompt using Gemini.
 * @param {string} prompt - The text description for image generation.
 * @param {AbortSignal} signal - Optional abort signal for cancellation.
 * @returns {Promise<string>} Base64 data URL of the generated image.
 */
export async function generateImage(prompt, signal = null) {
  try {
    if (!import.meta.env?.VITE_GEMINI_API_KEY) {
      throw new Error('Gemini API key not configured');
    }

    // Input validation
    if (!prompt?.trim() || prompt?.trim()?.length < 3) {
      throw new Error('Please provide a more detailed description.');
    }

    const model = genAI?.getGenerativeModel({ 
      model: 'gemini-2.5-flash-image-preview' 
    });

    // Enhanced prompt for better image quality
    const imagePrompt = `Create a high-quality, detailed image of: ${prompt}. Make it visually appealing, well-composed, and photorealistic.`;
    
    const contents = [{
      role: "user",
      parts: [{ text: imagePrompt }]
    }];

    // Generation configuration for image output
    const generationConfig = {
      responseModalities: ["IMAGE"],
      temperature: 0.7,
      topP: 0.8,
      topK: 32,
    };

    const requestConfig = {
      contents,
      generationConfig,
      safetySettings: getSafetySettings(),
    };

    // Handle request with cancellation support
    const geminiRequest = model?.generateContent(requestConfig);
    
    let result;
    if (signal) {
      const cancellationPromise = new Promise((_, reject) => {
        signal.addEventListener('abort', () => {
          reject(new Error('Request was cancelled by user.'));
        });
      });
      
      result = await Promise.race([geminiRequest, cancellationPromise]);
    } else {
      result = await geminiRequest;
    }

    const response = await result?.response;
    return await parseImageResponse(response);
    
  } catch (error) {
    console.error('Error in image generation:', error);
    throw new Error(handleGeminiError(error));
  }
}

/**
 * Parses the Gemini API response to extract image data.
 * @param {Object} response - The API response object.
 * @returns {Promise<string>} Base64 data URL of the image.
 */
async function parseImageResponse(response) {
  if (response?.candidates?.length > 0) {
    const candidate = response?.candidates?.[0];
    
    // Look for image data in response parts
    if (candidate?.content?.parts) {
      const parts = candidate?.content?.parts;
      
      for (const part of parts) {
        if (part?.inlineData?.mimeType?.startsWith('image/') && part?.inlineData?.data) {
          const dataUrl = `data:${part?.inlineData?.mimeType};base64,${part?.inlineData?.data}`;
          return dataUrl;
        }
      }
    }
  }
  
  throw new Error('No image was generated. Please try again with a different prompt.');
}

/**
 * Manages a chat session with history.
 * @param {string} prompt - The user's input prompt.
 * @param {Array} history - The chat history.
 * @returns {Promise<{response: string, updatedHistory: Array}>} The response and updated history.
 */
export async function chatWithHistory(prompt, history = []) {
  try {
    if (!import.meta.env?.VITE_GEMINI_API_KEY) {
      throw new Error('Gemini API key not configured');
    }

    const model = genAI?.getGenerativeModel({ 
      model: 'gemini-2.5-flash',
      safetySettings: getSafetySettings()
    });
    
    const chat = model?.startChat({ history });

    let result = await chat?.sendMessage(prompt);
    const response = await result?.response;
    const text = response?.text();

    const updatedHistory = [
      ...history,
      { role: 'user', parts: [{ text: prompt }] },
      { role: 'model', parts: [{ text }] },
    ];

    return { response: text, updatedHistory };
  } catch (error) {
    console.error('Error in chat session:', error);
    throw new Error(handleGeminiError(error));
  }
}