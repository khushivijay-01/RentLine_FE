import AppIcon from '../../components/icons/AppIcon';
import { BuildingContact } from '../../types/building.interfaces';

const CONTACT_ROLES = ['OWNER', 'MANAGER', 'GUARD'] as const;

type BuildingContactsProps = {
  contacts: BuildingContact[];
};

const BuildingContacts = ({ contacts }: BuildingContactsProps): JSX.Element => {
  return (
    <section className="card occupancy-list">
      <div className="dashboard-section-heading">
        <span className="section-icon"><AppIcon name="users" /></span>
        <div>
          <h2>Building contacts</h2>
          <p className="subheader">Owner, manager, and guard name, phone, and email for this building.</p>
        </div>
      </div>
      <div className="contact-card-grid">
        {CONTACT_ROLES.map(roleName => {
          const roleContacts = contacts.filter(contact => contact.roleName === roleName);
          return (
            <article className="contact-card" key={roleName}>
              <span className="role-badge" data-role={roleName}>{roleName}</span>
              {roleContacts.length === 0 ? <p className="empty-state">Not assigned yet.</p>
                : roleContacts.map(contact => (
                  <div className="contact-card-person" key={contact.email}>
                    <strong>{contact.firstName} {contact.lastName}</strong>
                    <a href={`tel:${contact.phone}`}>{contact.phone || 'No phone'}</a>
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>
                  </div>
                ))}
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default BuildingContacts;
