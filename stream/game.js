#!/usr/bin/env node

import fs from 'fs/promises';
import path from 'path';
import readline from 'readline';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const logFileName = process.argv[2];

if (!logFileName) {
  console.error('❌ Ошибка: укажите имя файла для логирования');
  console.error('📌 Пример: node game.js game.log');
  process.exit(1);
}

const logDir = path.join(__dirname, 'logs');
const logFilePath = path.join(logDir, logFileName);
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

async function writeLog(entry) {
  try {
    await fs.mkdir(logDir, { recursive: true });
    
    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] ${entry}\n`;
    
    await fs.appendFile(logFilePath, logEntry, 'utf8');
  } catch (err) {
    console.error('Ошибка записи в лог:', err.message);
  }
}

function getRandomChoice() {
  return Math.floor(Math.random() * 2) + 1; 
}

function numberToText(num) {
  return num === 1 ? 'Орёл' : 'Решка';
}

async function playGame() {
  console.log('\n🪙 Добро пожаловать в игру "Орёл или решка"!');
  console.log('Введите 1 (Орёл), 2 (Решка) или q (выход)\n');
  
  const secret = getRandomChoice();
  
  rl.question('Ваш выбор: ', async (answer) => {
    if (answer.toLowerCase() === 'q') {
      console.log('👋 До свидания!');
      rl.close();
      return;
    }
    
    const userGuess = parseInt(answer, 10);
  
    if (isNaN(userGuess) || (userGuess !== 1 && userGuess !== 2)) {
      console.log('❌ Пожалуйста, введите 1 (Орёл) или 2 (Решка)');
      await writeLog(`Некорректный ввод: "${answer}"`);
      playGame();
      return;
    }
    
    const isWin = (userGuess === secret);
    const resultText = isWin ? 'Победа' : 'Поражение';
    const secretText = numberToText(secret);
    const userText = numberToText(userGuess);
    
    if (isWin) {
      console.log(`🎉 Вы выиграли! Было загадано: ${secretText}\n`);
    } else {
      console.log(`😞 Вы проиграли! Было загадано: ${secretText}\n`);
    }
    
    const logMessage = `Игрок выбрал: ${userText} (${userGuess}), Загадано: ${secretText} (${secret}), Результат: ${resultText}`;
    await writeLog(logMessage);
    playGame();
  });
}

console.log(`📝 Лог будет сохранён в: ${logFilePath}\n`);
playGame();