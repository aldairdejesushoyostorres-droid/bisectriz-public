// Originality manifest: a record of the exact text that passed the gate.
//
// check-originality.mjs needs the official practice tests, which never leave
// the owner's machine, so CI cannot run it. Instead, a passing local run writes
// a fingerprint of every question's checked text (stem + options) here, and CI
// (verify-originality-manifest.mjs) fails if any question is new or changed
// since the last passing run. Fingerprints are one-way hashes of OUR text; no
// official material is stored.

import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));

export const MANIFEST_PATH = path.join(here, 'originality-manifest.json');

/** The text the gate compares against the official tests. */
export const checkedText = (q) => [q.question, ...(q.options || [])].join('\n');

export const fingerprint = (q) =>
  crypto.createHash('sha256').update(checkedText(q)).digest('hex').slice(0, 16);
