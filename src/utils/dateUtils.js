const twoDigits = (n) => `${n < 10 ? '0' : ''}${n}`;

// The APOD API expects dates as YYMMDD
const formatDate = (date) => {
  const year = twoDigits(date.getFullYear() % 100);
  const month = twoDigits(date.getMonth() + 1);
  const day = twoDigits(date.getDate());

  return `${year}${month}${day}`;
};

// 'YYYY-MM-DD' -> local date (new Date(string) would give UTC midnight)
const parseDate = (string) => {
  const [year, month, day] = string.split('-').map(Number);

  return new Date(year, month - 1, day);
};

const shiftDay = (date, days) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);

const getNextDay = (date) => shiftDay(date, 1);
const getPrevDay = (date) => shiftDay(date, -1);

const convertDateToString = (date) =>
  date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });

export {
  formatDate, parseDate,
  getPrevDay, getNextDay,
  convertDateToString
};
