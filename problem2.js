function countUpperCase(word) {
  let wordCount = "";
  let count = 0;
  for (let i = 0; i < word.length; i++) {
    let char = word[i];
    if (char >= "A" && char <= "Z") {
      count++;
      wordCount += char;
    }
  }

  console.log(count);
}
countUpperCase("First");
