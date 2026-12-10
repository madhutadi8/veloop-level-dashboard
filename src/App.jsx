import { useState } from 'react'
import {
  LayoutDashboard,
  Trophy,
  Gift,
  Target,
  Settings,
  Bell,
  Search,
  Sparkles,
  ArrowUpRight,
  Flame,
  Crown,
  Zap,
  ChevronRight,
  Menu,
  History,
  X,
  ShoppingBag,
  Ticket,
  Coffee,
  ShieldCheck
} from 'lucide-react'
import './App.css'
import Referral from './pages/Referral'
import Admin from './pages/Admin'
import SettingsPage from './pages/Settings'
const navigation = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'My Journey', icon: Target },
  { label: 'Achievements', icon: Trophy },
  { label: 'Rewards', icon: Gift },
  {label:'History',icon:History},
  {label:'Refer & Earn',icon:Gift},
  { label: 'Admin', icon: ShieldCheck },
]
const rewards = [
  {
    id: 1,
    name: "Amazon Gift Card",
    points: 500,
    description: "Shop your favourite products.",
    icon: Gift
  },
  {
    id: 2,
    name: "Shopping Voucher",
    points: 750,
    description: "Enjoy exciting shopping rewards.",
    icon: ShoppingBag
  },
  {
    id: 3,
    name: "Movie Ticket",
    points: 300,
    description: "Enjoy your favourite movies.",
    icon: Ticket
  },
  {
    id: 4,
    name: "Coffee Voucher",
    points: 200,
    description: "Take a refreshing coffee break.",
    icon: Coffee
  }
];
const ADMIN_EMAIL = "tmadhavi572@gmail.com";
const achievements = [
  { icon: Flame, title: 'First Spark', detail: 'Complete your first activity', color: 'gold' },
  { icon: Zap, title: 'Quick Starter', detail: 'Earn 100 experience points', color: 'purple' },
  { icon: Crown, title: 'Rising Star', detail: 'Reach level 5', color: 'silver' },
]
function App() {
 const [activePage, setActivePage] = useState('Overview')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)
const [authMode, setAuthMode] = useState('register')
const [authName, setAuthName] = useState('')
const [authEmail, setAuthEmail] = useState('')
const [authPassword, setAuthPassword] = useState('')
const [referralCode, setReferralCode] = useState('')

const [users, setUsers] = useState(() => {
  try {
    return JSON.parse(localStorage.getItem('veloopUsers')) || []
  } catch {
    return []
  }
})
const [xp, setXp] = useState(() =>
  Number(localStorage.getItem("veloopXp")) || 720
)

const [rewardPoints, setRewardPoints] = useState(() =>
  Number(localStorage.getItem("veloopRewardPoints")) || 0
)
 const today = new Date();

 const todayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

 const [claimed, setClaimed] = useState(() => {
  return localStorage.getItem("veloopDailyClaimDate") === todayKey;
 });
  const [menuOpen, setMenuOpen] = useState(false)
  const [activityHistory, setActivityHistory] = useState(() => {
  try {
    return JSON.parse(
      localStorage.getItem("veloopActivityHistory")
    ) || [];
  } catch {
    return [];
  }
  });
 const level = Math.min(Math.floor(xp / 1000) + 1, 5)

 const levelStart = (level - 1) * 1000

 const progress = Math.min(((xp - levelStart) / 1000) * 100, 100)
 function isAchievementUnlocked(title) {
  if (title === 'First Spark') {
    return activityHistory.length > 0;
  }

  if (title === 'Quick Starter') {
    return xp >= 100;
  }

  if (title === 'Rising Star') {
    return level >= 5;
  }

  return false;
}
function getAchievementProgress(title) {
  if (title === 'First Spark') {
    return activityHistory.length > 0
      ? 'Completed'
      : '0 / 1 activities';
  }

  if (title === 'Quick Starter') {
    return `${Math.min(xp, 100)} / 100 XP`;
  }

  if (title === 'Rising Star') {
    return `${level} / 5 Levels`;
  }

  return '';
}
function getAchievementPercentage(title) {
  if (title === 'First Spark') {
    return activityHistory.length > 0 ? 100 : 0;
  }

  if (title === 'Quick Starter') {
    return Math.min((xp / 100) * 100, 100);
  }

  if (title === 'Rising Star') {
    return Math.min((level / 5) * 100, 100);
  }

  return 0;
}
  
function collectPoints() {
  if (claimed || !currentUser) return;

  const updatedXp = Math.min(xp + 50, 5000);

  const newActivity = {
    id: Date.now(),
    title: "Daily Challenge Completed",
    type: "Earned",
    points: 50,
    date: new Date().toLocaleString()
  };

  const updatedHistory = [newActivity, ...activityHistory];

  const updatedUser = {
    ...currentUser,
    xp: updatedXp,
    activityHistory: updatedHistory,
    dailyClaimDate: todayKey
  };

  const updatedUsers = users.map(user =>
    user.id === currentUser.id ? updatedUser : user
  );

  setXp(updatedXp);
  setActivityHistory(updatedHistory);
  setClaimed(true);
  setCurrentUser(updatedUser);
  setUsers(updatedUsers);

  localStorage.setItem("veloopUsers", JSON.stringify(updatedUsers));
}



function redeemReward(reward) {
  if (!currentUser || rewardPoints < reward.points) {
    return;
  }

  const updatedPoints = rewardPoints - reward.points;

  const newActivity = {
    id: Date.now(),
    title: `${reward.name} Redeemed`,
    type: "Redeemed",
    points: reward.points,
    currency: "Reward Points",
    date: new Date().toLocaleString()
  };

  const updatedHistory = [newActivity, ...activityHistory];

  const updatedUser = {
    ...currentUser,
    rewardPoints: updatedPoints,
    activityHistory: updatedHistory
  };

  const updatedUsers = users.map(user =>
    user.id === currentUser.id ? updatedUser : user
  );

  setRewardPoints(updatedPoints);
  setActivityHistory(updatedHistory);
  setCurrentUser(updatedUser);
  setUsers(updatedUsers);

  localStorage.setItem(
    "veloopUsers",
    JSON.stringify(updatedUsers)
  );
}


function generateReferralCode(name) {
  const prefix = name
    .trim()
    .replace(/[^a-zA-Z0-9]/g, '')
    .toUpperCase()
    .slice(0, 6);

  return `VELOOP-${prefix}-${Date.now().toString().slice(-6)}`;
}

function handleAuth(event) {
  event.preventDefault();

  const email = authEmail.trim().toLowerCase();
  const password = authPassword.trim();

  if (!email || !password) {
    alert("Please enter your email and password.");
    return;
  }

  if (authMode === "register") {
    if (!authName.trim()) {
      alert("Please enter your name.");
      return;
    }

    
const existingUser = users.find(
  user => user.email.toLowerCase() === email
);

if (existingUser) {
  alert("This email is already registered. Please login.");
  return;
}

const enteredReferralCode = referralCode.trim().toUpperCase();

const referrer = enteredReferralCode
  ? users.find(
      user =>
        user.referralCode?.toUpperCase() === enteredReferralCode
    )
  : null;

if (enteredReferralCode && !referrer) {
  alert("Invalid referral code. Please check and try again.");
  return;
}

 const newUser = {
  id: Date.now(),
  name: authName.trim(),
  email,
  isAdmin: email === ADMIN_EMAIL,
  password,
  referralCode: generateReferralCode(authName.trim()),
  referredUsers: [],
  rewardPoints: 0,
  xp: 0,
  activityHistory: [],
  dailyClaimDate: "",
  referredBy: referrer ? referrer.email : ""
};

const updatedUsers = users.map(user => {
  if (referrer && user.id === referrer.id) {
    return {
      ...user,
      rewardPoints: (user.rewardPoints || 0) + 100,
      referredUsers: [...(user.referredUsers || []), email],
      activityHistory: [
  {
    id: Date.now(),
    title: "Referral Bonus",
    type: "Earned",
    points: 100,
    currency: "Reward Points",
    date: new Date().toLocaleString()
  },
  ...(user.activityHistory || [])
      ]
    };
  }

  return user;
});

updatedUsers.push(newUser);

setUsers(updatedUsers);
localStorage.setItem("veloopUsers", JSON.stringify(updatedUsers));

setCurrentUser(newUser);
setXp(Number(newUser.xp) || 0);
setActivityHistory(newUser.activityHistory || []);
setClaimed(newUser.dailyClaimDate === todayKey);
setRewardPoints(0);
localStorage.setItem("veloopRewardPoints", "0");

setIsLoggedIn(true);

setAuthName("");
setAuthEmail("");
setAuthPassword("");
setReferralCode("");
setActivePage("Overview");

alert(
  referrer
    ? "Account created successfully! Your referrer earned 100 Reward Points."
    : "Account created successfully!"
);
  } else {
    const existingUser = users.find(
      user =>
        user.email.toLowerCase() === email &&
        user.password === password
    );

    if (!existingUser) {
      alert("Invalid email or password.");
      return;
    }

const loggedInUser = {
  ...existingUser,
  isAdmin: existingUser.email.toLowerCase() === ADMIN_EMAIL,
  referralCode: existingUser.referralCode ||
    generateReferralCode(existingUser.name),
  referredUsers: existingUser.referredUsers || [],
  rewardPoints: Number(existingUser.rewardPoints) || 0,
  xp: Number(existingUser.xp) || 0,
  activityHistory: existingUser.activityHistory || [],
  dailyClaimDate: existingUser.dailyClaimDate || ""
};

    const updatedUsers = users.map(user =>
      user.id === existingUser.id ? loggedInUser : user
    );

    setUsers(updatedUsers);
    localStorage.setItem("veloopUsers", JSON.stringify(updatedUsers));

    setCurrentUser(loggedInUser);
setXp(Number(loggedInUser.xp) || 0);
setActivityHistory(
  loggedInUser.activityHistory || []
);

setClaimed(
  loggedInUser.dailyClaimDate === todayKey
);
    setRewardPoints(Number(loggedInUser.rewardPoints) || 0);

localStorage.setItem(
  "veloopRewardPoints",
  String(Number(loggedInUser.rewardPoints) || 0)
);
    setIsLoggedIn(true);
    setAuthEmail("");
    setAuthPassword("");
    setActivePage("Overview");

    alert("Login successful!");
  }
}
function updateCurrentUser(updatedDetails) {
  const updatedUser = {
    ...currentUser,
    ...updatedDetails
  };

  const updatedUsers = users.map(user =>
    user.id === currentUser.id ? updatedUser : user
  );

  setCurrentUser(updatedUser);
  setUsers(updatedUsers);

  localStorage.setItem(
    "veloopUsers",
    JSON.stringify(updatedUsers)
  );
}

if (!isLoggedIn) {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="brand-symbol">
          <Sparkles size={28} />
        </div>

        <h1>Welcome to VELOOP</h1>
        <p>Your golden journey starts here.</p>

        <div className="auth-tabs">
          <button
            type="button"
            onClick={() => setAuthMode('register')}
            className={authMode === 'register' ? 'active' : ''}
          >
            Register
          </button>

          <button
            type="button"
            onClick={() => setAuthMode('login')}
            className={authMode === 'login' ? 'active' : ''}
          >
            Login
          </button>
        </div>

        <form onSubmit={handleAuth}>
          {authMode === 'register' && (
            <input
              type="text"
              placeholder="Your full name"
              value={authName}
              onChange={(e) => setAuthName(e.target.value)}
              required
            />
          )}
          {authMode === 'register' && (
  <input
    type="text"
    placeholder="Referral code (optional)"
    value={referralCode}
    onChange={(e) => setReferralCode(e.target.value.toUpperCase())}
  />
)}
          <input
            type="email"
            placeholder="Email address"
            value={authEmail}
            onChange={(e) => setAuthEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={authPassword}
            onChange={(e) => setAuthPassword(e.target.value)}
            required
          />

          <button type="submit" className="auth-submit">
            {authMode === 'register' ? 'Create Account' : 'Login'}
          </button>
        </form>

        <p className="auth-switch">
          {authMode === 'register'
            ? 'Already have an account? Click Login above.'
            : 'New to VELOOP? Click Register above.'}
        </p>
      </div>
    </div>
  );
}

return (
  <div className="app-shell">


      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-symbol">
            <Sparkles size={23} />
          </div>
          <div>
            <h2>VELOOP</h2>
            <span>THE GOLDEN JOURNEY</span>
          </div> 
          <button className="close-menu" onClick={() => setMenuOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="nav-heading">WORKSPACE</div>

        <nav className="navigation">
          {navigation
  .filter(item => item.label !== 'Admin' || currentUser?.isAdmin)
  .map(item => {
            const Icon = item.icon

            return (
              <button
                key={item.label}
                className={`nav-link ${activePage === item.label ? 'active' : ''}`}
                onClick={() => {
                  setActivePage(item.label)
                  setMenuOpen(false)
                }}
              >
                <Icon size={19} />
                <span>{item.label}</span>
                {activePage === item.label && <span className="active-dot" />}
              </button>
            )
          })}
        </nav>
        <div className="sidebar-bottom">
          <button className="nav-link settings-link"
            onClick={() => setActivePage('Settings')}>
            <Settings size={19} />
            <span>Settings</span>
          </button>
          <button
  className="nav-link logout-link"
  onClick={() => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setAuthMode('login');
    setActivePage('Overview');
  }}
>
  <X size={19} />
  <span>Logout</span>
</button>
          <div className="avatar">
  {currentUser?.name?.charAt(0).toUpperCase() || 'U'}
</div>

<div className="profile-info">
  <strong>{currentUser?.name || 'User'}</strong>
  <span>{currentUser?.email || ''}</span>
  <span>Level 4 Member</span>
</div>
        </div>
      </aside>

      {menuOpen && (
        <button className="mobile-overlay" onClick={() => setMenuOpen(false)} />
      )}

      <main className="main-content">

        <header className="topbar">
          <button className="menu-button" onClick={() => setMenuOpen(true)}>
            <Menu size={22} />
          </button>

          <div className="breadcrumb">
            <span>Workspace</span>
            <ChevronRight size={15} />
            <strong>{activePage}</strong>
          </div>

          <div className="topbar-actions">
            <button className="icon-button" aria-label="Search">
              <Search size={19} />
            </button>
            <button className="icon-button notification" aria-label="Notifications">
              <Bell size={19} />
              <span />
            </button>
            <div className="top-avatar">
  {currentUser?.name?.charAt(0).toUpperCase() || 'U'}
</div>
          </div>
        </header>

        <div className="dashboard-content">
          {activePage==='Overview' && (
            <>
          <section className="welcome-section">
            <div>
              <span className="eyebrow">
                <Sparkles size={14} /> YOUR PERSONAL PROGRESS SPACE
              </span>
              <h1>Every step tells <span>a story.</span></h1>
              <p>Keep moving forward. Your next achievement is waiting.</p>
            </div>
            <div className="welcome-date">
              <span>YOUR JOURNEY</span>
              <strong>Day 07</strong>
            </div>
          </section>

          <section className="hero-card">
            <div className="hero-content">
              <span className="hero-label">
                <Crown size={15} /> CURRENT RANK
              </span>
              <h2>The Rising <span>Explorer</span></h2>
              <p>You are building great momentum. Keep collecting experience and unlock your next milestone.</p>

              <div className="level-details">
                <div>
                  <span>LEVEL {String(level).padStart(2, '0')}</span>
                  <strong>Gold Seeker</strong>
                </div>
                <div className="next-level">
                  <span>NEXT MILESTONE</span>
                  <strong>
                    {level < 5 ? `Level ${String(level + 1).padStart(2, '0')}` : 'Max Level Reached'}
                  </strong>
                </div>
              </div>

              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${progress}%` }} />
              </div>

              <div className="progress-caption">
                <span>{xp.toLocaleString()} XP earned</span>
                <span>
                 {level < 5 ? `${Math.max(level * 1000 - xp, 0)} XP to next level` : 'Maximum level reached'}
                </span>
              </div>
            </div>

            <div className="hero-emblem">
              <div className="emblem-ring">
                <Crown size={49} strokeWidth={1.3} />
                <span>{String(level).padStart(2,'0')}</span>
              </div>
              <div className="emblem-caption">GOLD SEEKER</div>
            </div>
          </section>

          <section className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon gold-icon"><Zap size={21} /></div>
              <span className="stat-label">TOTAL EXPERIENCE</span>
              <h3>{xp.toLocaleString()} <small>XP</small></h3>
              <p>Your journey so far</p>
            </div>

            <div className="stat-card">
              <div className="stat-icon purple-icon"><Trophy size={21} /></div>
              <span className="stat-label">ACHIEVEMENTS</span>
              <h3>
               {achievements.filter(item => isAchievementUnlocked(item.title)).length}
                  <small> / {achievements.length}</small>
                 </h3>
              <p>Milestones collected</p>
            </div>

            <div className="stat-card">
              <div className="stat-icon silver-icon"><Flame size={21} /></div>
              <span className="stat-label">ACTIVE STREAK</span>
              <h3>07 <small>days</small></h3>
              <p>Consistency looks good</p>
            </div>
          </section>

          <section className="lower-grid">

            <div className="panel daily-panel">
              <div className="panel-heading">
                <div>
                  <span className="eyebrow">SMALL STEPS, BIG WINS</span>
                  <h2>Today's Challenge</h2>
                </div>
                <div className="challenge-icon"><Target size={22} /></div>
              </div>

              <div className="challenge-body">
                <div className="challenge-badge">
                  <Sparkles size={15} /> DAILY QUEST
                </div>
                <h3>Make today count.</h3>
                <p>Complete your daily activity and add another golden moment to your journey.</p>

                <div className="reward-preview">
                  <div className="reward-coin"><Zap size={19} /></div>
                  <div>
                    <strong>+50 XP</strong>
                    <span>Experience reward</span>
                  </div>
                </div>

                <button
                  className={`claim-button ${claimed ? 'claimed' : ''}`}
                  onClick={collectPoints}
                  disabled={claimed}
                >
                  {claimed ? 'Reward collected ✓' : 'Collect 50 XP'}
                  {!claimed && <ArrowUpRight size={18} />}
                </button>
              </div>
            </div>

            <div className="panel achievements-panel">
              <div className="panel-heading">
                <div>
                  <span className="eyebrow">YOUR COLLECTION</span>
                  <h2>Recent Achievements</h2>
                </div>
                <button className="view-all" onClick={() => setActivePage('Achievements')}>
                  View all <ChevronRight size={15} />
                </button>
              </div>

              <div className="achievement-list">
                {achievements.map(item => {
                  const Icon = item.icon

                  return (
                    <div className="achievement-item" key={item.title}>
                      <div className={`achievement-icon ${item.color}`}>
                        <Icon size={21} />
                      </div>
                      <div className="achievement-info">
                          <strong>{item.title}</strong>
                           <span>{item.detail}</span>

                             <small>{getAchievementProgress(item.title)}</small>

                              <div className="achievement-progress-track">
                                 <div
                                className="achievement-progress-fill"
                                style={{
                                    width: `${getAchievementPercentage(item.title)}%`
                                 }}
                              />
                            </div>
                         </div>
                        <div className="achievement-check">
                        {isAchievementUnlocked(item.title) ? '✓' : '🔒'}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

          </section>

          <footer className="dashboard-footer">
            <span>VELOOP © 2026</span>
            <span>Designed for your next milestone <Sparkles size={13} /></span>
          </footer>
          </>
        )}
        {activePage === 'My Journey' && (
  <section className="journey-page">

    <div className="panel-heading">
      <div>
        <span className="eyebrow">YOUR GOLDEN PATH</span>
        <h2>My Journey</h2>
        <p>Every step brings you closer to greatness.</p>
      </div>
    </div>

    <div className="journey-stats">
      <div className="stat-card">
        <span className="stat-label">TOTAL EXPERIENCE</span>
        <h3>{xp.toLocaleString()} XP</h3>
        <p>Your total experience earned</p>
      </div>

      <div className="stat-card">
        <span className="stat-label">CURRENT LEVEL</span>
        <h3>Level {level}</h3>
        <p>Keep moving forward</p>
      </div>

      <div className="stat-card">
        <span className="stat-label">ACHIEVEMENTS</span>
        <h3>
          {achievements.filter(item =>
            isAchievementUnlocked(item.title)
          ).length} / {achievements.length}
        </h3>
        <p>Milestones unlocked</p>
      </div>
    </div>

    <div className="panel journey-progress">
      <span className="eyebrow">YOUR CURRENT MILESTONE</span>
      <h2>Level {level} Progress</h2>

      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="progress-caption">
        <span>{xp} XP earned</span>
        <span>
          {level < 5
            ? `${level * 1000 - xp} XP to next level`
            : 'Maximum level reached'}
        </span>
      </div>
    </div>

    <div className="panel journey-history">
      <span className="eyebrow">YOUR ACTIVITIES</span>
      <h2>Journey Timeline</h2>

      {activityHistory.length === 0 ? (
        <p>No activities yet. Start your journey today!</p>
      ) : (
        activityHistory.map(activity => (
          <div className="history-item" key={activity.id}>
            <div className="history-info">
              <strong>{activity.title}</strong>
              <span>{activity.date}</span>
            </div>
            <div className="history-points">
              <strong>+{activity.points} {activity.currency || 'XP'}</strong>
              <span>{activity.type}</span>
            </div>
          </div>
        ))
      )}
    </div>

  </section>
)}
        {activePage ==='Achievements' && (
        <section className="achievements-page">
      <div className="panel-heading">
      <div>
        <span className="eyebrow">YOUR COLLECTION</span>
       <h2>
             All Achievements ({achievements.filter(item => isAchievementUnlocked(item.title)).length} of {achievements.length} unlocked)
          </h2>
      </div>
      </div>

      <div className="achievement-list">
      {achievements.map((item) => {
        const Icon = item.icon;

        return (
          <div className="achievement-item" key={item.title}>
            <div className={`achievement-icon ${item.color || 'gold'}`}>
              <Icon size={21} />
            </div>

            <div className="achievement-info">
            <strong>{item.title}</strong>
            <span>{item.detail}</span>
            <small>{getAchievementProgress(item.title)}</small>
            </div>

            <div className="achievement-check">
              {isAchievementUnlocked(item.title) ? '✓' : '🔒'}
            </div>
          </div>
        );
       })}
     </div>
   </section>
   )}
       {activePage === 'History' && (
  <section className="history-page">
    <div className="panel-heading">
      <div>
        <span className="eyebrow">YOUR JOURNEY</span>
        <h2>Activity History</h2>
      </div>
    </div>

    <div className="history-list">
      {activityHistory.length === 0 ? (
        <p>No activities yet. Start collecting XP!</p>
      ) : (
        activityHistory.map((activity, index) => (
          <div className="history-item" key={index}>
            <div className="history-info">
              <strong>{activity.title}</strong>
              <span>{activity.date}</span>
            </div>

            <div className="history-points">
              <strong>
                {activity.type === 'Earned' ? '+' : '-'}
                {activity.points} {activity.currency || 'XP'}
              </strong>
              <span>{activity.type}</span>
            </div>
          </div>
        ))
      )}
    </div>
  </section>
   )}
   {activePage === 'Rewards' && (
  <section className="rewards-page">
    <div className="panel-heading">
      <div>
        <span className="eyebrow">YOUR REWARD COLLECTION</span>
        <h2>Explore Rewards</h2>
      </div>
    </div>

    <div className="reward-balance">
      <span>YOUR AVAILABLE REWARD POINTS</span>
      <h2>{rewardPoints.toLocaleString()} Points</h2>
      <p>Collect points and redeem exciting rewards.</p>
    </div>

    <div className="rewards-grid">
      {rewards.map((item) => {
        const Icon = item.icon;
        const canRedeem = rewardPoints >= item.points;

        return (
          <div className="reward-card" key={item.id}>
            <div className="reward-card-icon">
              <Icon size={26} />
            </div>

            <h3>{item.name}</h3>
            <p>{item.description}</p>

            <div className="reward-cost">
              <strong>{item.points} Points</strong>
            </div>

            <button
              className="redeem-button"
              disabled={!canRedeem}
              onClick={() => redeemReward(item)}
            >
              {canRedeem ? 'Redeem Now' : 'Not Enough Points'}
            </button>
          </div>
        );
      })}
    </div>
  </section>
)}
     {activePage === 'Refer & Earn' && (
  <Referral
  referralCode={currentUser?.referralCode}
  currentUser={currentUser}
  users={users}
/>
)}
{activePage === 'Admin' && currentUser?.isAdmin && (
  <Admin users={users} />
)}
{activePage === 'Settings' && (
  <SettingsPage
  currentUser={currentUser}
  updateCurrentUser={updateCurrentUser}
/>
)}
        </div>
      </main>
    </div>
  )
}

export default App