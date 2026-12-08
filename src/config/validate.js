export function validate(p) {
  const errors = {};
  if (!p.insured_name) errors.insured_name = 'Required';
  if (!/^[6-9]\d{9}$/.test(p.phone)) errors.phone = 'Enter a valid 10-digit mobile number';
  if (!p.reg_no) errors.reg_no = 'Required';
  if (!p.policy_no) errors.policy_no = 'Required';
  if (!p.insurer) errors.insurer = 'Required';
  if (Number.isNaN(p.premium)) errors.premium = 'Enter a number';
  if (Number.isNaN(p.idv)) errors.idv = 'Enter a number';

  const needOD = p.policy_type !== 'third_party';
  const needTP = p.policy_type === 'comprehensive' || p.policy_type === 'third_party';
  if (needOD && !p.od_start_date) errors.od_start_date = 'Required';
  if (needOD && !p.od_expiry_date) errors.od_expiry_date = 'Required';
  if (needTP && !p.tp_start_date) errors.tp_start_date = 'Required';
  if (needTP && !p.tp_expiry_date) errors.tp_expiry_date = 'Required';
  if (p.od_start_date && p.od_expiry_date && p.od_expiry_date < p.od_start_date)
    errors.od_expiry_date = 'Expiry must be after start';
  if (p.tp_start_date && p.tp_expiry_date && p.tp_expiry_date < p.tp_start_date)
    errors.tp_expiry_date = 'Expiry must be after start';

  return errors;   // empty object = valid
}