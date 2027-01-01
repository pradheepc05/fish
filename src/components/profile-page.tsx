import { useEffect, useState } from 'react';
import { Icon } from './icons';

interface ProfilePageProps {
  email: string;
  onNavigateOrders: () => void;
}

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'DC';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function ProfilePage({ email, onNavigateOrders }: ProfilePageProps) {
  const [activeTab, setActiveTab] = useState<'orders' | 'addresses'>('orders');
  const [editing, setEditing] = useState(false);
  const [profileName, setProfileName] = useState('Demo Customer');
  const [profilePhone, setProfilePhone] = useState('+919000000003');
  const [profileEmail, setProfileEmail] = useState(email);

  const [draftName, setDraftName] = useState(profileName);
  const [draftPhone, setDraftPhone] = useState(profilePhone);
  const [draftEmail, setDraftEmail] = useState(profileEmail);

  useEffect(() => {
    setProfileEmail(email);
  }, [email]);

  useEffect(() => {
    if (!editing) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setEditing(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [editing]);

  const openEditor = () => {
    setDraftName(profileName);
    setDraftPhone(profilePhone);
    setDraftEmail(profileEmail);
    setEditing(true);
  };

  const handleSave = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setProfileName(draftName.trim() || 'Demo Customer');
    setProfilePhone(draftPhone.trim() || '+919000000003');
    setProfileEmail(draftEmail.trim() || email);
    setEditing(false);
  };

  return (
    <section className="profile-page" id="profile" aria-labelledby="profile-title">
      <div className="profile-inner">
        <div className="profile-banner">
          <div className="profile-avatar">{getInitials(profileName)}</div>
          <div className="profile-details">
            <span className="profile-badge">VIP CUSTOMER</span>
            <h1 id="profile-title">{profileName}</h1>
            <p>{profilePhone} <span aria-hidden="true">•</span> {profileEmail}</p>
          </div>
          <button type="button" className="profile-edit-btn" onClick={openEditor}>
            <Icon name="sliders" />
            <span>Edit Details</span>
          </button>
        </div>

        <div className="profile-tabs" role="tablist" aria-label="Customer account sections">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'orders'}
            className={activeTab === 'orders' ? 'is-active' : undefined}
            onClick={() => setActiveTab('orders')}
          >
            <Icon name="box" />
            <span>Order History</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'addresses'}
            className={activeTab === 'addresses' ? 'is-active' : undefined}
            onClick={() => setActiveTab('addresses')}
          >
            <Icon name="mapPin" />
            <span>Saved Addresses</span>
          </button>
        </div>

        {activeTab === 'orders' ? (
          <div className="profile-content" role="tabpanel">
            <button type="button" className="profile-section-heading" onClick={onNavigateOrders}>
              <h2>Your Orders (0)</h2>
            </button>
          </div>
        ) : (
          <div className="profile-content" role="tabpanel">
            <h2>Saved Addresses (0)</h2>
            <p className="profile-empty-copy">Your saved delivery addresses will appear here.</p>
          </div>
        )}
      </div>

      {editing && (
        <div className="profile-edit-backdrop" role="presentation" onMouseDown={() => setEditing(false)}>
          <form
            className="profile-edit-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-details-title"
            onSubmit={handleSave}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button type="button" className="profile-edit-close" aria-label="Close" onClick={() => setEditing(false)}>
              <Icon name="close" />
            </button>
            <h2 id="edit-details-title">Edit Details</h2>
            <label>
              <span>Full Name</span>
              <input value={draftName} onChange={(e) => setDraftName(e.target.value)} required />
            </label>
            <label>
              <span>Phone Number</span>
              <input value={draftPhone} onChange={(e) => setDraftPhone(e.target.value)} required />
            </label>
            <label>
              <span>Email Address</span>
              <input type="email" value={draftEmail} onChange={(e) => setDraftEmail(e.target.value)} required />
            </label>
            <button type="submit" className="profile-save-btn">
              Save Changes
            </button>
          </form>
        </div>
      )}
    </section>
  );
}
