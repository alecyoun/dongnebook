import 'dotenv/config';                  // .env의 키를 읽어 옴
import fs from 'node:fs';
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// 1) 음성 → 글
const transcript = await openai.audio.transcriptions.create({
  file: fs.createReadStream('./example.m4a'),
  model: 'gpt-transcribe',
  languages: ['ko'],
});
console.log('변환된 글:', transcript.text);

// 2) 글 → 키워드, 요약, 감정
const result = await openai.chat.completions.create({
  model: 'gpt-6-luna',
  messages: [{ role: 'user', content:
    `다음 고객 음성의 핵심 키워드 3개, 한 문장 요약, 감정(긍정/중립/부정)을 알려줘.\n${transcript.text}` }],
});
console.log(result.choices[0].message.content);
