export const config = {
  API_HOST: 'api.weather.yandex.ru',
  API_PATH: '/v2/forecast',
  LANGUAGE: 'ru_RU',
  API_KEY: ''
};

export function getEnvVar(name, defaultValue = '') {
  const envValue = process.env[name];
  if (envValue !== undefined && envValue !== '') {
    return envValue;
  }
  return defaultValue !== '' ? defaultValue : config[name];
}