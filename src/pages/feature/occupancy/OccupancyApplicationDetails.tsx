import FeedbackModal from '../../../components/feedback-modal/FeedbackModal';
import { IDENTITY_STATUS_VERIFIED, OCCUPANCY_NOTE_MAX_LENGTH, OCCUPANCY_STATUS_PENDING } from '../../../constants/occupancy';
import { OccupancyApplication } from '../../../types/occupancy.interfaces';
import { localToday } from '../../../utils/localDate';
import { identityStatusLabel, stayDateLabel } from '../../../utils/occupancyLabels';

type OccupancyApplicationDetailsProps = {
  application: OccupancyApplication;
  isOwner: boolean;
  busy: boolean;
  identityNote: string;
  moveInDate: string;
  declineReason: string;
  onIdentityNoteChange: (note: string) => void;
  onMoveInDateChange: (date: string) => void;
  onDeclineReasonChange: (reason: string) => void;
  onVerifyIdentity: () => void;
  onApprove: () => void;
  onDecline: () => void;
  onWithdraw: () => void;
  onClose: () => void;
};

const OccupancyApplicationDetails = ({
  application,
  isOwner,
  busy,
  identityNote,
  moveInDate,
  declineReason,
  onIdentityNoteChange,
  onMoveInDateChange,
  onDeclineReasonChange,
  onVerifyIdentity,
  onApprove,
  onDecline,
  onWithdraw,
  onClose,
}: OccupancyApplicationDetailsProps): JSX.Element => {
  return (
    <FeedbackModal
      title={`Application: ${application.flatNumber}`}
      message="Review the applicant details and application status."
      tone="confirm"
      wide
      onClose={onClose}
      content={<div className="application-detail-content">
        <div className="application-detail-heading">
          <span className={`request-status request-${application.status.toLowerCase()}`}>{application.status}</span>
          <span className={`identity-status identity-${application.identityStatus.toLowerCase()}`}>{identityStatusLabel(application.identityStatus)}</span>
        </div>
        <dl className="application-details">
          <div><dt>Applicant</dt><dd>{application.tenantName}</dd></div>
          <div><dt>Email / phone</dt><dd>{application.tenantEmail} · {application.tenantPhone}</dd></div>
          <div><dt>Requested by</dt><dd>{application.requestedByEmail}</dd></div>
          <div><dt>Flat</dt><dd>{application.flatNumber} · Floor {application.floor}</dd></div>
          <div><dt>Date of birth</dt><dd>{application.dateOfBirth || 'Not provided'}</dd></div>
          <div><dt>Occupation</dt><dd>{application.occupation || 'Not provided'}</dd></div>
          <div><dt>Move-in date</dt><dd>{stayDateLabel(application.requestedMoveIn)}</dd></div>
          <div><dt>Needed until</dt><dd>{stayDateLabel(application.neededUntil)}</dd></div>
          <div className="application-detail-wide"><dt>Address</dt><dd>{application.address || 'Not provided'}</dd></div>
          <div><dt>Emergency contact</dt><dd>{application.emergencyContactName ? `${application.emergencyContactName} · ${application.emergencyContactPhone}` : 'Not provided'}</dd></div>
          <div className="application-detail-wide"><dt>Other occupants</dt><dd>{application.occupants.length ? application.occupants.map(person => `${person.name} (${person.relationship}${person.age === null ? '' : `, age ${person.age}`})`).join(', ') : 'None listed'}</dd></div>
        </dl>
        {application.identityNote && <p className="hint">Identity check: {application.identityNote}</p>}
        {application.decisionNote && <p className="hint">Decision note: {application.decisionNote}</p>}
        {isOwner && application.status === OCCUPANCY_STATUS_PENDING && <div className="application-decision-fields">
          {application.identityStatus !== IDENTITY_STATUS_VERIFIED && <div className="identity-check-controls">
            <label>In-person identity check note
              <input value={identityNote} maxLength={OCCUPANCY_NOTE_MAX_LENGTH} onChange={event => onIdentityNoteChange(event.target.value)} placeholder="Offline document checked in person" />
            </label>
            <button type="button" className="secondary" disabled={busy} onClick={onVerifyIdentity}>Mark identity checked</button>
          </div>}
          <label>Move-in date
            <input type="date" max={localToday()} value={moveInDate} onChange={event => onMoveInDateChange(event.target.value)} />
          </label>
          <button type="button" disabled={busy || application.identityStatus !== IDENTITY_STATUS_VERIFIED} onClick={onApprove}>Approve and assign</button>
          <label>Decline reason
            <input value={declineReason} maxLength={OCCUPANCY_NOTE_MAX_LENGTH} onChange={event => onDeclineReasonChange(event.target.value)} />
          </label>
          <button type="button" className="danger-button" disabled={busy} onClick={onDecline}>Decline application</button>
        </div>}
        {application.status === OCCUPANCY_STATUS_PENDING && <button type="button" className="secondary" disabled={busy} onClick={onWithdraw}>Withdraw application</button>}
      </div>}
    />
  );
};

export default OccupancyApplicationDetails;
