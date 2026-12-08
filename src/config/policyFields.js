// =============================================================
// Single source of truth for policy fields.
// The form, list columns, search, import mapping and export all
// read from here. To add/remove a field:
//   1. edit this file
//   2. add a SQL migration for the column (supabase/migrations)
// =============================================================

// ---------- Option lists (value stored in DB -> label shown) ----------
export const VEHICLE_TYPES = [
  { value: 'two_wheeler', label: 'Two-wheeler' },
  { value: 'car', label: 'Car' },
  { value: 'commercial', label: 'Commercial' },
];

export const POLICY_TYPES = [
  { value: 'comprehensive', label: 'Comprehensive' },
  { value: 'third_party', label: 'Third Party' },
  { value: 'own_damage', label: 'Own Damage' },
];

export const POLICY_STATUSES = [
  { value: 'active', label: 'Active' },
  { value: 'renewed', label: 'Renewed' },
  { value: 'lost', label: 'Lost' },
  { value: 'cancelled', label: 'Cancelled' },
];

export const SOURCES = [
  { value: 'manual', label: 'Manual' },
  { value: 'import', label: 'Import' },
];

// ---------- Which date pairs each policy type uses ----------
// required | optional | hidden   (mirrors the DB check constraint)
export const DATE_RULES = {
  comprehensive: { od: 'required', tp: 'required' }, // annual: same dates; new 2W: OD 1 yr + TP 5 yrs
  third_party:   { od: 'hidden',   tp: 'required' },
  own_damage:    { od: 'required', tp: 'optional' }, // TP = existing long-term TP cover (reference)
};

const dateMode = (values, cover) => DATE_RULES[values?.policy_type]?.[cover] ?? 'optional';

// ---------- Field definitions ----------
// type: text | phone | email | regno | select | date | currency | textarea
// required: boolean or (values) => boolean
// showWhen: (values) => boolean   (form only)
// list/export: show in list table / include in Excel export
// search: available in the search field selector
// importAliases: header names auto-matched during import (lowercase)
export const POLICY_FIELDS = [
  // Customer
  { key: 'insured_name', label: 'Insured Name', type: 'text', group: 'Customer',
    required: true, list: true, export: true, search: true,
    importAliases: ['insured name', 'name', 'customer name', 'customer', 'insured'] },
  { key: 'phone', label: 'Phone', type: 'phone', group: 'Customer',
    required: true, list: true, export: true, search: true,
    importAliases: ['phone', 'mobile', 'mobile no', 'phone no', 'contact', 'contact no'] },
  { key: 'email', label: 'Email', type: 'email', group: 'Customer',
    required: false, list: false, export: true,
    importAliases: ['email', 'email id', 'mail'] },

  // Vehicle
  { key: 'reg_no', label: 'Registration No.', type: 'regno', group: 'Vehicle',
    required: true, list: true, export: true, search: true,
    importAliases: ['reg no', 'registration no', 'registration number', 'vehicle no', 'vehicle number', 'reg number'] },
  { key: 'vehicle_type', label: 'Vehicle Type', type: 'select', options: VEHICLE_TYPES, group: 'Vehicle',
    required: false, list: false, export: true,
    importAliases: ['vehicle type', 'type of vehicle', 'segment'] },
  { key: 'make_model', label: 'Make & Model', type: 'text', group: 'Vehicle',
    required: false, list: false, export: true,
    importAliases: ['make model', 'make & model', 'model', 'vehicle model', 'make'] },

  // Policy
  { key: 'policy_no', label: 'Policy No.', type: 'text', group: 'Policy',
    required: true, list: true, export: true,
    importAliases: ['policy no', 'policy number', 'policy'] },
  { key: 'insurer', label: 'Insurer', type: 'text', group: 'Policy',
    required: true, list: true, export: true,
    importAliases: ['insurer', 'insurance company', 'company', 'insurance co'] },
  { key: 'policy_type', label: 'Policy Type', type: 'select', options: POLICY_TYPES, group: 'Policy',
    required: true, list: true, export: true,
    importAliases: ['policy type', 'cover type'] },

  // Cover periods
  { key: 'od_start_date', label: 'OD Start Date', type: 'date', group: 'Cover Period',
    required: (v) => dateMode(v, 'od') === 'required', showWhen: (v) => dateMode(v, 'od') !== 'hidden',
    list: false, export: true, importAliases: ['od start', 'od start date', 'start date', 'from date', 'risk start'] },
  { key: 'od_expiry_date', label: 'OD Expiry Date', type: 'date', group: 'Cover Period',
    required: (v) => dateMode(v, 'od') === 'required', showWhen: (v) => dateMode(v, 'od') !== 'hidden',
    list: false, export: true, importAliases: ['od expiry', 'od expiry date', 'od end date', 'expiry date', 'expiry', 'to date'] },
  { key: 'tp_start_date', label: 'TP Start Date', type: 'date', group: 'Cover Period',
    required: (v) => dateMode(v, 'tp') === 'required', showWhen: (v) => dateMode(v, 'tp') !== 'hidden',
    list: false, export: true, importAliases: ['tp start', 'tp start date'] },
  { key: 'tp_expiry_date', label: 'TP Expiry Date', type: 'date', group: 'Cover Period',
    required: (v) => dateMode(v, 'tp') === 'required', showWhen: (v) => dateMode(v, 'tp') !== 'hidden',
    list: false, export: true, importAliases: ['tp expiry', 'tp expiry date', 'tp end date'] },

  // Values
  { key: 'premium', label: 'Premium (Rs.)', type: 'currency', group: 'Policy',
    required: false, list: false, export: true, importAliases: ['premium', 'total premium', 'net premium'] },
  { key: 'idv', label: 'IDV (Rs.)', type: 'currency', group: 'Policy',
    required: false, list: false, export: true, importAliases: ['idv', 'insured declared value', 'sum insured'] },

  { key: 'notes', label: 'Notes', type: 'textarea', group: 'Other',
    required: false, list: false, export: true, importAliases: ['notes', 'remarks', 'remark'] },
];

// Read-only / system columns shown in lists and exports (not in the form).
export const SYSTEM_COLUMNS = [
  { key: 'due_date', label: 'Due Date', type: 'date', list: true, export: true },
  { key: 'due_cover', label: 'Due Cover', type: 'text', list: true, export: true },   // OD / TP / OD+TP
  { key: 'status', label: 'Status', type: 'select', options: POLICY_STATUSES, list: true, export: true },
  { key: 'source', label: 'Source', type: 'select', options: SOURCES, list: false, export: true },
];

// ---------- Helpers ----------
export const isRequired = (field, values) =>
  typeof field.required === 'function' ? field.required(values) : !!field.required;

export const isVisible = (field, values) => (field.showWhen ? field.showWhen(values) : true);

export const FORM_GROUPS = [...new Set(POLICY_FIELDS.map((f) => f.group))];
export const LIST_COLUMNS = [...POLICY_FIELDS, ...SYSTEM_COLUMNS].filter((f) => f.list);
export const EXPORT_COLUMNS = [...POLICY_FIELDS, ...SYSTEM_COLUMNS].filter((f) => f.export);
export const SEARCH_FIELDS = POLICY_FIELDS.filter((f) => f.search); // name, phone, reg no

export const optionLabel = (options, value) => options.find((o) => o.value === value)?.label ?? value ?? '';
