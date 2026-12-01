import { projects } from './projects';
import type { Highlight } from './site';
import { tenureCopy, type Tenure } from './tenure';

const WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'] as const;

/** Returns a capitalized word for small product counts so headline text stays synced with data. */
export function productCountWord(count: number): string {
  return WORDS[count] ?? String(count);
}

/** Counts are derived from the project list so they cannot drift from it. */
const webProducts = projects.filter((p) => p.kind === 'Web product').length;
const openSource = projects.filter((p) => p.kind === 'Open source').length;
const androidApps = projects.filter((p) => p.kind === 'Android app').length;

/** Builds the four summary highlights shown beneath the Work section heading. */
export const highlightsFor = (tenure: Tenure): readonly Highlight[] => [
  { value: tenureCopy.glanceValue(tenure), label: tenureCopy.glanceLabel },
  { value: String(webProducts), label: 'live web & AI products' },
  { value: String(openSource), label: 'open-source tools on npm' },
  { value: String(androidApps), label: 'Android apps in testing' },
];
