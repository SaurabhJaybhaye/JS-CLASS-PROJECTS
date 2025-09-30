let n = 5;
// square
for (let index = 0; index < n; index++) {
  let string = "";
  for (let j = 0; j < n; j++) {
    string += "*";
  }
  console.log(string);
}
console.log("---------------------------------------------");
// left triangle
for (let index = 0; index < n; index++) {
  let string = "";
  for (let j = 0; j <= index; j++) {
    string += "*";
  }
  console.log(string);
}

console.log("---------------------------------------------");
// left reverse triangle
for (let index = n; index > 0; index--) {
  let string = "";
  for (let j = index; j > 0; j--) {
    string += "*";
  }
  console.log(string);
}

console.log("---------------------------------------------");
// right triangle
for (let i = 1; i < n; i++) {
  let string = "";
  for (let j = 1; j < n - i; j++) {
    string += " ";
  }
  for (let j = 1; j < i; j++) {
    string += "*";
  }
  console.log(string);
}

console.log("---------------------------------------------");
// right reverse triangle
// right triangle
for (let i = 1; i < n; i++) {
  let string = "";
  for (let j = 1; j < n - i; j++) {
    string += "*";
  }
  for (let j = 1; j < i; j++) {
    string += " ";
  }
  console.log(string);
}
