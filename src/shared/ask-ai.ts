import axios from 'axios';

const API_ENDPOINT = 'https://api.openai/v1/chat/completions';

function parseGeminiResponse(response) {
  if (typeof response !== 'string') {
    console.error('Invalid response type:', typeof response, response);
    throw new Error('Response is not a string');
  }

  console.log('parseGeminiResponse input:', response.substring(0, 100) + '...');

  const cleanedResponse = response.trim();

  try {
    const parsed = JSON.parse(cleanedResponse);
    console.log('Successfully parsed as pure JSON');
    return JSON.stringify(parsed);
  } catch {
    console.log('Failed to parse as pure JSON, trying markdown patterns...');
  }

  const patterns = [
    /```json\s*\n\s*([\s\S]*?)\s*```/,
    /```json\s*([\s\S]*?)\s*```/,
    /```\s*\n\s*([\s\S]*?)\s*```/,
    /```\s*([\s\S]*?)\s*```/,
    /`json\s*\n\s*([\s\S]*?)\s*`/,
    /`json\s*([\s\S]*?)\s*`/,
    /`\s*\n\s*([\s\S]*?)\s*`/,
    /`\s*([\s\S]*?)\s*`/,
  ];

  for (let i = 0; i < patterns.length; i++) {
    const pattern = patterns[i];
    const match = cleanedResponse.match(pattern);
    if (match && match[1]) {
      console.log(`Pattern ${i} matched, extracted content:`, match[1].substring(0, 100) + '...');
      try {
        const extractedContent = match[1].trim();
        const parsed = JSON.parse(extractedContent);
        console.log(`Successfully parsed JSON from pattern ${i}`);
        return JSON.stringify(parsed);
      } catch (error) {
        console.log(`Failed to parse JSON from pattern ${i}:`, error.message);
        continue;
      }
    }
  }

  const jsonStart = cleanedResponse.indexOf('{');
  const jsonEnd = cleanedResponse.lastIndexOf('}');

  if (jsonStart !== -1 && jsonEnd !== -1 && jsonEnd > jsonStart) {
    try {
      const jsonContent = cleanedResponse.substring(jsonStart, jsonEnd + 1);
      const parsed = JSON.parse(jsonContent);
      return JSON.stringify(parsed);
    } catch {}
  }

  throw new Error('Failed to parse response as JSON or code block');
}

export const callExampleAI = async (
  question: string,
  model: string = 'gemini-2.5-pro',
  timeout: number = 120000,
  systemContent = 'example prompt',
) => {
  try {
    const response = await axios.post(
      API_ENDPOINT,
      {
        model,
        messages: [
          {
            role: 'system',
            content: systemContent,
          },
          {
            role: 'user',
            content: question,
          },
        ],
        max_tokens: 3000,
        temperature: 0.4,
      },
      {
        headers: {
          Authorization: `Bearer ${API_KEY_HYDRA}`,
          'Content-Type': 'application/json',
        },
        timeout: timeout,
      },
    );

    const data = response.data;
    console.log('Ответ:', data.choices[0].message.content);
    console.log(`Стоимость: ${data.usage.cost_request} руб.`);

    let res = null;

    try {
      res = parseGeminiResponse(data.choices[0].message.content);
    } catch (e) {
      console.error('Error parsing response:', e.message);
      console.error('Raw response:', data.choices[0].message.content);

      return data.choices[0].message.content;
    }

    return res;
  } catch (error) {
    if (error.code === 'ECONNABORTED') {
      console.error(`HydraAI API запрос превысил таймаут (${timeout / 1000} секунд)`);
      throw new Error(`HydraAI API request timeout (${timeout / 1000} seconds)`);
    }

    console.error('Ошибка вызова HydraAI API:', error.response?.data || error.message);
    throw error;
  }
};

/**
 * Отправка запроса к AI для генерации вопросов по вакансии и резюме
 * @param question — промпт (обычно содержит описание вакансии и резюме)
 * @param systemContent — системное сообщение, определяющее поведение модели
 * @returns content — string-ответ модели
 */
export const askAI = async (
  question: string,
  model: string = 'gemini-2-5-flash',
  timeout: number = 120000,
  systemContent = 'Example prompt',
): Promise<string> => {
  try {
    const response = await axios.post(
      `https://api.exampleai.com/api/v1/networks/${model}`,
      {
        is_sync: true,
        messages: [
          {
            role: 'system',
            content: systemContent,
          },
          {
            role: 'user',
            content: question,
          },
        ],
        max_tokens: 3000,
        temperature: 0.4,
      },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
        timeout: timeout,
      },
    );

    let res = null;

    try {
      res = parseGeminiResponse(response.data.response?.[0]?.message?.content);
    } catch (e) {
      console.error('Error in askAI parseGeminiResponse:', e.message);
      console.error('Raw content:', response.data.response?.[0]?.message?.content);
    }

    return res || '';
  } catch (error) {
    if (error.code === 'ECONNABORTED') {
      console.error(`OpenAI API запрос превысил таймаут (${timeout / 1000} секунд)`);
      throw new Error(`OpenAI API request timeout (${timeout / 1000} seconds)`);
    }

    console.error('Error communicating with OpenAI:', error.response?.data || error.message);
    throw new Error('Failed to communicate with OpenAI');
  }
};
