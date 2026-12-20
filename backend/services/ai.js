
export async function askGemini(prompt) {
  const key = process.env.GEMINI_API_KEY;

  if (!key) {
    throw new Error('GEMINI_API_KEY is missing from backend/.env');
  }

  const model = process.env.GEMINI_MODEL || 'gemini-3.8-flash';

  const url =
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

  const maxRetries = 3;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': key
        },
        body: JSON.stringify({
          contents: [
            {
              role: 'user',
              parts: [{ text: prompt }]
            }
          ],
          generationConfig: {
            maxOutputTokens: 2500
          }
        }),
        signal: AbortSignal.timeout(60000)
      });

      const data = await response.json();

      if (!response.ok) {
        const message =
          data.error?.message || JSON.stringify(data);

        const temporaryErrors = [429, 500, 502, 503, 504];

        if (
          temporaryErrors.includes(response.status) &&
          attempt < maxRetries
        ) {
          const delay = 2000 * Math.pow(2, attempt);

          console.log(
            `Gemini temporarily unavailable. Retry ${attempt + 1}/${maxRetries} in ${delay / 1000} seconds.`
          );

          await new Promise(resolve => setTimeout(resolve, delay));
          continue;
        }

        throw new Error(
          `Gemini API error ${response.status}: ${message}`
        );
      }

      const answer = data.candidates?.[0]?.content?.parts
        ?.map(part => part.text || '')
        .join('\n')
        .trim();

      if (!answer) {
        throw new Error('Gemini returned an empty response.');
      }

      return answer;

    } catch (error) {
      if (
        error.message.startsWith('Gemini API error') ||
        error.message === 'Gemini returned an empty response.'
      ) {
        throw error;
      }

      if (attempt === maxRetries) {
        throw new Error(
          `Gemini request failed after ${maxRetries + 1} attempts: ${error.message}`
        );
      }

      const delay = 2000 * Math.pow(2, attempt);

      console.log(
        `Gemini connection problem. Retrying in ${delay / 1000} seconds.`
      );

      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
}


// Resume keyword analysis
export function keywordAnalysis(text, jobDescription = '') {
  const words = s =>
    [...new Set(
      (s.toLowerCase().match(/[a-z][a-z+#.]{1,}/g) || [])
        .filter(w => w.length > 2)
    )];

  const resumeWords = new Set(words(text));

  const jdWords = words(jobDescription).filter(w =>
    ![
      'the', 'and', 'with', 'for', 'you', 'are',
      'will', 'our', 'this', 'that', 'from',
      'have', 'your'
    ].includes(w)
  );

  const matched = jdWords.filter(w => resumeWords.has(w));

  const missing = jdWords
    .filter(w => !resumeWords.has(w))
    .slice(0, 20);

  const base = Math.min(
    75,
    Math.round((Math.min(text.length, 1800) / 1800) * 45) +
    Math.min(30, Math.round(resumeWords.size / 8))
  );

  const score = jobDescription
    ? Math.min(
      100,
      Math.round(
        (matched.length / Math.max(jdWords.length, 1)) * 70 +
        base * 0.3
      )
    )
    : base;

  return {
    score,
    matchedKeywords: matched.slice(0, 25),
    missingKeywords: missing,
    suggestions: [
      text.length < 700
        ? 'Add more detail about projects, responsibilities and measurable outcomes.'
        : 'Keep bullet points concise and lead with action verbs.',
      'Include relevant technical skills using the same wording as the target job description.',
      'Add measurable results where possible.',
      'Check that education, projects, contact details and dates are easy to find.'
    ]
  };
}
