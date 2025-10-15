function checkPrimeNumber(number) {
  if (number <= 1) {
    console.log("not a prime number");
    return;
  }
  for (let i = 2; i <= Math.sqrt(number); i++) {
    if (number % i === 0) {
      console.log("not a prime number");
      return;
    }
  }
  console.log("Prime Number");
}
checkPrimeNumber(70);
