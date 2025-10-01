/**
 * Model IDs for SAIA vision models (multimodal models that can analyze images)
 *
 * These models accept both text and image inputs for image understanding and analysis.
 *
 * Note: The API specification is compatible with the OpenAI Vision API. However,
 * fetching images from the web is not supported - images must be uploaded as part
 * of the requests (base64 encoded or as file uploads).
 */
export type SAIAImageModelId =
  | 'gemma-3-27b-it' // Text + Image input
  | 'medgemma-27b-it' // Text + Image input (medical domain)
  | 'internvl2.5-8b' // Text + Image input
  | 'qwen2.5-vl-72b-instruct' // Text + Image + Video input
  | (string & {});

export interface SAIAImageSettings {
  /**
   * The model ID to use for vision/image understanding tasks.
   * @default 'gemma-3-27b-it'
   */
  model?: SAIAImageModelId;
}
