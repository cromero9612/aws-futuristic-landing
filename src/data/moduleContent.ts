import type { ContentBlock } from '../types';
import { batch1 } from './moduleContentBatch1';
import { batch2 } from './moduleContentBatch2';
import { batch3 } from './moduleContentBatch3';
import { moduleVideos } from './moduleContentVideos';
import { clfPart1 } from './moduleContentCLF_part1';
import { clfPart2 } from './moduleContentCLF_part2';

// Merge all batch content with video blocks for each module.
// Video blocks are placed first so the video appears at the top of supplementary content.
const combined: Record<string, ContentBlock[]> = {};

const allKeys = new Set([
  ...Object.keys(moduleVideos),
  ...Object.keys(clfPart1),
  ...Object.keys(clfPart2),
  ...Object.keys(batch1),
  ...Object.keys(batch2),
  ...Object.keys(batch3),
]);

for (const key of allKeys) {
  combined[key] = [
    ...(moduleVideos[key] ?? []),
    ...(clfPart1[key] ?? []),
    ...(clfPart2[key] ?? []),
    ...(batch1[key] ?? []),
    ...(batch2[key] ?? []),
    ...(batch3[key] ?? []),
  ];
}

export const moduleContent: Record<string, ContentBlock[]> = combined;
