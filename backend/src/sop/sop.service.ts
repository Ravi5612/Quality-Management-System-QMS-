import { Injectable, Logger } from '@nestjs/common';
import { LobType, SOP_SCENARIOS, SopScenario } from './sop.data';
import { SOP_EXCEL_SCENARIOS } from './sop-excel.data';
import { QUICK_REPLY_SCENARIOS } from './quick-reply.data';

const EMAIL_CURATED_SCENARIOS: SopScenario[] = [...SOP_SCENARIOS];
const EMAIL_ALL_SCENARIOS: SopScenario[] = [
  ...SOP_SCENARIOS,
  ...QUICK_REPLY_SCENARIOS,
];
const VOICE_SCENARIOS: SopScenario[] = [...SOP_EXCEL_SCENARIOS];

export interface ChatRequestDto {
  message: string;
  lob?: LobType;
  scenarioId?: string;
  subScenario?: string;
  categoryFilter?: string;
  lastScenarioId?: string;
  customerName?: string;
  productName?: string;
  orderId?: string;
  incidentId?: string;
  agentName?: string;
  imageBase64?: string;
  imageMimeType?: string;
}

export interface ExtractedCaseFields {
  customerName?: string | null;
  orderId?: string | null;
  productName?: string | null;
  incidentId?: string | null;
  agentName?: string | null;
}

export interface ScenarioSummary {
  id: string;
  category: string;
  scenario: string;
  subScenario?: string;
  mandatoryChecks?: string[];
  agentGuidance?: string[];
  emailSubject?: string;
  emailTemplate?: string;
}

export interface ChatResponseDto {
  reply: string;
  scenarioId: string;
  category: string;
  scenario: string;
  mandatoryChecks: string[];
  agentGuidance: string[];
  emailSubject: string;
  emailTemplate: string;
  imageSummary?: string;
  extracted?: ExtractedCaseFields;
  usedAi?: boolean;
  relatedScenarios?: ScenarioSummary[];
  availableScenarios?: ScenarioSummary[];
}

interface GeminiClassificationResult {
  intent: 'greeting' | 'sop_match' | 'update_details' | 'general_chat';
  scenarioId?: string | null;
  conversationalReply?: string | null;
  imageSummary?: string | null;
  requestedLanguage?: string | null;
  extracted?: ExtractedCaseFields;
}

@Injectable()
export class SopService {
  private readonly logger = new Logger(SopService.name);

  private getScenariosForLob(lob?: LobType): SopScenario[] {
    if (lob === 'voice') {
      return VOICE_SCENARIOS;
    }
    if (lob === 'chat') {
      return [];
    }
    // Default / 'email': keep original 558 Email SOPs & Quick Replies strictly untouched
    return EMAIL_ALL_SCENARIOS;
  }

  private getCuratedForLob(lob?: LobType): SopScenario[] {
    if (lob === 'voice') {
      return VOICE_SCENARIOS;
    }
    if (lob === 'chat') {
      return [];
    }
    return EMAIL_CURATED_SCENARIOS;
  }

  getScenarios(lob?: LobType) {
    return this.getScenariosForLob(lob).map((s) => ({
      id: s.id,
      category: s.category,
      scenario: s.scenario,
      emailTemplate: s.emailTemplate,
    }));
  }

  async generateGuidanceAndTemplate(
    dto: ChatRequestDto,
  ): Promise<ChatResponseDto> {
    const rawMessage = (dto.message || '').trim();
    const query = rawMessage.toLowerCase();
    const hasImage = Boolean(dto.imageBase64?.trim());
    const pool = this.getScenariosForLob(dto.lob);

    if (dto.categoryFilter) {
      const cat = dto.categoryFilter.trim().toLowerCase();
      const matchedList =
        cat === 'all'
          ? pool
          : pool.filter((s) => s.category.toLowerCase() === cat);

      const options: ScenarioSummary[] = matchedList.map((s) => ({
        id: s.id,
        category: s.category,
        scenario: s.scenario,
      }));

      return {
        reply:
          options.length > 0
            ? `Showing ${options.length} scenarios under "${dto.categoryFilter}". Please select one to continue:`
            : `No scenarios found under "${dto.categoryFilter}".`,
        scenarioId: 'select_scenario',
        category: dto.categoryFilter,
        scenario: 'Select Scenario',
        mandatoryChecks: [],
        agentGuidance: [],
        emailSubject: '',
        emailTemplate: '',
        usedAi: false,
        relatedScenarios: options,
      };
    }

    if (dto.scenarioId) {
      const explicit = pool.find((s) => s.id === dto.scenarioId);
      if (explicit) {
        if (explicit.subScenarios?.length && !dto.subScenario) {
          return this.buildSubScenarioSelection(explicit);
        }
        const wantsSkip =
          /\b(skip|without details|placeholder|direct|bina details)\b/i.test(
            rawMessage,
          );
        const missingRequired =
          !dto.customerName?.trim() || !dto.agentName?.trim();
        if (
          dto.lob !== 'voice' &&
          missingRequired &&
          !wantsSkip &&
          dto.lastScenarioId !== explicit.id
        ) {
          return this.buildAskDetailsResponse(
            explicit,
            dto,
            undefined,
            undefined,
            false,
            query,
          );
        }
        return this.buildSopResponse(
          explicit,
          dto,
          false,
          undefined,
          undefined,
          query,
        );
      }
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim().replace(
      /^["']|["']$/g,
      '',
    );
    if (apiKey && (rawMessage || hasImage)) {
      const aiResult = await this.classifyWithGemini(
        rawMessage || 'Analyze this uploaded image and guide me per SOP.',
        apiKey,
        dto.lastScenarioId,
        hasImage
          ? {
              base64: dto.imageBase64!.trim(),
              mimeType: dto.imageMimeType?.trim() || 'image/jpeg',
            }
          : undefined,
        dto.lob,
      );

      if (aiResult) {
        const extracted: ExtractedCaseFields = {
          customerName: aiResult.extracted?.customerName?.trim() || undefined,
          orderId: aiResult.extracted?.orderId?.trim() || undefined,
          productName: aiResult.extracted?.productName?.trim() || undefined,
          incidentId: aiResult.extracted?.incidentId?.trim() || undefined,
          agentName: aiResult.extracted?.agentName?.trim() || undefined,
        };

        const resolvedScenarioId =
          aiResult.intent === 'update_details'
            ? aiResult.scenarioId || dto.lastScenarioId
            : aiResult.scenarioId;

        if (
          (aiResult.intent === 'sop_match' ||
            aiResult.intent === 'update_details') &&
          resolvedScenarioId
        ) {
          const matchedByAi = pool.find(
            (s) => s.id === resolvedScenarioId,
          );
          if (matchedByAi) {
            // Newly extracted values in follow-up override previous caseContext if provided
            const mergedDto: ChatRequestDto = {
              ...dto,
              customerName:
                extracted.customerName || dto.customerName?.trim() || undefined,
              orderId: extracted.orderId || dto.orderId?.trim() || undefined,
              productName:
                extracted.productName || dto.productName?.trim() || undefined,
              incidentId:
                extracted.incidentId || dto.incidentId?.trim() || undefined,
              agentName:
                extracted.agentName || dto.agentName?.trim() || undefined,
            };
            const wantsSkip =
              /\b(skip|without details|placeholder|direct|bina details)\b/i.test(
                rawMessage,
              );
            const missingRequired =
              !mergedDto.customerName || !mergedDto.agentName;
            const isFollowUpForSameScenario =
              dto.lastScenarioId === matchedByAi.id;

            // Step 1: If scenario has Voice sub-scenarios (Column B) or related cases, ask user to select exact scenario first
            if (
              aiResult.intent === 'sop_match' &&
              !isFollowUpForSameScenario &&
              !wantsSkip
            ) {
              if (matchedByAi.subScenarios?.length) {
                return this.buildSubScenarioSelection(
                  matchedByAi,
                  aiResult.imageSummary?.trim() || undefined,
                  extracted,
                  true,
                );
              }
              const related = this.findRelatedScenarios(
                query,
                matchedByAi,
                mergedDto,
              );
              if (related.length > 0) {
                const allOptions: ScenarioSummary[] = [
                  {
                    id: matchedByAi.id,
                    category: matchedByAi.category,
                    scenario: matchedByAi.scenario,
                  },
                  ...related.map((r) => ({
                    id: r.id,
                    category: r.category,
                    scenario: r.scenario,
                  })),
                ];
                return {
                  reply: `I found ${allOptions.length} matching scenarios for your query. Please select the exact scenario you want to proceed with:`,
                  scenarioId: 'select_scenario',
                  category: matchedByAi.category,
                  scenario: 'Select Scenario',
                  mandatoryChecks: [],
                  agentGuidance: [],
                  emailSubject: '',
                  emailTemplate: '',
                  imageSummary: aiResult.imageSummary?.trim() || undefined,
                  extracted,
                  usedAi: true,
                  relatedScenarios: allOptions,
                };
              }
            }

            // Step 2: For Email, ask for missing Case Details first; for Voice, show SOP immediately
            if (
              dto.lob !== 'voice' &&
              aiResult.intent === 'sop_match' &&
              missingRequired &&
              !wantsSkip &&
              !isFollowUpForSameScenario
            ) {
              return this.buildAskDetailsResponse(
                matchedByAi,
                mergedDto,
                extracted,
                aiResult.imageSummary?.trim() || undefined,
                true,
                query,
              );
            }

            const response = this.buildSopResponse(
              matchedByAi,
              mergedDto,
              true,
              aiResult.imageSummary?.trim() || undefined,
              extracted,
              query,
            );

            const targetLang = aiResult.requestedLanguage?.trim().toLowerCase();
            if (targetLang && targetLang !== 'english') {
              return this.translateSopResponse(
                response,
                aiResult.requestedLanguage!.trim(),
                apiKey,
              );
            }

            return response;
          }
        }

        if (
          aiResult.intent === 'greeting' ||
          aiResult.intent === 'general_chat' ||
          !resolvedScenarioId
        ) {
          // Even if Gemini returned general_chat for a broad keyword like "wrong product",
          // check local keyword matcher so we always show matching SOP scenarios!
          const keywordMatch = this.findBestMatch(query, dto.lob);
          if (keywordMatch && aiResult.intent !== 'greeting') {
            const related = this.findRelatedScenarios(
              query,
              keywordMatch,
              dto,
            );
            const allOptions: ScenarioSummary[] = [
              {
                id: keywordMatch.id,
                category: keywordMatch.category,
                scenario: keywordMatch.scenario,
              },
              ...related.map((r) => ({
                id: r.id,
                category: r.category,
                scenario: r.scenario,
              })),
            ];
            return {
              reply: `I found ${allOptions.length} matching scenarios for "${rawMessage}". Please select the exact scenario you want to proceed with:`,
              scenarioId: 'select_scenario',
              category: keywordMatch.category,
              scenario: 'Select Scenario',
              mandatoryChecks: [],
              agentGuidance: [],
              emailSubject: '',
              emailTemplate: '',
              imageSummary: aiResult.imageSummary?.trim() || undefined,
              extracted,
              usedAi: true,
              relatedScenarios: allOptions,
            };
          }

          return {
            reply:
              aiResult.conversationalReply?.trim() ||
              "Namaste! Main Planet X QMS Assistant hoon. Customer ki problem batayein (jaise Delayed Delivery, Wrong Product, Missing Product, Pickup Delayed, Refund Bank Details) ya screenshot bhejein—main aapko SOP checks aur ready-to-copy email template dunga.",
            scenarioId:
              aiResult.intent === 'greeting' ? 'greeting' : 'general_chat',
            category: 'General',
            scenario: aiResult.intent === 'greeting' ? 'Greeting' : 'Assistant',
            mandatoryChecks: [],
            agentGuidance: [],
            emailSubject: '',
            emailTemplate: '',
            imageSummary: aiResult.imageSummary?.trim() || undefined,
            usedAi: true,
          };
        }
      }
    }

    if (!hasImage && this.isGreeting(query)) {
      return {
        reply:
          "Hello! I'm your Planet X QMS Assistant. Tell me the customer's issue or upload a screenshot, and I'll provide the mandatory quality checks, advisor steps, and a ready-to-copy email template.",
        scenarioId: 'greeting',
        category: 'General',
        scenario: 'Greeting',
        mandatoryChecks: [],
        agentGuidance: [],
        emailSubject: '',
        emailTemplate: '',
        usedAi: false,
      };
    }

    const matched = this.findBestMatch(query, dto.lob);
    if (!matched) {
      const scenarioList = this.getCuratedForLob(dto.lob)
        .map((s) => `• ${s.scenario}`)
        .join('\n');
      return {
        reply: hasImage
          ? `I couldn't read or match the uploaded image automatically right now. Please add a short description of the issue using one of these scenarios:\n\n${scenarioList}`
          : `I couldn't match a specific SOP scenario for "${rawMessage}". Please describe the customer's issue using one of these scenarios:\n\n${scenarioList}`,
        scenarioId: 'unmatched',
        category: 'General',
        scenario: 'Clarification Needed',
        mandatoryChecks: [],
        agentGuidance: [],
        emailSubject: '',
        emailTemplate: '',
        usedAi: false,
        availableScenarios: this.getScenarios(dto.lob),
      };
    }

    return this.buildSopResponse(matched, dto, false, undefined, undefined, query);
  }

  private buildSubScenarioSelection(
    matched: SopScenario,
    imageSummary?: string,
    extracted?: ExtractedCaseFields,
    usedAi = false,
  ): ChatResponseDto {
    const options: ScenarioSummary[] = (matched.subScenarios ?? []).map(
      (sub) => ({
        id: matched.id,
        category: matched.category,
        scenario: sub,
        subScenario: sub,
      }),
    );

    return {
      reply: `TOP TCD: ${matched.scenario} (${matched.category})\n\nPlease select the exact customer scenario so I can show the SOP steps & script:`,
      scenarioId: 'select_scenario',
      category: matched.category,
      scenario: matched.scenario,
      mandatoryChecks: [],
      agentGuidance: [],
      emailSubject: '',
      emailTemplate: '',
      imageSummary,
      extracted,
      usedAi,
      relatedScenarios: options,
    };
  }

  private buildAskDetailsResponse(
    matched: SopScenario,
    dto: ChatRequestDto,
    extracted?: ExtractedCaseFields,
    imageSummary?: string,
    usedAi = true,
    query = '',
  ): ChatResponseDto {
    const missing: string[] = [];
    if (!dto.customerName?.trim()) missing.push('• Customer Name');
    if (!dto.agentName?.trim()) missing.push('• Your Name (Advisor / Regards)');
    if (!dto.orderId?.trim()) missing.push('• Order ID (optional)');
    if (!dto.productName?.trim()) missing.push('• Product Name (optional)');
    if (!dto.incidentId?.trim()) missing.push('• Incident ID (optional)');

    return {
      reply: `I have identified the scenario: ${matched.category} — ${matched.scenario}.\n\nPlease provide the following details so I can generate a complete, ready-to-copy email template (or type "skip" to generate with placeholders):\n\n${missing.join('\n')}`,
      scenarioId: matched.id,
      category: matched.category,
      scenario: matched.scenario,
      mandatoryChecks: [],
      agentGuidance: [],
      emailSubject: '',
      emailTemplate: '',
      imageSummary,
      extracted,
      usedAi,
      relatedScenarios: this.findRelatedScenarios(query, matched, dto),
    };
  }

  private buildSopResponse(
    matched: SopScenario,
    dto: ChatRequestDto,
    usedAi: boolean,
    imageSummary?: string,
    extracted?: ExtractedCaseFields,
    query = '',
  ): ChatResponseDto {
    return {
      reply: `Matched SOP: ${matched.category} — ${matched.scenario}. Review the mandatory quality checks below and copy the ready-to-send email template.`,
      scenarioId: matched.id,
      category: matched.category,
      scenario: matched.scenario,
      mandatoryChecks: matched.mandatoryChecks,
      agentGuidance: matched.agentGuidance,
      emailSubject: this.interpolate(matched.emailSubject, dto),
      emailTemplate: this.interpolate(matched.emailTemplate, dto),
      imageSummary,
      extracted,
      usedAi,
      relatedScenarios: this.findRelatedScenarios(query, matched, dto),
    };
  }

  private findRelatedScenarios(
    query: string,
    primary: SopScenario,
    dto: ChatRequestDto,
  ): ScenarioSummary[] {
    const q = query.toLowerCase().trim();
    const queryWords = q
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length >= 3);

    const scored = this.getScenariosForLob(dto.lob)
      .filter((s) => s.id !== primary.id)
      .map((item) => {
        let score = 0;
        const titleLower = item.scenario.toLowerCase();
        const catLower = item.category.toLowerCase();
        const bodyLower = item.emailTemplate.toLowerCase();

        if (q) {
          if (titleLower.includes(q)) score += 12;
          if (catLower.includes(q)) score += 6;
          if (bodyLower.includes(q)) score += 5;

          if (queryWords.length > 0) {
            let wordHits = 0;
            for (const w of queryWords) {
              if (titleLower.includes(w)) wordHits += 2;
              else if (catLower.includes(w)) wordHits += 1;
              else if (bodyLower.includes(w)) wordHits += 1;
            }
            if (wordHits >= queryWords.length) {
              score += wordHits;
            }
          }
        }

        if (item.category === primary.category) {
          score += 2;
        }
        for (const kw of item.keywords) {
          if (q && q.includes(kw)) {
            score += kw.includes(' ') ? 4 : 2;
          }
          if (primary.keywords.includes(kw)) {
            score += 1;
          }
        }
        return { item, score };
      })
      .filter((entry) => entry.score >= 4)
      .sort((a, b) => b.score - a.score)
      .slice(0, 35)
      .map(({ item }) => ({
        id: item.id,
        category: item.category,
        scenario: item.scenario,
        mandatoryChecks: item.mandatoryChecks,
        agentGuidance: item.agentGuidance,
        emailSubject: this.interpolate(item.emailSubject, dto),
        emailTemplate: this.interpolate(item.emailTemplate, dto),
      }));

    return scored;
  }

  private async classifyWithGemini(
    message: string,
    apiKey: string,
    lastScenarioId?: string,
    image?: { base64: string; mimeType: string },
    lob?: LobType,
  ): Promise<GeminiClassificationResult | null> {
    const preferredModel =
      process.env.GEMINI_MODEL?.trim().replace(/^["']|["']$/g, '') ||
      'gemini-3.5-flash-lite';
    const modelsToTry = Array.from(
      new Set([
        preferredModel,
        'gemini-3.5-flash-lite',
        'gemini-flash-latest',
        'gemini-2.5-flash',
      ]),
    );

    const scenarioCatalog = this.getCuratedForLob(lob)
      .map((s) => `- "${s.id}": ${s.category} -> ${s.scenario}`)
      .join('\n');

    const systemPrompt = `You are the Planet X QMS Assistant for Myntra customer support advisors.
Analyze the advisor's message AND any attached screenshot/photo carefully.
If an image is attached, read all visible text/details (Order ID, Incident ID, Product Name, Customer Name, tracking status, error message, defect, barcode, seal tag, or refund SMS) and summarize what you see in "imageSummary".

Current active scenario in this chat: ${lastScenarioId ? `"${lastScenarioId}"` : 'none'}.

Classify into one of:
1. "greeting": casual hello/hi/how are you/thanks (when no image/issue).
2. "sop_match": matches one of the SOP scenarios below (from text, Hinglish, customer email, uploaded image, OR even short broad keywords like "wrong product", "delayed delivery", "pickup", "refund" — NEVER return "general_chat" when an SOP keyword is present).
3. "update_details": advisor is asking to update/fill template fields (e.g., "customer name ruupa dal do", "regards me roshan dal do", "product id 12345", "order id ...", "incident id ...") OR asking to translate/explain the active scenario in another language (e.g., "hindi m batao", "hindi me samjhao", "in hindi", "hinglish me batao") for the active scenario "${lastScenarioId || ''}".
4. "general_chat": general question or image that doesn't match an SOP scenario—still explain what you read in the image in "conversationalReply".

Available SOP scenarios:
${scenarioCatalog}

If "sop_match" or "update_details", pick the exact best "scenarioId" (or keep "${lastScenarioId || ''}" for update_details), detect if the advisor requested a specific output language in "requestedLanguage" (e.g., "Hindi", "Hinglish", or "English" if not specified), and extract any customerName, orderId, productName, incidentId (e.g. IN...), or agentName (for Regards/signature) from the text or image.
If "greeting" or "general_chat", write a helpful "conversationalReply" guiding the advisor.

Respond ONLY with valid JSON matching this schema:
{
  "intent": "greeting" | "sop_match" | "update_details" | "general_chat",
  "scenarioId": string | null,
  "conversationalReply": string | null,
  "imageSummary": string | null,
  "requestedLanguage": string | null,
  "extracted": {
    "customerName": string | null,
    "orderId": string | null,
    "productName": string | null,
    "incidentId": string | null,
    "agentName": string | null
  }
}`;

    const parts: Array<
      | { text: string }
      | { inlineData: { mimeType: string; data: string } }
    > = [{ text: `${systemPrompt}\n\nAdvisor Input:\n${message}` }];

    if (image?.base64) {
      parts.push({
        inlineData: {
          mimeType: image.mimeType,
          data: image.base64,
        },
      });
    }

    for (const model of modelsToTry) {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

      try {
        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: AbortSignal.timeout(8000),
          body: JSON.stringify({
            contents: [
              {
                role: 'user',
                parts,
              },
            ],
            generationConfig: {
              temperature: 0.1,
              responseMimeType: 'application/json',
            },
          }),
        });

        if (
          response.status === 404 ||
          response.status === 503 ||
          response.status === 429
        ) {
          this.logger.warn(
            `Gemini model "${model}" returned HTTP ${response.status}; trying next model.`,
          );
          continue;
        }

        if (!response.ok) {
          const errBody = await response.text().catch(() => '');
          this.logger.warn(
            `Gemini API returned HTTP ${response.status} (${errBody.slice(0, 200)}); falling back to local SOP matcher.`,
          );
          return null;
        }

        const data = (await response.json()) as {
          candidates?: Array<{
            content?: { parts?: Array<{ text?: string }> };
          }>;
        };
        const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!rawText) return null;

        return JSON.parse(rawText) as GeminiClassificationResult;
      } catch (error) {
        this.logger.warn(
          `Gemini model "${model}" failed (${error instanceof Error ? error.message : 'unknown error'}); trying next model.`,
        );
        continue;
      }
    }

    return null;
  }

  private async translateSopResponse(
    base: ChatResponseDto,
    targetLanguage: string,
    apiKey: string,
  ): Promise<ChatResponseDto> {
    const model =
      process.env.GEMINI_MODEL?.trim().replace(/^["']|["']$/g, '') ||
      'gemini-3.5-flash-lite';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

    // STRICT RULE: Email templates (emailSubject & emailTemplate) must ALWAYS stay in English.
    // Only advisor-facing guidance (mandatoryChecks & agentGuidance) is translated.
    const prompt = `Translate ONLY the advisor guidance ("mandatoryChecks" and "agentGuidance") into ${targetLanguage} so the advisor understands the steps clearly.
CRITICAL RULES:
- Keep all numbers, timelines (e.g., 24-48 hours, 48 hours, 3-5 days, 5 MB, 100/101/U), and brand/system terms (SA, Task, INC, Packet ID, Return ID, MyOrders, SDA, OFD, 3PL, ML/FKL, Myntra) intact.
- Return ONLY valid JSON with keys: "mandatoryChecks" (string[]), "agentGuidance" (string[]).

Input JSON:
${JSON.stringify({
  mandatoryChecks: base.mandatoryChecks,
  agentGuidance: base.agentGuidance,
})}`;

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.2,
            responseMimeType: 'application/json',
          },
        }),
      });

      if (!response.ok) return base;

      const data = (await response.json()) as {
        candidates?: Array<{
          content?: { parts?: Array<{ text?: string }> };
        }>;
      };
      const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) return base;

      const translated = JSON.parse(rawText) as {
        mandatoryChecks?: string[];
        agentGuidance?: string[];
      };

      return {
        ...base,
        mandatoryChecks: translated.mandatoryChecks?.length
          ? translated.mandatoryChecks
          : base.mandatoryChecks,
        agentGuidance: translated.agentGuidance?.length
          ? translated.agentGuidance
          : base.agentGuidance,
        // Always keep Email Subject and Body strictly in English
        emailSubject: base.emailSubject,
        emailTemplate: base.emailTemplate,
      };
    } catch {
      return base;
    }
  }

  private isGreeting(query: string): boolean {
    const greetings = [
      'hi',
      'hii',
      'hlo',
      'hello',
      'hey',
      'how are you',
      'how r u',
      'hlo how are u',
      'hi how are you',
      'good morning',
      'good afternoon',
      'good evening',
      'thanks',
      'thank you',
      'ok',
      'okay',
    ];
    return greetings.some(
      (g) =>
        query === g || query.startsWith(`${g} `) || query.endsWith(` ${g}`),
    );
  }

  private findBestMatch(query: string, lob?: LobType): SopScenario | undefined {
    if (!query) return undefined;

    let bestScenario: SopScenario | undefined;
    let bestScore = 0;

    for (const item of this.getScenariosForLob(lob)) {
      let score = item.source === 'quick-reply' ? 0 : 1;

      if (query.includes(item.scenario.toLowerCase())) {
        score += 12;
      } else if (item.scenario.toLowerCase().includes(query)) {
        score += 8;
      }

      for (const kw of item.keywords) {
        if (query.includes(kw)) {
          score += kw.includes(' ') ? 4 : 2;
        }
      }

      if (score > bestScore) {
        bestScore = score;
        bestScenario = item;
      }
    }

    return bestScore > 1 ? bestScenario : undefined;
  }

  private interpolate(template: string, dto: ChatRequestDto): string {
    const customerName = dto.customerName?.trim() || '[Customer Name]';
    const productName = dto.productName?.trim() || '[Product Name]';
    const orderId = dto.orderId?.trim() || '[Order ID]';
    const incidentId = dto.incidentId?.trim() || '[Incident ID]';
    const agentName = dto.agentName?.trim() || 'Advisor';

    return template
      .replaceAll('{{customerName}}', customerName)
      .replaceAll('{{productName}}', productName)
      .replaceAll('{{orderId}}', orderId)
      .replaceAll('{{incidentId}}', incidentId)
      .replaceAll('{{agentName}}', agentName);
  }
}
