import { FormEvent } from 'react';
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

type BuildingSettingsFormProps = {
  buildingExists: boolean;
  form: BuildingRequest;
  busy: boolean;
  onChange: (form: BuildingRequest) => void;
  onSubmit: (event: FormEvent) => void;
};

const BuildingSettingsForm = ({
  buildingExists,
  form,
  busy,
  onChange,
  onSubmit,
}: BuildingSettingsFormProps): JSX.Element => {
  const isFixedFee = form.feeType === FEE_TYPE_FIXED;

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
      <form className="building-form" onSubmit={onSubmit}>
        <label><span className="field-label"><AppIcon name="building" />Building name</span><input required maxLength={BUILDING_NAME_MAX_LENGTH} value={form.name} onChange={event => onChange({ ...form, name: event.target.value })} /></label>
        <label><span className="field-label"><AppIcon name="settings" />Time zone</span><input required value={form.timeZone} onChange={event => onChange({ ...form, timeZone: event.target.value })} /></label>
        <label><span className="field-label"><AppIcon name="calendar" />Rent due day</span><input type="number" min={MINIMUM_DUE_DAY} max={MAXIMUM_DUE_DAY} required value={form.dueDay} onChange={event => onChange({ ...form, dueDay: Number(event.target.value) })} /></label>
        <label><span className="field-label"><AppIcon name="clock" />Grace days</span><input type="number" min={MINIMUM_GRACE_DAYS} max={MAXIMUM_GRACE_DAYS} required value={form.graceDays} onChange={event => onChange({ ...form, graceDays: Number(event.target.value) })} /></label>
        <label><span className="field-label"><AppIcon name="tag" />Late-fee type</span><select value={form.feeType} onChange={event => onChange({ ...form, feeType: event.target.value as BuildingRequest['feeType'] })}><option value={FEE_TYPE_FIXED}>Fixed amount</option><option value={FEE_TYPE_PERCENT}>Percent of open rent</option></select></label>
        <label><span className="field-label"><AppIcon name={isFixedFee ? 'money' : 'percent'} />{isFixedFee ? 'Late fee (₹)' : 'Late fee (%)'}</span><input type="number" min="0.01" step="0.01" max={isFixedFee ? undefined : MAXIMUM_PERCENT_FEE} required value={form.feeAmount} onChange={event => onChange({ ...form, feeAmount: Number(event.target.value) })} /></label>
        <button type="submit" disabled={busy}><AppIcon name="settings" size={18} />{buildingExists ? 'Save settings' : 'Create building'}</button>
      </form>
      <p className="hint building-settings-note"><AppIcon name="info" size={16} />Late-fee rules are saved with this building. Automatic fee calculation and posting are not enabled yet.</p>
    </section>
  );
};

export default BuildingSettingsForm;
