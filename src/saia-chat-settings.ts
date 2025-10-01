/**
 * Model IDs for SAIA chat models
 */
export type SAIAChatModelId =
  // General text
  | 'meta-llama-3.1-8b-instruct'
  | 'openai-gpt-oss-120b'
  | 'llama-3.3-70b-instruct'
  | 'teuken-7b-instruct-research'
  | 'mistral-large-instruct'
  | 'qwen3-32b'
  // Code
  | 'qwen2.5-coder-32b-instruct'
  | 'codestral-22b'
  // Reasoning
  | 'qwen3-235b-a22b'
  | 'qwq-32b'
  | 'deepseek-r1'
  // RAG-enabled
  | 'meta-llama-3.1-8b-rag'
  | 'llama-3.1-sauerkrautlm-70b-instruct'
  // Allow custom strings
  | (string & {});

export interface SAIAChatSettings {
  /**
   * The model ID to use for chat completions.
   * @default 'meta-llama-3.1-8b-instruct'
   */
  model?: SAIAChatModelId;

  // /**
  //  * Maximum number of tokens to generate.
  //  */
  // maxTokens?: number;

  // /**
  //  * Temperature for sampling.
  //  */
  // temperature?: number;
  
  // /**
  //  * A unique identifier representing your end-user.
  //  */
  // user?: string;
}
