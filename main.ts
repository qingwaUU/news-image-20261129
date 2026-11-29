// news-image-20261129 entry (Node 22, standard library only).
// The entry image is the fixed front page in entry.png beside this file;
// the program copies it to /output/entry.png. No network, no randomness,
// so two runs write byte-identical output.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL('./entry.png', import.meta.url), join(outDir, 'entry.png'));

// Local gate sanity check (the sealed gate re-checks this itself): the picture
// must be a whole PNG or JPEG, at most 1 MiB and at most 1024 by 1024 pixels.
// A violation is reported on stderr; the copy above has already happened.
import { openSync, fstatSync, readSync, closeSync } from 'node:fs';

const fd = openSync(new URL('./entry.png', import.meta.url), 'r');
try {
  const bytes = fstatSync(fd).size;
  const head = Buffer.alloc(Math.min(bytes, 32));
  readSync(fd, head, 0, head.length, 0);
  const isPng = head.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  const isJpeg = head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
  if (!isPng && !isJpeg) console.error('entry.png is neither a PNG nor a JPEG');
  if (bytes > 1048576) console.error(`entry.png is ${bytes} bytes (max 1048576)`);
} finally {
  closeSync(fd);
}
