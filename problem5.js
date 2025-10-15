function reversNumber(number) {
  number = Math.abs(number).toString().split("").reverse().join("");
  let toNumber = Number(number);
  console.log(toNumber);
}
reversNumber(8757857856785675);
