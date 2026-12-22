export const CATEGORIES = [
  { key: 'general', label: 'General / EWS', limit: 32, attempts: 6 },
  { key: 'obc', label: 'OBC (non-creamy layer)', limit: 35, attempts: 9 },
  { key: 'scst', label: 'SC / ST', limit: 37, attempts: Infinity },
  { key: 'pwbd_gen', label: 'PwBD: General / EWS', limit: 42, attempts: 9 },
  { key: 'pwbd_obc', label: 'PwBD: OBC', limit: 45, attempts: 9 },
  { key: 'pwbd_scst', label: 'PwBD: SC / ST', limit: 47, attempts: Infinity },
];

// Age on 1 August of the given year. dob is YYYY-MM-DD
export function ageOn(dob, year) {
  const [y, m, d] = dob.split('-').map(Number);
  let years = year - y;
  let months = 8 - m;
  let days = 1 - d;
  if (days < 0) {
    months -= 1;
    days += new Date(year, 7, 0).getDate(); // days in July
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  return { years, months, days };
}

export function checkEligibility({ dob, categoryKey, attemptsUsed, targetYear }) {
  const cat = CATEGORIES.find((c) => c.key === categoryKey);
  const age = ageOn(dob, targetYear);
  const attemptsLeft = cat.attempts === Infinity ? Infinity : Math.max(0, cat.attempts - attemptsUsed);

  let reason = '';
  if (age.years < 21) reason = 'You are below 21 on 1 August of that year.';
  else if (age.years >= cat.limit) reason = `You have reached ${cat.limit} on 1 August of that year.`;
  else if (attemptsLeft === 0) reason = 'You have used all your attempts.';

  // Remaining years you can still appear in
  const years = [];
  for (let yr = targetYear; yr < targetYear + 25; yr++) {
    const a = ageOn(dob, yr);
    if (a.years >= cat.limit) break;
    if (a.years >= 21) years.push(yr);
  }
  const usable = attemptsLeft === Infinity ? years : years.slice(0, attemptsLeft);

  return { cat, age, attemptsLeft, eligible: reason === '', reason, years: usable };
}