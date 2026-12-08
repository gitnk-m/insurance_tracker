import { format } from 'date-fns';

export const normalizeRegNo = (v) => String(v ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '');

export const normalizePhone = (v) => {
  const digits = String(v ?? '').replace(/\D/g, '');
  return digits.length >= 10 ? digits.slice(-10) : digits;   // drops +91 / leading 0
};

export const emptyToNull = (v) => {
  const s = String(v ?? '').trim();
  return s === '' ? null : s;
};

export const toNumberOrNull = (v) => {
  const s = String(v ?? '').replace(/,/g, '').trim();      // "12,500" -> 12500
  if (s === '') return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : NaN;                     // NaN -> caught by validation
};

export const toDbDate = (d) => (d instanceof Date && !isNaN(d) ? format(d, 'yyyy-MM-dd') : null);