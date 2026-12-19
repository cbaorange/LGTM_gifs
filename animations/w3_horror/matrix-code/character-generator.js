// 呼び出し順に依存させず、列を除外しても他の列の抽選結果を保つ。
MatrixCode.random = function (...keys) {
  let hash = 2166136261;
  for (const char of JSON.stringify(keys)) {
    hash = Math.imul(hash ^ char.codePointAt(0), 16777619);
  }
  hash = Math.imul(hash ^ (hash >>> 16), 0x85ebca6b);
  hash = Math.imul(hash ^ (hash >>> 13), 0xc2b2ae35);
  return ((hash ^ (hash >>> 16)) >>> 0) / 4294967296;
};

MatrixCode.generateCharacters = function (rows, probability, random) {
  const source = Array.from(MatrixCode.characters);
  if (!source.length) throw new Error('characters.js に文字を指定してください');
  const words = MatrixCode.frequentWords.filter(Boolean).map(word => Array.from(word));
  let index = Math.floor(random('text') * source.length);
  const result = [];
  while (result.length < rows) {
    const row = result.length;
    if (words.length && random('insert', row) < probability) {
      const word = words[Math.floor(random('word', row) * words.length)];
      if (row + word.length <= rows) {
        result.push(...word);
        // 頻出単語の直後に空きがあれば、通常文字を必ず1つ入れる。
        if (result.length < rows) result.push(source[index++ % source.length]);
        continue;
      }
    }
    result.push(source[index++ % source.length]);
  }
  return result;
};
