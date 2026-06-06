#!/usr/bin/env node

import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';

const argv = yargs(hideBin(process.argv))
  .command('current', 'Показать текущую дату/время в ISO формате')
  .command('add', 'Добавить промежуток времени', (yargs) => {
    return yargs
      .option('date', { alias: 'd', type: 'number', description: 'Дни' })
      .option('month', { alias: 'm', type: 'number', description: 'Месяцы' })
      .option('year', { alias: 'y', type: 'number', description: 'Годы' });
  })
  .command('sub', 'Вычесть промежуток времени', (yargs) => {
    return yargs
      .option('date', { alias: 'd', type: 'number', description: 'Дни' })
      .option('month', { alias: 'm', type: 'number', description: 'Месяцы' })
      .option('year', { alias: 'y', type: 'number', description: 'Годы' });
  })
  .option('year', { alias: 'y', type: 'boolean', description: 'Только год' })
  .option('month', { alias: 'm', type: 'boolean', description: 'Только месяц (1-12)' })
  .option('date', { alias: 'd', type: 'boolean', description: 'Только число месяца' })
  .demandCommand(1, 'Укажите команду: current, add или sub')
  .help()
  .parse();

const now = new Date();

function modifyDate(baseDate, operation, increments) {
  const newDate = new Date(baseDate);
  const { year, month, date } = increments;
  const sign = operation === 'add' ? 1 : -1;
  if (year) newDate.setFullYear(newDate.getFullYear() + sign * year);
  if (month) newDate.setMonth(newDate.getMonth() + sign * month);
  if (date) newDate.setDate(newDate.getDate() + sign * date);
  return newDate;
}

const command = argv._[0];

if (command === 'current') {
  if (argv.year) console.log(now.getFullYear());
  else if (argv.month) console.log(now.getMonth() + 1);
  else if (argv.date) console.log(now.toISOString().split('T')[0]);
  else console.log(now.toISOString());
} 
else if (command === 'add' || command === 'sub') {
  const newDate = modifyDate(now, command, {
    year: argv.year,
    month: argv.month,
    date: argv.date
  });
  console.log(newDate.toISOString());
}