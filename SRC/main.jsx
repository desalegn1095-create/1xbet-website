import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Activity, Award, BarChart3, Bell, CalendarDays, Check, ChevronDown,
  CircleHelp, Clock3, CreditCard, Flame, Headphones, Home, Menu, Search,
  Settings, ShieldCheck, Star, Ticket, Trophy, Wallet, X, Zap, CircleDot,
  Volleyball, Dribbble, Gamepad2, Goal, UserRound, LogIn
} from "lucide-react";
import "./styles.css";

const sports = [
  ["Football", Goal], ["Basketball", Dribbble], ["Tennis", CircleDot],
  ["Volleyball", Volleyball], ["Esports", Gamepad2], ["Other sports", Trophy]
];
const sections = [
  ["Home", Home], ["Live", Activity], ["My bets", Ticket], ["Results", BarChart3],
  ["Statistics", Award], ["Favorites", Star]
];

function App() {
  const [sport, setSport] = useState("Football");
  const [active, setActive] = useState("Home");
  const [query, setQuery] = useState("");
  const [showMenu, setShowMenu] = useState(false);
  const [slipOpen, setSlipOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [selectedDate, setSelectedDate] = useState("Today");
  const [stake, setStake] = useState("");

  const filteredSports = useMemo(
    () => sports.filter(([name]) => name.toLowerCase().includes(query.toLowerCase())),
    [query]
  );

  const selectSection = (name) => {
    setActive(name);
    if (name === "Live") setNotice("Live match feed is not connected yet. Connect a licensed sports-data provider to display verified live events and odds.");
    else setNotice("");
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="mobile-menu icon-button" onClick={() => setShowMenu(!showMenu)} aria-label="Toggle menu"><Menu /></button>
        <a className="brand" href="#" onClick={(e) => e.preventDefault()}><span className="brand-mark">1</span><span>SPORTS</span></a>
        <nav className="top-links">
          {["Sports", "Live", "Promotions", "Results"].map((item) =>
            <button key={item} className={active === item || (item === "Sports" && active === "Home") ? "top-link active" : "top-link"} onClick={() => selectSection(item === "Sports" ? "Home" : item)}>{item}</button>
          )}
        </nav>
        <div className="top-search"><Search size={18}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search sports, teams and competitions"/></div>
        <div className="top-actions">
          <button className="icon-button" aria-label="Notifications"><Bell size={19}/></button>
          <button className="account"><span className="avatar"><UserRound size={18}/></span><span className="account-label">Account</span><ChevronDown size={15}/></button>
          <button className="deposit" onClick={() => setNotice("Payment integration is not connected. No deposits can be accepted from this interface.")}><Wallet size={17}/> Deposit</button>
        </div>
      </header>

      <div className="layout">
        <aside className={`sidebar ${showMenu ? "open" : ""}`}>
          <div className="side-title">MENU</div>
          {sections.map(([name, Icon]) =>
            <button key={name} onClick={() => {selectSection(name); setShowMenu(false)}} className={`side-item ${active === name ? "selected" : ""}`}><Icon size={19}/><span>{name}</span></button>
          )}
          <div className="side-title sport-title">SPORTS</div>
          {filteredSports.map(([name, Icon]) =>
            <button key={name} onClick={() => {setSport(name); setActive("Home"); setShowMenu(false); setNotice("")}} className={`side-item ${sport === name ? "selected-soft" : ""}`}><Icon size={19}/><span>{name}</span></button>
          )}
          <div className="side-bottom"><ShieldCheck size={17}/><span>Responsible play</span></div>
        </aside>

        <main className="main-content">
          <div className="welcome-row">
            <div><div className="eyebrow">SPORTS CENTER</div><h1>{active === "Home" ? "Sports overview" : active}</h1><p>Find competitions, follow matches and explore sports.</p></div>
            <button className="outline-button"><CalendarDays size={17}/> Calendar <ChevronDown size={14}/></button>
          </div>

          <div className="sport-tabs">
            {sports.map(([name, Icon]) => <button key={name} onClick={() => setSport(name)} className={sport === name ? "sport-tab chosen" : "sport-tab"}><Icon size={17}/>{name}</button>)}
          </div>

          <section className="hero-card">
            <div className="hero-glow"></div>
            <div className="hero-top"><span className="live-pill"><i/> LIVE CENTER</span><span className="feed-status"><span className="status-dot"/> Waiting for verified sports feed</span></div>
            <div className="hero-message">
              <div className="hero-icon"><Trophy size={35}/></div>
              <h2>Your sports, all in one place</h2>
              <p>Live scores, fixtures, competitions and odds will appear here after a licensed sports-data feed is connected.</p>
              <button className="primary-button" onClick={() => setNotice("Choose a licensed sports-data provider and configure its API credentials on the secure backend.")}>Explore {sport}</button>
            </div>
            <div className="hero-foot"><span><Zap size={15}/> Fast updates when connected</span><span><ShieldCheck size={15}/> Verified data only</span></div>
          </section>

          <div className="content-heading">
            <div><h2>{sport} competitions</h2><p>Browse by date and competition</p></div>
            <div className="date-switch">{["Yesterday","Today","Tomorrow"].map(d => <button key={d} onClick={() => setSelectedDate(d)} className={selectedDate === d ? "date-active" : ""}>{d}</button>)}</div>
          </div>

          {notice && <div className="notice"><CircleHelp size={18}/><span>{notice}</span><button onClick={() => setNotice("")} aria-label="Dismiss"><X size={16}/></button></div>}

          <section className="empty-events">
            <div className="empty-icon"><Activity size={26}/></div>
            <h3>No verified {sport.toLowerCase()} events loaded</h3>
            <p>This is the live-data connection point. The site intentionally does not display invented matches, scores or betting odds.</p>
            <button className="outline-button" onClick={() => setNotice("The backend needs a licensed provider API, sport/competition mapping, and a secure odds-update service.")}>What needs connecting?</button>
          </section>

          <section className="feature-grid">
            <div className="feature-card"><div className="feature-icon"><Search/></div><div><b>Search matches</b><p>Search teams, leagues and tournaments once the feed is connected.</p></div></div>
            <div className="feature-card"><div className="feature-icon"><Star/></div><div><b>Follow favorites</b><p>Keep your preferred sports and competitions close at hand.</p></div></div>
            <div className="feature-card"><div className="feature-icon"><BarChart3/></div><div><b>Results & statistics</b><p>View verified results and competition data from the provider.</p></div></div>
          </section>
        </main>

        <aside className={`right-panel ${slipOpen ? "slip-visible" : ""}`}>
          <div className="right-head"><div><h2><Zap size={19}/> Live matches</h2><span className="muted">Live event center</span></div><button className="icon-button" onClick={() => setSlipOpen(!slipOpen)}><Ticket size={18}/></button></div>
          <div className="live-empty"><div className="pulse-ring"><Activity size={24}/></div><b>Live feed not connected</b><p>Verified live matches and scores will show here when the provider is configured.</p></div>
          <div className="slip-card">
            <div className="slip-head"><h3>Bet slip</h3><span className="count">0</span></div>
            <div className="slip-empty"><Ticket size={27}/><b>Your bet slip is empty</b><p>Select an available market to add a selection.</p></div>
            <label className="stake-label" htmlFor="stake">Stake (ETB)</label>
            <input id="stake" className="stake-input" value={stake} onChange={e => setStake(e.target.value.replace(/[^0-9.]/g, ""))} placeholder="0.00" inputMode="decimal"/>
            <button className="place-button" disabled>Place bet — unavailable</button>
            <small>Bet placement is disabled until licensing, odds, wallet and settlement services are verified and connected.</small>
          </div>
          <div className="help-card"><Headphones size={19}/><div><b>Need help?</b><span>Customer support integration can be added here.</span></div></div>
        </aside>
      </div>
      <footer className="footer"><span>Sportsbook interface</span><span>Responsible gambling • Terms • Privacy</span></footer>
      <button className="mobile-slip" onClick={() => setSlipOpen(!slipOpen)}><Ticket size={18}/> Bet slip <span>0</span></button>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App/>);
