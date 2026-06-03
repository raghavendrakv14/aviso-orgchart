import { Contact360Data } from '@/types/contact360';
import { nvidiaContact360Data } from './nvidia';
import { microsoftContact360Data } from './microsoft';
import { openaiContact360Data } from './openai';
import { anthropicContact360Data } from './anthropic';
import { netappContact360Data } from './netapp';
import { lenovoContact360Data } from './lenovo';

export const contact360Map: Record<string, Contact360Data> = {
  ...nvidiaContact360Data,
  ...microsoftContact360Data,
  ...openaiContact360Data,
  ...anthropicContact360Data,
  ...netappContact360Data,
  ...lenovoContact360Data,
};
