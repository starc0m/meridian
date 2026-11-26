import { createContext, useContext } from 'react';

export const LangContext = createContext(null);

export function useLang() {
  const ctx = useContext(LangContext);
  if (ctx === null) {
    throw new Error('useLang must be used within a <LangProvider>');
  }
  return ctx;
}
