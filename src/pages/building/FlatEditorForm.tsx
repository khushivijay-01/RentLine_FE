import { FormEvent, RefObject } from 'react';
import AppIcon from '../../components/icons/AppIcon';
import { FlatRequest } from '../../types/building.interfaces';

type FlatEditorFormProps = {
  formRef: RefObject<HTMLFormElement>;
  form: FlatRequest;
  rentInput: string;
  rentError: string;
  editing: boolean;
  duplicateNumber: boolean;
  busy: boolean;
  onFloorChange: (floor: string) => void;
  onNumberChange: (number: string) => void;
  onRentChange: (monthlyRent: string) => void;
  onSubmit: (event: FormEvent) => void;
  onCancel: () => void;
};

const FlatEditorForm = ({
  formRef,
  form,
  rentInput,
  rentError,
  editing,
  duplicateNumber,
  busy,
  onFloorChange,
  onNumberChange,
  onRentChange,
  onSubmit,
  onCancel,
}: FlatEditorFormProps): JSX.Element => {
  return (
    <section className="card flat-manager">
      <div className="flat-manager-header">
        <span className="section-icon"><AppIcon name="flat" /></span>
        <div><h2>{editing ? 'Edit flat' : 'Add a flat'}</h2><p className="subheader">Set the floor, flat number and monthly rent.</p></div>
        <span className="flat-numbering-chip"><AppIcon name="info" size={16} />Ground G-001 · 1st A-101 · 2nd B-201</span>
      </div>
      <form ref={formRef} className="flat-form" onSubmit={onSubmit}>
        <label><span className="field-label"><AppIcon name="floor" />Floor</span><input required maxLength={32} value={form.floor} onChange={event => onFloorChange(event.target.value)} placeholder="Ground floor, 1st floor..." /></label>
        <label><span className="field-label"><AppIcon name="number" />Flat number</span><input required maxLength={32} value={form.number} onChange={event => onNumberChange(event.target.value)} placeholder="Suggested from floor" aria-invalid={Boolean(duplicateNumber)} />{duplicateNumber && <span className="field-error" role="alert">This flat number is already in use.</span>}</label>
        <label><span className="field-label"><AppIcon name="money" />Monthly rent (₹)</span><input inputMode="decimal" required value={rentInput} onChange={event => onRentChange(event.target.value)} aria-invalid={Boolean(rentError)} />{rentError && <span className="field-error" role="alert">{rentError}</span>}</label>
        <button type="submit" disabled={busy || Boolean(duplicateNumber)}><AppIcon name="add" size={19} />{editing ? 'Save flat' : 'Add flat'}</button>
        {editing && <button type="button" className="secondary" disabled={busy} onClick={onCancel}>Cancel</button>}
      </form>
      <p className="hint flat-numbering-help"><AppIcon name="info" size={16} />The next available flat number is suggested automatically. You can change it, but duplicate numbers are blocked.</p>
    </section>
  );
};

export default FlatEditorForm;
