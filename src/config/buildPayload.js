import { emptyToNull, normalizePhone, normalizeRegNo, toDbDate, toNumberOrNull } from "./normalize";

export function buildPayload(f) {
  return {
    insured_name: f.insured_name.trim(),
    phone: normalizePhone(f.phone),
    email: emptyToNull(f.email)?.toLowerCase() ?? null,
    reg_no: normalizeRegNo(f.reg_no),
    vehicle_type: f.vehicle_type || null,
    make_model: emptyToNull(f.make_model),
    policy_no: f.policy_no.trim().toUpperCase(),
    insurer: f.insurer.trim(),
    policy_type: f.policy_type,
    od_start_date: toDbDate(f.od_start_date),
    od_expiry_date: toDbDate(f.od_expiry_date),
    tp_start_date: toDbDate(f.tp_start_date),
    tp_expiry_date: toDbDate(f.tp_expiry_date),
    premium: toNumberOrNull(f.premium),
    idv: toNumberOrNull(f.idv),
    notes: emptyToNull(f.notes),
  };
}