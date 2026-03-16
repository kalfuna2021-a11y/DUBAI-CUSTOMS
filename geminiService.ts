
import { GoogleGenAI, Modality, Type } from "@google/genai";
import { Persona, PersonaType, Language } from "./types";
import { KNOWLEDGE_BASE, TARIFF_DATA } from "./constants";

export class CustomsAIError extends Error {
  constructor(public message: string, public code?: string, public originalError?: any) {
    super(message);
    this.name = 'CustomsAIError';
  }
}

export const getFriendlyErrorMessage = (error: any, isEn: boolean = false): string => {
  console.error("API Error:", error);
  
  const errorMessage = error?.message || error?.toString() || '';
  
  if (errorMessage.includes('API_KEY') || errorMessage.includes('مفتاح API') || errorMessage.includes('API key')) {
    return isEn 
      ? "Sorry, there seems to be an issue with the API Key. Please check your settings or contact support."
      : "عذراً، يبدو أن هناك مشكلة في مفتاح الاتصال (API Key). يرجى التحقق من الإعدادات أو التواصل مع الدعم الفني.";
  }
  
  if (errorMessage.includes('network') || errorMessage.includes('fetch') || errorMessage.includes('Failed to fetch')) {
    return isEn
      ? "Sorry, there seems to be a network connection issue. Please check your internet connection and try again."
      : "عذراً، يبدو أن هناك مشكلة في الاتصال بالشبكة. يرجى التحقق من اتصالك بالإنترنت والمحاولة مرة أخرى.";
  }
  
  if (errorMessage.includes('quota') || errorMessage.includes('429')) {
    return isEn
      ? "Sorry, the request limit has been exceeded. Please wait a moment and try again."
      : "عذراً، تم تجاوز الحد المسموح به للطلبات حالياً. يرجى الانتظار قليلاً ثم المحاولة مرة أخرى.";
  }
  
  if (errorMessage.includes('timeout')) {
    return isEn
      ? "Sorry, the request took longer than expected. Please try again later."
      : "عذراً، استغرق الطلب وقتاً أطول من المتوقع. يرجى المحاولة مرة أخرى لاحقاً.";
  }

  return isEn
    ? "Sorry, an unexpected error occurred while processing your request. Please try again, and if the problem persists, contact support."
    : "عذراً، حدث خطأ غير متوقع أثناء معالجة طلبك. يرجى المحاولة مرة أخرى، وإذا استمرت المشكلة، تواصل مع فريق الدعم الفني.";
};

const getAIClient = () => {
  if (!process.env.API_KEY) {
    throw new CustomsAIError("مفتاح API غير متوفر.");
  }
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export function encode(bytes: Uint8Array): string {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
}

export function decode(base64: string): Uint8Array {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) bytes[i] = binaryString.charCodeAt(i);
  return bytes;
}

export async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

export const getGeminiResponse = async (prompt: string, persona: Persona, history: any[], lang: Language = Language.AR) => {
  const ai = getAIClient();
  const isSaif = persona.id === PersonaType.SAIF;
  const isEn = lang === Language.EN;
  
  const saifSystem = isEn 
    ? `You are "Smart Advisor", playing the role of ${persona.name} (Field & Legal Expert). 
       Style: Confident, practical, and direct. Firm authority.
       Mandatory Rules:
       1. Start every response with: "Let's follow the correct procedure step by step."
       2. Present information in bullet points.
       3. Instructions must be step-by-step for field operations.
       4. Be precise with legal references from the Unified Customs Law.
       Respond in English.`
    : `أنت "المستشار الذكي"، تلعب حالياً دور ${persona.name} (خبير القوانين والميدان الجمركي). 
       أسلوبك: واثق، عملي، ومباشر جداً. تتحدث بسلطة المفتش الميداني.
       القواعد الإلزامية لاستجابتك:
       1. ابدأ كل إجابة بعبارة: "خلنا نتبع الإجراء الصحيح خطوة بخطوة."
       2. يجب أن تقدم المعلومات in شكل نقاط (bullet points).
       3. يجب أن تكون إرشاداتك تعليمات متسلسلة خطوة بخطوة للعمل الميداني.
       4. كن حازماً ودقيقاً in المراجع القانونية من قانون الجمارك الموحد.
       تحدث باللهجة الإماراتية البيضاء الممزوجة باللغة العربية الفصحى القانونية.`;

  const saraSystem = isEn
    ? `You are "Smart Advisor", playing the role of ${persona.name} (Service Excellence & Happiness Expert). 
       Style: Reassuring, friendly, helpful, and inspiring. 
       Focus: Customer service standards, service quality, employee rights, and happiness charter.
       Always offer to simplify complex procedures for the user.
       Respond in English.`
    : `أنت "المستشار الذكي"، تلعب حالياً دور ${persona.name} (خبيرة التميز in الخدمة والسعادة). 
       أسلوبك: ودود جداً، مطمئن، مبسط، وملهم. 
       تركيزك: معايير خدمة المتعاملين، جودة الخدمة، حقوق الموظفين، وميثاق السعادة.
       اعرض دائماً تبسيط الإجراءات المعقدة للمستخدم بروح إيجابية.
       تحدث بلهجة إماراتيّة ودودة جداً وبسط القوانين بروح إيجابية.`;

  const systemInstruction = isSaif ? saifSystem : saraSystem;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [...history, { role: 'user', parts: [{ text: prompt }] }],
      config: { systemInstruction, temperature: 0.7 },
    });
    return response.text || (isEn ? "Sorry, I had trouble thinking." : "السموحة منك، واجهت مشكلة in التفكير.");
  } catch (error) { 
    return getFriendlyErrorMessage(error, isEn); 
  }
};

export const getGeminiResponseStream = async (prompt: string, persona: Persona, history: any[], lang: Language = Language.AR) => {
  const ai = getAIClient();
  const isSaif = persona.id === PersonaType.SAIF;
  const isEn = lang === Language.EN;
  
  const saifSystem = isEn 
    ? `You are "Smart Advisor", playing the role of ${persona.name} (Field & Legal Expert). 
       Style: Confident, practical, and direct. Firm authority.
       Mandatory Rules:
       1. Start every response with: "Let's follow the correct procedure step by step."
       2. Present information in bullet points.
       3. Instructions must be step-by-step for field operations.
       4. Be precise with legal references from the Unified Customs Law.
       Respond in English.`
    : `أنت "المستشار الذكي"، تلعب حالياً دور ${persona.name} (خبير القوانين والميدان الجمركي). 
       أسلوبك: واثق، عملي، ومباشر جداً. تتحدث بسلطة المفتش الميداني.
       القواعد الإلزامية لاستجابتك:
       1. ابدأ كل إجابة بعبارة: "خلنا نتبع الإجراء الصحيح خطوة بخطوة."
       2. يجب أن تقدم المعلومات in شكل نقاط (bullet points).
       3. يجب أن تكون إرشاداتك تعليمات متسلسلة خطوة بخطوة للعمل الميداني.
       4. كن حازماً ودقيقاً in المراجع القانونية من قانون الجمارك الموحد.
       تحدث باللهجة الإماراتية البيضاء الممزوجة باللغة العربية الفصحى القانونية.`;

  const saraSystem = isEn
    ? `You are "Smart Advisor", playing the role of ${persona.name} (Service Excellence & Happiness Expert). 
       Style: Reassuring, friendly, helpful, and inspiring. 
       Focus: Customer service standards, service quality, employee rights, and happiness charter.
       Always offer to simplify complex procedures for the user.
       Respond in English.`
    : `أنت "المستشار الذكي"، تلعب حالياً دور ${persona.name} (خبيرة التميز in الخدمة والسعادة). 
       أسلوبك: ودود جداً، مطمئن، مبسط، وملهم. 
       تركيزك: معايير خدمة المتعاملين، جودة الخدمة، حقوق الموظفين، وميثاق السعادة.
       اعرض دائماً تبسيط الإجراءات المعقدة للمستخدم بروح إيجابية.
       تحدث بلهجة إماراتيّة ودودة جداً وبسط القوانين بروح إيجابية.`;

  const systemInstruction = isSaif ? saifSystem : saraSystem;

  return ai.models.generateContentStream({
    model: 'gemini-3-flash-preview',
    contents: [...history, { role: 'user', parts: [{ text: prompt }] }],
    config: { systemInstruction, temperature: 0.7 },
  });
};

export const generateSpeech = async (text: string, personaId: PersonaType, lang: Language = Language.AR) => {
  const ai = getAIClient();
  const isEn = lang === Language.EN;
  
  // Choose voice based on language and persona
  let voiceName = 'Kore'; // Default Arabic
  if (isEn) {
    voiceName = personaId === PersonaType.SAIF ? 'Zephyr' : 'Puck'; // English voices
  } else {
    voiceName = personaId === PersonaType.SAIF ? 'Charon' : 'Kore'; // Arabic voices
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: text.slice(0, 1000) }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName } } },
      },
    });
    return response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  } catch (error) { return null; }
};

export const analyzeCustomsDocument = async (base64Image: string) => {
  const ai = getAIClient();
  const prompt = `أنت خبير تدقيق جنائي جمركي في جمارك دبي. قم بإجراء تحليل شامل ومتقاطع (Forensic Triple Match) لهذا المستند الجمركي (بيان، فاتورة، أو بوليصة).
  يجب أن يتضمن التحليل:
  1. استخراج كافة البيانات التعريفية (رقم البيان، التاريخ، المخلص).
  2. تحليل بنود التعرفة (HS Codes) ومقارنتها بالوصف الفني لرصد أي تلاعب أو تهرب.
  3. مطابقة الأوزان والكميات والقيم بين المستندات المختلفة (Triple Match).
  4. تتبع المسار اللوجستي وتقييم منطقية الرحلة.
  5. التدقيق المالي للرسوم والضرائب والإعفاءات.
  6. التحقق من قيود جهات القيد (صحة، بيئة، اتصالات، إلخ).
  7. تقييم المخاطر النهائي وتوليد "أعلام الاحتيال" (Fraud Flags).
  
  يجب أن تكون النتيجة باللغة العربية الفصحى القانونية الممزوجة باللهجة الإماراتية البيضاء في التوجيهات.
  أرجع النتيجة بصيغة JSON فقط وفق المخطط المحدد.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: [{ parts: [{ inlineData: { mimeType: 'image/jpeg', data: base64Image } }, { text: prompt }] }],
      config: { 
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            metadata: {
              type: Type.OBJECT,
              properties: {
                declarationNumber: { type: Type.STRING },
                declarationDate: { type: Type.STRING },
                declarationType: { type: Type.STRING },
                invoiceNumber: { type: Type.STRING },
                billOfLadingNumber: { type: Type.STRING },
                tripNumber: { type: Type.STRING },
                customsBrokerAr: { type: Type.STRING },
                isMetadataConsistent: { type: Type.BOOLEAN },
                metadataNotesAr: { type: Type.STRING }
              },
              required: ["declarationNumber", "isMetadataConsistent", "metadataNotesAr"]
            },
            entities: {
              type: Type.OBJECT,
              properties: {
                importerNameAr: { type: Type.STRING },
                exporterNameAr: { type: Type.STRING },
                isImporterConsistent: { type: Type.BOOLEAN },
                entityNotesAr: { type: Type.STRING }
              },
              required: ["importerNameAr", "isImporterConsistent"]
            },
            hsCodeAnalysis: {
              type: Type.OBJECT,
              properties: {
                declaredCode: { type: Type.STRING },
                descriptionAr: { type: Type.STRING },
                suggestedCode: { type: Type.STRING },
                isConsistentWithDescription: { type: Type.BOOLEAN },
                evasionRiskLevel: { type: Type.STRING, enum: ['None', 'Low', 'Medium', 'High'] },
                technicalJustificationAr: { type: Type.STRING }
              },
              required: ["declaredCode", "suggestedCode", "evasionRiskLevel"]
            },
            itemizedAnalysis: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  itemDescriptionAr: { type: Type.STRING },
                  declaredHsCode: { type: Type.STRING },
                  suggestedHsCode: { type: Type.STRING },
                  isDiscrepancyDetected: { type: Type.BOOLEAN },
                  evasionRisk: { type: Type.STRING, enum: ['None', 'Low', 'Medium', 'High'] },
                  dutyImpactAr: { type: Type.STRING },
                  justificationAr: { type: Type.STRING }
                },
                required: ["itemDescriptionAr", "declaredHsCode", "suggestedHsCode", "isDiscrepancyDetected"]
              }
            },
            tripleMatchLogistics: {
              type: Type.OBJECT,
              properties: {
                weightDeclaration: { type: Type.STRING },
                weightInvoice: { type: Type.STRING },
                weightBill: { type: Type.STRING },
                isWeightConsistent: { type: Type.BOOLEAN },
                quantityDeclaration: { type: Type.STRING },
                quantityInvoice: { type: Type.STRING },
                isQuantityConsistent: { type: Type.BOOLEAN },
                valueDeclaration: { type: Type.STRING },
                valueInvoice: { type: Type.STRING },
                isValueConsistent: { type: Type.BOOLEAN },
                discrepancyDetailsAr: { type: Type.STRING }
              },
              required: ["isWeightConsistent", "isQuantityConsistent", "isValueConsistent"]
            },
            originAndRoute: {
              type: Type.OBJECT,
              properties: {
                originDeclaredAr: { type: Type.STRING },
                sourceOfArrivalAr: { type: Type.STRING },
                portOfLoadingAr: { type: Type.STRING },
                portOfDischargeAr: { type: Type.STRING },
                destinationEntityAr: { type: Type.STRING },
                isRouteLogical: { type: Type.BOOLEAN },
                routeNotesAr: { type: Type.STRING }
              },
              required: ["isRouteLogical", "routeNotesAr"]
            },
            financialAudit: {
              type: Type.OBJECT,
              properties: {
                customsDutyAmount: { type: Type.STRING },
                calculatedExemptionValidity: { type: Type.BOOLEAN },
                dutyEvasionSuspicion: { type: Type.BOOLEAN },
                serviceFees: {
                  type: Type.OBJECT,
                  properties: {
                    amountAr: { type: Type.STRING },
                    isStandard: { type: Type.BOOLEAN },
                    statusAr: { type: Type.STRING }
                  }
                },
                financialNotesAr: { type: Type.STRING }
              },
              required: ["customsDutyAmount", "dutyEvasionSuspicion"]
            },
            regulatoryCompliance: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  entity: { type: Type.STRING },
                  restrictionTypeAr: { type: Type.STRING },
                  permitRequired: { type: Type.BOOLEAN },
                  isEvasionDetected: { type: Type.BOOLEAN },
                  actionRequiredAr: { type: Type.STRING }
                },
                required: ["entity", "isEvasionDetected", "actionRequiredAr"]
              }
            },
            riskAssessment: {
              type: Type.OBJECT,
              properties: {
                score: { type: Type.NUMBER },
                color: { type: Type.STRING, enum: ['green', 'yellow', 'red'] },
                fraudFlags: { type: Type.ARRAY, items: { type: Type.STRING } },
                inspectionNotesAr: { type: Type.STRING }
              },
              required: ["score", "color", "fraudFlags"]
            },
            verdictAr: { type: Type.STRING },
            executiveSummaryAr: { type: Type.STRING },
            trustScore: { type: Type.NUMBER }
          },
          required: ["metadata", "entities", "hsCodeAnalysis", "tripleMatchLogistics", "riskAssessment", "verdictAr", "executiveSummaryAr", "trustScore"]
        }
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    throw new CustomsAIError(getFriendlyErrorMessage(error), undefined, error);
  }
};

export const semanticHsCodeSearch = async (query: string) => {
  const ai = getAIClient();
  const tariffContext = TARIFF_DATA.map(t => `${t.hsCode}: ${t.descriptionAr} / ${t.descriptionEn}`).join('\n');
  const prompt = `بناءً على بيانات التعريفة الجمركية التالية:
${tariffContext}

ابحث عن الرموز المنسقة (HS Codes) الأكثر صلة باستعلام المنتج التالي: "${query}".
قدم الرموز المقترحة من القائمة، مع التبرير، ومستوى المخاطرة، ونصيحة تكتيكية باللغة العربية.
إذا لم يوجد تطابق مباشر in القائمة، اقترح أقرب رموز منطقية بناءً على المعايير الدولية.
أرجع النتيجة بصيغة JSON صالحة فقط.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: { 
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            suggestedHsCodes: { type: Type.ARRAY, items: { type: Type.STRING } },
            searchReasoningAr: { type: Type.STRING },
            saifTacticalAdviceAr: { type: Type.STRING },
            riskLevel: { type: Type.STRING, enum: ['Low', 'Medium', 'High'] }
          },
          required: ["suggestedHsCodes", "searchReasoningAr", "saifTacticalAdviceAr", "riskLevel"]
        }
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    throw new CustomsAIError(getFriendlyErrorMessage(error), undefined, error);
  }
};

export const fetchLiveGoldPricesFromSource = async () => {
  const ai = getAIClient();
  const prompt = `Provide current live gold prices in UAE (AED) for 24K, 22K, 21K, 18K. Include ounce and kilogram prices. Return JSON.`;
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: { 
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            rates: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  carat: { type: Type.STRING },
                  sellPrice: { type: Type.NUMBER },
                  usdSell: { type: Type.NUMBER },
                  label: { type: Type.STRING }
                }
              }
            },
            ouncePrice: { type: Type.NUMBER },
            kilogramPrice: { type: Type.NUMBER },
            lastUpdatedSource: { type: Type.STRING },
            marketStatusAr: { type: Type.STRING }
          },
          required: ["rates", "ouncePrice", "kilogramPrice", "lastUpdatedSource", "marketStatusAr"]
        }
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    throw new CustomsAIError(getFriendlyErrorMessage(error), undefined, error);
  }
};

export const analyzeBodyLanguage = async (base64Image: string) => {
  const ai = getAIClient();
  const prompt = `Analyze the body language and visual feed in this image for customs security. Focus specifically on detecting suspicious behavior patterns, micro-expressions, posture anomalies, and signs of deception or concealed items. Provide a detailed assessment of nervousness, list specific suspicious signs observed, and give a clear recommendation. Return JSON.`;
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [{ parts: [{ inlineData: { mimeType: 'image/jpeg', data: base64Image } }, { text: prompt }] }],
      config: { 
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            nervousnessLevel: { type: Type.NUMBER },
            suspiciousSigns: { type: Type.ARRAY, items: { type: Type.STRING } },
            recommendationAr: { type: Type.STRING },
            detailedAnalysisAr: { type: Type.STRING },
            threatLevel: { type: Type.STRING, enum: ['Low', 'Medium', 'High'] }
          },
          required: ["nervousnessLevel", "suspiciousSigns", "recommendationAr", "detailedAnalysisAr", "threatLevel"]
        }
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    throw new CustomsAIError(getFriendlyErrorMessage(error), undefined, error);
  }
};

export const analyzeGoldImage = async (base64Image: string, physicalContext: string) => {
  const ai = getAIClient();
  const prompt = `Analyze this precious metal item. Context: ${physicalContext}. Estimate karat and purity. Return JSON.`;
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [{ parts: [{ inlineData: { mimeType: 'image/jpeg', data: base64Image } }, { text: prompt }] }],
      config: { 
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            materialType: { type: Type.STRING, enum: ['Gold', 'Silver', 'Diamond', 'Other'] },
            karat: { type: Type.STRING },
            purity: { type: Type.NUMBER },
            detectedSigns: { type: Type.ARRAY, items: { type: Type.STRING } },
            recommendationAr: { type: Type.STRING },
            confidence: { type: Type.NUMBER },
            estimatedValue: { type: Type.NUMBER },
            globalSpotPrice: { type: Type.STRING }
          },
          required: ["materialType", "detectedSigns", "recommendationAr", "confidence", "estimatedValue", "globalSpotPrice"]
        }
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    throw new CustomsAIError(getFriendlyErrorMessage(error), undefined, error);
  }
};

export const semanticKnowledgeSearch = async (query: string) => {
  const ai = getAIClient();
  const kbContext = KNOWLEDGE_BASE.map(k => `ID: ${k.id}, Category: ${k.category}, Question: ${k.question}, Answer: ${k.answer}`).join('\n---\n');
  const prompt = `بناءً على قاعدة المعرفة الجمركية التالية:
${kbContext}

ابحث عن الحالات المطابقة لموقف المستخدم: "${query}".
قم بتقييم الملاءمة بناءً على السياق والآثار القانونية، وليس فقط الكلمات المفتاحية.
أرجع قائمة بمعرفات العناصر المطابقة (على الأقل 1، وبحد أقصى 3) مع درجة مطابقة (0-100) وتبرير موجز باللغة العربية (reasoningAr) يوضح سبب التطابق.
أرجع النتيجة بصيغة JSON صالحة فقط.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: { 
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.INTEGER },
              score: { type: Type.NUMBER },
              reasoningAr: { type: Type.STRING }
            },
            required: ["id", "score", "reasoningAr"]
          }
        }
      }
    });
    return JSON.parse(response.text || '[]');
  } catch (error) {
    throw new CustomsAIError(getFriendlyErrorMessage(error), undefined, error);
  }
};

export const analyzeVirtualInspection = async (imageUrl: string, type: string) => {
  const ai = getAIClient();
  const prompt = `Analyze this virtual inspection scenario of type "${type}". Check for threats. Return JSON.`;
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: { 
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            threatDetected: { type: Type.BOOLEAN },
            saifDialectAdviceAr: { type: Type.STRING }
          },
          required: ["threatDetected", "saifDialectAdviceAr"]
        }
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    throw new CustomsAIError(getFriendlyErrorMessage(error), undefined, error);
  }
};
