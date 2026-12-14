// Старый модуль, написанный в стиле CommonJS.
function countWords(notes) {
    // Вернуть общее количество слов во всех заметках.
    if (notes.length === 0) {
        return 0;
    }
    return notes.join(' ').split(' ').length;
}

module.exports = { countWords };
