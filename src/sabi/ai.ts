import { FunctionsHttpError } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { ITEMS, type Area } from './data';

// All AI calls go through Supabase Edge Functions, which hold the Gemini API key.
const catalog = () => ITEMS.map(({ id, name, unit }) => ({ id, name, unit }));

async function call<T>(fn: string, body: unknown): Promise<T> {
  const { data, error } = await supabase.functions.invoke(fn, { body });
  if (error) {
    let message = 'Something went wrong. Try again.';
    if (error instanceof FunctionsHttpError) {
      try {
        message = (await error.context.json()).error ?? message;
      } catch {
        /* keep default message */
      }
    }
    throw new Error(message);
  }
  if (data?.error) throw new Error(data.error);
  return data as T;
}

export const parseList = (text: string) =>
  call<{ matched: { itemId: string; qty: number }[]; unmatched: string[] }>('parse-list', { text, items: catalog() });

export interface TagReading {
  itemId: string | null;
  price: number | null;
  unitOnTag: string;
  confidence: 'high' | 'medium' | 'low';
}

export const readPriceTag = (imageBase64: string, mimeType: string) =>
  call<TagReading>('read-price-tag', { imageBase64, mimeType, items: catalog() });

export interface TipLine {
  name: string;
  unit: string;
  qty: number;
  prices: Record<string, number>;
  weekChange: number;
}

export const getBasketTips = (payload: {
  area: Area;
  lines: TipLine[];
  totals: { market: string; total: number }[];
  splitTotal: number;
}) => call<{ tips: string[] }>('basket-tips', payload);

// Shrink a phone photo before upload: max 1024px on the long side, JPEG.
export async function photoToJpegBase64(file: File, maxSide = 1024): Promise<string> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return canvas.toDataURL('image/jpeg', 0.8).split(',')[1];
}
