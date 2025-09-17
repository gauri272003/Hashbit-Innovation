// 1. Write code to display from 1 to 100 but just even numbers.

const output = document.getElementById('output');
for (let i = 1; i <= 100; i++) {
    if (i % 2 === 0) {
        const li = document.createElement('li');
        li.textContent = i;
        output.appendChild(li);
    }
}