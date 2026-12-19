export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function withBasePath(path: string): string {
  return `${BASE_PATH}${path}`;
}

export type MessageRole = "user" | "assistant";

export interface SelectedImage {
  dataUrl: string;
  base64: string;
  mimeType: string;
  name: string;
}

export interface CaseContext {
  customerName: string;
  orderId: string;
  productName: string;
  incidentId: string;
  agentName: string;
}

export interface RelatedScenario {
  id: string;
  category: string;
  scenario: string;
  subScenario?: string;
  mandatoryChecks?: string[];
  agentGuidance?: string[];
  emailSubject?: string;
  emailTemplate?: string;
}

export interface SopStructuredReply {
  scenarioId?: string;
  category?: string;
  scenario?: string;
  mandatoryChecks?: string[];
  agentGuidance?: string[];
  emailSubject?: string;
  emailTemplate?: string;
  imageSummary?: string;
  relatedScenarios?: RelatedScenario[];
}

export interface Message extends SopStructuredReply {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: string;
  imageUrl?: string;
}

export interface Conversation {
  id: string;
  title: string;
  updatedAt: string;
  messages: Message[];
}

export interface StarterPrompt {
  title: string;
  description: string;
  prompt: string;
}

export const STARTER_PROMPTS: StarterPrompt[] = [
  {
    title: "Delayed Delivery",
    description: "Check existing Task rules, WhatsApp OFD & get email reply",
    prompt: "Customer says order is delayed and asking where is my order",
  },
  {
    title: "Wrong Product (WPR)",
    description: "48h TAT, barcode & tag image checks + probing email",
    prompt: "Customer received wrong product (WPR) and wants resolution",
  },
  {
    title: "Missing Product",
    description: "Fatal check on return/exchange + 3 probing questions",
    prompt: "Customer says item is missing from the delivered packet",
  },
  {
    title: "Non-Registered Email",
    description: "2-step verification points & security response template",
    prompt: "Customer contacted from an unregistered / different email account",
  },
];
