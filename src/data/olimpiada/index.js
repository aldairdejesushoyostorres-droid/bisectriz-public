// The original "Olimpiada" bank (PLAN F4/F5), assembled from one module per grade
// as the batches arrive (F4-2: secondary, ~25 per batch; F5-1: primary). Format and
// checks: ./schema.js. Coverage plan: `npm run olimpiada:coverage`.
import { S1_PROBLEMS } from './s1.js';
import { S2_PROBLEMS } from './s2.js';
import { S3_PROBLEMS } from './s3.js';
import { S4_PROBLEMS } from './s4.js';
import { S5_PROBLEMS } from './s5.js';
import { P5_PROBLEMS } from './p5.js';
import { P6_PROBLEMS } from './p6.js';

export const OLIMPIADA_PROBLEMS = [...S1_PROBLEMS, ...S2_PROBLEMS, ...S3_PROBLEMS, ...S4_PROBLEMS, ...S5_PROBLEMS, ...P5_PROBLEMS, ...P6_PROBLEMS];
