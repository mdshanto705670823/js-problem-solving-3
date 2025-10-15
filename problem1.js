function sumOfGivenNumber(number) {
  let sum = 0;
  let digit = Math.abs(number);
  while (digit > 0) {
    sum += digit % 10;
    digit = Math.floor(digit / 10);
  }
  return sum;
}
console.log(sumOfGivenNumber(345));
