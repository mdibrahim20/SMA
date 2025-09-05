import { defineEventHandler, getQuery } from 'h3';
import type { FaqRow } from '~/types/faq/FaqTypes';
import { readFaq } from './faqUtils';

export default defineEventHandler(async (event) => {
  const q = getQuery(event);
  const page = parseInt((q.page as string) || '1');
  const itemsPerPage = parseInt((q.itemsPerPage as string) || '10');
  const search = (q.search as string) || '';
  const sortKey = (q.sortKey as keyof FaqRow | undefined);
  const sortOrder = q.sortOrder === 'desc' ? 'desc' : 'asc';

  let rows = await readFaq();

  if (search) {
    const s = search.toLowerCase();
    rows = rows.filter(r => Object.values(r).some(v => String(v ?? '').toLowerCase().includes(s)));
  }

  if (sortKey) {
    rows.sort((a, b) => {
      const av = a[sortKey], bv = b[sortKey];
      if (typeof av === 'number' && typeof bv === 'number') return sortOrder === 'desc' ? bv - av : av - bv;
      return sortOrder === 'desc'
        ? String(bv ?? '').localeCompare(String(av ?? ''))
        : String(av ?? '').localeCompare(String(bv ?? ''));
    });
  }

  const total = rows.length;
  const start = (page - 1) * itemsPerPage;
  const items = rows.slice(start, start + itemsPerPage);

  return { items, total };
});
