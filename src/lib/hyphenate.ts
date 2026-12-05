// The library is CommonJS: each language module exports { hyphenate, hyphenateSync }.
import en from 'hyphen/en-us/index.js';
import pt from 'hyphen/pt/index.js';
import type { Lang } from '../data/types';

const SHY = '­';

/**
 * Adds soft hyphens to running text (HTML tags are left alone), so justified lines break
 * evenly in every browser, also in those without hyphenation dictionaries.
 * Domains and slash-joined terms (julianarangel.adv.br, ETL/ELT) are never split.
 */
export function hyphenate(html: string, lang: Lang): string {
  const out = (lang === 'pt' ? pt : en).hyphenateSync(html, { minWordLength: 5 });
  return out.replace(/[^\s<>]*[./][^\s<>]*/g, (token) => (/[a-z][./][a-z]/i.test(token) ? token.replaceAll(SHY, '') : token));
}
