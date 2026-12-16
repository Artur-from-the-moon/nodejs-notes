import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const file = 'notes.json';

function parseJson(file) {
  if (!existsSync(file)) {
    return [];
  }
  try {
    return JSON.parse(readFileSync(file, 'utf8'))
  } catch (err) {
    console.error(`notes.json is damaged: ${err.message}`);
    process.exit(1);
  }
};

const store = {
  notes: existsSync(file)
    ? parseJson(file)
    : [],
  save() {
    writeFileSync(file, JSON.stringify(this.notes, null, 2))
  },
  add(text) {
    this.notes.push(text);
    this.save();
    return this.notes.length;
  },
  delete(num) {
    const [deletedNote] = this.notes.splice(num - 1, 1);
    this.save();
    return deletedNote;
  }
};

export default store;
