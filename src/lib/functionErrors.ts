import { FunctionsHttpError } from '@supabase/supabase-js';

/**
 * supabase.functions.invoke() reports any non-2xx reply as a generic
 * "non-2xx status code" error. This digs out the message our edge function
 * actually sent, so the UI can react to it.
 */
export const getFunctionErrorMessage = async (error: unknown): Promise<string> => {
  if (error instanceof FunctionsHttpError) {
    try {
      const body = await error.context.json();
      if (body?.error) return String(body.error);
    } catch {
      // body was not JSON, fall through
    }
  }
  return error instanceof Error ? error.message : '';
};

/** Turn a server message into something a person can act on. */
export const toUserMessage = (serverMessage: string, fallback: string): string => {
  const m = serverMessage.toLowerCase();
  if (m.includes('rate limit') || m.includes('429')) {
    return 'Too many requests right now. Wait a minute and try again.';
  }
  if (m.includes('api key')) {
    return 'The AI service is not set up correctly. Check the Gemini API key on the server.';
  }
  if (m.includes('blocked')) {
    return 'The AI declined that request. Try different preferences.';
  }
  return fallback;
};
