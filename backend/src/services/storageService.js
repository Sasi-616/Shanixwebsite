import { mkdir, readFile, writeFile } from 'fs/promises';
import { dirname, resolve } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = resolve(__dirname, '../../data');

async function appendJsonRecord(filename, record) {
  await mkdir(DATA_DIR, { recursive: true });
  const filePath = resolve(DATA_DIR, filename);
  let records = [];
  try {
    const raw = await readFile(filePath, 'utf-8');
    records = JSON.parse(raw);
    if (!Array.isArray(records)) records = [];
  } catch {
    records = [];
  }
  records.push(record);
  await writeFile(filePath, JSON.stringify(records, null, 2), 'utf-8');
  return record;
}

export function saveEnquiry(data) {
  return appendJsonRecord('enquiries.json', {
    id: crypto.randomUUID(),
    ...data,
    createdAt: new Date().toISOString(),
  });
}

export function saveSubscriber(email) {
  return appendJsonRecord('subscribers.json', {
    id: crypto.randomUUID(),
    email,
    createdAt: new Date().toISOString(),
  });
}
