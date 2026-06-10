#!/usr/bin/env node

import http from 'http';
import https from 'https';
import { config, getEnvVar } from './config.js';

import dotenv from 'dotenv';
dotenv.config();

const city = process.argv[2];

if (!city) {
  console.error('❌ Ошибка: укажите название города');
  console.log('📌 Пример: node app.js Moscow');
  console.log('📌 Или: node app.js "Saint Petersburg"');
  process.exit(1);
}

const API_KEY = getEnvVar('API_KEY');
const API_HOST = getEnvVar('API_HOST', 'api.weather.yandex.ru');
const API_PATH = getEnvVar('API_PATH', '/v2/forecast');
const LANGUAGE = getEnvVar('LANGUAGE', 'ru_RU');

if (!API_KEY) {
  console.error('❌ Ошибка: API_KEY не найден');
  console.log('💡 Добавьте API_KEY=ваш_токен');
  console.log('📝 Получить токен: https://developer.weather.yandex.ru/');
  process.exit(1);
}

async function getCityCoordinates(cityName) {
  const cityCoordinates = {
    'moscow': { lat: 55.751244, lon: 37.618423 },
    'москва': { lat: 55.751244, lon: 37.618423 },
    'st petersburg': { lat: 59.934280, lon: 30.335099 },
    'санкт-петербург': { lat: 59.934280, lon: 30.335099 },
    'spb': { lat: 59.934280, lon: 30.335099 },
    'kazan': { lat: 55.788740, lon: 49.122140 },
    'казань': { lat: 55.788740, lon: 49.122140 },
    'novosibirsk': { lat: 55.008352, lon: 82.935733 },
    'новосибирск': { lat: 55.008352, lon: 82.935733 },
    'ekaterinburg': { lat: 56.838926, lon: 60.605702 },
    'екатеринбург': { lat: 56.838926, lon: 60.605702 },
    'nnovgorod': { lat: 56.296503, lon: 43.936059 },
    'нижний новгород': { lat: 56.296503, lon: 43.936059 }
  };
  
  const normalizedCity = cityName.toLowerCase().trim();
  
  if (cityCoordinates[normalizedCity]) {
    return cityCoordinates[normalizedCity];
  }
  
  console.error(`❌ Координаты для города "${cityName}" не найдены`);
  console.log('💡 Используйте один из городов: Москва, Санкт-Петербург, Казань, Новосибирск, Екатеринбург, Нижний Новгород');
  console.log('📌 Или передавайте координаты напрямую: node app.js --lat=55.75 --lon=37.62');
  process.exit(1);
}

function parseCoordinates() {
  let lat = null;
  let lon = null;
  
  for (const arg of process.argv) {
    if (arg.startsWith('--lat=')) {
      lat = parseFloat(arg.split('=')[1]);
    }
    if (arg.startsWith('--lon=')) {
      lon = parseFloat(arg.split('=')[1]);
    }
  }
  
  return { lat, lon };
}

async function getWeather() {
  const { lat: coordLat, lon: coordLon } = parseCoordinates();
  
  let lat, lon;
  
  if (coordLat && coordLon) {
    lat = coordLat;
    lon = coordLon;
    console.log(`🌤️  Запрашиваем погоду по координатам: ${lat}, ${lon}...\n`);
  } else {
    const coords = await getCityCoordinates(city);
    lat = coords.lat;
    lon = coords.lon;
    console.log(`🌤️  Запрашиваем погоду для города: ${city} (${lat}, ${lon})...\n`);
  }
  
  const requestPath = `${API_PATH}?lat=${lat}&lon=${lon}&lang=${LANGUAGE}&limit=1`;
  
  const options = {
    hostname: API_HOST,
    path: requestPath,
    method: 'GET',
    headers: {
      'X-Yandex-Weather-Key': API_KEY,
      'Content-Type': 'application/json'
    }
  };
  
  const request = https.request(options, (response) => {
    let data = '';
    
    response.on('data', (chunk) => {
      data += chunk;
    });
    
    response.on('end', () => {
      try {
        const weatherData = JSON.parse(data);
        
        if (response.statusCode !== 200) {
          console.error(`❌ Ошибка API (${response.statusCode}):`, weatherData.message || 'Неизвестная ошибка');
          process.exit(1);
        }
        
        displayWeather(weatherData);
        
      } catch (error) {
        console.error('❌ Ошибка парсинга ответа:', error.message);
        process.exit(1);
      }
    });
  });
  
  request.on('error', (error) => {
    console.error('❌ Ошибка HTTP запроса:', error.message);
    process.exit(1);
  });
  
  request.setTimeout(10000, () => {
    request.destroy();
    console.error('❌ Таймаут запроса. Сервер не отвечает');
    process.exit(1);
  });
  
  request.end();
}

function displayWeather(data) {
  const { now, now_dt, fact, info, forecast } = data;
  
  console.log('='.repeat(55));
  console.log(`📍 ${info.tzinfo?.name || 'Неизвестно'}`);
  console.log(`🕐 Время запроса: ${new Date(now_dt).toLocaleString()}`);
  console.log('='.repeat(55));
  
  console.log(`🌡️  Температура: ${fact.temp}°C`);
  console.log(`🌡️  Ощущается как: ${fact.feels_like}°C`);
  console.log(`☁️  Погода: ${getConditionName(fact.condition)}`);
  console.log(`💧 Влажность: ${fact.humidity}%`);
  console.log(`🌬️  Ветер: ${fact.wind_speed} м/с, направление ${getWindDirection(fact.wind_dir)}`);
  console.log(`🎯 Порывы ветра: ${fact.wind_gust || 'нет данных'} м/с`);
  console.log(`☁️  Облачность: ${fact.cloudness}%`);
  console.log(`🔄 Давление: ${fact.pressure_mm} мм рт. ст. (${Math.round(fact.pressure_mm * 1.333)} гПа)`);
  console.log(`👁️  Видимость: ${fact.visibility} км`);
  
  if (forecast?.parts?.[0]) {
    const today = forecast.parts[0];
    console.log('\n📅 Прогноз на сегодня:');
    console.log(`   🌡️  Днём: ${today.temp_avg || today.temp_max}°C`);
    console.log(`   💧 Влажность: ${today.humidity}%`);
    if (today.prec_mm) {
      console.log(`   🌧️  Осадки: ${today.prec_mm} мм`);
    }
  }
  
  console.log('='.repeat(55));
}

function getConditionName(condition) {
  const conditions = {
    'clear': '☀️ Ясно',
    'partly-cloudy': '⛅ Переменная облачность',
    'cloudy': '☁️ Облачно',
    'overcast': '☁️ Пасмурно',
    'drizzle': '🌧️ Морось',
    'light-rain': '🌦️ Небольшой дождь',
    'rain': '🌧️ Дождь',
    'heavy-rain': '🌧️ Сильный дождь',
    'showers': '🌧️ Ливень',
    'wet-snow': '🌨️ Мокрый снег',
    'light-snow': '🌨️ Небольшой снег',
    'snow': '❄️ Снег',
    'heavy-snow': '❄️ Сильный снег',
    'sleet': '🌨️ Снег с дождём',
    'thunderstorm': '⛈️ Гроза',
    'thunderstorm-with-rain': '⛈️ Гроза с дождём',
    'thunderstorm-with-hail': '⛈️ Гроза с градом'
  };
  
  return conditions[condition] || condition;
}

function getWindDirection(dir) {
  const directions = {
    'nw': 'северо-запад',
    'n': 'север',
    'ne': 'северо-восток',
    'e': 'восток',
    'se': 'юго-восток',
    's': 'юг',
    'sw': 'юго-запад',
    'w': 'запад',
    'c': 'штиль'
  };
  
  return directions[dir] || dir;
}

getWeather();