import { FormEvent } from 'react';
import AppIcon from '../../../components/icons/AppIcon';
import {
  MAX_OCCUPANT_AGE,
  MAX_OTHER_OCCUPANTS,
  MIN_OCCUPANT_AGE,
  OCCUPANT_NAME_MAX_LENGTH,
  OCCUPANT_RELATIONSHIP_MAX_LENGTH,
  STAY_DATE_NOT_DECIDED,
} from '../../../constants/occupancy';
import { AvailableFlat, OccupancyApplicationRequest, OtherOccupant } from '../../../types/occupancy.interfaces';
import { localToday } from '../../../utils/localDate';
import { OccupancyAddressFields } from '../../../utils/occupancyValidation';

const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
const furnishingLabel = (furnishing: AvailableFlat['furnishing']): string => ({
  UNFURNISHED: 'Unfurnished',
  SEMI_FURNISHED: 'Semi-furnished',
  FULLY_FURNISHED: 'Fully furnished',
}[furnishing]);

type AccountDetails = {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
};

type OccupancyApplicationFormProps = {
  isTenant: boolean;
  isManager: boolean;
  profile: AccountDetails | null;
  availableFlats: AvailableFlat[];
  application: OccupancyApplicationRequest;
  address: OccupancyAddressFields;
  tenantEmail: string;
  validationErrors: Record<string, string>;
  busy: boolean;
  onTenantEmailChange: (email: string) => void;
  onApplicationChange: (application: OccupancyApplicationRequest) => void;
  onAddressChange: (field: keyof OccupancyAddressFields, value: string) => void;
  onClearError: (field: string) => void;
  onAddOccupant: () => void;
  onUpdateOccupant: (index: number, occupant: OtherOccupant) => void;
  onRemoveOccupant: (index: number) => void;
  onSubmit: (event: FormEvent) => void;
};

const OccupancyApplicationForm = ({
  isTenant,
  isManager,
  profile,
  availableFlats,
  application,
  address,
  tenantEmail,
  validationErrors,
  busy,
  onTenantEmailChange,
  onApplicationChange,
  onAddressChange,
  onClearError,
  onAddOccupant,
  onUpdateOccupant,
  onRemoveOccupant,
  onSubmit,
}: OccupancyApplicationFormProps): JSX.Element => {
  const selectedFlat = availableFlats.find(flat => flat.id === application.flatId);

  return (
    <section className="card occupancy-application">
      <div className="dashboard-section-heading">
        <span className="section-icon"><AppIcon name="building" /></span>
        <div>
          <h2>{isTenant ? 'Apply for an available flat' : 'Request a flat for a tenant'}</h2>
          <p className="subheader">The owner reviews the application and approves or declines it. A flat is not reserved until approved.</p>
        </div>
      </div>
      {availableFlats.length === 0 ? <p className="empty-state">There are no vacant flats to apply for right now.</p> :
        <form className="occupancy-application-form" noValidate onSubmit={onSubmit}>
          {Object.keys(validationErrors).length > 0 && <div className="occupancy-validation-summary" role="alert" tabIndex={-1}>
            <strong>Please correct the following before submitting:</strong>
            <ul>{Object.values(validationErrors).map((message, index) => <li key={`${index}-${message}`}>{message}</li>)}</ul>
          </div>}
          {isManager && <label><span>Tenant account email <span className="required-mark" aria-hidden="true">*</span></span>
            <input type="email" required value={tenantEmail} aria-invalid={Boolean(validationErrors.tenantEmail)} onChange={event => { onTenantEmailChange(event.target.value); onClearError('tenantEmail'); }} />
            {validationErrors.tenantEmail && <span className="field-error">{validationErrors.tenantEmail}</span>}
          </label>}
          {isTenant && <fieldset className="occupancy-account-details occupancy-wide-field">
            <legend>Account details used for this application</legend>
            <label>Full name<input readOnly value={`${profile?.firstName ?? ''} ${profile?.lastName ?? ''}`.trim()} /></label>
            <label>Email<input readOnly value={profile?.email ?? ''} /></label>
            <label>Phone<input readOnly value={profile?.phone ?? ''} /></label>
          </fieldset>}
          {isManager && <p className="hint occupancy-wide-field">The tenant’s name, email, and phone are taken from their verified account.</p>}
          <label><span>Available flat <span className="required-mark" aria-hidden="true">*</span></span>
            <select required value={application.flatId || ''} aria-invalid={Boolean(validationErrors.flatId)} onChange={event => { onApplicationChange({ ...application, flatId: Number(event.target.value) }); onClearError('flatId'); }}>
              <option value="" disabled>Select a vacant flat</option>
              {availableFlats.map(flat => <option key={flat.id} value={flat.id}>{flat.number} · Floor {flat.floor} · {currency.format(flat.monthlyRent)}/month · {furnishingLabel(flat.furnishing)}</option>)}
            </select>
            {validationErrors.flatId && <span className="field-error">{validationErrors.flatId}</span>}
          </label>
          {selectedFlat && <article className="available-flat-preview occupancy-wide-field">
            <div className="available-flat-preview-heading">
              <div><span className="eyebrow">AVAILABLE FLAT</span><h3>{selectedFlat.number} · Floor {selectedFlat.floor}</h3></div>
              <strong>{currency.format(selectedFlat.monthlyRent)}<small> / month</small></strong>
            </div>
            <span className="flat-furnishing">{furnishingLabel(selectedFlat.furnishing)}</span>
            <p>{selectedFlat.description || 'No additional description provided.'}</p>
            <small>Applications do not reserve this flat. If another application is approved first, this request will be closed and the flat will no longer be available.</small>
          </article>}
          <label><span>Date of birth <span className="required-mark" aria-hidden="true">*</span></span>
            <input type="date" required max={localToday()} value={application.dateOfBirth} aria-invalid={Boolean(validationErrors.dateOfBirth)} onChange={event => { onApplicationChange({ ...application, dateOfBirth: event.target.value }); onClearError('dateOfBirth'); }} />
            {validationErrors.dateOfBirth && <span className="field-error">{validationErrors.dateOfBirth}</span>}
          </label>
          <div className="occupancy-address-fields occupancy-wide-field" role="group" aria-label="Current address">
            <label className="address-line-field"><span>Address line 1 <span className="required-mark" aria-hidden="true">*</span></span>
              <input required maxLength={150} value={address.address1} placeholder="Street address, building, apartment" aria-invalid={Boolean(validationErrors.address1)} onChange={event => onAddressChange('address1', event.target.value)} />
              {validationErrors.address1 && <span className="field-error">{validationErrors.address1}</span>}
            </label>
            <label className="address-line-field">Address line 2
              <input maxLength={100} value={address.address2} placeholder="Area, landmark (optional)" onChange={event => onAddressChange('address2', event.target.value)} />
            </label>
            <label><span>City <span className="required-mark" aria-hidden="true">*</span></span>
              <input required maxLength={80} value={address.city} aria-invalid={Boolean(validationErrors.city)} onChange={event => onAddressChange('city', event.target.value)} />
              {validationErrors.city && <span className="field-error">{validationErrors.city}</span>}
            </label>
            <label><span>State <span className="required-mark" aria-hidden="true">*</span></span>
              <input required maxLength={80} value={address.state} aria-invalid={Boolean(validationErrors.state)} onChange={event => onAddressChange('state', event.target.value)} />
              {validationErrors.state && <span className="field-error">{validationErrors.state}</span>}
            </label>
            <label><span>Zip code <span className="required-mark" aria-hidden="true">*</span></span>
              <input required maxLength={20} value={address.zipCode} aria-invalid={Boolean(validationErrors.zipCode)} onChange={event => onAddressChange('zipCode', event.target.value)} />
              {validationErrors.zipCode && <span className="field-error">{validationErrors.zipCode}</span>}
            </label>
            <label className="address-line-field"><span>Country <span className="required-mark" aria-hidden="true">*</span></span>
              <input required maxLength={60} value={address.country} aria-invalid={Boolean(validationErrors.country)} onChange={event => onAddressChange('country', event.target.value)} />
              {validationErrors.country && <span className="field-error">{validationErrors.country}</span>}
            </label>
          </div>
          <label><span>Emergency contact name <span className="required-mark" aria-hidden="true">*</span></span>
            <input required maxLength={OCCUPANT_NAME_MAX_LENGTH} value={application.emergencyContactName} aria-invalid={Boolean(validationErrors.emergencyContactName)} onChange={event => { onApplicationChange({ ...application, emergencyContactName: event.target.value }); onClearError('emergencyContactName'); }} />
            {validationErrors.emergencyContactName && <span className="field-error">{validationErrors.emergencyContactName}</span>}
          </label>
          <label><span>Emergency contact phone <span className="required-mark" aria-hidden="true">*</span></span>
            <input required inputMode="numeric" pattern="[0-9]{10}" maxLength={10} value={application.emergencyContactPhone} aria-invalid={Boolean(validationErrors.emergencyContactPhone)} onChange={event => { onApplicationChange({ ...application, emergencyContactPhone: event.target.value }); onClearError('emergencyContactPhone'); }} />
            {validationErrors.emergencyContactPhone && <span className="field-error">{validationErrors.emergencyContactPhone}</span>}
          </label>
          <label><span>Occupation <span className="required-mark" aria-hidden="true">*</span></span>
            <input required maxLength={OCCUPANT_NAME_MAX_LENGTH} value={application.occupation} aria-invalid={Boolean(validationErrors.occupation)} onChange={event => { onApplicationChange({ ...application, occupation: event.target.value }); onClearError('occupation'); }} />
            {validationErrors.occupation && <span className="field-error">{validationErrors.occupation}</span>}
          </label>
          <fieldset className="stay-date-field">
            <legend>Move-in date <span className="required-mark" aria-hidden="true">*</span></legend>
            <input type="date" min={localToday()} disabled={application.requestedMoveIn === STAY_DATE_NOT_DECIDED} value={application.requestedMoveIn === STAY_DATE_NOT_DECIDED ? '' : application.requestedMoveIn} aria-invalid={Boolean(validationErrors.requestedMoveIn)} onChange={event => { onApplicationChange({ ...application, requestedMoveIn: event.target.value }); onClearError('requestedMoveIn'); }} />
            <label className="stay-date-undecided"><input type="checkbox" checked={application.requestedMoveIn === STAY_DATE_NOT_DECIDED} onChange={event => { onApplicationChange({ ...application, requestedMoveIn: event.target.checked ? STAY_DATE_NOT_DECIDED : '' }); onClearError('requestedMoveIn'); }} /> Not decided</label>
            {validationErrors.requestedMoveIn && <span className="field-error">{validationErrors.requestedMoveIn}</span>}
          </fieldset>
          <fieldset className="stay-date-field">
            <legend>Needed until <span className="required-mark" aria-hidden="true">*</span></legend>
            <input type="date" min={localToday()} disabled={application.neededUntil === STAY_DATE_NOT_DECIDED} value={application.neededUntil === STAY_DATE_NOT_DECIDED ? '' : application.neededUntil} aria-invalid={Boolean(validationErrors.neededUntil)} onChange={event => { onApplicationChange({ ...application, neededUntil: event.target.value }); onClearError('neededUntil'); }} />
            <label className="stay-date-undecided"><input type="checkbox" checked={application.neededUntil === STAY_DATE_NOT_DECIDED} onChange={event => { onApplicationChange({ ...application, neededUntil: event.target.checked ? STAY_DATE_NOT_DECIDED : '' }); onClearError('neededUntil'); }} /> Not decided</label>
            {validationErrors.neededUntil && <span className="field-error">{validationErrors.neededUntil}</span>}
          </fieldset>
          <fieldset className="occupant-list occupancy-wide-field">
            <legend>Other occupants (optional)</legend>
            {application.occupants.map((occupant, index) => <div className="occupant-row" key={index}>
              <label><span>Name <span className="required-mark" aria-hidden="true">*</span></span><input required maxLength={OCCUPANT_NAME_MAX_LENGTH} value={occupant.name} aria-invalid={Boolean(validationErrors[`occupant-${index}-name`])} onChange={event => { onUpdateOccupant(index, { ...occupant, name: event.target.value }); onClearError(`occupant-${index}-name`); }} />{validationErrors[`occupant-${index}-name`] && <span className="field-error">{validationErrors[`occupant-${index}-name`]}</span>}</label>
              <label><span>Relationship <span className="required-mark" aria-hidden="true">*</span></span><input required maxLength={OCCUPANT_RELATIONSHIP_MAX_LENGTH} value={occupant.relationship} aria-invalid={Boolean(validationErrors[`occupant-${index}-relationship`])} onChange={event => { onUpdateOccupant(index, { ...occupant, relationship: event.target.value }); onClearError(`occupant-${index}-relationship`); }} />{validationErrors[`occupant-${index}-relationship`] && <span className="field-error">{validationErrors[`occupant-${index}-relationship`]}</span>}</label>
              <label>Age<input type="number" min={MIN_OCCUPANT_AGE} max={MAX_OCCUPANT_AGE} value={occupant.age ?? ''} aria-invalid={Boolean(validationErrors[`occupant-${index}-age`])} onChange={event => { onUpdateOccupant(index, { ...occupant, age: event.target.value ? Number(event.target.value) : null }); onClearError(`occupant-${index}-age`); }} />{validationErrors[`occupant-${index}-age`] && <span className="field-error">{validationErrors[`occupant-${index}-age`]}</span>}</label>
              <button type="button" className="secondary" onClick={() => onRemoveOccupant(index)}>Remove</button>
            </div>)}
            <button type="button" className="secondary occupant-add" onClick={onAddOccupant} disabled={application.occupants.length >= MAX_OTHER_OCCUPANTS}>Add occupant</button>
          </fieldset>
          <p className="hint occupancy-privacy-note occupancy-wide-field">Identity is checked in person by the owner. The app does not collect or store an Aadhaar number, XML, share code, or photo.</p>
          <button type="submit" disabled={busy}><AppIcon name="add" size={18} />Submit application</button>
        </form>}
    </section>
  );
};

export default OccupancyApplicationForm;
