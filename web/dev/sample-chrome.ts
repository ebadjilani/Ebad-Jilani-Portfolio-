// Header and footer for single sample pages.
import { buildHome, isHomeReady } from '../src/lib/site/home.ts';
import { fullContent } from './fixtures/home.ts';

export function sampleHome(homePath: string) {
  if (!isHomeReady(fullContent)) {
    throw new Error('Sample content is incomplete.');
  }
  return buildHome(fullContent, { homePath, routes: ['/'] });
}
