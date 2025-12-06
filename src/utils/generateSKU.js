const generateSKU = (title, id) => {
    const words = title.trim().split(" ");

    const prefix = words[0].slice(0, 3).toUpperCase();

    const ignoreWords = ["the", "a", "an", "of", "and", "ultra-thin", "high-performance"];
    const filtered = words.filter(w => !ignoreWords.includes(w.toLowerCase()));

    const lastWord = filtered[filtered.length - 1];

    const shortCode = lastWord
        .replace(/[aeiou]/gi, "")
        .slice(0, 3)
        .toUpperCase();

    const paddedId = String(id).padStart(3, "0");

    return `${prefix}-${shortCode}-${paddedId}`;
};
export { generateSKU };