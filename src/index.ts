/**
 * @mantey/saia-ai-sdk
 *
 * Vercel AI SDK provider for GWDG's SAIA (Scalable Artificial Intelligence Accelerator) API.
 * This package provides an OpenAI-compatible interface for the SAIA API.
 *
 * @example
 * ```typescript
 * import { createSaia } from '@mantey/saia-ai-sdk';
 * import { generateText } from 'ai';
 *
 * const saia = createSaia({
 *   apiKey: process.env.SAIA_API_KEY,
 * });
 *
 * const { text } = await generateText({
 *   model: saia('meta-llama-3.1-8b-instruct'),
 *   prompt: 'Hello, how are you?',
 * });
 * ```
 */


export { createSaia, saia } from './saia-provider';

export type { SAIAProviderOptions, SAIAModelId } from './saia-provider';

export type { SAIAChatModelId, SAIAChatSettings } from './saia-chat-settings';

export type { SAIACompletionModelId, SAIACompletionSettings } from './saia-completion-settings';

export type { SAIAEmbeddingModelId, SAIAEmbeddingSettings } from './saia-embedding-settings';

export type { SAIAImageModelId, SAIAImageSettings } from './saia-image-settings';
