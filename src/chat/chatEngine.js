/**
 * chat/chatEngine.js
 * Core intent detection, context handling, and response generation.
 * Phase 1: Rule-based + Fuzzy matching.
 * Phase 2: Replace getBotResponse() with an API call.
 */

import studyData from '../data/studyData.js';
import { bestKeywordMatch } from '../utils/fuzzyMatch.js';

// ===== RESPONSE MODE DETECTION =====

const MODE_PATTERNS = {
  short:    /\b(in short|briefly|brief|summary|summarize|tldr|quick|one line|simple)\b/i,
  points:   /\b(in points|as points|numbered|list of points|point by point)\b/i,
  bullets:  /\b(bullets|bullet points|bullet list|in bullets)\b/i,
  examples: /\b(example|examples|give example|show example|for example|instance)\b/i,
  detailed: /\b(explain|explain in detail|elaborate|detailed|describe|what is|how does|tell me about|definition|define)\b/i,
};

/**
 * Detect the desired response mode from user input.
 * @param {string} input
 * @returns {'short'|'points'|'bullets'|'examples'|'detailed'}
 */
export function detectMode(input) {
  for (const [mode, regex] of Object.entries(MODE_PATTERNS)) {
    if (regex.test(input)) return mode;
  }
  return 'short'; // default
}

// ===== INTENT DETECTION =====

/**
 * Detect intent from user input using keyword + fuzzy matching.
 * @param {string} input
 * @returns {Object|null} matched studyData entry or null
 */
export function detectIntent(input) {
  const inputLower = input.toLowerCase().trim();
  
  let bestEntry = null;
  let bestScore = 0;

  for (const entry of studyData) {
    for (const keyword of entry.keywords) {
      const kwLower = keyword.toLowerCase();
      
      // Use regex with word boundaries to avoid partial word matches (e.g., "mostly" matching "os")
      const regex = new RegExp(`\\b${kwLower.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
      
      if (regex.test(inputLower)) {
        // Direct match with word boundaries
        const score = kwLower.length / Math.max(kwLower.length, inputLower.length) + 1.5; // High bonus for word match
        if (score > bestScore) {
          bestScore = score;
          bestEntry = entry;
        }
      }
    }
  }

  // Only return if we have a high confidence match
  return bestScore > 1.6 ? bestEntry : null;
}

// ===== CONTEXT HANDLING =====

/**
 * Handle context-based references (e.g., "explain it", "give me examples").
 * @param {string} input
 * @param {Object} context - { lastIntent, lastTopic, awaitingExample }
 * @returns {Object|null} resolved context entry or null
 */
export function handleContext(input, context) {
  const inputLower = input.toLowerCase().trim();

  // If user is responding to "Do you want examples?" with yes
  if (context.awaitingExample) {
    const positiveReply = /\b(yes|yeah|sure|ok|okay|yep|yup|please|show|go ahead)\b/i;
    if (positiveReply.test(inputLower)) {
      return { type: 'example_confirm' };
    }
  }

  // Context-referencing pronouns/phrases
  const contextRef = /\b(it|this|that|its|the same|above|continue|more about|more|go on|elaborate more)\b/i;
  if (contextRef.test(inputLower) && context.lastIntent) {
    return { type: 'context_ref' };
  }

  return null;
}

// ===== RESPONSE FORMATTING =====

/**
 * Format a bot response based on the intent entry and mode.
 * @param {Object} entry - studyData entry
 * @param {'short'|'points'|'bullets'|'examples'|'detailed'} mode
 * @returns {{ html: string, askExample: boolean }}
 */
export function getResponseByMode(entry, mode) {
  const r = entry.responses;
  let html = '';
  let askExample = false;

  switch (mode) {
    case 'short':
      html = `<span class="tag">Quick Answer</span><p>${r.short}</p>`;
      break;

    case 'detailed':
      html = `<span class="tag">Detailed Explanation</span><p>${r.detailed}</p>`;
      askExample = true; // Offer examples after detailed explanation
      break;

    case 'points':
      html = `<span class="tag">Key Points</span><ol>${r.points.map(p => `<li>${p}</li>`).join('')}</ol>`;
      break;

    case 'bullets':
      html = `<span class="tag">Bullet Summary</span><ul>${r.bullets.map(b => `<li>${b}</li>`).join('')}</ul>`;
      break;

    case 'examples':
      html = `<span class="tag">Examples</span><div class="examples-box">${r.examples.map(e => `📌 ${e}`).join('<br/>')}</div>`;
      break;

    default:
      html = `<span class="tag">Answer</span><p>${r.short}</p>`;
  }

  return { html, askExample };
}

/**
 * Build the "would you like examples?" follow-up message.
 * @returns {string}
 */
export function buildExamplePrompt() {
  return `<p>Would you like to see some <strong>examples</strong> for this topic? Just type <em>"yes"</em> or <em>"show examples"</em>! 😊</p>`;
}

/**
 * Build examples response from entry.
 * @param {Object} entry
 * @returns {string}
 */
export function buildExamplesResponse(entry) {
  const examples = entry.responses.examples;
  return `<span class="tag">Examples</span><div class="examples-box">${examples.map(e => `📌 ${e}`).join('<br />')}</div>`;
}

// ===== FALLBACK RESPONSES =====

const FALLBACK_MESSAGES = [
  "I didn't quite understand that. Could you rephrase? Try topics like <strong>OS, DBMS, Networking, or Programming</strong>.",
  "Hmm, I'm not sure about that one. Try asking about <strong>process scheduling, SQL, TCP/IP</strong>, or other CS topics!",
  "I couldn't find a match. Try using keywords like <em>'explain', 'in short', 'in points'</em> with a topic name.",
  "That's outside my current knowledge. Try asking about <strong>Data Structures, Algorithms, OOP, or Computer Networks</strong>.",
];

let fallbackIndex = 0;

/** @returns {string} */
export function getFallback() {
  const msg = FALLBACK_MESSAGES[fallbackIndex % FALLBACK_MESSAGES.length];
  fallbackIndex++;
  return msg;
}

// ===== GREETING DETECTION =====

const GREETINGS = /^(hi|hello|hey|howdy|greetings|good morning|good afternoon|good evening|yo|sup|hiya)[\s!?.]*$/i;

/** @param {string} input @returns {boolean} */
export function isGreeting(input) {
  return GREETINGS.test(input.trim());
}

const GREETING_RESPONSES = [
  "Hello! 👋 I'm <strong>StudyBot</strong>, your study companion! Ask me anything about OS, DBMS, Computer Networks, Programming, or other CS topics.",
  "Hey there! 😊 Ready to study? Ask me about topics like <em>Operating Systems, SQL, TCP/IP, Data Structures,</em> or more!",
  "Hi! 🎓 Great to see you! I can help you with CS subjects. What topic would you like to explore today?",
];
let greetingIndex = 0;
/** @returns {string} */
export function getGreetingResponse() {
  return GREETING_RESPONSES[greetingIndex++ % GREETING_RESPONSES.length];
}

// ===== THANKS DETECTION =====
const THANKS = /\b(thank|thanks|thankyou|thank you|thx|ty|great|awesome|perfect|nice|cool)\b/i;
/** @param {string} input @returns {boolean} */
export function isThanks(input) {
  return THANKS.test(input.trim());
}

// ===== HELP DETECTION =====
const HELP_PATTERN = /\b(help|what can you do|what do you know|topics|list topics|capabilities)\b/i;
/** @param {string} input @returns {boolean} */
export function isHelp(input) {
  return HELP_PATTERN.test(input.trim());
}

export function getHelpResponse() {
  return `<span class="tag">Available Services</span>
<p>I can help you with CS subjects and automated study planning:</p>
<ul>
  <li>📅 <strong>Study Planning</strong> – Create structured day-wise plans (e.g., <em>"7 day plan for OS"</em>)</li>
  <li>💻 <strong>Operating Systems</strong> – Process, Scheduling, Memory, Deadlock, etc.</li>
  <li>🗄️ <strong>DBMS</strong> – SQL, Normalization, Transactions, etc.</li>
  <li>🌐 <strong>Computer Networks</strong> – OSI Model, TCP/IP, HTTP, etc.</li>
  <li>📊 <strong>Data Structures & Algorithms</strong> – List, Trees, Graphs, Sorting</li>
  <li>💡 <strong>Programming</strong> – OOP, Loops, Functions, Arrays</li>
</ul>
<p>💡 <em>Tips: Use "explain", "in points", or "with examples" for detailed help!</em></p>`;
}

// ===== MAIN RESPONSE FUNCTION (replaceable in Phase 2) =====

/**
 * Get a bot response for user input. 
 * ⚡ Phase 2: Replace this function body with an API call to a language model.
 * 
 * @param {string} input - user message
 * @param {Object} context - { lastIntent: Object|null, lastTopic: string|null, awaitingExample: boolean }
 * @returns {{ html: string, newContext: Object, title: string|null }}
 */
export async function getBotResponse(input, context, history = []) {
  const trimmed = input.trim();
  const mode = detectMode(trimmed);

  // -- Greetings --
  if (isGreeting(trimmed)) {
    return {
      html: getGreetingResponse(),
      newContext: { ...context, awaitingExample: false },
      title: null,
    };
  }

  // -- Thanks --
  if (isThanks(trimmed) && trimmed.split(' ').length < 6) {
    return {
      html: "You're welcome! 😊 Feel free to ask more questions anytime.",
      newContext: { ...context, awaitingExample: false },
      title: null,
    };
  }

  // -- Help --
  if (isHelp(trimmed)) {
    return {
      html: getHelpResponse(),
      newContext: { ...context, awaitingExample: false },
      title: null,
    };
  }

  // -- Context: example confirmation --
  const ctxResult = handleContext(trimmed, context);
  if (ctxResult?.type === 'example_confirm' && context.lastIntent) {
    return {
      html: buildExamplesResponse(context.lastIntent),
      newContext: { ...context, awaitingExample: false },
      title: null,
    };
  }

  // -- Context: pronoun reference ("explain it more") --
  if (ctxResult?.type === 'context_ref' && context.lastIntent) {
    const { html, askExample } = getResponseByMode(context.lastIntent, mode);
    const finalHtml = askExample
      ? html + '<hr style="border:none;border-top:1px solid rgba(255,255,255,0.08);margin:12px 0">' + buildExamplePrompt()
      : html;
    return {
      html: finalHtml,
      newContext: {
        ...context,
        awaitingExample: askExample,
      },
      title: null,
    };
  }

  // Generate a chat title from the first user query (first 5 words)
  const words = trimmed.split(' ').slice(0, 5).join(' ');
  const title = words.length > 2 ? words : null;

  // -- Phase 2: AI Primary (Gemini API) --
  try {
    // Format history for Gemini API: [{ role: "user" | "model", parts: [{ text: "..." }] }]
    const formattedHistory = history.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content.replace(/<[^>]*>?/gm, '') }] // Strip HTML from bot messages for context
    }));

    const res = await fetch("http://localhost:3000/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message: trimmed, history: formattedHistory })
    });

    if (!res.ok) throw new Error("API call failed");

    const data = await res.json();
    
    // The server returns HTML due to our system prompt
    const html = `<span class="tag">AI Response</span><div class="ai-content">${data.reply}</div>`;
    
    return {
      html,
      newContext: { ...context, awaitingExample: false },
      title,
    };
  } catch (error) {
    console.warn("AI Primary failed, falling back to rule-based engine:", error);
    
    // -- Fallback: Rule-based Intent Engine --
    const entry = detectIntent(trimmed);

    if (entry) {
      const { html, askExample } = getResponseByMode(entry, mode);
      const finalHtml = askExample
        ? html + '<hr style="border:none;border-top:1px solid rgba(255,255,255,0.08);margin:12px 0">' + buildExamplePrompt()
        : html;

      return {
        html: finalHtml,
        newContext: {
          lastIntent: entry,
          lastTopic: entry.intent,
          awaitingExample: askExample,
        },
        title,
      };
    }

    // -- Final Fallback (No Match & No AI) --
    return {
      html: `<p>${getFallback()}</p><p style="color:var(--text-muted);font-size:0.85em;margin-top:8px;">(AI is currently unavailable. Please try again later.)</p>`,
      newContext: { ...context, awaitingExample: false },
      title: null,
    };
  }
}
