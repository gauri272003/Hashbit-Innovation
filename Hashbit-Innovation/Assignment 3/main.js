// Remove state names starting with vowels
const states = ['Uttar Pradesh', 'Odisha', 'Maharashtra', 'Andhra Pradesh', 'Punjab'];

const filteredStates = states.filter(state => {
    const firstChar = state[0].toLowerCase();
    return !['a', 'e', 'i', 'o', 'u'].includes(firstChar);
});

console.log(filteredStates); // Output: ['Maharashtra', 'Punjab']


//  Reverse words in a sentence
let str1 = 'I love my India';
let reversed = str1.split(' ').reverse().join(' ');
console.log(reversed); // Output: 'India my love I'




// Convert 'INDIA' to 'INDONESIA' using splice

let arr = Array.from('INDIA'); // ['I', 'N', 'D', 'I', 'A']
arr.splice(3, 2, 'O', 'N', 'E', 'S', 'I', 'A');
console.log(arr.join('')); // Output: 'INDONESIA'


// Count vowels and consonants
let str = "This is a simple JavaScript string";
let vowels = 'aeiouAEIOU';
let vowelCount = 0, consonantCount = 0;

for (let char of str) {
    if (/[a-zA-Z]/.test(char)) {
        if (vowels.includes(char)) {
            vowelCount++;
        } else {
            consonantCount++;
        }
    }
}

console.log(`Vowels: ${vowelCount}, Consonants: ${consonantCount}`);


// Replace wrong word with correct
function correctfn(sentence, wrong, correct) {
    return sentence.replace(wrong, correct);
}

console.log(correctfn("I love Piza", "Piza", "Pizza")); // Output: I love Pizza



// Filter numbers greater than 5
let inputArr = [1, 2, 3, 9, 10, 7, 5, 4, 3];
let answer = inputArr.filter(num => num > 5);
console.log(answer); // Output: [9, 10, 7]





//  Calculate average scores
const students = [
  { name: "Ram", scores: [80, 70, 60] },
  { name: "Mohan", scores: [80, 70, 90] },
  { name: "Sai", scores: [60, 70, 80] },
  { name: "Hemang", scores: [90, 90, 80, 80] }
];

const result = students.map(student => {
  const avg = student.scores.reduce((a, b) => a + b) / student.scores.length;
  return { name: student.name, average: avg };
});

console.log(result);





// Repeated sum of digits until 1 digit
function digitalRoot(num) {
    while (num >= 10) {
        num = num.toString().split('').reduce((sum, digit) => sum + parseInt(digit), 0);
    }
    return num;
}

console.log(digitalRoot(456)); // Output: 6




// Count number of words in a paragraph
function countWords(para) {
    return para.trim().split(/\s+/).length;
}

console.log(countWords("Hello world! This is a paragraph with several words.")); // Output: 9




// Reverse a string
function reverseString(str) {
    return str.split('').reverse().join('');
}

console.log(reverseString("Hello")); // Output: olleH



// Calculate average for each student object

const studentsData = {
  student1: {
    subject1: 44,
    subject2: 56,
    subject3: 87,
    subject4: 97,
    subject5: 37
  },
  student2: {
    subject1: 44,
    subject2: 56,
    subject3: 87,
    subject4: 97,
    subject5: 37
  },
  student3: {
    subject1: 44,
    subject2: 56,
    subject3: 87,
    subject4: 97,
    subject5: 37
  }
};

const avgOutput = Object.entries(studentsData).map(([key, value]) => {
  const scores = Object.values(value);
  const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
  return { [key]: { average: avg } };
});

console.log(avgOutput);