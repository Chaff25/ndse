#!/usr/bin/env node

import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const logFilePath = process.argv[2];

if (!logFilePath) {
  console.error('❌ Ошибка: укажите путь к файлу логов');
  console.error('📌 Пример: node analyzer.js logs/game.log');
  process.exit(1);
}

async function analyzeLog(filePath) {
  try {
    await fs.access(filePath);
    
    const content = await fs.readFile(filePath, 'utf8');
    const lines = content.trim().split('\n').filter(line => line.trim());
    
    if (lines.length === 0) {
      console.log('📭 Файл лога пуст');
      return;
    }
    
    let totalGames = 0;
    let wins = 0;
    let losses = 0;
    
    for (const line of lines) {
      if (line.includes('Результат: Победа')) {
        wins++;
        totalGames++;
      } else if (line.includes('Результат: Поражение')) {
        losses++;
        totalGames++;
      }
    }
    
    const winPercentage = totalGames > 0 ? (wins / totalGames * 100).toFixed(2) : 0;
    
    console.log('\n📊 Анализ игровых логов');
    console.log(`📁 Файл: ${filePath}`);
    console.log('─'.repeat(40));
    console.log(`🎮 Общее количество партий: ${totalGames}`);
    console.log(`✅ Выигранных партий: ${wins}`);
    console.log(`❌ Проигранных партий: ${losses}`);
    console.log(`📈 Процент побед: ${winPercentage}%`);
    console.log('─'.repeat(40));
    
    if (totalGames > 0) {
      const winLossRatio = (wins / losses).toFixed(2);
      console.log(`📊 Соотношение побед к поражениям: ${winLossRatio}`);
    }
    
    console.log('');
    
  } catch (err) {
    if (err.code === 'ENOENT') {
      console.error(`❌ Файл не найден: ${filePath}`);
    } else {
      console.error(`❌ Ошибка при чтении файла: ${err.message}`);
    }
    process.exit(1);
  }
}

analyzeLog(logFilePath);