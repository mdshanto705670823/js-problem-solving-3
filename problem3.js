function findFirstAndLast(word) {
  if (word.length === 0) {
    console.log("not a word");
    return;
  }
  let firstWord = word[0];
  let lastWord = word[word.length - 1];
  console.log(firstWord, lastWord);
}
findFirstAndLast("hallo")