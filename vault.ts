import { IngestedDocument } from './types';
import { displacementLog } from './vault-content/displacement-log';
import { gaslightersDelight } from './vault-content/gaslighters-delight';

/**
 * DEVELOPMENT VAULT
 * To add a new document:
 * 1. Create a new file in `vault-content/`.
 * 2. Import and add it to the RAW_VAULT array below.
 * 3. The ingestion engine will automatically map this into the graph on next hot-reload.
 */
const RAW_VAULT: IngestedDocument[] = [
  displacementLog,
  gaslightersDelight
];

/**
 * INTEGRITY CHECKER
 * Enforces "Slug Integrity" as defined in the Scalability Manifesto.
 * Ensures all manual links are kebab-case IDs, not titles.
 */
function validateIntegrity(vault: IngestedDocument[]) {
  vault.forEach(doc => {
    doc.linksTo?.forEach(link => {
      if (link.match(/\s/) || link !== link.toLowerCase()) {
        console.warn(`[Integrity Warning] Link target '${link}' in '${doc.title}' may not be a valid ID. Use kebab-case slugs only.`);
      }
    });
  });
  return vault;
}

export const VAULT = validateIntegrity(RAW_VAULT);
