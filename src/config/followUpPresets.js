// =============================================================
// Follow-up list tabs. Add / remove / rename presets here -
// the Follow-ups page builds its tabs from this array.
// All presets show only OPEN cases (policy status = 'active')
// and filter on due_date (earliest of OD / TP expiry).
// range(today) returns { from, to } as Date objects (inclusive);
// from = null means "no lower limit".
// =============================================================
import { addDays, endOfMonth, startOfMonth } from 'date-fns';

export const FOLLOW_UP_PRESETS = [
  {
    key: 'overdue',
    label: 'Overdue',
    description: 'Due date has passed and the case is not closed',
    range: (today) => ({ from: null, to: addDays(today, -1) }),
  },
  {
    key: 'tomorrow',
    label: 'Expiring Tomorrow',
    range: (today) => ({ from: addDays(today, 1), to: addDays(today, 1) }),
  },
  {
    key: 'next-7-days',
    label: 'Next 7 Days',
    description: 'Today and the following 6 days',
    range: (today) => ({ from: today, to: addDays(today, 6) }),
  },
  {
    key: 'this-month',
    label: 'Expiring This Month',
    range: (today) => ({ from: startOfMonth(today), to: endOfMonth(today) }),
  },
];

// export const DEFAULT_PRESET = 'next-7-days';
export const DEFAULT_PRESET = 'next-7-days';

export const getPreset = (key) => FOLLOW_UP_PRESETS.find((p) => p.key === key);
