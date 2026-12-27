import { FormEvent, useEffect, useState } from 'react';
import AppIcon from '../../components/icons/AppIcon';
import {
  BUILDING_NAME_MAX_LENGTH,
  FEE_TYPE_FIXED,
  FEE_TYPE_PERCENT,
  MAXIMUM_DUE_DAY,
  MAXIMUM_GRACE_DAYS,
  MAXIMUM_PERCENT_FEE,
  MINIMUM_DUE_DAY,
  MINIMUM_GRACE_DAYS,
} from '../../constants/building';
import { BuildingRequest } from '../../types/building.interfaces';
import { parseBoundedInteger, parsePositiveAmount } from '../../utils/amountValidation';

type BuildingSettingsFormProps = {
  buildingExists: boolean;
  form: BuildingRequest;
  busy: boolean;
  onChange: (form: BuildingRequest) => void;
  onSubmit: (request: BuildingRequest) => void;
};

const BuildingSettingsForm = ({
  buildingExists,
  form,
  busy,
  onChange,
  onSubmit,
}: BuildingSettingsFormProps): JSX.Element => {
  const isFixedFee = form.feeType === FEE_TYPE_FIXED;
  const [dueDayInput, setDueDayInput] = useState(String(form.dueDay));
  const [graceDaysInput, setGraceDaysInput] = useState(String(form.graceDays));
  const [feeAmountInput, setFeeAmountInput] = useState(String(form.feeAmount));
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    setDueDayInput(String(form.dueDay));
    setGraceDaysInput(String(form.graceDays));
    setFeeAmountInput(String(form.feeAmount));
  }, [form.dueDay, form.graceDays, form.feeAmount]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const errors: Record<string, string> = {};
    const dueDay = parseBoundedInteger(dueDayInput, MINIMUM_DUE_DAY, MAXIMUM_DUE_DAY);
    const graceDays = parseBoundedInteger(graceDaysInput, MINIMUM_GRACE_DAYS, MAXIMUM_GRACE_DAYS);
    const feeAmount = parsePositiveAmount(feeAmountInput);

    if (dueDay == null) {
      errors.dueDay = `Rent due day must be a whole number from ${MINIMUM_DUE_DAY} to ${MAXIMUM_DUE_DAY}.`;
    }
    if (graceDays == null) {
      errors.graceDays = `Grace days must be a whole number from ${MINIMUM_GRACE_DAYS} to ${MAXIMUM_GRACE_DAYS}.`;
    }
    if (feeAmount == null) {
      errors.feeAmount = 'Enter a late fee greater than zero.';
    } else if (!isFixedFee && feeAmount > MAXIMUM_PERCENT_FEE) {
      errors.feeAmount = `Percent fee cannot be more than ${MAXIMUM_PERCENT_FEE}.`;
    }

    if (Object.keys(errors).length || dueDay == null || graceDays == null || feeAmount == null) {
      setFieldErrors(errors);
      return;
    }

    const request = { ...form, dueDay, graceDays, feeAmount };
    setFieldErrors({});
    onChange(request);
    onSubmit(request);
  };

  return (
    <section className="card building-settings">
      <div className="card-title-row">
        <div className="dashboard-section-heading">
          <span className="section-icon"><AppIcon name="settings" /></span>
          <div>
            <h2>{buildingExists ? 'Building settings' : 'Create your building'}</h2>
            <p className="subheader">Set building details and save rent due and late-fee rules.</p>
          </div>
        </div>
      </div>
      <form className="building-form" onSubmit={handleSubmit}>
        <label><span className="field-label"><AppIcon name="building" />Building name</span><input required maxLength={BUILDING_NAME_MAX_LENGTH} value={form.name} onChange={event => onChange({ ...form, name: event.target.value })} /></label>
        <label><span className="field-label"><AppIcon name="settings" />Time zone</span><input required value={form.timeZone} onChange={event => onChange({ ...form, timeZone: event.target.value })} /></label>
        <label><span className="field-label"><AppIcon name="calendar" />Rent due day</span><input inputMode="numeric" min={MINIMUM_DUE_DAY} max={MAXIMUM_DUE_DAY} required value={dueDayInput} onChange={event => { setDueDayInput(event.target.value); setFieldErrors({}); }} aria-invalid={Boolean(fieldErrors.dueDay)} />{fieldErrors.dueDay && <span className="field-error" role="alert">{fieldErrors.dueDay}</span>}</label>
        <label><span className="field-label"><AppIcon name="clock" />Grace days</span><input inputMode="numeric" min={MINIMUM_GRACE_DAYS} max={MAXIMUM_GRACE_DAYS} required value={graceDaysInput} onChange={event => { setGraceDaysInput(event.target.value); setFieldErrors({}); }} aria-invalid={Boolean(fieldErrors.graceDays)} />{fieldErrors.graceDays && <span className="field-error" role="alert">{fieldErrors.graceDays}</span>}</label>
        <label><span className="field-label"><AppIcon name="tag" />Late-fee type</span><select value={form.feeType} onChange={event => onChange({ ...form, feeType: event.target.value as BuildingRequest['feeType'] })}><option value={FEE_TYPE_FIXED}>Fixed amount</option><option value={FEE_TYPE_PERCENT}>Percent of open rent</option></select></label>
        <label><span className="field-label"><AppIcon name={isFixedFee ? 'money' : 'percent'} />{isFixedFee ? 'Late fee (₹)' : 'Late fee (%)'}</span><input inputMode="decimal" min="0.01" max={isFixedFee ? undefined : MAXIMUM_PERCENT_FEE} required value={feeAmountInput} onChange={event => { setFeeAmountInput(event.target.value); setFieldErrors({}); }} aria-invalid={Boolean(fieldErrors.feeAmount)} />{fieldErrors.feeAmount && <span className="field-error" role="alert">{fieldErrors.feeAmount}</span>}</label>
        <button type="submit" disabled={busy}><AppIcon name="settings" size={18} />{buildingExists ? 'Save settings' : 'Create building'}</button>
      </form>
      <p className="hint building-settings-note"><AppIcon name="info" size={16} />Late-fee rules are saved with this building. Automatic fee calculation and posting are not enabled yet.</p>
    </section>
  );
};

export default BuildingSettingsForm;
