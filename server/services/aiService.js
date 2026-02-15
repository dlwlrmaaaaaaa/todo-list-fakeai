const { env } = require("../config/env");

const createMockSuggestion = (task) => {
  const title = task.title.trim();

  return {
    suggestedTitle: `Plan: ${title}`,
    suggestedSubtasks: [
      `Clarify scope for \"${title}\"`,
      "Break the work into 25-minute focused sessions",
      "Define a measurable completion criterion",
    ],
    productivityTips: [
      "Schedule the first work block on your calendar now.",
      "Do the highest-impact subtask before checking messages.",
      "End the session by writing the next concrete action.",
    ],
    provider: "mock",
  };
};

const fetchOpenAiSuggestion = async (task) => {
  const prompt = {
    task: {
      title: task.title,
      description: task.description || "",
      status: task.status,
      priority: task.priority,
    },
    outputFormat: {
      suggestedTitle: "string",
      suggestedSubtasks: ["string", "string", "string"],
      productivityTips: ["string", "string", "string"],
    },
  };

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: env.OPENAI_MODEL,
      messages: [
        {
          role: "system",
          content:
            "You are a productivity assistant. Return strict JSON with suggestedTitle, suggestedSubtasks, productivityTips.",
        },
        {
          role: "user",
          content: JSON.stringify(prompt),
        },
      ],
      response_format: { type: "json_object" },
      temperature: 0.6,
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenAI request failed: ${response.status}`);
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error("OpenAI response missing content.");
  }

  const parsed = JSON.parse(content);

  return {
    suggestedTitle: parsed.suggestedTitle,
    suggestedSubtasks: parsed.suggestedSubtasks || [],
    productivityTips: parsed.productivityTips || [],
    provider: "openai",
  };
};

const generateTaskImprovement = async (task) => {
  if (!env.OPENAI_API_KEY) {
    return createMockSuggestion(task);
  }

  try {
    return await fetchOpenAiSuggestion(task);
  } catch (error) {
    console.error("OpenAI fallback triggered:", error.message);
    return createMockSuggestion(task);
  }
};

module.exports = {
  generateTaskImprovement,
};
