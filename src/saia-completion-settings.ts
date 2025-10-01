/**
 * Model IDs for SAIA completion models
 */
export type SAIACompletionModelId =
  | 'meta-llama-3.1-8b-instruct'
  | 'openai-gpt-oss-120b'
  | 'llama-3.3-70b-instruct'
  | 'teuken-7b-instruct-research'
  | 'mistral-large-instruct'
  | 'qwen3-32b'
  | 'qwen2.5-coder-32b-instruct'
  | 'codestral-22b'
  | 'qwen3-235b-a22b'
  | 'qwq-32b'
  | 'deepseek-r1'
  | 'meta-llama-3.1-8b-rag'
  | 'llama-3.1-sauerkrautlm-70b-instruct'
  | (string & {});

export interface SAIACompletionSettings {
  /**
   * The model ID to use for text completions.
   * @default 'meta-llama-3.1-8b-instruct'
   */
  model?: SAIACompletionModelId;
}
