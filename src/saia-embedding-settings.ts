/**
 * Model IDs for SAIA embedding models
 */
export type SAIAEmbeddingModelId =
  | 'e5-mistral-7b-instruct'
  | 'multilingual-e5-large-instruct'
  | 'qwen3-embedding-4b'
  | (string & {});

export interface SAIAEmbeddingSettings {
  /**
   * The model ID to use for embeddings.
   * @default 'e5-mistral-7b-instruct'
   */
  model?: SAIAEmbeddingModelId;

  // /**
  //  * The number of dimensions the resulting output embeddings should have.
  //  */
  // dimensions?: number;

  // /**
  //  * A unique identifier representing your end-user.
  //  */
  // user?: string;
}
