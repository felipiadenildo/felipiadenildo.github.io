// Types for the hyphenation library (CommonJS, no bundled types).
interface Hyphenator {
  hyphenateSync(text: string, options?: { minWordLength?: number }): string;
}
declare module 'hyphen/en-us/index.js' {
  const h: Hyphenator;
  export default h;
}
declare module 'hyphen/pt/index.js' {
  const h: Hyphenator;
  export default h;
}
