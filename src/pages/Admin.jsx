
import { useState } from 'react';
import { Users, Gift, TrendingUp, Award } from 'lucide-react';

function Admin({ users = [] }) {
    const [searchTerm, setSearchTerm] = useState('');

const filteredUsers = users.filter(user =>
  user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
  user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
  user.referralCode?.toLowerCase().includes(searchTerm.toLowerCase())
);
  const totalUsers = users.length;

  const totalReferrals = users.reduce(
    (total, user) => total + (user.referredUsers?.length || 0),
    0
  );

  const totalRewardPoints = users.reduce(
    (total, user) => total + (Number(user.rewardPoints) || 0),
    0
  );

  const stats = [
    {
      title: 'Total Users',
      value: totalUsers,
      icon: Users
    },
    {
      title: 'Successful Referrals',
      value: totalReferrals,
      icon: TrendingUp
    },
    {
      title: 'Reward Points Issued',
      value: totalRewardPoints,
      icon: Gift
    },
    {
      title: 'Registered Members',
      value: totalUsers,
      icon: Award
    }
  ];

  return (
    <div className="admin-page">
      <div className="admin-header">
        <span>VELOOP CONTROL CENTER</span>
        <h1>Admin Dashboard</h1>
        <p>Monitor users, referrals and rewards.</p>
      </div>

      <div className="admin-stats">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="admin-stat-card" key={stat.title}>
              <Icon size={25} />
              <h3>{stat.title}</h3>
              <h2>{stat.value}</h2>
            </div>
          );
        })}
      </div>

      <div className="admin-users">
  <div className="admin-users-header">
    <h2>Registered Users</h2>

    <input
      type="text"
      className="admin-search"
      placeholder="Search by name, email or referral code..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
    />
  </div>
        {users.length === 0 ? (
          <p>No users registered yet.</p>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Referral Code</th>
                  <th>Reward Points</th>
                  <th>Friends Invited</th>
                </tr>
              </thead>

              <tbody>
                {filteredUsers.length === 0 && (
  <tr>
    <td colSpan="5" className="admin-no-results">
      No matching users found.
    </td>
  </tr>
)}
                {filteredUsers.map((user) => (
                  <tr key={user.id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.referralCode}</td>
                    <td>{user.rewardPoints || 0}</td>
                    <td>{user.referredUsers?.length || 0}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Admin;
