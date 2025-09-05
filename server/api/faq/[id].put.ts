import { defineEventHandler, readBody } from 'h3';
import { readFaq, writeFaq } from './faqUtils';
import type { FaqUpdatePayload } from '~/types/faq/FaqTypes';

export default defineEventHandler(async (event) => {
  const body = await readBody<FaqUpdatePayload>(event);
  const items = await readFaq();

  const idx = items.findIndex(i => i.id === body.id);
  if (idx === -1) return { status: 404, message: 'Not found' };

  items[idx] = { ...items[idx], ...body, updatedAt: new Date().toISOString() };
  await writeFaq(items);

  return { status: 200, item: items[idx] };
});
