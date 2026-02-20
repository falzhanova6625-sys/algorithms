// 1. Обмен значениями двух переменных
// Создать две переменные a и b и поменять их местами без третьей переменной

let a = 5;
let b = 10;

a = a + b;
b = a - b;
a = a - b;

console.log("1:", a, b);


// 2. Проверка чётного числа

function isEven(num) {
  if (num % 2 === 0) {
    return true;
  } else {
    return false;
  }
}

console.log("2:", isEven(4));
console.log("2:", isEven(5));


// 3. Сумма чисел от 1 до N

function sumTo(n) {
  let sum = 0;

  for (let i = 1; i <= n; i++) {
    sum = sum + i;
  }

  return sum;
}

console.log("3:", sumTo(5));


// 4. Переворот строки

function reverseString(str) {
  let result = "";

  for (let i = str.length - 1; i >= 0; i--) {
    result += str[i];
  }

  return result;
}

console.log("4:", reverseString("hello"));


// 5. Фильтрация массива по чётным числам

function filterEven(arr) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      result.push(arr[i]);
    }
  }

  return result;
}

console.log("5:", filterEven([1,2,3,4,5,6]));


// 6. Конвертер температуры

function celsiusToFahrenheit(c) {
  return c * 9/5 + 32;
}

function fahrenheitToCelsius(f) {
  return (f - 32) * 5/9;
}

console.log("6:", celsiusToFahrenheit(0));
console.log("6:", fahrenheitToCelsius(32));


// 7. Проверка строки на палиндром

function isPalindrome(str) {
  let cleaned = str.toLowerCase().replaceAll(" ", "");
  let reversed = reverseString(cleaned);

  if (cleaned === reversed) {
    return true;
  } else {
    return false;
  }
}

console.log("7:", isPalindrome("Race car"));
console.log("7:", isPalindrome("Hello"));


// 8. Сумма всех элементов массива (for)

function sumArray(arr) {
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }

  return sum;
}

console.log("8:", sumArray([1,2,3,4]));


// 9. Найти самое длинное слово (for...of)

function longestWord(words) {
  let longest = "";

  for (let word of words) {
    if (word.length > longest.length) {
      longest = word;
    }
  }

  return longest;
}

console.log("9:", longestWord(["apple", "banana", "kiwi"]));


// 10. Подсчитать количество свойств в объекте (for...in)

function countProps(obj) {
  let count = 0;

  for (let key in obj) {
    count++;
  }

  return count;
}

console.log("10:", countProps({a:1, b:2, c:3}));


// 11. Вывести числа от 1 до N (while)

function printTo(n) {
  let i = 1;

  while (i <= n) {
    console.log("11:", i);
    i++;
  }
}

printTo(5);


// 12. Найти число в массиве вручную (без includes)

function manualFindIndex(arr, value) {

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === value) {
      return i;
    }
  }

  return undefined;
}

console.log("12:", manualFindIndex([1,2,3], 2));
console.log("12:", manualFindIndex([1,2,3], 5));

console.log(sumTo(5));