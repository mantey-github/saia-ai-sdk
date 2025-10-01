import type { LanguageModelV2, EmbeddingModelV2, ImageModelV2 } from '@ai-sdk/provider';
import { OpenAICompatibleChatLanguageModel, OpenAICompatibleCompletionLanguageModel, OpenAICompatibleEmbeddingModel, OpenAICompatibleImageModel } from '@ai-sdk/openai-compatible';
import type { SAIAChatModelId, SAIAChatSettings } from './saia-chat-settings';
import type { SAIACompletionModelId, SAIACompletionSettings } from './saia-completion-settings';
import type { SAIAEmbeddingModelId, SAIAEmbeddingSettings } from './saia-embedding-settings';
import type { SAIAImageModelId, SAIAImageSettings } from './saia-image-settings';
import { loadApiKey, withoutTrailingSlash, type FetchFunction } from '@ai-sdk/provider-utils';

export interface SAIAProviderOptions {
  /**
   * SAIA API key.
   * Can also be set via the SAIA_API_KEY environment variable.
   */
  apiKey?: string;

  /**
   * Custom base URL for the SAIA API.
   * @default 'https://chat-ai.academiccloud.de/v1'
   */
  baseURL?: string;

  /**
   * Custom headers to include in requests.
   */
  headers?: Record<string, string>;

  /**
   * Optional custom url query parameters to include in request urls.
   */
  queryParams?: Record<string, string>;

  /**
   * Custom fetch implementation. You can use it as a middleware to intercept requests,
   * or to provide a custom fetch implementation for e.g. testing.
   */
  fetch?: FetchFunction;
}

const SAIA_BASE_URL = 'https://chat-ai.academiccloud.de/v1';

export interface SAIAProvider {
  /**
   * Creates a model for text generation.
   */
  (
    modelId: SAIAChatModelId,
    settings?: SAIAChatSettings,
  ): LanguageModelV2;

  /**
   * Creates a chat model for text generation.
   */
  chatModel(
    modelId: SAIAChatModelId,
    settings?: SAIAChatSettings,
  ): LanguageModelV2;

  /**
   * Creates a completion model for text generation.
   */
  completionModel(
    modelId: SAIACompletionModelId,
    settings?: SAIACompletionSettings,
  ): LanguageModelV2;

  /**
   * Creates a text embedding model for text generation.
   */
  textEmbeddingModel(
    modelId: SAIAEmbeddingModelId,
    settings?: SAIAEmbeddingSettings,
  ): EmbeddingModelV2<string>;

  /**
   * Creates an image model for image generation.
   */
  imageModel(
    modelId: SAIAImageModelId,
    settings?: SAIAImageSettings,
  ): ImageModelV2;
}

/**
 * Creates a SAIA provider instance for use with the Vercel AI SDK.
 *
 * @Saia
 * ```typescript
 * import { createSaia } from '@mantey/saia-ai-sdk';
 *
 * const saia = createSaia({
 *   apiKey: process.env.SAIA_API_KEY,
 * });
 *
 * const model = saia('gpt-4o-mini');
 * ```
 *
 * @param options - Configuration options for the SAIA provider
 * @returns A SAIA provider instance compatible with Vercel AI SDK
 */
export function createSaia(
  options: SAIAProviderOptions = {},
): SAIAProvider {
  const baseURL = withoutTrailingSlash(
    options.baseURL ?? SAIA_BASE_URL,
  );

  const getHeaders = () => ({
    Authorization: `Bearer ${loadApiKey({
      apiKey: options.apiKey,
      environmentVariableName: 'SAIA_API_KEY',
      description: 'SAIA API key',
    })}`,
    ...options.headers,
  });

  interface CommonModelConfig {
    provider: string;
    url: ({ path }: { path: string }) => string;
    headers: () => Record<string, string>;
    fetch?: FetchFunction;
  }

  const getCommonModelConfig = (modelType: string): CommonModelConfig => {
    const config: CommonModelConfig = {
      provider: `saia.${modelType}`,
      url: ({ path }) => {
        const url = new URL(`${baseURL}${path}`);
        if (options.queryParams) {
          url.search = new URLSearchParams(options.queryParams).toString();
        }
        return url.toString();
      },
      headers: getHeaders,
    };

    if (options.fetch) {
      config.fetch = options.fetch;
    }

    return config;
  };

  const createChatModel = (
    modelId: SAIAChatModelId,
    _settings: SAIAChatSettings = {}, // TODO: Use settings when supported by the underlying API
  ) => {
    return new OpenAICompatibleChatLanguageModel(
      modelId,
      getCommonModelConfig('chat'),
    );
  };

  const createCompletionModel = (
    modelId: SAIACompletionModelId,
    _settings: SAIACompletionSettings = {}, // TODO: Use settings when supported by the underlying API
  ) =>
    new OpenAICompatibleCompletionLanguageModel(
      modelId,
      getCommonModelConfig('completion'),
    );

  const createTextEmbeddingModel = (
    modelId: SAIAEmbeddingModelId,
    _settings: SAIAEmbeddingSettings = {}, // TODO: Use settings when supported by the underlying API
  ) =>
    new OpenAICompatibleEmbeddingModel(
      modelId,
      getCommonModelConfig('embedding'),
    );

  const createImageModel = (
    modelId: SAIAImageModelId,
    _settings: SAIAImageSettings = {}, // TODO: Use settings when supported by the underlying API
  ) =>
    new OpenAICompatibleImageModel(
      modelId,
     getCommonModelConfig('image'),
    );

  const provider = (
    modelId: SAIAChatModelId,
    settings?: SAIAChatSettings,
  ) => createChatModel(modelId, settings);

  provider.completionModel = createCompletionModel;
  provider.chatModel = createChatModel;
  provider.textEmbeddingModel = createTextEmbeddingModel;
  provider.imageModel = createImageModel;

  return provider;
}

/**
 * Type for SAIA model IDs (all supported models)
 */
export type SAIAModelId = SAIAChatModelId | SAIACompletionModelId | SAIAEmbeddingModelId | SAIAImageModelId;

/**
 * Default SAIA provider instance
 *
 * @Saia
 * ```typescript
 * import { saia } from '@mantey/saia-ai-sdk';
 *
 * const model = saia('gpt-4o-mini');
 * ```
 */
export const saia = createSaia();
