import type { Locale } from '../config';
import type { PageCopy } from './types';
import fr from './fr';
import ar from './ar';
import darija from './darija';
import en from './en';
import es from './es';

export const COPY: Record<Locale, PageCopy> = { fr, ar, darija, en, es };
export const copy = (l: Locale) => COPY[l];
