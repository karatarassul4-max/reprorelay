export function minimizeByLines(input: string, reproduces: (candidate: string) => boolean, maxAttempts = 100) {
  let lines = input.split(/(?<=\n)/); let attempts = 0; let granularity = 2;
  while (lines.length > 1 && attempts < maxAttempts) {
    const chunk = Math.ceil(lines.length / granularity); let reduced = false;
    for (let start = 0; start < lines.length && attempts < maxAttempts; start += chunk) {
      const candidate = lines.slice(0, start).concat(lines.slice(start + chunk)).join(''); attempts++;
      if (candidate && reproduces(candidate)) { lines = candidate.split(/(?<=\n)/); granularity = Math.max(2, granularity - 1); reduced = true; break; }
    }
    if (!reduced) { if (granularity >= lines.length) break; granularity = Math.min(lines.length, granularity * 2); }
  }
  return { value: lines.join(''), attempts };
}
