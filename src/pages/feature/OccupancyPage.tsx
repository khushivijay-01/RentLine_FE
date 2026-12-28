import { FormEvent, useCallback, useEffect, useState } from 'react';
import {
  approveOccupancyApplication,
  declineOccupancyApplication,
  directAssignTenant,
  getOccupancy,
  markOccupancyIdentityChecked,
  submitOccupancyApplication,
  withdrawOccupancyApplication,
} from '../../api/occupancyApi';
import { OCCUPANCY_STATUS_PENDING } from '../../constants/occupancy';
import { ROLE_NAMES } from '../../constants/roles';
import AppIcon from '../../components/icons/AppIcon';
import FeedbackModal from '../../components/feedback-modal/FeedbackModal';
import { useAppSelector } from '../../redux/hooks';
import { readApiMessage } from '../../utils/apiError';
import { localToday } from '../../utils/localDate';
import {
  emptyOccupancyAddress,
  formatOccupancyAddress,
  OccupancyAddressFields,
  validateOccupancyApplication,
} from '../../utils/occupancyValidation';
import {
  OccupancyApplication,
  OccupancyApplicationRequest,
  OccupancyData,
  OtherOccupant,
} from '../../types/occupancy.interfaces';
import OccupancyApplicationDetails from './occupancy/OccupancyApplicationDetails';
import OccupancyApplicationForm from './occupancy/OccupancyApplicationForm';
import OccupancyApplications from './occupancy/OccupancyApplications';
import OccupancyDirectAssignForm, { DirectAssignmentForm } from './occupancy/OccupancyDirectAssignForm';
import OccupancyResidents from './occupancy/OccupancyResidents';
import OccupancyVacantFlats from './occupancy/OccupancyVacantFlats';

type Feedback = { tone: 'success' | 'error'; title: string; message: string };

const emptyApplication: OccupancyApplicationRequest = {
  flatId: 0,
  dateOfBirth: '',
  address: '',
  emergencyContactName: '',
  emergencyContactPhone: '',
  occupants: [],
  occupation: '',
  neededUntil: '',
  requestedMoveIn: '',
};

const emptyDirectAssignment = (): DirectAssignmentForm => ({
  flatId: 0,
  tenantEmail: '',
  moveInDate: localToday(),
  reason: '',
});

const OccupancyPage = (): JSX.Element => {
  const role = useAppSelector(state => state.user.profile?.roleName) ?? '';
  const profile = useAppSelector(state => state.user.profile);
  const isOwner = role === ROLE_NAMES.OWNER;
  const isManager = role === ROLE_NAMES.MANAGER;
  const isTenant = role === ROLE_NAMES.TENANT;
  const isGuard = role === ROLE_NAMES.GUARD;
  const [data, setData] = useState<OccupancyData>({ availableFlats: [], vacantFlats: [], applications: [], currentOccupancy: [] });
  const [application, setApplication] = useState<OccupancyApplicationRequest>(emptyApplication);
  const [address, setAddress] = useState<OccupancyAddressFields>(emptyOccupancyAddress);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [tenantEmail, setTenantEmail] = useState('');
  const [directAssignment, setDirectAssignment] = useState<DirectAssignmentForm>(emptyDirectAssignment);
  const [identityNotes, setIdentityNotes] = useState<Record<number, string>>({});
  const [decisionDates, setDecisionDates] = useState<Record<number, string>>({});
  const [decisionReasons, setDecisionReasons] = useState<Record<number, string>>({});
  const [selectedApplicationId, setSelectedApplicationId] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const response = await getOccupancy();
      setData(response.data);
      setError('');
    } catch (caught) {
      setError(readApiMessage(caught, 'Occupancy information could not be loaded.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const runAction = async (action: () => Promise<{ data: { message: string } }>, fallback: string): Promise<boolean> => {
    setBusy(true);
    setError('');
    setFeedback(null);
    try {
      const { data: result } = await action();
      setFeedback({ tone: 'success', title: 'Action completed', message: result.message });
      await load();
      return true;
    } catch (caught) {
      setFeedback({ tone: 'error', title: 'Action could not be completed', message: readApiMessage(caught, fallback) });
      return false;
    } finally {
      setBusy(false);
    }
  };

  const submitApplication = async (event: FormEvent) => {
    event.preventDefault();
    const errors = validateOccupancyApplication(application, address, isManager, tenantEmail);
    setValidationErrors(errors);
    if (Object.keys(errors).length > 0) {
      window.requestAnimationFrame(() => document.querySelector('.occupancy-validation-summary')?.scrollIntoView({ behavior: 'smooth', block: 'center' }));
      return;
    }

    const request = {
      ...application,
      address: formatOccupancyAddress(address),
      ...(isManager ? { tenantEmail: tenantEmail.trim() } : {}),
    };
    const saved = await runAction(
      () => submitOccupancyApplication(request),
      'The flat application could not be submitted.',
    );
    if (saved) {
      setApplication(emptyApplication);
      setAddress(emptyOccupancyAddress);
      setTenantEmail('');
      setValidationErrors({});
    }
  };

  const clearValidationError = (field: string) => {
    setValidationErrors(current => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  const updateAddress = (field: keyof OccupancyAddressFields, value: string) => {
    setAddress(current => ({ ...current, [field]: value }));
    clearValidationError(field);
  };

  const verifyIdentity = (item: OccupancyApplication) => {
    const note = identityNotes[item.requestId]?.trim() ?? '';
    if (!note) {
      setSelectedApplicationId(null);
      setFeedback({ tone: 'error', title: 'Identity check note required', message: 'Record how the offline identity document was checked in person.' });
      return;
    }
    setSelectedApplicationId(null);
    void runAction(() => markOccupancyIdentityChecked(item.requestId, note), 'The identity check could not be saved.');
  };

  const approve = (item: OccupancyApplication) => {
    const moveInDate = decisionDates[item.requestId] ?? localToday();
    setSelectedApplicationId(null);
    void runAction(() => approveOccupancyApplication(item.requestId, moveInDate), 'The application could not be approved.');
  };

  const decline = (item: OccupancyApplication) => {
    const reason = decisionReasons[item.requestId]?.trim() ?? '';
    if (!reason) {
      setSelectedApplicationId(null);
      setFeedback({ tone: 'error', title: 'Reason required', message: 'Add a brief reason before declining the application.' });
      return;
    }
    setSelectedApplicationId(null);
    void runAction(() => declineOccupancyApplication(item.requestId, reason), 'The application could not be declined.');
  };

  const assignDirectly = (event: FormEvent) => {
    event.preventDefault();
    if (!directAssignment.flatId) {
      setFeedback({ tone: 'error', title: 'Flat required', message: 'Select a vacant flat before assigning a tenant.' });
      return;
    }

    void (async () => {
      const saved = await runAction(
        () => directAssignTenant({ ...directAssignment, tenantEmail: directAssignment.tenantEmail.trim() }),
        'The tenant could not be assigned directly.',
      );
      if (saved) setDirectAssignment(emptyDirectAssignment());
    })();
  };

  const addOccupant = () => {
    setApplication(current => ({
      ...current,
      occupants: [...current.occupants, { name: '', relationship: '', age: null }],
    }));
  };

  const updateOccupant = (index: number, occupant: OtherOccupant) => {
    setApplication(current => ({
      ...current,
      occupants: current.occupants.map((item, itemIndex) => itemIndex === index ? occupant : item),
    }));
  };

  const removeOccupant = (index: number) => {
    setApplication(current => ({
      ...current,
      occupants: current.occupants.filter((_, itemIndex) => itemIndex !== index),
    }));
    setValidationErrors({});
  };

  const hasCurrentStay = data.currentOccupancy.length > 0;
  const pendingApplications = data.applications.filter(item => item.status === OCCUPANCY_STATUS_PENDING);
  const tenantHasPendingApplication = isTenant && pendingApplications.length > 0;
  const selectedApplication = data.applications.find(item => item.requestId === selectedApplicationId) ?? null;

  return (
    <section className="occupancy-page">
      <header className="occupancy-heading">
        <span className="hero-icon"><AppIcon name="occupancy" size={25} /></span>
        <div>
          <p className="eyebrow">FLAT ALLOCATION</p>
          <h1>Occupancy</h1>
          <p className="subheader">{isGuard ? 'Occupied flats, vacant flats, tenant names, and tenant phones. Amounts stay hidden.' : 'Available flats, applications, and current residents.'}</p>
        </div>
      </header>
      {error && <p className="error" role="alert">{error}</p>}

      {isOwner && <OccupancyDirectAssignForm
        availableFlats={data.availableFlats}
        assignment={directAssignment}
        busy={busy}
        onChange={setDirectAssignment}
        onSubmit={assignDirectly}
      />}

      {!loading && (isManager || (isTenant && !hasCurrentStay && !tenantHasPendingApplication)) && <OccupancyApplicationForm
        isTenant={isTenant}
        isManager={isManager}
        profile={profile}
        availableFlats={data.availableFlats}
        application={application}
        address={address}
        tenantEmail={tenantEmail}
        validationErrors={validationErrors}
        busy={busy}
        onTenantEmailChange={setTenantEmail}
        onApplicationChange={setApplication}
        onAddressChange={updateAddress}
        onClearError={clearValidationError}
        onAddOccupant={addOccupant}
        onUpdateOccupant={updateOccupant}
        onRemoveOccupant={removeOccupant}
        onSubmit={event => void submitApplication(event)}
      />}

      {isGuard && <OccupancyVacantFlats flats={data.vacantFlats ?? []} loading={loading} />}
      <OccupancyResidents residents={data.currentOccupancy} loading={loading} showDetails={!isGuard} showPhone={isGuard} />
      {isManager && data.currentOccupancy.length > 0 && <p className="hint">After move-in, record the deposit on Rent and payments.</p>}

      {(isOwner || isManager || isTenant) && <OccupancyApplications
        applications={data.applications}
        pendingCount={pendingApplications.length}
        isOwner={isOwner}
        onView={setSelectedApplicationId}
      />}

      {selectedApplication && <OccupancyApplicationDetails
        application={selectedApplication}
        isOwner={isOwner}
        busy={busy}
        identityNote={identityNotes[selectedApplication.requestId] ?? ''}
        moveInDate={decisionDates[selectedApplication.requestId] ?? localToday()}
        declineReason={decisionReasons[selectedApplication.requestId] ?? ''}
        onIdentityNoteChange={note => setIdentityNotes(current => ({ ...current, [selectedApplication.requestId]: note }))}
        onMoveInDateChange={date => setDecisionDates(current => ({ ...current, [selectedApplication.requestId]: date }))}
        onDeclineReasonChange={reason => setDecisionReasons(current => ({ ...current, [selectedApplication.requestId]: reason }))}
        onVerifyIdentity={() => verifyIdentity(selectedApplication)}
        onApprove={() => approve(selectedApplication)}
        onDecline={() => decline(selectedApplication)}
        onWithdraw={() => {
          setSelectedApplicationId(null);
          void runAction(() => withdrawOccupancyApplication(selectedApplication.requestId), 'The application could not be withdrawn.');
        }}
        onClose={() => setSelectedApplicationId(null)}
      />}

      {feedback && <FeedbackModal
        title={feedback.title}
        message={feedback.message}
        tone={feedback.tone}
        onClose={() => setFeedback(null)}
      />}
    </section>
  );
};

export default OccupancyPage;
