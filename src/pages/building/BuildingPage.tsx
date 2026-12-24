import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  createBuilding,
  createFlat,
  assignBuildingStaff,
  deleteFlat,
  getBuildingData,
  getBuildingStaff,
  removeBuildingStaff,
  updateBuilding,
  updateFlat,
} from '../../api/buildingApi';
import FeedbackModal from '../../components/feedback-modal/FeedbackModal';
import AppIcon from '../../components/icons/AppIcon';
import { readApiMessage } from '../../utils/apiError';
import { isFlatNumberTaken, nextFlatNumber } from '../../utils/flatNumbering';
import { DEFAULT_DUE_DAY, DEFAULT_FEE_AMOUNT, DEFAULT_GRACE_DAYS, DEFAULT_TIME_ZONE, FEE_TYPE_FIXED } from '../../constants/building';
import { BuildingRequest, BuildingStaffView, BuildingView, FlatRequest, FlatView } from '../../types/building.interfaces';
import { parsePositiveAmount } from '../../utils/amountValidation';
import BuildingSettingsForm from './BuildingSettingsForm';
import BuildingStaffPanel from './BuildingStaffPanel';
import FlatEditorForm from './FlatEditorForm';
import FlatList from './FlatList';

type Feedback =
  | { kind: 'success' | 'error'; title: string; message: string }
  | { kind: 'confirm-delete'; flat: FlatView }
  | { kind: 'confirm-remove-staff'; staff: BuildingStaffView };

const emptyBuilding: BuildingRequest = { name: '', timeZone: DEFAULT_TIME_ZONE, dueDay: DEFAULT_DUE_DAY, graceDays: DEFAULT_GRACE_DAYS, feeType: FEE_TYPE_FIXED, feeAmount: DEFAULT_FEE_AMOUNT };
const emptyFlat: FlatRequest = { floor: '', number: '', monthlyRent: 0, furnishing: 'UNFURNISHED', description: '' };

const BuildingPage = (): JSX.Element => {
  const [building, setBuilding] = useState<BuildingView | null>(null);
  const [flats, setFlats] = useState<FlatView[]>([]);
  const [staff, setStaff] = useState<BuildingStaffView[]>([]);
  const [staffEmail, setStaffEmail] = useState('');
  const [allFlats, setAllFlats] = useState<FlatView[]>([]);
  const [buildingForm, setBuildingForm] = useState<BuildingRequest>(emptyBuilding);
  const [flatForm, setFlatForm] = useState<FlatRequest>(emptyFlat);
  const [rentInput, setRentInput] = useState('');
  const [rentError, setRentError] = useState('');
  const [editingFlatId, setEditingFlatId] = useState<number | null>(null);
  const [flatNumberEdited, setFlatNumberEdited] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const flatFormRef = useRef<HTMLFormElement>(null);
  const [searchInput, setSearchInput] = useState('');
  const [createdFromInput, setCreatedFromInput] = useState('');
  const [createdToInput, setCreatedToInput] = useState('');
  const [filters, setFilters] = useState({ search: '', createdFrom: '', createdTo: '', sort: 'number' });
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const response = await getBuildingData(filters);
      const hasDataFilters = Boolean(filters.search || filters.createdFrom || filters.createdTo);
      const allFlatsResponse = hasDataFilters
        ? await getBuildingData({ ...filters, search: '', createdFrom: '', createdTo: '' })
        : response;
      setBuilding(response.data.building);
      setFlats(response.data.flats);
      setAllFlats(allFlatsResponse.data.flats);
      if (response.data.building) {
        const staffResponse = await getBuildingStaff();
        setStaff(staffResponse.data);
        const { id: _id, createdAt: _createdAt, modifiedAt: _modifiedAt, ...form } = response.data.building;
        setBuildingForm(form);
      } else {
        setStaff([]);
      }
      setError('');
    } catch (caught) {
      setError(readApiMessage(caught, 'Could not load building and flats.'));
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => { void load(); }, [load]);

  useEffect(() => {
    if (editingFlatId !== null) {
      flatFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      flatFormRef.current?.querySelector('input')?.focus({ preventScroll: true });
    }
  }, [editingFlatId]);

  useEffect(() => {
    if (editingFlatId !== null || flatNumberEdited) return;
    const suggestedNumber = nextFlatNumber(flatForm.floor, allFlats);
    setFlatForm(current => current.number === suggestedNumber ? current : { ...current, number: suggestedNumber });
  }, [allFlats, editingFlatId, flatForm.floor, flatNumberEdited]);

  const duplicateNumber = isFlatNumberTaken(flatForm.number, allFlats, editingFlatId);
  const floorCount = new Set(allFlats.map(flat => flat.floor.trim().toLocaleLowerCase()).filter(Boolean)).size;

  const saveBuilding = async (request: BuildingRequest) => {
    const isEditing = Boolean(building);
    setBusy(true); setError(''); setFeedback(null);
    try {
      if (building) await updateBuilding(building.id, request);
      else await createBuilding(request);
      setFeedback({ kind: 'success', title: isEditing ? 'Settings saved' : 'Building created', message: isEditing ? 'Your building settings have been updated.' : 'Your building is ready. You can now add flats.' });
      await load();
    } catch (caught) { setFeedback({ kind: 'error', title: 'Could not save settings', message: readApiMessage(caught, 'Could not save building settings.') }); }
    finally { setBusy(false); }
  };

  const saveFlat = async (event: React.FormEvent) => {
    event.preventDefault();
    if (duplicateNumber) {
      setFeedback({ kind: 'error', title: 'Flat number already exists', message: `${flatForm.number.trim()} is already in use. Choose another number.` });
      return;
    }
    const monthlyRent = parsePositiveAmount(rentInput);
    if (monthlyRent == null) {
      setRentError('Enter a monthly rent greater than zero.');
      return;
    }
    const request = { ...flatForm, monthlyRent };
    const isEditing = editingFlatId !== null;
    setRentError('');
    setBusy(true); setError(''); setFeedback(null);
    try {
      if (editingFlatId === null) await createFlat(request);
      else await updateFlat(editingFlatId, request);
      setFeedback({ kind: 'success', title: isEditing ? 'Flat updated' : 'Flat added', message: isEditing ? `Flat ${flatForm.number} has been updated.` : `Flat ${flatForm.number} has been added.` });
      setFlatForm(emptyFlat); setRentInput(''); setEditingFlatId(null);
      setFlatNumberEdited(false);
      await load();
    } catch (caught) { setFeedback({ kind: 'error', title: 'Could not save flat', message: readApiMessage(caught, 'Could not save the flat.') }); }
    finally { setBusy(false); }
  };

  const removeFlat = async (flat: FlatView) => {
    setBusy(true); setError(''); setFeedback(null);
    try {
      await deleteFlat(flat.id);
      setFeedback({ kind: 'success', title: 'Flat deleted', message: `Flat ${flat.number} has been deleted.` });
      await load();
    } catch (caught) { setFeedback({ kind: 'error', title: 'Could not delete flat', message: readApiMessage(caught, 'Could not delete the flat.') }); }
    finally { setBusy(false); }
  };

  const assignStaff = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true); setError(''); setFeedback(null);
    try {
      const { data } = await assignBuildingStaff(staffEmail.trim());
      setStaffEmail('');
      setFeedback({ kind: 'success', title: 'Staff assigned', message: data.message });
      await load();
    } catch (caught) { setFeedback({ kind: 'error', title: 'Could not assign staff', message: readApiMessage(caught, 'Could not assign staff to this building.') }); }
    finally { setBusy(false); }
  };

  const removeStaff = async () => {
    if (feedback?.kind !== 'confirm-remove-staff') return;
    const assignedStaff = feedback.staff;
    setFeedback(null); setBusy(true); setError('');
    try {
      const { data } = await removeBuildingStaff(assignedStaff.userId);
      setFeedback({ kind: 'success', title: 'Staff access removed', message: data.message });
      await load();
    } catch (caught) { setFeedback({ kind: 'error', title: 'Could not remove staff', message: readApiMessage(caught, 'Could not remove staff access.') }); }
    finally { setBusy(false); }
  };

  const confirmDeleteFlat = async () => {
    if (feedback?.kind !== 'confirm-delete') return;
    const { flat } = feedback;
    setFeedback(null);
    await removeFlat(flat);
  };

  const applyFilters = (event: React.FormEvent) => {
    event.preventDefault();
    setFilters(current => ({ ...current, search: searchInput.trim(), createdFrom: createdFromInput, createdTo: createdToInput }));
  };

  return (
    <section className="building-page">
      <header className="building-heading">
        <div className="building-heading-copy">
          <span className="hero-icon"><AppIcon name="building" size={25} /></span>
          <div><p className="eyebrow">PROPERTY MANAGEMENT</p><h1>Building and flats</h1><p className="subheader">Manage rental settings and the flats available in your building.</p></div>
        </div>
      </header>
      {error && <p className="error" role="alert">{error}</p>}

      {building && <section className="building-stats-grid building-inventory-stats" aria-label="Building inventory summary">
        <article className="building-stat">
          <span className="section-icon stat-icon"><AppIcon name="floor" /></span>
          <span className="stat-label">Floors</span>
          <strong>{floorCount}</strong>
        </article>
        <article className="building-stat">
          <span className="section-icon stat-icon"><AppIcon name="flat" /></span>
          <span className="stat-label">Total flats</span>
          <strong>{allFlats.length}</strong>
        </article>
      </section>}

      <BuildingSettingsForm
        buildingExists={Boolean(building)}
        form={buildingForm}
        busy={busy}
        onChange={setBuildingForm}
        onSubmit={request => void saveBuilding(request)}
      />

      {building && <>
        <BuildingStaffPanel
          staff={staff}
          staffEmail={staffEmail}
          busy={busy}
          onEmailChange={setStaffEmail}
          onAssign={event => void assignStaff(event)}
          onRemove={person => setFeedback({ kind: 'confirm-remove-staff', staff: person })}
        />
        <FlatEditorForm
          formRef={flatFormRef}
          form={flatForm}
          rentInput={rentInput}
          rentError={rentError}
          editing={editingFlatId !== null}
          duplicateNumber={duplicateNumber}
          busy={busy}
          onFloorChange={floor => { setFlatNumberEdited(false); setFlatForm({ ...flatForm, floor }); }}
          onNumberChange={number => { setFlatNumberEdited(true); setFlatForm({ ...flatForm, number }); }}
          onRentChange={monthlyRent => { setRentInput(monthlyRent); setRentError(''); }}
          onFurnishingChange={furnishing => setFlatForm({ ...flatForm, furnishing })}
          onDescriptionChange={description => setFlatForm({ ...flatForm, description })}
          onSubmit={event => void saveFlat(event)}
          onCancel={() => { setEditingFlatId(null); setFlatForm(emptyFlat); setRentInput(''); setRentError(''); setFlatNumberEdited(false); }}
        />
        <FlatList
          flats={flats}
          filters={filters}
          searchInput={searchInput}
          createdFromInput={createdFromInput}
          createdToInput={createdToInput}
          loading={loading}
          busy={busy}
          onSearchInputChange={setSearchInput}
          onCreatedFromChange={setCreatedFromInput}
          onCreatedToChange={setCreatedToInput}
          onSortChange={sort => setFilters(current => ({ ...current, sort }))}
          onApplyFilters={applyFilters}
          onClearFilters={() => { setSearchInput(''); setCreatedFromInput(''); setCreatedToInput(''); setFilters(current => ({ ...current, search: '', createdFrom: '', createdTo: '' })); }}
          onEdit={flat => { setEditingFlatId(flat.id); setFlatForm({ floor: flat.floor, number: flat.number, monthlyRent: flat.monthlyRent, furnishing: flat.furnishing, description: flat.description }); setRentInput(String(flat.monthlyRent)); setRentError(''); setError(''); }}
          onDelete={flat => setFeedback({ kind: 'confirm-delete', flat })}
        />
      </>}
      {feedback && <FeedbackModal
        title={feedback.kind === 'confirm-delete' ? 'Delete this flat?' : feedback.kind === 'confirm-remove-staff' ? 'Remove building access?' : feedback.title}
        message={feedback.kind === 'confirm-delete' ? `Flat ${feedback.flat.number} can only be deleted if it has no applications, occupancy, or activity history. Flats with history are protected.` : feedback.kind === 'confirm-remove-staff' ? `${feedback.staff.firstName} ${feedback.staff.lastName} will no longer be assigned to this building.` : feedback.message}
        tone={feedback.kind === 'confirm-delete' || feedback.kind === 'confirm-remove-staff' ? 'confirm' : feedback.kind}
        onClose={() => setFeedback(null)}
      >
        {feedback.kind === 'confirm-delete' && <>
          <button type="button" className="secondary" disabled={busy} onClick={() => setFeedback(null)}>Cancel</button>
          <button type="button" className="danger-button" disabled={busy} onClick={() => void confirmDeleteFlat()}>Delete flat</button>
        </>}
        {feedback.kind === 'confirm-remove-staff' && <>
          <button type="button" className="secondary" disabled={busy} onClick={() => setFeedback(null)}>Cancel</button>
          <button type="button" className="danger-button" disabled={busy} onClick={() => void removeStaff()}>Remove access</button>
        </>}
      </FeedbackModal>}
    </section>
  );
};

export default BuildingPage;
