// ### 1. **Reverse a String**
// 👉 Input: `"hello"` → Output: `"olleh"`

function reverseString(str) {
  return str.split("").reverse().join("");
}

const reverseResult = reverseString("hello");
console.log(reverseResult);

// ### 2. **Check Palindrome**
// 👉 Input: `"madam"` → Output: `true`
// 👉 Input: `"hello"` → Output: `false`

function isPalindrome(str) {
  return str.split("").reverse().join("") === str;
}

console.log(isPalindrome("madam"));
console.log(isPalindrome("hello"));

// ### 3. **Find Factorial of a Number**
// 👉 Input: `5` → Output: `120`
function factorialOf(num) {
  let result = 1;
  for (let i = 2; i <= num; i++) {
    result = result * i;
  }
  return result;
}

console.log(factorialOf(5));

// ### 4. **Fibonacci Series (first N terms)**
// 👉 Input: `6` → Output: `0 1 1 2 3 5`
function fibonacciTill(num) {
  const series = [0, 1];
  for (let i = 2; i <= num; i++) {
    series.push(series[i - 2] + series[i - 1]);
  }
  return series;
}

console.log(fibonacciTill(7));

// ### 5. **Count Vowels in a String**
// 👉 Input: `"JavaScript"` → Output: `3` a,e,i,o,u
function countVowels(str) {
  let count = 0;
  let arr = str.split("");
  for (let i = 0; i < arr.length; i++) {
    if (
      arr[i] == "a" ||
      arr[i] == "e" ||
      arr[i] == "i" ||
      arr[i] == "o" ||
      arr[i] == "u"
    ) {
      count = count + 1;
    }
  }
  return count;
}

console.log(countVowels("javascript"));

// ### 6. **Find Maximum Number in an Array**
// 👉 Input: `[10, 5, 20, 8]` → Output: `20`

function findMax(arr) {
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (max < arr[i]) max = arr[i];
  }
  return max;
}

console.log(findMax([10, 5, 20, 8]));

// ### 7. **Sum of Digits**
// 👉 Input: `1234` → Output: `10` (1+2+3+4)
function sumOfDigits(str) {
  const arr = str.split("");
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum = sum + Number(arr[i]);
  }
  return sum;
}

console.log(sumOfDigits("1234"));

// ### 8. **Check Prime Number**
// 👉 Input: `7` → Output: `true`
// 👉 Input: `12` → Output: `false`
function isPrime(n) {
  // Step 1: Numbers less than or equal to 1 are not prime
  if (n <= 1) return false;

  // Step 2: 2 is a prime number
  if (n === 2) return true;

  // Step 3: Eliminate even numbers greater than 2
  if (n % 2 === 0) return false;

  // Step 4: Check for divisors from 3 to sqrt(n)
  for (let i = 3; i * i <= n; i += 2) {
    if (n % i === 0) return false; // Divisible, not prime
  }

  return true; // No divisors found, prime
}

console.log(isPrime(11)); // true
console.log(isPrime(15)); // false

// ### 9. **Remove Duplicates from Array**
// 👉 Input: `[1,2,2,3,4,4,5]` → Output: `[1,2,3,4,5]`

// ### 10. **Find Second Largest Number**

// 👉 Input: `[10, 20, 4, 45, 99]` → Output: `45`
