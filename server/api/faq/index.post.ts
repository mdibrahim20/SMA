import { defineEventHandler, readBody } from 'h3';
import { readFaq, writeFaq } from './faqUtils';
import type { FaqCreatePayload, FaqRow } from '~/types/faq/FaqTypes';

export default defineEventHandler(async (event) => {
  const body = await readBody<FaqCreatePayload>(event);
  const items = await readFaq();

  const newId = (Math.max(0, ...items.map(i => parseInt(i.id))) + 1).toString();
  const now = new Date().toISOString();

  const row: FaqRow = { id: newId, createdAt: now, updatedAt: now, ...body };
  items.unshift(row);
  await writeFaq(items);

  return { status: 201, item: row };
});
