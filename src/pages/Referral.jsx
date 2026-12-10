function Referral({ referralCode, currentUser, users }) {
  const latestUser =
    users?.find(user => user.id === currentUser?.id) || currentUser;

  const referredUsers = latestUser?.referredUsers || [];

  const totalReferrals = referredUsers.length;
  const successfulReferrals = referredUsers.length;
  const totalPointsEarned = successfulReferrals * 100;

  return (
    <div className="referral-page">
      <div className="referral-header">
        <span>GROW TOGETHER</span>
        <h1>Invite Friends, Earn Rewards</h1>
        <p>
          Share your referral code and earn rewards when friends join VELOOP.
        </p>
      </div>

      <div className="referral-code-card">
        <h2>Your Referral Code</h2>

        <div className="referral-code">
          {referralCode || "Generating your code..."}
        </div>

        <button
          disabled={!referralCode}
          onClick={() => navigator.clipboard.writeText(referralCode)}
        >
          Copy Referral Code
        </button>
      </div>

      <div className="referral-stats">
        <div className="referral-stat-card">
          <h3>Total Friends Invited</h3>
          <h2>{totalReferrals}</h2>
        </div>

        <div className="referral-stat-card">
          <h3>Successful Referrals</h3>
          <h2>{successfulReferrals}</h2>
        </div>

        <div className="referral-stat-card">
          <h3>Points Earned</h3>
          <h2>{totalPointsEarned}</h2>
        </div>
      </div>

      <div className="referral-info">
        <h2>How It Works</h2>
        <p>1. Share your referral code with friends.</p>
        <p>2. Your friend registers using your code.</p>
        <p>3. Earn 100 Reward Points after a successful referral.</p>
      </div>
    </div>
  );
}

export default Referral;