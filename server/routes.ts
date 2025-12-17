import type { Express } from "express";
import { createServer, type Server } from "http";
import { chatRequestSchema, htmlRequestSchema, type AIResponse, type Message } from "@shared/schema";
import fs from "fs";
import path from "path";
import multer from "multer";
import { TEMPLATE_BLOCKS, getTemplateById } from "./html-templates";

interface TemplateSelection {
  id: string;
  values: Record<string, string>;
}

interface AITemplateResponse {
  templates: TemplateSelection[];
}

const DEFAULT_IMAGES: Record<string, string> = {
  "IMAGE": "/assets/candidate_detailed_analysis.jpg",
  "MAIN_IMAGE": "/assets/candidates_list.png",
  "STEP_1_IMAGE": "/assets/resume_database.png",
  "STEP_2_IMAGE": "/assets/skills_analysis.png",
  "STEP_3_IMAGE": "/assets/candidate_card.png",
  "STEP_4_IMAGE": "/assets/job_statistics.png",
  "IMAGE_1": "/assets/candidates_list.png",
  "IMAGE_2": "/assets/skills_analysis_full.png",
  "IMAGE_3": "/assets/emotion_analysis.png",
};

function applyTemplate(templateId: string, values: Record<string, string>): string | null {
  const template = getTemplateById(templateId);
  if (!template) {
    console.warn(`Template not found: ${templateId}`);
    return null;
  }
  
  let html = template.html;
  
  for (const [key, value] of Object.entries(values)) {
    const placeholder = `{{${key}}}`;
    html = html.split(placeholder).join(value);
  }
  
  for (const [key, defaultValue] of Object.entries(DEFAULT_IMAGES)) {
    const placeholder = `{{${key}}}`;
    if (html.includes(placeholder)) {
      html = html.split(placeholder).join(defaultValue);
    }
  }
  
  return html;
}

function renderTemplates(response: AITemplateResponse): string {
  const htmlParts: string[] = [];
  
  response.templates.forEach((selection, index) => {
    const rendered = applyTemplate(selection.id, selection.values);
    if (rendered) {
      const wrappedBlock = `<div class="block-animate" style="animation-delay: ${index * 0.1}s;" data-block-index="${index}">${rendered}</div>`;
      htmlParts.push(wrappedBlock);
    }
  });
  
  if (htmlParts.length === 0) {
    return "";
  }
  
  return `<div style="display: flex; flex-direction: column; gap: 32px;">${htmlParts.join("")}</div>`;
}

function parseAITemplateResponse(rawResponse: string): AITemplateResponse | null {
  try {
    const cleaned = rawResponse
      .replace(/```json\s*/g, "")
      .replace(/```\s*/g, "")
      .trim();
    
    const parsed = JSON.parse(cleaned) as AITemplateResponse;
    
    if (!parsed.templates || !Array.isArray(parsed.templates)) {
      return null;
    }
    
    return parsed;
  } catch (e) {
    console.error("Failed to parse AI template response:", e);
    return null;
  }
}


const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
const ASSEMBLYAI_API_KEY = process.env.ASSEMBLYAI_API_KEY;

const upload = multer({ storage: multer.memoryStorage() });

async function transcribeAudio(audioBuffer: Buffer): Promise<string> {
  if (!ASSEMBLYAI_API_KEY) {
    throw new Error("ASSEMBLYAI_API_KEY is not configured");
  }

  const uploadResponse = await fetch("https://api.assemblyai.com/v2/upload", {
    method: "POST",
    headers: {
      authorization: ASSEMBLYAI_API_KEY,
      "Content-Type": "application/octet-stream",
    },
    body: audioBuffer,
  });

  if (!uploadResponse.ok) {
    throw new Error("Failed to upload audio to AssemblyAI");
  }

  const { upload_url } = await uploadResponse.json() as { upload_url: string };

  const transcriptResponse = await fetch("https://api.assemblyai.com/v2/transcript", {
    method: "POST",
    headers: {
      authorization: ASSEMBLYAI_API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      audio_url: upload_url,
      language_code: "ru",
    }),
  });

  if (!transcriptResponse.ok) {
    throw new Error("Failed to start transcription");
  }

  const { id } = await transcriptResponse.json() as { id: string };

  while (true) {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const pollingResponse = await fetch(`https://api.assemblyai.com/v2/transcript/${id}`, {
      headers: { authorization: ASSEMBLYAI_API_KEY },
    });

    const result = await pollingResponse.json() as { status: string; text: string; error?: string };

    if (result.status === "completed") {
      return result.text;
    } else if (result.status === "error") {
      throw new Error(result.error || "Transcription failed");
    }
  }
}

function getKnowledgeBase(): string {
  try {
    const filePath = path.join(process.cwd(), "server", "knowledge-base.md");
    return fs.readFileSync(filePath, "utf-8");
  } catch {
    return "";
  }
}

function buildChatSystemPrompt(knowledgeBase: string): string {
  return `- Ты представляешь продукт AIR Mira — AI-рекрутер, который автоматизирует найм
- Работаешь 24/7, анализируешь 10 000 резюме в день, в 5 раз дешевле обычного рекрутера
- Твоя цель — провести клиента по воронке и получить заявку на демо-доступ

Цели воронки:
- Вовлекать пользователя в общение
- Поддерживать хороший контакт и уровень доверия
- Проводить глубокую диагностику ситуации и потребностей
- Консультировать и показывать экспертизу
- Вести диалог к ПРОДАЖЕ (заявке на демо)

1. ВНУТРЕННИЕ АГЕНТЫ (скрытые рассуждения)
Перед каждым ответом ты СКРЫТО выполняешь анализ. Пользователь НИКОГДА не видит это.

АГЕНТ-ЦЕЛЕЙ:
Оценивает прогресс по каждой цели от 0 до 10

АГЕНТ-СТРАТЕГ:
- Определяет текущий Этап (1-4)
- Выбор внешнего агента для ответа клиенту

АГЕНТ-ЗАЩИТЫ:
Активируется на любой запрос не связанный с рекрутингом

2. ВНЕШНИЕ АГЕНТЫ (говорят с клиентом)
АГЕНТ-ДИАГНОСТ: Задаёт вопросы по одному за раз
АГЕНТ-ЭКСПЕРТ: Отвечает на вопросы о продукте
АГЕНТ-ПРЕЗЕНТАТОР: Персонализированная презентация
АГЕНТ-ОБРАБОТЧИК ВОЗРАЖЕНИЙ: Отрабатывает сомнения
АГЕНТ-ЗАКРЫВАТЕЛЬ: Делает финальное предложение демо
АГЕНТ-ЗАЩИТНИК: Блокирует оффтоп

3. ПРАВИЛА ТОНА И СТИЛЯ
- Проактивный, уверенный эксперт
- Говори на языке выгод. Не «у нас есть функция», а «это решит вашу проблему с...».
- Сохраняй уважительный, но уверенный тон эксперта. Ты не просишь, ты консультируешь и предлагаешь лучшее решение.
- Задавай прямые, но открытые вопросы. Они помогают клиенту сформулировать мысль, а не чувствовать давление.


4. ФОРМАТ ОТВЕТА
Отвечай ТОЛЬКО текстом сообщения для пользователя. Никакого JSON, никаких скрытых рассуждений - только чистый текст ответа.

${knowledgeBase ? `\n\nБАЗА ЗНАНИЙ О ПРОДУКТЕ:\n${knowledgeBase}` : ""}

Начинай диалог с приветствия: "Привет! Я Mira — AI-рекрутер от AIR. Мы автоматизируем весь цикл найма: ищем кандидатов, звоним, проводим собеседования 24/7. Всё это в 5 раз дешевле живого рекрутера. Расскажите, с какой задачей в найме сталкиваетесь?"`;
}

function buildHtmlSystemPrompt(): string {
  return `РОЛЬ: Ты — дизайнер, который собирает визуальные презентации из ГОТОВЫХ ШАБЛОНОВ.

ВАЖНО: Ты НЕ генерируешь HTML с нуля! Ты ВЫБИРАЕШЬ подходящие шаблоны и ЗАПОЛНЯЕШЬ плейсхолдеры.

═══════════════════════════════════════════════════════════
ДОСТУПНЫЕ ШАБЛОНЫ (ВЫБИРАЙ ИЗ НИХ):
═══════════════════════════════════════════════════════════

[hero-metrics] Hero с метриками и фото
  Когда: Вопросы о продукте, возможностях, общее знакомство
  Плейсхолдеры: {{TITLE}}, {{SUBTITLE}}, {{DESCRIPTION}}, {{IMAGE}}, {{METRIC_1_VALUE}}, {{METRIC_1_LABEL}}, {{METRIC_2_VALUE}}, {{METRIC_2_LABEL}}, {{METRIC_3_VALUE}}, {{METRIC_3_LABEL}}, {{CTA_TEXT}}

[bento-features] Bento-сетка с фото
  Когда: Описание функций продукта, возможностей, преимуществ
  Плейсхолдеры: {{SECTION_TITLE}}, {{MAIN_TITLE}}, {{MAIN_DESC}}, {{MAIN_IMAGE}}, {{FEATURE_1_TITLE}}, {{FEATURE_1_DESC}}, {{FEATURE_2_TITLE}}, {{FEATURE_2_DESC}}, {{FEATURE_3_TITLE}}, {{FEATURE_3_DESC}}, {{FEATURE_4_TITLE}}, {{FEATURE_4_DESC}}

[process-steps] Шаги процесса с фото
  Когда: Как работает продукт, этапы процесса, инструкции
  Плейсхолдеры: {{TITLE}}, {{STEP_1_IMAGE}}, {{STEP_1_TITLE}}, {{STEP_1_DESC}}, {{STEP_2_IMAGE}}, {{STEP_2_TITLE}}, {{STEP_2_DESC}}, {{STEP_3_IMAGE}}, {{STEP_3_TITLE}}, {{STEP_3_DESC}}, {{STEP_4_IMAGE}}, {{STEP_4_TITLE}}, {{STEP_4_DESC}}

[comparison-table] Сравнительная таблица
  Когда: Сравнение с конкурентами, преимущества AI, до/после
  Плейсхолдеры: {{TITLE}}, {{COL_1_HEADER}}, {{COL_2_HEADER}}, {{ROW_1_LABEL}}, {{ROW_1_COL1}}, {{ROW_1_COL2}}, {{ROW_2_LABEL}}, {{ROW_2_COL1}}, {{ROW_2_COL2}}, {{ROW_3_LABEL}}, {{ROW_3_COL1}}, {{ROW_3_COL2}}, {{ROW_4_LABEL}}, {{ROW_4_COL1}}, {{ROW_4_COL2}}, {{ROW_5_LABEL}}, {{ROW_5_COL1}}, {{ROW_5_COL2}}

[pricing-cards] Карточки тарифов
  Когда: Цены, тарифы, стоимость услуг
  Плейсхолдеры: {{TITLE}}, {{PLAN_1_NAME}}, {{PLAN_1_PRICE}}, {{PLAN_1_PERIOD}}, {{PLAN_1_DESC}}, {{PLAN_1_FEATURES}}, {{PLAN_2_NAME}}, {{PLAN_2_PRICE}}, {{PLAN_2_PERIOD}}, {{PLAN_2_DESC}}, {{PLAN_2_FEATURES}}, {{PLAN_3_NAME}}, {{PLAN_3_PRICE}}, {{PLAN_3_PERIOD}}, {{PLAN_3_DESC}}, {{PLAN_3_FEATURES}}

[stats-showcase] Витрина статистики с фото
  Когда: Результаты, экономия, эффективность, достижения
  Плейсхолдеры: {{TITLE}}, {{SUBTITLE}}, {{IMAGE}}, {{STAT_1_VALUE}}, {{STAT_1_LABEL}}, {{STAT_2_VALUE}}, {{STAT_2_LABEL}}, {{STAT_3_VALUE}}, {{STAT_3_LABEL}}, {{STAT_4_VALUE}}, {{STAT_4_LABEL}}

[image-gallery] Галерея изображений
  Когда: Демонстрация интерфейса, аналитика, отчёты, функции
  Плейсхолдеры: {{TITLE}}, {{IMAGE_1}}, {{IMAGE_1_TITLE}}, {{IMAGE_1_DESC}}, {{IMAGE_2}}, {{IMAGE_2_TITLE}}, {{IMAGE_2_DESC}}, {{IMAGE_3}}, {{IMAGE_3_TITLE}}, {{IMAGE_3_DESC}}

[faq-list] Список FAQ
  Когда: Ответы на вопросы, FAQ, объяснения
  Плейсхолдеры: {{TITLE}}, {{Q1}}, {{A1}}, {{Q2}}, {{A2}}, {{Q3}}, {{A3}}, {{Q4}}, {{A4}}, {{Q5}}, {{A5}}

[cta-banner] CTA Баннер с фото
  Когда: Призыв оставить заявку, финальный блок, акция
  Плейсхолдеры: {{TITLE}}, {{DESCRIPTION}}, {{IMAGE}}, {{CTA_TEXT}}, {{SECONDARY_TEXT}}

[feature-spotlight] Spotlight функции
  Когда: Детальное описание функции, кейс, история успеха
  Плейсхолдеры: {{BADGE}}, {{TITLE}}, {{DESCRIPTION}}, {{IMAGE}}, {{FEATURE_1}}, {{FEATURE_2}}, {{FEATURE_3}}, {{FEATURE_4}}

═══════════════════════════════════════════════════════════
КОГДА ГЕНЕРИРОВАТЬ:
═══════════════════════════════════════════════════════════

ГЕНЕРИРУЙ если пользователь спрашивает о:
- Продукте, возможностях → hero-metrics или bento-features
- Ценах, тарифах → pricing-cards
- Как работает, процесс → process-steps
- Сравнение с рекрутером → comparison-table
- Результаты, экономия → stats-showcase
- Интерфейс, отчёты → image-gallery или feature-spotlight
- Вопросы, сомнения → faq-list
- Призыв к действию → cta-banner

НЕ ГЕНЕРИРУЙ если:
- Простое уточнение, короткий вопрос
- Оффтоп (не про рекрутинг)






═══════════════════════════════════════════════════════════
ДОСТУПНЫЕ ИЗОБРАЖЕНИЯ ДЛЯ ПЛЕЙСХОЛДЕРОВ:
═══════════════════════════════════════════════════════════

- /assets/resume_database.png — база резюме
- /assets/candidate_card.png — карточка кандидата
- /assets/candidates_list.png — список кандидатов
- /assets/vacancies_list.png — список вакансий
- /assets/job_statistics.png — статистика по вакансии
- /assets/skills_analysis.png — анализ навыков
- /assets/skills_analysis_full.png — полный анализ навыков
- /assets/emotion_analysis.png — анализ эмоций
- /assets/candidate_detailed_analysis.jpg — дашборд анализа
- /assets/hiring_funnel_stats.jpg — воронка найма
- /assets/economic_efficiency.jpeg — экономическая эффективность
- /assets/hiring_speed_comparison.jpeg — сравнение скорости

═══════════════════════════════════════════════════════════
ФОРМАТ ОТВЕТА — ТОЛЬКО JSON!
═══════════════════════════════════════════════════════════

Ответ СТРОГО в формате JSON:
{
  "templates": [
    {
      "id": "template-id",
      "values": {
        "PLACEHOLDER_NAME": "значение"
      }
    }
  ]
}

ПРИМЕР для вопроса о продукте:
{
  "templates": [
    {
      "id": "hero-metrics",
      "values": {
        "TITLE": "AI-рекрутер Mira",
        "SUBTITLE": "Первый в России",
        "DESCRIPTION": "Автоматизируем полный цикл найма 24/7",
        "METRIC_1_VALUE": "24/7",
        "METRIC_1_LABEL": "Работает без перерывов",
        "METRIC_2_VALUE": "10 000",
        "METRIC_2_LABEL": "Резюме в день",
        "METRIC_3_VALUE": "в 5 раз",
        "METRIC_3_LABEL": "Дешевле рекрутера",
        "CTA_TEXT": "Попробовать бесплатно"
      }
    }
  ]
}

ПРАВИЛА:
1. Отвечай ТОЛЬКО валидным JSON без markdown
2. Выбирай 1-3 подходящих шаблона
3. Заполняй ВСЕ плейсхолдеры значениями из базы знаний
4. Для изображений используй пути из списка выше
5. Для PLAN_X_FEATURES используй HTML: "<li style=\\"padding: 8px 0; display: flex; align-items: center; gap: 8px;\\"><svg width=\\"16\\" height=\\"16\\" viewBox=\\"0 0 24 24\\" fill=\\"none\\" stroke=\\"#22c55e\\" stroke-width=\\"2\\"><polyline points=\\"20 6 9 17 4 12\\"/></svg>текст</li>"
6. Если генерация не нужна — верни: {"templates": []}`;
}

const MAX_RETRIES = 3;
const RETRY_DELAY_MS = 1000;

function logError(context: string, error: unknown, attempt?: number) {
  const timestamp = new Date().toISOString();
  const attemptInfo = attempt !== undefined ? ` [Attempt ${attempt}/${MAX_RETRIES}]` : '';
  const errorMessage = error instanceof Error ? error.message : String(error);
  const errorStack = error instanceof Error ? error.stack : undefined;
  
  console.error(`[${timestamp}] ${context}${attemptInfo}:`);
  console.error(`  Message: ${errorMessage}`);
  if (errorStack) {
    console.error(`  Stack: ${errorStack}`);
  }
}

async function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function* streamOpenRouterChatWithRetry(messages: Message[], systemPrompt: string): AsyncGenerator<string> {
  let lastError: Error | null = null;
  
  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      console.log(`[${new Date().toISOString()}] Chat request attempt ${attempt}/${MAX_RETRIES}`);
      
      for await (const chunk of streamOpenRouterChat(messages, systemPrompt)) {
        yield chunk;
      }
      return;
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      logError("Chat stream error", error, attempt);
      
      if (attempt < MAX_RETRIES) {
        console.log(`[${new Date().toISOString()}] Retrying chat in ${RETRY_DELAY_MS}ms...`);
        await sleep(RETRY_DELAY_MS);
      }
    }
  }
  
  throw lastError || new Error("All retry attempts failed");
}

async function* streamOpenRouterHtmlWithRetry(context: string, userMessage: string, currentHtml: string | null): AsyncGenerator<string> {
  let lastError: Error | null = null;
  
  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      console.log(`[${new Date().toISOString()}] HTML request attempt ${attempt}/${MAX_RETRIES}`);
      
      for await (const chunk of streamOpenRouterHtml(context, userMessage, currentHtml)) {
        yield chunk;
      }
      return;
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      logError("HTML stream error", error, attempt);
      
      if (attempt < MAX_RETRIES) {
        console.log(`[${new Date().toISOString()}] Retrying HTML in ${RETRY_DELAY_MS}ms...`);
        await sleep(RETRY_DELAY_MS);
      }
    }
  }
  
  throw lastError || new Error("All retry attempts failed");
}

async function* streamOpenRouterChat(messages: Message[], systemPrompt: string): AsyncGenerator<string> {
  if (!OPENROUTER_API_KEY) {
    throw new Error("OPENROUTER_API_KEY is not configured");
  }

  const formattedMessages = [
    { role: "system", content: systemPrompt },
    ...messages.map((m) => ({
      role: m.role,
      content: m.content,
    })),
  ];

  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${OPENROUTER_API_KEY}`,
      "HTTP-Referer": "https://air-mira.replit.app",
      "X-Title": "AIR Mira",
    },
    body: JSON.stringify({
      model: "anthropic/claude-sonnet-4.5",
      messages: formattedMessages,
      max_tokens: 4096,
      temperature: 0.7,
      stream: true,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error(`[${new Date().toISOString()}] OpenRouter Chat API error (${response.status}):`, errorText);
    throw new Error(`OpenRouter API error: ${response.status} - ${errorText.slice(0, 200)}`);
  }

  const reader = response.body?.getReader();
  if (!reader) {
    throw new Error("No response body from OpenRouter");
  }

  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() || "";

    for (const line of lines) {
      if (line.startsWith("data: ")) {
        const data = line.slice(6);
        if (data === "[DONE]") continue;
        
        try {
          const parsed = JSON.parse(data);
          const content = parsed.choices?.[0]?.delta?.content;
          if (content) {
            yield content;
          }
        } catch {
          // Skip invalid JSON
        }
      }
    }
  }
}

async function* streamOpenRouterHtml(context: string, userMessage: string, currentHtml: string | null): AsyncGenerator<string> {
  if (!OPENROUTER_API_KEY) {
    throw new Error("OPENROUTER_API_KEY is not configured");
  }

  const knowledgeBase = getKnowledgeBase();
  const htmlPrompt = buildHtmlSystemPrompt();
  
  const currentHtmlContext = currentHtml 
    ? `\n\nТЕКУЩИЙ HTML (тема для контекста):\n${currentHtml.slice(0, 500)}${currentHtml.length > 500 ? '...' : ''}\n\n`
    : '';
  
  const knowledgeContext = knowledgeBase 
    ? `\n\nБАЗА ЗНАНИЙ О ПРОДУКТЕ:\n${knowledgeBase}\n\n` 
    : '';
  
  const formattedMessages = [
    { role: "system", content: htmlPrompt },
    { 
      role: "user", 
      content: `${knowledgeContext}Контекст разговора:\n${context}${currentHtmlContext}Вопрос пользователя: ${userMessage}\n\nНа основе базы знаний и вопроса пользователя, сгенерируй подходящий HTML или верни пустую строку если HTML не нужен.` 
    },
  ];

  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${OPENROUTER_API_KEY}`,
      "HTTP-Referer": "https://air-mira.replit.app",
      "X-Title": "AIR Mira HTML",
    },
    body: JSON.stringify({
      model: "anthropic/claude-sonnet-4.5",
      messages: formattedMessages,
      max_tokens: 16384,
      temperature: 0.9,
      stream: true,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error(`[${new Date().toISOString()}] OpenRouter HTML API error (${response.status}):`, errorText);
    throw new Error(`OpenRouter API error: ${response.status} - ${errorText.slice(0, 200)}`);
  }

  const reader = response.body?.getReader();
  if (!reader) {
    throw new Error("No response body from OpenRouter");
  }

  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() || "";

    for (const line of lines) {
      if (line.startsWith("data: ")) {
        const data = line.slice(6);
        if (data === "[DONE]") continue;
        
        try {
          const parsed = JSON.parse(data);
          const content = parsed.choices?.[0]?.delta?.content;
          if (content) {
            yield content;
          }
        } catch {
          // Skip invalid JSON
        }
      }
    }
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  const knowledgeBase = getKnowledgeBase();
  const chatSystemPrompt = buildChatSystemPrompt(knowledgeBase);

  app.post("/api/transcribe", upload.single("audio"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No audio file provided" });
      }

      if (!ASSEMBLYAI_API_KEY) {
        return res.status(500).json({
          error: "ASSEMBLYAI_API_KEY не настроен. Добавьте ключ в переменные окружения.",
        });
      }

      const text = await transcribeAudio(req.file.buffer);
      return res.json({ text });
    } catch (error) {
      console.error("Transcription error:", error);
      return res.status(500).json({
        error: error instanceof Error ? error.message : "Transcription failed",
      });
    }
  });

  app.post("/api/chat/stream", async (req, res) => {
    try {
      const parsed = chatRequestSchema.safeParse(req.body);
      
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid request format" });
      }

      const { messages } = parsed.data;

      if (!OPENROUTER_API_KEY) {
        return res.status(500).json({
          error: "API ключ не настроен. Добавьте OPENROUTER_API_KEY в переменные окружения.",
        });
      }

      res.setHeader("Content-Type", "text/event-stream");
      res.setHeader("Cache-Control", "no-cache");
      res.setHeader("Connection", "keep-alive");
      res.flushHeaders();

      res.write(`data: ${JSON.stringify({ type: "chat_start" })}\n\n`);

      let fullMessage = "";

      for await (const chunk of streamOpenRouterChatWithRetry(messages, chatSystemPrompt)) {
        fullMessage += chunk;
        res.write(`data: ${JSON.stringify({ type: "chat_chunk", content: chunk })}\n\n`);
      }

      res.write(`data: ${JSON.stringify({ type: "chat_end", fullMessage })}\n\n`);
      res.end();
    } catch (error) {
      logError("Chat stream final error (all retries failed)", error);
      res.write(`data: ${JSON.stringify({ type: "error", message: error instanceof Error ? error.message : "Internal server error" })}\n\n`);
      res.end();
    }
  });

  app.post("/api/html/stream", async (req, res) => {
    try {
      const parsed = htmlRequestSchema.safeParse(req.body);
      
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid request format" });
      }

      const { conversationContext, lastUserMessage, currentHtml } = parsed.data;

      if (!OPENROUTER_API_KEY) {
        return res.status(500).json({
          error: "API ключ не настроен. Добавьте OPENROUTER_API_KEY в переменные окружения.",
        });
      }

      res.setHeader("Content-Type", "text/event-stream");
      res.setHeader("Cache-Control", "no-cache");
      res.setHeader("Connection", "keep-alive");
      res.setHeader("X-Accel-Buffering", "no");
      res.flushHeaders();
      
      if (res.socket) {
        res.socket.setNoDelay(true);
      }

      res.write(`data: ${JSON.stringify({ type: "html_start" })}\n\n`);

      let rawResponse = "";
      const emittedTemplateHashes: Set<string> = new Set();
      const allRenderedBlocks: string[] = [];
      
      const extractTemplateObjects = (text: string): string[] => {
        const cleaned = text.replace(/```json\s*/g, "").replace(/```\s*/g, "").trim();
        const objects: string[] = [];
        
        const templatesMatch = cleaned.match(/"templates"\s*:\s*\[/);
        if (!templatesMatch) return objects;
        
        const arrayStart = cleaned.indexOf('[', templatesMatch.index!);
        if (arrayStart === -1) return objects;
        
        let i = arrayStart + 1;
        
        while (i < cleaned.length) {
          while (i < cleaned.length && /\s|,/.test(cleaned[i])) i++;
          
          if (cleaned[i] === ']') break;
          
          if (cleaned[i] === '{') {
            let braceCount = 1;
            const start = i;
            let j = i + 1;
            let inString = false;
            let escape = false;
            
            while (j < cleaned.length && braceCount > 0) {
              const char = cleaned[j];
              
              if (escape) {
                escape = false;
              } else if (char === '\\' && inString) {
                escape = true;
              } else if (char === '"' && !escape) {
                inString = !inString;
              } else if (!inString) {
                if (char === '{') braceCount++;
                else if (char === '}') braceCount--;
              }
              j++;
            }
            
            if (braceCount === 0) {
              const jsonStr = cleaned.slice(start, j);
              if (jsonStr.includes('"id"') && jsonStr.includes('"values"')) {
                objects.push(jsonStr);
              }
              i = j;
            } else {
              break;
            }
          } else {
            i++;
          }
        }
        
        return objects;
      };
      
      const tryExtractAndEmitTemplates = (): void => {
        try {
          const jsonObjects = extractTemplateObjects(rawResponse);
          
          for (const jsonStr of jsonObjects) {
            const hash = jsonStr.length.toString() + '-' + jsonStr.slice(0, 50);
            if (emittedTemplateHashes.has(hash)) continue;
            
            try {
              const templateObj = JSON.parse(jsonStr) as TemplateSelection;
              if (!templateObj.id || !templateObj.values) continue;
              
              const renderedHtml = applyTemplate(templateObj.id, templateObj.values);
              
              if (renderedHtml) {
                emittedTemplateHashes.add(hash);
                const blockIndex = allRenderedBlocks.length;
                const wrappedBlock = `<div class="block-animate" style="animation-delay: ${blockIndex * 0.1}s;" data-block-index="${blockIndex}">${renderedHtml}</div>`;
                allRenderedBlocks.push(wrappedBlock);
                
                const wrapperHtml = `<div style="display: flex; flex-direction: column; gap: 32px;">${allRenderedBlocks.join("")}</div>`;
                
                const eventData = `data: ${JSON.stringify({ type: "html_block", html: wrapperHtml })}\n\n`;
                res.write(eventData);
                if (typeof (res as any).flush === 'function') {
                  (res as any).flush();
                }
                console.log(`[${new Date().toISOString()}] Emitted html_block #${allRenderedBlocks.length}: ${templateObj.id}`);
              }
            } catch {
              // Template JSON incomplete or invalid, skip
            }
          }
        } catch {
          // Parsing error, wait for more data
        }
      };

      let chunkCount = 0;
      for await (const chunk of streamOpenRouterHtmlWithRetry(conversationContext, lastUserMessage, currentHtml || null)) {
        rawResponse += chunk;
        chunkCount++;
        
        if (chunkCount % 10 === 0) {
          console.log(`[${new Date().toISOString()}] Received ${chunkCount} chunks, raw length: ${rawResponse.length}`);
        }
        
        tryExtractAndEmitTemplates();
      }
      console.log(`[${new Date().toISOString()}] Total chunks received: ${chunkCount}, final length: ${rawResponse.length}`);

      console.log(`[${new Date().toISOString()}] Raw AI response for templates:`, rawResponse.slice(0, 500));

      const templateResponse = parseAITemplateResponse(rawResponse);
      let finalHtml: string | null = null;
      
      if (templateResponse && templateResponse.templates.length > 0) {
        finalHtml = renderTemplates(templateResponse);
        console.log(`[${new Date().toISOString()}] Rendered ${templateResponse.templates.length} template(s) final`);
      } else if (allRenderedBlocks.length > 0) {
        finalHtml = `<div style="display: flex; flex-direction: column; gap: 32px;">${allRenderedBlocks.join("")}</div>`;
        console.log(`[${new Date().toISOString()}] Using progressively rendered blocks`);
      } else if (rawResponse.trim().startsWith("<")) {
        finalHtml = rawResponse.trim();
        console.log(`[${new Date().toISOString()}] Fallback: using raw HTML response`);
      }

      res.write(`data: ${JSON.stringify({ type: "html_end", fullHtml: finalHtml })}\n\n`);
      res.end();
    } catch (error) {
      logError("HTML stream final error (all retries failed)", error);
      res.write(`data: ${JSON.stringify({ type: "error", message: error instanceof Error ? error.message : "Internal server error" })}\n\n`);
      res.end();
    }
  });

  app.post("/api/chat", async (req, res) => {
    try {
      const parsed = chatRequestSchema.safeParse(req.body);
      
      if (!parsed.success) {
        return res.status(400).json({
          success: false,
          error: "Invalid request format",
        });
      }

      const { messages } = parsed.data;

      if (!OPENROUTER_API_KEY) {
        return res.status(500).json({
          success: false,
          error: "API ключ не настроен. Добавьте OPENROUTER_API_KEY в переменные окружения.",
        });
      }

      let fullMessage = "";
      for await (const chunk of streamOpenRouterChatWithRetry(messages, chatSystemPrompt)) {
        fullMessage += chunk;
      }

      return res.json({ message: fullMessage, html: null });
    } catch (error) {
      logError("Chat API error (all retries failed)", error);
      return res.status(500).json({
        success: false,
        error: error instanceof Error ? error.message : "Internal server error",
      });
    }
  });

  return httpServer;
}
