const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const toDay = (s) => {
  const [y, m, d] = s.split('-').map(Number);
  return Math.round(Date.UTC(y, m - 1, d) / 86400000);
};
const toDate = (n) => new Date(n * 86400000).toISOString().slice(0, 10);

exports.validDate = (s) => typeof s === 'string' && DATE_RE.test(s) && toDate(toDay(s)) === s;
exports.addDays = (s, n) => toDate(toDay(s) + n);