import { promises as fs } from 'fs';
import { resolve } from 'path';
import type { FaqRow } from '~/types/faq/FaqTypes';

const filePath = resolve('server/json/faq.json');

export async function readFaq(): Promise<FaqRow[]> {
  const txt = await fs.readFile(filePath, 'utf-8').catch(async () => {
    await fs.writeFile(filePath, JSON.stringify({ items: [] }, null, 2), 'utf-8');
    return '{"items":[]}';
  });
  const parsed = JSON.parse(txt) as { items: FaqRow[] };
  return parsed.items ?? [];
}

export async function writeFaq(items: FaqRow[]) {
  await fs.writeFile(filePath, JSON.stringify({ items }, null, 2), 'utf-8');
}
