#!/usr/bin/env node

import readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
const secretNumber = Math.floor(Math.random() * 101);
const minRange = 0;
const maxRange = 100;

console.log(`Загадано число в диапазоне от ${minRange} до ${maxRange}`);

function askQuestion() {
  rl.question('', (input) => {
    const guess = parseInt(input, 10);
    if (isNaN(guess)) {
      console.log('Пожалуйста, введите число');
      return askQuestion();
    }
    if (guess === secretNumber) {
      console.log(`Отгадано число ${secretNumber}`);
      rl.close();
    } else {
      console.log(guess < secretNumber ? 'Больше' : 'Меньше');
      askQuestion();
    }
  });
}

askQuestion();