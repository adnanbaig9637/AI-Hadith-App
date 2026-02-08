import { config } from 'dotenv';
config();

import '@/ai/flows/ai-search-for-hadith.ts';
import '@/ai/flows/summarize-hadith.ts';
import '@/ai/flows/suggest-follow-up-questions.ts';