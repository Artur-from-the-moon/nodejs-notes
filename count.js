import { readFile } from 'node:fs/promises';

const file = process.argv[2] ?? 'notes.json';

console.log('Reading...');
// fs.readFile(file, 'utf8', (err, text) => {
//     if (err) {
//         console.log(`Cannot read ${file}`);
//     } else {
//         console.log(`${JSON.parse(text).length} notes`);
//     }
//     console.log('Done');
// });

readFile(file, 'utf8')
    .then((text) => console.log(`${JSON.parse(text).length} notes`))
    .catch(() => console.log('No notes yet'))
    .finally(() => console.log('Done'))
