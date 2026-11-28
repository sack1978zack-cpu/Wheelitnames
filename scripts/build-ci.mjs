// Runs the build in CI and makes a failure readable even when the job log
// cannot be retrieved: the output is printed, and the reason is repeated as
// GitHub annotations on the step.
//
// Usage: node scripts/build-ci.mjs

import { spawn } from 'node:child_process';

const child = spawn('npm', ['run', 'build'], { stdio: ['ignore', 'pipe', 'pipe'] });

let output = '';
child.stdout.on('data', (chunk) => {
  const text = chunk.toString();
  output += text;
  process.stdout.write(text);
});
child.stderr.on('data', (chunk) => {
  const text = chunk.toString();
  output += text;
  process.stderr.write(text);
});

child.on('close', (code) => {
  if (code === 0) process.exit(0);

  const interesting = output
    .split('\n')
    .filter((line) => /error|missing|cannot|failed|exception|not found/i.test(line))
    .slice(-12);
  const lines = interesting.length ? interesting : output.trim().split('\n').slice(-12);
  for (const line of lines) {
    // Annotations cannot contain a raw newline; trim and cap the length.
    const safe = line.trim().slice(0, 400);
    if (safe) console.log(`::error title=Build output::${safe}`);
  }
  process.exit(code ?? 1);
});
