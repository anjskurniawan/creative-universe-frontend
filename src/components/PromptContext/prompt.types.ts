export interface PromptContext {
  id: string;
  label: string;
}

export interface PromptCommand {
  id: string;
  label: string;
  text: string;
}

export interface PromptSuggestion {
  label: string;
  prefix: string;
  context: PromptContext;
}
