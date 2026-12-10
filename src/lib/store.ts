import { promises as fs } from "fs";
import path from "path";
import { Quote, Settings } from "./types";

type DB = { quotes: Quote[]; settings: Settings };

const DB_PATH = process.env.DATA_PATH || path.join(process.cwd(), "data", "db.json");

const defaultSettings: Settings = {
  companyName: "Acme HVAC & Cooling",
  companyEmail: "owner@acmehvac.com",
  companyPhone: "(555) 123-4567",
  logoText: "ACME HVAC",
  defaultDepositPct: 30,
  taxRatePct: 8.5,
  terms:
    "Deposit is due upon acceptance to schedule work. Remaining balance due upon completion. Quote valid for 14 days. Labor and materials guaranteed for 1 year.",
};

const defaultDB: DB = { quotes: [], settings: defaultSettings };

async function ensure(): Promise<void> {
  await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
  try {
    await fs.access(DB_PATH);
  } catch {
    await fs.writeFile(DB_PATH, JSON.stringify(defaultDB, null, 2));
  }
}

export async function readDB(): Promise<DB> {
  await ensure();
  const raw = await fs.readFile(DB_PATH, "utf8");
  const parsed = JSON.parse(raw) as Partial<DB>;
  return {
    settings: { ...defaultSettings, ...(parsed.settings || {}) },
    quotes: Array.isArray(parsed.quotes) ? parsed.quotes : [],
  };
}

export async function writeDB(db: DB): Promise<void> {
  await ensure();
  await fs.writeFile(DB_PATH, JSON.stringify(db, null, 2));
}

export async function getSettings(): Promise<Settings> {
  return (await readDB()).settings;
}

export async function saveSettings(settings: Settings): Promise<Settings> {
  const db = await readDB();
  db.settings = settings;
  await writeDB(db);
  return settings;
}

export async function listQuotes(): Promise<Quote[]> {
  const db = await readDB();
  return db.quotes.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export async function getQuote(id: string): Promise<Quote | undefined> {
  const db = await readDB();
  return db.quotes.find((q) => q.id === id);
}

export async function upsertQuote(quote: Quote): Promise<Quote> {
  const db = await readDB();
  const i = db.quotes.findIndex((q) => q.id === quote.id);
  if (i >= 0) db.quotes[i] = quote;
  else db.quotes.unshift(quote);
  await writeDB(db);
  return quote;
}

export function nextNumber(quotes: Quote[]): string {
  const n = quotes.length + 1001;
  return `Q-${n}`;
}
