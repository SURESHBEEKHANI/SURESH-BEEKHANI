const RENAMED_CATEGORIES: Record<string, string> = {
  "ai-audit": "ai-strategy",
  "ai-development": "custom-ai-engineering",
  "ai-automation": "intelligent-automation",
  "agentic-ai": "agentic-ai-systems",
  "chatbot-development": "conversational-ai-solutions",
  "web-development": "digital-product-development",
  "custom-software-development": "custom-software-engineering",
};

export const normalizeBlogCategory = (category?: string | null): string | undefined =>
  category ? RENAMED_CATEGORIES[category] ?? category : undefined;
