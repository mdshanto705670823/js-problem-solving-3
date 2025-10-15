function removeNumber(word) {
  let newWord = "";
  for (let i = 0; i < word.length; i++) {
    let char = word[i];
    if (char < "0" || char > "9") {
      newWord += char;
    }
  }
  return newWord;
}

console.log(removeNumber("fah43289"));
