
import { useState } from 'react';

function Settings({ currentUser, updateCurrentUser }) {
  const [name, setName] = useState(currentUser?.name || '');

  function handleSave(event) {
    event.preventDefault();

    if (!name.trim()) {
      alert('Please enter your name.');
      return;
    }

    updateCurrentUser({ name: name.trim() });
    alert('Profile updated successfully!');
  }

  return (
    <div className="settings-page">
      <div className="admin-header">
        <span>VELOOP CONTROL CENTER</span>
        <h1>Settings</h1>
        <p>Manage your account information and preferences.</p>
      </div>

      <div className="settings-card">
        <h2>Profile Information</h2>

        <form onSubmit={handleSave}>
          <div className="settings-detail">
            <span>Email Address</span>
            <strong>{currentUser?.email || 'Not available'}</strong>
          </div>

          <div className="settings-edit-field">
            <label htmlFor="profile-name">Full Name</label>
            <input
              id="profile-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="settings-detail">
            <span>Referral Code</span>
            <strong>{currentUser?.referralCode || 'Not available'}</strong>
          </div>

          <button type="submit" className="settings-save-button">
            Save Changes
          </button>
        </form>
      </div>

      <div className="settings-card">
        <h2>Application Information</h2>
        <div className="settings-detail">
          <span>Application</span>
          <strong>VELOOP – The Golden Journey</strong>
        </div>
        <div className="settings-detail">
          <span>Version</span>
          <strong>1.0.0</strong>
        </div>
      </div>
    </div>
  );
}

export default Settings;
