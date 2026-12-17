import { readFile } from 'node:fs/promises';
readFile(process.argv[2] ?? 'missing.txt', 'utf8')
    .then((text) => console.log(text))
    .catch(() => console.log('No notes yet'))
    .finally(() => console.log('Done'))
