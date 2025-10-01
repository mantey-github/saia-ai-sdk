import 'dotenv/config';
import {generateText, streamText} from 'ai'
import {saia, createSaia} from '../src/index.js'

// const saiaInstance = createSaia({
//   apiKey: process.env.SAIA_API_KEY || 'test-api-key',
// });

const { text } = await generateText({
  model: saia('meta-llama-3.1-8b-instruct'),
  prompt: 'Hello, how are you?',
});

// const { text } = await generateText({
//   model: saiaInstance('meta-llama-3.1-8b-instruct'),
//   prompt: 'Explain quantum computing in simple terms',
// });

// const { textStream } = await streamText({
//   model: saia('meta-llama-3.1-8b-instruct'),
//   prompt: 'Count from 1 to 10',
// });

// for await (const chunk of textStream) {
//   process.stdout.write(chunk);
// }

console.log(text)