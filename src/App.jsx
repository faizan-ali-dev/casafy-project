import { useState, useEffect, useRef } from "react";
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --ink: #0D0D0D;
    --ink2: #2A2A2A;
    --muted: #6B6B6B;
    --border: #E4E2DC;
    --bg: #F7F5F0;
    --surface: #FFFFFF;
    --accent: #FF4D1C;
    --accent2: #FF8C69;
    --green: #1A7F4B;
    --green-bg: #E8F5EE;
    --yellow: #F5A623;
    --yellow-bg: #FEF5E4;
    --red-bg: #FFF0EC;
    --radius: 16px;
    --radius-sm: 10px;
    --shadow: 0 2px 12px rgba(0,0,0,0.08);
    --shadow-lg: 0 8px 32px rgba(0,0,0,0.12);
  }
  html, body { height: 100%; background: var(--bg); color: var(--ink); font-family: 'DM Sans', sans-serif; }
  #root { height: 100%; }
  h1, h2, h3, h4, h5 { font-family: 'Syne', sans-serif; }
  .app { min-height: 100vh; display: flex; flex-direction: column; max-width: 480px; margin: 0 auto; background: var(--bg); position: relative; overflow-x: hidden; width: 100%; }
  @media (max-width: 480px) { .app { max-width: 100%; } }
  @media (max-width: 360px) { .content { padding: 16px !important; } .cat-grid { grid-template-columns: repeat(2, 1fr) !important; } .stat-grid { grid-template-columns: 1fr 1fr !important; gap: 8px !important; } .hero-title { font-size: 22px !important; } .hero-sub { font-size: 13px !important; } }
  /* NAV */
  .topbar { position: sticky; top: 0; z-index: 100; background: var(--surface); border-bottom: 1px solid var(--border); padding: 14px 20px; display: flex; align-items: center; justify-content: space-between; }
  .topbar-logo { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 18px; color: var(--ink); display: flex; align-items: center; gap: 6px; }
  .logo-dot { width: 8px; height: 8px; background: var(--accent); border-radius: 50%; }
  .topbar-actions { display: flex; gap: 8px; align-items: center; }
  .icon-btn { width: 38px; height: 38px; border-radius: 50%; border: none; background: var(--bg); cursor: pointer; display: flex; align-items: center; justify-content: center; color: var(--ink2); font-size: 18px; position: relative; }
  .badge { position: absolute; top: 4px; right: 4px; width: 10px; height: 10px; background: var(--accent); border-radius: 50%; border: 2px solid white; }
  /* BOTTOM NAV */
  .bottom-nav { position: fixed; bottom: 0; left: 50%; transform: translateX(-50%); width: 100%; max-width: 480px; background: var(--surface); border-top: 1px solid var(--border); display: flex; padding: 8px 0 env(safe-area-inset-bottom, 20px); z-index: 100; }
  @media (max-width: 480px) { .bottom-nav { max-width: 100%; } }
  .nav-item { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; cursor: pointer; padding: 6px 0; color: var(--muted); font-size: 11px; font-family: 'DM Sans', sans-serif; font-weight: 500; transition: color 0.2s; border: none; background: none; }
  .nav-item.active { color: var(--accent); }
  .nav-icon { font-size: 22px; line-height: 1; }
  .nav-center { flex: 1; display: flex; justify-content: center; align-items: flex-start; padding-top: 4px; }
  .nav-fab { width: 50px; height: 50px; background: var(--accent); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 24px; border: none; cursor: pointer; box-shadow: 0 4px 16px rgba(255,77,28,0.4); margin-top: -20px; }
  /* CONTENT */
  .content { flex: 1; padding: 20px; padding-bottom: 100px; }
  /* CARDS */
  .card { background: var(--surface); border-radius: var(--radius); padding: 20px; border: 1px solid var(--border); margin-bottom: 12px; }
  .card-sm { padding: 16px; }
  /* BUTTONS */
  .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 14px 20px; border-radius: var(--radius-sm); font-family: 'DM Sans', sans-serif; font-weight: 500; font-size: 15px; cursor: pointer; border: none; transition: all 0.15s; width: 100%; }
  .btn-primary { background: var(--accent); color: white; }
  .btn-primary:hover { background: #e03a0c; }
  .btn-secondary { background: var(--bg); color: var(--ink); border: 1px solid var(--border); }
  .btn-secondary:hover { background: #eeece6; }
  .btn-green { background: var(--green); color: white; }
  .btn-sm { padding: 10px 16px; font-size: 13px; width: auto; border-radius: 8px; }
  .btn-outline { background: transparent; color: var(--accent); border: 1.5px solid var(--accent); }
  /* INPUTS */
  .form-group { margin-bottom: 16px; }
  .form-label { display: block; font-size: 13px; font-weight: 500; color: var(--ink2); margin-bottom: 6px; font-family: 'Syne', sans-serif; }
  .form-input { width: 100%; padding: 12px 14px; border: 1.5px solid var(--border); border-radius: var(--radius-sm); font-family: 'DM Sans', sans-serif; font-size: 15px; color: var(--ink); background: var(--surface); outline: none; transition: border-color 0.2s; }
  .form-input:focus { border-color: var(--accent); }
  .form-input::placeholder { color: #B0AEA8; }
  select.form-input { appearance: none; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%236B6B6B' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 14px center; }
  textarea.form-input { resize: none; min-height: 90px; }
  /* STATUS PILLS */
  .pill { display: inline-flex; align-items: center; gap: 5px; padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 500; font-family: 'Syne', sans-serif; }
  .pill-new { background: #E8F0FE; color: #2563EB; }
  .pill-contacted { background: var(--yellow-bg); color: var(--yellow); }
  .pill-quoted { background: #EDE9FE; color: #7C3AED; }
  .pill-accepted { background: var(--green-bg); color: var(--green); }
  .pill-closed { background: #F3F4F6; color: #6B7280; }
  /* STARS */
  .stars { color: var(--yellow); font-size: 14px; letter-spacing: 1px; }
  .stars-input { display: flex; gap: 6px; }
  .star-btn { font-size: 28px; background: none; border: none; cursor: pointer; color: #DDD; transition: color 0.1s; }
  .star-btn.active { color: var(--yellow); }
  /* HERO */
  .hero { background: var(--ink); border-radius: var(--radius); padding: 28px 24px; margin-bottom: 20px; position: relative; overflow: hidden; }
  .hero::before { content: ''; position: absolute; top: -40px; right: -40px; width: 160px; height: 160px; background: var(--accent); border-radius: 50%; opacity: 0.15; }
  .hero::after { content: ''; position: absolute; bottom: -30px; right: 30px; width: 100px; height: 100px; background: var(--accent); border-radius: 50%; opacity: 0.1; }
  .hero-tag { font-size: 11px; font-weight: 600; color: var(--accent); font-family: 'Syne', sans-serif; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 10px; }
  .hero-title { font-size: 28px; font-weight: 800; color: white; line-height: 1.15; margin-bottom: 8px; }
  .hero-sub { font-size: 14px; color: rgba(255,255,255,0.6); line-height: 1.5; margin-bottom: 20px; }
  /* SECTION HEADERS */
  .section-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px; }
  .section-title { font-size: 17px; font-weight: 700; color: var(--ink); }
  .section-link { font-size: 13px; color: var(--accent); font-weight: 500; cursor: pointer; background: none; border: none; }
  /* BUSINESS CARD */
  .biz-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 16px; display: flex; gap: 14px; margin-bottom: 10px; cursor: pointer; transition: box-shadow 0.2s; }
  .biz-card:hover { box-shadow: var(--shadow); }
  .biz-avatar { width: 52px; height: 52px; border-radius: 12px; background: var(--bg); display: flex; align-items: center; justify-content: center; font-size: 22px; flex-shrink: 0; }
  .biz-info { flex: 1; min-width: 0; }
  .biz-name { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 15px; color: var(--ink); }
  .biz-desc { font-size: 13px; color: var(--muted); margin: 3px 0 5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .biz-meta { display: flex; align-items: center; gap: 10px; font-size: 12px; color: var(--muted); }
  .biz-price { font-weight: 600; color: var(--green); font-size: 13px; margin-left: auto; }
  /* LEAD CARD */
  .lead-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 16px; margin-bottom: 10px; cursor: pointer; }
  .lead-header { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 8px; }
  .lead-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 15px; color: var(--ink); }
  .lead-meta { font-size: 13px; color: var(--muted); display: flex; gap: 12px; flex-wrap: wrap; }
  .meta-item { display: flex; align-items: center; gap: 4px; }
  /* MESSAGES */
  .msg-bubble { max-width: 75%; padding: 10px 14px; border-radius: 18px; font-size: 14px; line-height: 1.5; margin-bottom: 8px; }
  .msg-out { background: var(--accent); color: white; border-bottom-right-radius: 4px; margin-left: auto; }
  .msg-in { background: var(--surface); color: var(--ink); border: 1px solid var(--border); border-bottom-left-radius: 4px; }
  .msg-time { font-size: 11px; opacity: 0.6; margin-top: 3px; text-align: right; }
  .msg-input-row { display: flex; gap: 8px; align-items: flex-end; padding: 12px 16px; background: var(--surface); border-top: 1px solid var(--border); }
  .msg-input { flex: 1; padding: 10px 14px; border: 1.5px solid var(--border); border-radius: 20px; font-family: 'DM Sans', sans-serif; font-size: 14px; outline: none; }
  .msg-input:focus { border-color: var(--accent); }
  .msg-send { width: 40px; height: 40px; background: var(--accent); border-radius: 50%; border: none; cursor: pointer; color: white; font-size: 18px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  /* STEP INDICATOR */
  .steps { display: flex; align-items: center; gap: 0; margin-bottom: 24px; }
  .step-dot { width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; font-family: 'Syne', sans-serif; flex-shrink: 0; }
  .step-dot.done { background: var(--green); color: white; }
  .step-dot.active { background: var(--accent); color: white; }
  .step-dot.pending { background: var(--bg); color: var(--muted); border: 1.5px solid var(--border); }
  .step-line { flex: 1; height: 2px; background: var(--border); }
  .step-line.done { background: var(--green); }
  /* CATEGORY GRID */
  .cat-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 20px; }
  .cat-item { background: var(--surface); border: 1.5px solid var(--border); border-radius: var(--radius-sm); padding: 14px 8px; display: flex; flex-direction: column; align-items: center; gap: 6px; cursor: pointer; transition: all 0.15s; }
  .cat-item:hover, .cat-item.selected { border-color: var(--accent); background: var(--red-bg); }
  .cat-icon { font-size: 26px; }
  .cat-label { font-size: 12px; font-weight: 600; font-family: 'Syne', sans-serif; color: var(--ink2); text-align: center; }
  /* QUOTE BOX */
  .quote-box { background: linear-gradient(135deg, #F0FFF8, #E8F5EE); border: 1.5px solid #A8E0C2; border-radius: var(--radius); padding: 18px; margin-bottom: 12px; }
  .quote-price { font-family: 'Syne', sans-serif; font-size: 28px; font-weight: 800; color: var(--green); }
  .quote-label { font-size: 12px; color: var(--muted); margin-bottom: 4px; }
  /* ADMIN STAT */
  .stat-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 16px; }
  .stat-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 16px; }
  .stat-num { font-family: 'Syne', sans-serif; font-size: 28px; font-weight: 800; color: var(--ink); }
  .stat-label { font-size: 12px; color: var(--muted); margin-top: 2px; }
  .stat-change { font-size: 12px; color: var(--green); font-weight: 500; }
  /* REVIEW CARD */
  .review-card { border-bottom: 1px solid var(--border); padding: 14px 0; }
  .review-card:last-child { border-bottom: none; }
  .review-author { font-weight: 600; font-size: 14px; color: var(--ink); margin-bottom: 4px; }
  .review-text { font-size: 14px; color: var(--muted); line-height: 1.5; }
  /* NOTIFICATION */
  .notif { display: flex; gap: 12px; padding: 14px 0; border-bottom: 1px solid var(--border); }
  .notif-dot { width: 8px; height: 8px; background: var(--accent); border-radius: 50%; margin-top: 6px; flex-shrink: 0; }
  .notif-dot.read { background: var(--border); }
  .notif-body { flex: 1; }
  .notif-title { font-size: 14px; font-weight: 500; color: var(--ink); }
  .notif-time { font-size: 12px; color: var(--muted); margin-top: 2px; }
  /* TABS */
  .tabs { display: flex; gap: 4px; background: var(--bg); border-radius: var(--radius-sm); padding: 4px; margin-bottom: 20px; }
  .tab { flex: 1; padding: 9px; text-align: center; font-size: 13px; font-weight: 600; font-family: 'Syne', sans-serif; border-radius: 8px; cursor: pointer; border: none; background: none; color: var(--muted); transition: all 0.15s; }
  .tab.active { background: var(--surface); color: var(--ink); box-shadow: var(--shadow); }
  /* DIVIDER */
  .divider { height: 1px; background: var(--border); margin: 16px 0; }
  /* EMPTY */
  .empty { text-align: center; padding: 48px 24px; color: var(--muted); }
  .empty-icon { font-size: 48px; margin-bottom: 12px; }
  .empty-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 17px; color: var(--ink2); margin-bottom: 6px; }
  /* MODAL OVERLAY */
  .overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.4); z-index: 200; display: flex; align-items: flex-end; justify-content: center; }
  .sheet { background: var(--surface); border-radius: 24px 24px 0 0; width: 100%; max-width: 480px; padding: 24px; max-height: 90vh; overflow-y: auto; animation: slideUp 0.25s ease; }
  @media (max-width: 480px) { .sheet { max-width: 100%; padding: 20px 16px; } }
  @keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
  .sheet-handle { width: 36px; height: 4px; background: var(--border); border-radius: 2px; margin: 0 auto 20px; }
  /* BACK BUTTON */
  .back-btn { display: flex; align-items: center; gap: 6px; color: var(--accent); font-size: 14px; font-weight: 500; cursor: pointer; background: none; border: none; padding: 0; margin-bottom: 20px; }
  /* PROFILE AVATAR */
  .profile-avatar { width: 72px; height: 72px; border-radius: 20px; background: var(--ink); display: flex; align-items: center; justify-content: center; font-size: 30px; margin-bottom: 12px; }
  /* SWITCH */
  .switch-row { display: flex; align-items: center; justify-content: space-between; padding: 14px 0; border-bottom: 1px solid var(--border); }
  .switch-label { font-size: 15px; color: var(--ink); }
  .switch { width: 44px; height: 24px; background: var(--border); border-radius: 12px; position: relative; cursor: pointer; transition: background 0.2s; border: none; }
  .switch.on { background: var(--green); }
  .switch::after { content: ''; position: absolute; top: 3px; left: 3px; width: 18px; height: 18px; background: white; border-radius: 50%; transition: left 0.2s; }
  .switch.on::after { left: 23px; }
  /* ANIMATIONS */
  @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
  .fade-in { animation: fadeIn 0.3s ease forwards; }
  /* SEARCH */
  .search-box { display: flex; align-items: center; gap: 10px; background: var(--surface); border: 1.5px solid var(--border); border-radius: var(--radius-sm); padding: 10px 14px; margin-bottom: 16px; }
  .search-box input { flex: 1; border: none; outline: none; font-family: 'DM Sans', sans-serif; font-size: 15px; background: none; color: var(--ink); }
  .search-icon { color: var(--muted); font-size: 18px; }
  .text-muted { color: var(--muted); font-size: 13px; }
  .text-sm { font-size: 13px; }
  .fw-600 { font-weight: 600; }
  .mt-4 { margin-top: 4px; }
  .mt-8 { margin-top: 8px; }
  .mt-12 { margin-top: 12px; }
  .mt-16 { margin-top: 16px; }
  .mb-4 { margin-bottom: 4px; }
  .flex { display: flex; }
  .flex-col { flex-direction: column; }
  .items-center { align-items: center; }
  .gap-8 { gap: 8px; }
  .gap-12 { gap: 12px; }
  .justify-between { justify-content: space-between; }
  .w-full { width: 100%; }
`;

const CATEGORIES = [
  { id: "plumbing", label: "Plumbing", icon: "🚰" },
  { id: "electrical", label: "Electrical", icon: "⚡" },
  { id: "cleaning", label: "Cleaning", icon: "🧹" },
  { id: "painting", label: "Painting", icon: "🎨" },
  { id: "hvac", label: "HVAC", icon: "❄️" },
  { id: "landscaping", label: "Landscaping", icon: "🌿" },
  { id: "carpentry", label: "Carpentry", icon: "🪚" },
  { id: "moving", label: "Moving", icon: "📦" },
  { id: "roofing", label: "Roofing", icon: "🏠" },
];
const MOCK_BUSINESSES = [
  { id: "b1", name: "ProFlow Plumbing", icon: "🛁", rating: 4.8, reviews: 142, desc: "Licensed master plumber, 15 years exp.", area: "Within 10 mi", price: "$80–$200/hr", category: "plumbing", approved: true },
  { id: "b2", name: "Spark Electric", icon: "⚡", rating: 4.6, reviews: 89, desc: "Certified electrician, residential & commercial.", area: "Within 15 mi", price: "$90–$150/hr", category: "electrical", approved: true },
  { id: "b3", name: "CleanCo Services", icon: "🧹", rating: 4.9, reviews: 231, desc: "Deep cleaning, move-out, recurring service.", area: "Within 8 mi", price: "$120–$300/job", category: "cleaning", approved: true },
  { id: "b4", name: "Precision Paint Co.", icon: "🎨", rating: 4.7, reviews: 64, desc: "Interior & exterior painting, color consulting.", area: "Within 20 mi", price: "$200–$800/room", category: "painting", approved: false },
  { id: "b5", name: "GreenThumb Landscaping", icon: "🌳", rating: 4.5, reviews: 103, desc: "Lawn care, design, and seasonal cleanup.", area: "Within 12 mi", price: "$60–$180/hr", category: "landscaping", approved: true },
];
const MOCK_LEADS = [
  { id: "L001", category: "plumbing", description: "Kitchen sink leaking under the cabinet, need someone ASAP.", location: "90210", budget: "$150", date: "Today, 2pm", name: "Maria S.", phone: "310-555-0101", email: "maria@email.com", status: "quoted", ts: "2h ago" },
  { id: "L002", category: "electrical", description: "Need 3 outlets added in my home office.", location: "90210", budget: "$250", date: "This weekend", name: "James K.", phone: "310-555-0202", email: "james@email.com", status: "new", ts: "4h ago" },
  { id: "L003", category: "cleaning", description: "Move-out cleaning for 2BR apartment, ~900sqft.", location: "90048", budget: "$200", date: "Fri afternoon", name: "Priya M.", phone: "310-555-0303", email: "priya@email.com", status: "accepted", ts: "Yesterday" },
  { id: "L004", category: "landscaping", description: "Front yard needs full cleanup and mulching.", location: "90210", budget: "$400", date: "Flexible", name: "Tom R.", phone: "310-555-0404", email: "tom@email.com", status: "contacted", ts: "2 days ago" },
];
const MOCK_MESSAGES = {
  "L001-b1": [
    { id: 1, from: "business", content: "Hi Maria! I can come by tomorrow morning to assess the leak. Usually these under-sink jobs run $80–$120.", ts: "2:14 PM" },
    { id: 2, from: "customer", content: "That works great. Is 9am okay?", ts: "2:16 PM" },
    { id: 3, from: "business", content: "Perfect, I'll be there at 9. I'll send a formal quote shortly.", ts: "2:18 PM" },
  ],
};
const MOCK_QUOTES = {
  "L001-b1": { price: "$95", message: "Includes parts and 1hr labor. Any extra time billed at $80/hr.", status: "sent" },
};
const MOCK_REVIEWS = [
  { id: 1, author: "Maria S.", rating: 5, comment: "Showed up on time, fixed the issue quickly. Super professional.", date: "1 week ago" },
  { id: 2, author: "James K.", rating: 4, comment: "Good work overall. Would have liked a bit more communication upfront.", date: "2 weeks ago" },
  { id: 3, author: "Priya M.", rating: 5, comment: "Absolutely outstanding. The apartment looked brand new!", date: "3 weeks ago" },
];

function StatusPill({ status }) {
  const map = { new: "pill-new", contacted: "pill-contacted", quoted: "pill-quoted", accepted: "pill-accepted", closed: "pill-closed" };
  return <span className={`pill ${map[status] || "pill-new"}`}>{status.charAt(0).toUpperCase() + status.slice(1)}</span>;
}
function Stars({ rating, size = 14 }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <span className="stars" style={{ fontSize: size }}>
      {"★".repeat(full)}{half ? "½" : ""}{"☆".repeat(5 - full - (half ? 1 : 0))}
    </span>
  );
}
function getCategoryIcon(cat) {
  return CATEGORIES.find(c => c.id === cat)?.icon || "🛠️";
}

function CustomerHome({ onNav, leads }) {
  return (
    <div className="content fade-in">
      <div className="hero">
        <div className="hero-tag">Casafy</div>
        <div className="hero-title">Welcome to Casafy</div>
        <div className="hero-sub">Find Cleaners & Home help near you. Fast Book trusted pros in minutes or get client without expensive lead fees</div>
        <button className="btn btn-primary" style={{ background: "var(--accent)", maxWidth: 260 }} onClick={() => onNav("request")}>
          Request a Service
        </button>
      </div>
      <div className="section-header">
        <span className="section-title">Browse Categories</span>
      </div>
      <div className="cat-grid">
        {CATEGORIES.map(c => (
          <div key={c.id} className="cat-item" onClick={() => onNav("request", { category: c.id })}>
            <div className="cat-icon">{c.icon}</div>
            <div className="cat-label">{c.label}</div>
          </div>
        ))}
      </div>
      {leads.length > 0 && (
        <>
          <div className="section-header">
            <span className="section-title">Your Requests</span>
            <button className="section-link" onClick={() => onNav("myLeads")}>See all</button>
          </div>
          {leads.slice(0, 2).map(l => (
            <div key={l.id} className="lead-card" onClick={() => onNav("leadDetail", { lead: l })}>
              <div className="lead-header">
                <div>
                  <span style={{ marginRight: 8 }}>{getCategoryIcon(l.category)}</span>
                  <span className="lead-title">{l.category.charAt(0).toUpperCase() + l.category.slice(1)}</span>
                </div>
                <StatusPill status={l.status} />
              </div>
              <div className="text-muted">{l.description.slice(0, 60)}…</div>
              <div className="lead-meta mt-8">
                <span className="meta-item"> {l.location}</span>
                <span className="meta-item"> {l.ts}</span>
              </div>
            </div>
          ))}
        </>
      )}
    </div>
  );
}

function RequestForm({ onNav, onSubmit, initialCategory }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    category: initialCategory || "",
    description: "",
    location: "",
    date: "",
    budget: "",
    name: "",
    phone: "",
    email: "",
  });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const step1Valid = form.category && form.description && form.location;
  const step2Valid = form.name && form.phone && form.email;
  return (
    <div className="content fade-in">
      <button className="back-btn" onClick={() => step === 1 ? onNav("home") : setStep(s => s - 1)}>← Back</button>
      <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, marginBottom: 20 }}>
        {step === 1 ? "What do you need?" : step === 2 ? "Your details" : "Review & Submit"}
      </h2>
      <div className="steps">
        {[1, 2, 3].map((s, i) => (
          <>
            <div className={`step-dot ${step > s ? "done" : step === s ? "active" : "pending"}`}>
              {step > s ? "✓" : s}
            </div>
            {i < 2 && <div className={`step-line ${step > s ? "done" : ""}`} />}
          </>
        ))}
      </div>
      {step === 1 && (
        <>
          <div className="form-group">
            <label className="form-label">Service Category *</label>
            <div className="cat-grid" style={{ marginBottom: 0 }}>
              {CATEGORIES.map(c => (
                <div key={c.id} className={`cat-item ${form.category === c.id ? "selected" : ""}`} onClick={() => set("category", c.id)}>
                  <div className="cat-icon">{c.icon}</div>
                  <div className="cat-label">{c.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="form-group mt-12">
            <label className="form-label">Describe the job *</label>
            <textarea className="form-input" placeholder="E.g. Kitchen sink leaking under cabinet…" value={form.description} onChange={e => set("description", e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Location (zip code or city) *</label>
            <input className="form-input" placeholder="e.g. 90210 or Beverly Hills" value={form.location} onChange={e => set("location", e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Preferred date/time <span className="text-muted">(optional)</span></label>
            <input className="form-input" placeholder="e.g. This weekend, ASAP, Friday PM" value={form.date} onChange={e => set("date", e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Budget <span className="text-muted">(optional)</span></label>
            <input className="form-input" placeholder="e.g. $100–$200" value={form.budget} onChange={e => set("budget", e.target.value)} />
          </div>
          <button className="btn btn-primary" disabled={!step1Valid} onClick={() => setStep(2)} style={{ opacity: step1Valid ? 1 : 0.5 }}>
            Continue →
          </button>
        </>
      )}
      {step === 2 && (
        <>
          <div className="form-group">
            <label className="form-label">Your name *</label>
            <input className="form-input" placeholder="Full name" value={form.name} onChange={e => set("name", e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Phone number *</label>
            <input className="form-input" placeholder="(555) 000-0000" value={form.phone} onChange={e => set("phone", e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Email *</label>
            <input className="form-input" placeholder="you@email.com" value={form.email} onChange={e => set("email", e.target.value)} />
          </div>
          <div className="card" style={{ background: "var(--yellow-bg)", border: "1px solid #F5E6B8", marginBottom: 20 }}>
            <div style={{ fontSize: 13, color: "#B45309", lineHeight: 1.5 }}>
              Your info is only shared with matched businesses. No account required.
            </div>
          </div>
          <button className="btn btn-primary" disabled={!step2Valid} onClick={() => setStep(3)} style={{ opacity: step2Valid ? 1 : 0.5 }}>
            Review Request →
          </button>
        </>
      )}
      {step === 3 && (
        <>
          <div className="card">
            <div className="section-title mb-4">Your Request</div>
            <div className="divider" />
            <div style={{ display: "grid", gap: 10, fontSize: 14 }}>
              <div className="flex justify-between"><span className="text-muted">Category</span><span className="fw-600">{getCategoryIcon(form.category)} {form.category}</span></div>
              <div className="flex justify-between"><span className="text-muted">Location</span><span>{form.location}</span></div>
              {form.date && <div className="flex justify-between"><span className="text-muted">Date</span><span>{form.date}</span></div>}
              {form.budget && <div className="flex justify-between"><span className="text-muted">Budget</span><span>{form.budget}</span></div>}
              <div className="divider" />
              <div style={{ color: "var(--muted)", fontSize: 13 }}>{form.description}</div>
              <div className="divider" />
              <div className="flex justify-between"><span className="text-muted">Name</span><span>{form.name}</span></div>
              <div className="flex justify-between"><span className="text-muted">Phone</span><span>{form.phone}</span></div>
              <div className="flex justify-between"><span className="text-muted">Email</span><span>{form.email}</span></div>
            </div>
          </div>
          <div style={{ marginTop: 8, marginBottom: 20, fontSize: 13, color: "var(--muted)" }}>
            We'll match you with 3–5 local businesses. They'll reach out shortly.
          </div>
          <button className="btn btn-primary" onClick={() => onSubmit(form)}>
            Submit Request
          </button>
        </>
      )}
    </div>
  );
}

function MatchesScreen({ onNav, lead, businesses }) {
  const matched = businesses.filter(b => b.category === lead.category || Math.random() > 0.7);
  return (
    <div className="content fade-in">
      <div className="card" style={{ background: "var(--green-bg)", border: "1px solid #A8E0C2", marginBottom: 20 }}>
        <div style={{ fontSize: 22, marginBottom: 6 }}>✨</div>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 17, color: "var(--green)", marginBottom: 4 }}>Request Submitted!</div>
        <div style={{ fontSize: 14, color: "var(--muted)" }}>We found {matched.length} businesses near you. They've been notified and will reach out.</div>
      </div>
      <div className="section-header">
        <span className="section-title">Matched Businesses</span>
        <span className="text-muted text-sm">{matched.length} found</span>
      </div>
      {matched.map(b => (
        <div key={b.id} className="biz-card" onClick={() => onNav("bizProfile", { biz: b, lead })}>
          <div className="biz-avatar">{b.icon}</div>
          <div className="biz-info">
            <div className="biz-name">{b.name}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
              <Stars rating={b.rating} />
              <span style={{ fontSize: 12, color: "var(--muted)" }}>{b.rating} ({b.reviews})</span>
            </div>
            <div className="biz-desc">{b.desc}</div>
            <div className="biz-meta">
              <span> {b.area}</span>
              <span className="biz-price">{b.price}</span>
            </div>
          </div>
        </div>
      ))}
      <button className="btn btn-secondary mt-12" onClick={() => onNav("home")}>Back to Home</button>
    </div>
  );
}

function BizProfileCustomer({ onNav, biz, lead }) {
  return (
    <div className="content fade-in">
      <button className="back-btn" onClick={() => onNav("matches", { lead })}>← Back to Matches</button>
      <div className="card" style={{ textAlign: "center", marginBottom: 12 }}>
        <div style={{ fontSize: 48, marginBottom: 8 }}>{biz.icon}</div>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 22 }}>{biz.name}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, justifyContent: "center", margin: "8px 0" }}>
          <Stars rating={biz.rating} size={16} />
          <span style={{ fontSize: 13, color: "var(--muted)" }}>{biz.rating} · {biz.reviews} reviews</span>
        </div>
        <div style={{ color: "var(--muted)", fontSize: 14, marginBottom: 12 }}>{biz.desc}</div>
        <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
          <span className="pill pill-new"> {biz.area}</span>
          <span className="pill pill-accepted">{biz.price}</span>
        </div>
      </div>
      <div className="section-header">
        <span className="section-title">Reviews</span>
      </div>
      <div className="card">
        {MOCK_REVIEWS.map(r => (
          <div key={r.id} className="review-card">
            <div className="flex justify-between items-center mb-4">
              <span className="review-author">{r.author}</span>
              <Stars rating={r.rating} size={12} />
            </div>
            <div className="review-text">{r.comment}</div>
            <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 4 }}>{r.date}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 10 }}>
        <button className="btn btn-primary" onClick={() => onNav("chat", { biz, lead })}> Message Business</button>
        <button className="btn btn-secondary" onClick={() => onNav("home")}>← Back to Home</button>
      </div>
    </div>
  );
}


function ChatScreen({ onNav, biz, lead, role = "customer", setLeads, allMessages, setAllMessages, allQuotes, setAllQuotes }) {
  const key = `${lead.id}-${biz.id}`;
  const msgs = allMessages[key] || [];
  const [input, setInput] = useState("");
  const [showQuoteForm, setShowQuoteForm] = useState(false);
  const [qPrice, setQPrice] = useState("");
  const [qMsg, setQMsg] = useState("");
  const quote = allQuotes[key];
  const bottomRef = useRef();

  const send = () => {
    if (!input.trim()) return;
    const newMsg = { id: Date.now(), from: role, content: input, ts: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setAllMessages(prev => ({
      ...prev,
      [key]: [...(prev[key] || []), newMsg]
    }));
    setInput("");
  };

  const sendQuote = () => {
    const q = { price: qPrice, message: qMsg, status: "sent" };
    setAllQuotes(prev => ({ ...prev, [key]: q }));
    setShowQuoteForm(false);

    
    const newMsg = { id: Date.now(), from: "business", content: `Quote sent: ${qPrice} — "${qMsg}"`, ts: "Just now" };
    setAllMessages(prev => ({
      ...prev,
      [key]: [...(prev[key] || []), newMsg]
    }));

    
    setLeads(prev => prev.map(l => l.id === lead.id ? { ...l, status: "quoted" } : l));
    alert("Quote sent successfully!");
  };

  const acceptQuote = () => {
    setAllQuotes(prev => ({
      ...prev,
      [key]: { ...prev[key], status: "accepted" }
    }));
    setLeads(prev => prev.map(l => l.id === lead.id ? { ...l, status: "accepted" } : l));

    const newMsg = { id: Date.now(), from: "customer", content: "I've accepted your quote. Looking forward to working with you!", ts: "Just now" };
    setAllMessages(prev => ({
      ...prev,
      [key]: [...(prev[key] || []), newMsg]
    }));
  };

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs]);

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <div className="topbar">
        <button className="back-btn" style={{ margin: 0 }} onClick={() => onNav(role === "business" ? "bizInbox" : "matches", { lead, biz })}>←</button>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 15 }}>{biz.name}</div>
          <div style={{ fontSize: 12, color: "var(--muted)" }}>{lead.category} · #{lead.id}</div>
        </div>
        <div style={{ width: 38 }} />
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "16px 16px 0" }}>
        {quote && (
          <div className="quote-box mb-4" style={{ marginBottom: 16 }}>
            <div className="quote-label">Quote from {biz.name}</div>
            <div className="quote-price">{quote.price}</div>
            <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 4, marginBottom: 12 }}>{quote.message}</div>
            {role === "customer" && quote.status === "sent" && (
              <div style={{ display: "flex", gap: 8 }}>
                <button className="btn btn-green btn-sm" onClick={acceptQuote}>✓ Accept Quote</button>
                <button className="btn btn-secondary btn-sm" onClick={() => setAllQuotes(prev => ({ ...prev, [key]: { ...prev[key], status: "declined" } }))}>✕ Decline</button>
              </div>
            )}
            {quote.status === "accepted" && <span className="pill pill-accepted">✓ Quote Accepted</span>}
            {quote.status === "declined" && <span className="pill pill-closed">✕ Quote Declined</span>}
          </div>
        )}
        {msgs.map(m => (
          <div key={m.id} style={{ display: "flex", flexDirection: "column", alignItems: m.from === role ? "flex-end" : "flex-start" }}>
            <div className={`msg-bubble ${m.from === role ? "msg-out" : "msg-in"}`}>{m.content}</div>
            <div className="msg-time" style={{ textAlign: m.from === role ? "right" : "left" }}>{m.ts}</div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      {showQuoteForm && (
        <div style={{ padding: 16, background: "var(--bg)", borderTop: "1px solid var(--border)" }}>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, marginBottom: 12 }}>Send a Quote</div>
          <input className="form-input" placeholder="Price (e.g. $150)" value={qPrice} onChange={e => setQPrice(e.target.value)} style={{ marginBottom: 8 }} />
          <textarea className="form-input" placeholder="Quote message…" value={qMsg} onChange={e => setQMsg(e.target.value)} style={{ minHeight: 60, marginBottom: 8 }} />
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn btn-primary" onClick={sendQuote} disabled={!qPrice}>Send Quote</button>
            <button className="btn btn-secondary" onClick={() => setShowQuoteForm(false)}>Cancel</button>
          </div>
        </div>
      )}
      <div className="msg-input-row">
        {role === "business" && !quote && (
          <button className="btn btn-sm btn-outline" style={{ flexShrink: 0 }} onClick={() => setShowQuoteForm(true)}>+ Quote</button>
        )}
        <input className="msg-input" placeholder="Type a message…" value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} />
        <button className="msg-send" onClick={send}>➤</button>
      </div>
    </div>
  );
}


function MyLeads({ onNav, leads }) {
  return (
    <div className="content fade-in">
      <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 22, marginBottom: 20 }}>My Requests</h2>
      {leads.length === 0 ? (
        <div className="empty">
          <div className="empty-icon">📂</div>
          <div className="empty-title">No requests yet</div>
          <div className="text-muted">Submit your first service request to get matched with local pros.</div>
          <button className="btn btn-primary mt-12" style={{ maxWidth: 200 }} onClick={() => onNav("request")}>Get Started</button>
        </div>
      ) : leads.map(l => (
        <div key={l.id} className="lead-card" onClick={() => onNav("leadDetail", { lead: l })}>
          <div className="lead-header">
            <div>
              <span style={{ marginRight: 8 }}>{getCategoryIcon(l.category)}</span>
              <span className="lead-title">{l.category.charAt(0).toUpperCase() + l.category.slice(1)}</span>
            </div>
            <StatusPill status={l.status} />
          </div>
          <div className="text-muted">{l.description.slice(0, 70)}…</div>
          <div className="lead-meta mt-8">
            <span className="meta-item"> {l.location}</span>
            {l.budget && <span className="meta-item"> {l.budget}</span>}
            <span className="meta-item"> {l.ts}</span>
          </div>
        </div>
      ))}
    </div>
  );
}


function LeadDetail({ onNav, lead, businesses }) {
  const matched = businesses.filter(b => b.category === lead.category).slice(0, 3);
  return (
    <div className="content fade-in">
      <button className="back-btn" onClick={() => onNav("myLeads")}>← My Requests</button>
      <div className="flex justify-between items-center mb-4">
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 20 }}>
          {getCategoryIcon(lead.category)} {lead.category.charAt(0).toUpperCase() + lead.category.slice(1)}
        </h2>
        <StatusPill status={lead.status} />
      </div>
      <div className="card">
        <div style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.6, marginBottom: 12 }}>{lead.description}</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, fontSize: 13 }}>
          <div><div className="text-muted">Location</div><div className="fw-600">{lead.location}</div></div>
          {lead.budget && <div><div className="text-muted">Budget</div><div className="fw-600">{lead.budget}</div></div>}
          {lead.date && <div><div className="text-muted">Date</div><div className="fw-600">{lead.date}</div></div>}
          <div><div className="text-muted">Submitted</div><div className="fw-600">{lead.ts}</div></div>
        </div>
      </div>
      {lead.status === "accepted" && (
        <div className="card" style={{ background: "var(--green-bg)", border: "1px solid #A8E0C2", marginBottom: 12 }}>
          <div style={{ fontWeight: 700, color: "var(--green)", marginBottom: 4 }}>✓ Quote Accepted</div>
          <div style={{ fontSize: 13, color: "var(--muted)" }}>Job is confirmed. Contact your pro if you need to make changes.</div>
          <button className="btn btn-secondary btn-sm mt-8" onClick={() => onNav("review", { lead, biz: matched[0] })}>Leave a Review</button>
        </div>
      )}
      <div className="section-header mt-12">
        <span className="section-title">Matched Businesses</span>
      </div>
      {matched.map(b => (
        <div key={b.id} className="biz-card" onClick={() => onNav("chat", { biz: b, lead })}>
          <div className="biz-avatar">{b.icon}</div>
          <div className="biz-info">
            <div className="biz-name">{b.name}</div>
            <Stars rating={b.rating} />
            <div className="biz-desc">{b.desc}</div>
          </div>
          <span style={{ fontSize: 20 }}>›</span>
        </div>
      ))}
    </div>
  );
}

function ReviewScreen({ onNav, lead, biz, setBusinesses }) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setBusinesses(prev => prev.map(b => {
      if (b.id === biz.id) {
        const newRating = ((b.rating * b.reviews) + rating) / (b.reviews + 1);
        return { ...b, rating: Number(newRating.toFixed(1)), reviews: b.reviews + 1 };
      }
      return b;
    }));
    setSubmitted(true);
  };

  if (submitted) return (
    <div className="content fade-in" style={{ textAlign: "center", paddingTop: 60 }}>
      <div style={{ fontSize: 64, marginBottom: 16 }}>🎉</div>
      <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 24, marginBottom: 8 }}>Thanks for your review!</h2>
      <div style={{ color: "var(--muted)", marginBottom: 24 }}>Your feedback helps the community find great pros.</div>
      <button className="btn btn-primary" style={{ maxWidth: 200 }} onClick={() => onNav("home")}>Back to Home</button>
    </div>
  );
  return (
    <div className="content fade-in">
      <button className="back-btn" onClick={() => onNav("leadDetail", { lead })}>← Back</button>
      <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 22, marginBottom: 6 }}>Rate Your Experience</h2>
      <div style={{ color: "var(--muted)", marginBottom: 24 }}>How was your experience with {biz?.name}?</div>
      <div className="card" style={{ textAlign: "center", marginBottom: 20 }}>
        <div style={{ fontSize: 40, marginBottom: 8 }}>{biz?.icon}</div>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700 }}>{biz?.name}</div>
        <div style={{ fontSize: 13, color: "var(--muted)" }}>{lead.category}</div>
        <div className="stars-input" style={{ justifyContent: "center", marginTop: 16 }}>
          {[1, 2, 3, 4, 5].map(s => (
            <button key={s} className={`star-btn ${s <= rating ? "active" : ""}`} onClick={() => setRating(s)}>★</button>
          ))}
        </div>
        <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 8 }}>
          {["", "Poor", "Fair", "Good", "Great", "Excellent"][rating] || "Tap to rate"}
        </div>
      </div>
      <div className="form-group">
        <label className="form-label">Your Review <span className="text-muted">(optional)</span></label>
        <textarea className="form-input" placeholder="Share your experience…" value={comment} onChange={e => setComment(e.target.value)} />
      </div>
      <button className="btn btn-primary" disabled={!rating} style={{ opacity: rating ? 1 : 0.5 }} onClick={handleSubmit}>
        Submit Review
      </button>
    </div>
  );
}

function BizHome({ onNav, leads, biz }) {
  const newLeads = leads.filter(l => l.status === "new");
  return (
    <div className="content fade-in">
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
        <div style={{ fontSize: 40 }}>{biz.icon || "🏢"}</div>
        <div>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 18 }}>{biz.name}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <Stars rating={biz.rating} />
            <span style={{ fontSize: 12, color: "var(--muted)" }}>{biz.rating} · {biz.reviews} reviews</span>
          </div>
          <span className="pill pill-accepted" style={{ marginTop: 4 }}>✓ Active</span>
        </div>
      </div>
      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-num">{leads.length}</div>
          <div className="stat-label">Total Leads</div>
          <div className="stat-change">↑ 3 this week</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">{newLeads.length}</div>
          <div className="stat-label">New Leads</div>
          <div className="stat-change">Respond quickly!</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">{biz.rating}</div>
          <div className="stat-label">Rating</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">68%</div>
          <div className="stat-label">Response Rate</div>
        </div>
      </div>
      <div className="section-header">
        <span className="section-title">New Leads</span>
        <button className="section-link" onClick={() => onNav("bizInbox")}>View all</button>
      </div>
      {newLeads.length === 0 ? (
        <div className="empty"><div className="empty-icon">📂</div><div className="text-muted">No new leads right now.</div></div>
      ) : newLeads.map(l => (
        <div key={l.id} className="lead-card" onClick={() => onNav("bizLeadDetail", { lead: l })}>
          <div className="lead-header">
            <div>
              <span style={{ marginRight: 8 }}>{getCategoryIcon(l.category)}</span>
              <span className="lead-title">{l.category.charAt(0).toUpperCase() + l.category.slice(1)}</span>
            </div>
            <StatusPill status={l.status} />
          </div>
          <div style={{ fontWeight: 500, fontSize: 14 }}>{l.name}</div>
          <div className="text-muted">{l.description.slice(0, 60)}…</div>
          <div className="lead-meta mt-8">
            <span className="meta-item"> {l.location}</span>
            <span className="meta-item"> {l.ts}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
function BizInbox({ onNav, leads }) {
  const [tab, setTab] = useState("all");
  const filtered = tab === "all" ? leads : leads.filter(l => l.status === tab);
  return (
    <div className="content fade-in">
      <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 22, marginBottom: 16 }}>Lead Inbox</h2>
      <div className="tabs">
        {["all", "new", "quoted", "accepted"].map(t => (
          <button key={t} className={`tab ${tab === t ? "active" : ""}`} onClick={() => setTab(t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>
      {filtered.map(l => (
        <div key={l.id} className="lead-card" onClick={() => onNav("bizLeadDetail", { lead: l })}>
          <div className="lead-header">
            <div>
              <span style={{ marginRight: 8 }}>{getCategoryIcon(l.category)}</span>
              <span className="lead-title">{l.name} · {l.category}</span>
            </div>
            <StatusPill status={l.status} />
          </div>
          <div className="text-muted">{l.description.slice(0, 65)}…</div>
          <div className="lead-meta mt-8">
            <span className="meta-item"> {l.location}</span>
            {l.budget && <span className="meta-item"> {l.budget}</span>}
            <span className="meta-item"> {l.ts}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
function BizLeadDetail({ onNav, lead, biz }) {
  return (
    <div className="content fade-in">
      <button className="back-btn" onClick={() => onNav("bizInbox")}>← Inbox</button>
      <div className="flex justify-between items-center mb-4">
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 20 }}>Lead #{lead.id}</h2>
        <StatusPill status={lead.status} />
      </div>
      <div className="card">
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, marginBottom: 12 }}>Customer Info</div>
        <div style={{ display: "grid", gap: 8, fontSize: 14 }}>
          <div className="flex justify-between"><span className="text-muted">Name</span><span className="fw-600">{lead.name}</span></div>
          <div className="flex justify-between"><span className="text-muted">Phone</span><span>{lead.phone}</span></div>
          <div className="flex justify-between"><span className="text-muted">Email</span><span>{lead.email}</span></div>
        </div>
      </div>
      <div className="card">
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, marginBottom: 12 }}>Job Details</div>
        <div style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.6, marginBottom: 12 }}>{lead.description}</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, fontSize: 13 }}>
          <div><div className="text-muted">Category</div><div className="fw-600">{getCategoryIcon(lead.category)} {lead.category}</div></div>
          <div><div className="text-muted">Location</div><div className="fw-600">{lead.location}</div></div>
          {lead.budget && <div><div className="text-muted">Budget</div><div className="fw-600">{lead.budget}</div></div>}
          {lead.date && <div><div className="text-muted">Pref. Date</div><div className="fw-600">{lead.date}</div></div>}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 8 }}>
        <button className="btn btn-primary" onClick={() => onNav("chat", { biz, lead, role: "business" })}>Message Customer</button>
        <button className="btn btn-secondary" onClick={() => onNav("chat", { biz, lead, role: "business", openQuote: true })}>Send Quote</button>
      </div>
    </div>
  );
}
function BizProfile({ onNav, biz, setBusinesses }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ ...biz });
  const [notifs, setNotifs] = useState(true);
  const save = () => {
    setBusinesses(prev => prev.map(b => b.id === biz.id ? { ...b, ...form } : b));
    setEditing(false);
  };
  return (
    <div className="content fade-in">
      <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 22, marginBottom: 20 }}>Business Profile</h2>
      <div className="card" style={{ textAlign: "center", marginBottom: 16 }}>
        <div style={{ fontSize: 52, marginBottom: 8 }}>{biz.icon || "🏢"}</div>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 20 }}>{biz.name}</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, margin: "8px 0" }}>
          <Stars rating={biz.rating} size={16} />
          <span style={{ fontSize: 13, color: "var(--muted)" }}>{biz.rating} · {biz.reviews} reviews</span>
        </div>
        <button className="btn btn-secondary btn-sm mt-8" onClick={() => setEditing(!editing)}>{editing ? "Cancel" : "Edit Profile"}</button>
      </div>
      {editing ? (
        <div className="card">
          <div className="form-group"><label className="form-label">Business Name</label><input className="form-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
          <div className="form-group"><label className="form-label">Description</label><textarea className="form-input" value={form.desc} onChange={e => setForm({ ...form, desc: e.target.value })} /></div>
          <div className="form-group"><label className="form-label">Service Area</label><input className="form-input" value={form.area} onChange={e => setForm({ ...form, area: e.target.value })} /></div>
          <div className="form-group"><label className="form-label">Price Range</label><input className="form-input" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} /></div>
          <button className="btn btn-primary" onClick={save}>Save Changes</button>
        </div>
      ) : (
        <>
          <div className="card">
            <div style={{ display: "grid", gap: 12, fontSize: 14 }}>
              <div><div className="text-muted mb-4">Description</div><div>{biz.desc}</div></div>
              <div className="divider" />
              <div><div className="text-muted mb-4">Service Area</div><div>{biz.area}</div></div>
              <div className="divider" />
              <div><div className="text-muted mb-4">Price Range</div><div>{biz.price}</div></div>
              <div className="divider" />
              <div><div className="text-muted mb-4">Category</div><div>{getCategoryIcon(biz.category)} {biz.category}</div></div>
            </div>
          </div>
          <div className="card mt-4">
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, marginBottom: 12 }}>Notifications</div>
            <div className="switch-row">
              <span className="switch-label">New leads</span>
              <button className={`switch ${notifs ? "on" : ""}`} onClick={() => setNotifs(n => !n)} />
            </div>
            <div className="switch-row">
              <span className="switch-label">New messages</span>
              <button className="switch on" />
            </div>
          </div>
          <div className="card mt-4">
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, marginBottom: 12 }}>Customer Reviews</div>
            {MOCK_REVIEWS.slice(0, 2).map(r => (
              <div key={r.id} className="review-card">
                <div className="flex justify-between items-center mb-4">
                  <span className="review-author">{r.author}</span>
                  <Stars rating={r.rating} size={12} />
                </div>
                <div className="review-text">{r.comment}</div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function BizRegistration({ onNav, onSubmit }) {
  const [form, setForm] = useState({
    name: "",
    desc: "",
    area: "",
    price: "",
    category: "plumbing",
    icon: "🏢"
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setSubmitted(true);
  };

  if (submitted) return (
    <div className="content fade-in" style={{ textAlign: "center", paddingTop: 60 }}>
      <div style={{ fontSize: 64, marginBottom: 16 }}>⏳</div>
      <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 24, marginBottom: 8 }}>Application Received!</h2>
      <div style={{ color: "var(--muted)", marginBottom: 24 }}>An admin will review your business details and activate your account shortly.</div>
      <button className="btn btn-primary" style={{ maxWidth: 200 }} onClick={() => onNav("home")}>Back to Home</button>
    </div>
  );

  return (
    <div className="content fade-in">
      <button className="back-btn" onClick={() => onNav("home")}>← Back</button>
      <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 22, marginBottom: 20 }}>Register Your Business</h2>
      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Business Name *</label>
            <input className="form-input" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. ProFlow Plumbing" />
          </div>
          <div className="form-group">
            <label className="form-label">Category *</label>
            <select className="form-input" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
              {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Description *</label>
            <textarea className="form-input" required value={form.desc} onChange={e => setForm({ ...form, desc: e.target.value })} placeholder="Briefly describe your services..." />
          </div>
          <div className="form-group">
            <label className="form-label">Service Area *</label>
            <input className="form-input" required value={form.area} onChange={e => setForm({ ...form, area: e.target.value })} placeholder="e.g. Within 15 mi of 90210" />
          </div>
          <div className="form-group">
            <label className="form-label">Price Range *</label>
            <input className="form-input" required value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} placeholder="e.g. $80–$150/hr" />
          </div>
          <button type="submit" className="btn btn-primary">Submit Application</button>
        </form>
      </div>
    </div>
  );
}


function AdminDashboard({ onNav, leads, setLeads, businesses, setBusinesses }) {
  const [tab, setTab] = useState("overview");
  const [search, setSearch] = useState("");

  const approve = (id) => {
    setBusinesses(prev => prev.map(b => b.id === id ? { ...b, approved: true } : b));
    alert("Business Approved!");
  };
  const remove = (id) => {
    if (window.confirm("Are you sure you want to remove this business?")) {
      setBusinesses(prev => prev.filter(b => b.id !== id));
    }
  };
  const block = (email) => {
    if (window.confirm(`Block user ${email}?`)) {
      setLeads(prev => prev.filter(l => l.email !== email));
    }
  };
  const deleteLead = (id) => {
    if (window.confirm("Delete this lead?")) {
      setLeads(prev => prev.filter(l => l.id !== id));
    }
  };

  const toggleFlag = (id) => {
    setLeads(prev => prev.map(l => l.id === id ? { ...l, flagged: !l.flagged } : l));
  };

  const filteredBusinesses = businesses.filter(b =>
    b.name.toLowerCase().includes(search.toLowerCase()) ||
    b.category.toLowerCase().includes(search.toLowerCase())
  );

  const filteredLeads = leads.filter(l =>
    l.name.toLowerCase().includes(search.toLowerCase()) ||
    l.category.toLowerCase().includes(search.toLowerCase()) ||
    l.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="content fade-in">
      <div className="card" style={{ background: "var(--yellow-bg)", border: "1px solid #F5E6B8", marginBottom: 20 }}>
        <div style={{ fontSize: 13, color: "#B45309", lineHeight: 1.5 }}>
          <strong>Pro Tip:</strong> Use the <strong>Flag</strong> button to mark leads for manual review. Flagged leads are highlighted for priority attention or potential fraud checks.
        </div>
      </div>
      <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 22, marginBottom: 16 }}>Admin Dashboard</h2>
      <div className="tabs">
        {["overview", "businesses", "leads", "users"].map(t => (
          <button key={t} className={`tab ${tab === t ? "active" : ""}`} onClick={() => { setTab(t); setSearch(""); }}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>
      {tab === "overview" && (
        <>
          <div className="stat-grid">
            <div className="stat-card"><div className="stat-num">{leads.length}</div><div className="stat-label">Total Leads</div><div className="stat-change">↑ 12%</div></div>
            <div className="stat-card"><div className="stat-num">{businesses.length}</div><div className="stat-label">Businesses</div><div className="stat-change">{businesses.filter(b => !b.approved).length} pending</div></div>
            <div className="stat-card"><div className="stat-num">63%</div><div className="stat-label">Response Rate</div></div>
            <div className="stat-card"><div className="stat-num">41%</div><div className="stat-label">Conversion</div><div className="stat-change">↑ 5%</div></div>
          </div>
          <div className="section-header">
            <span className="section-title">Recent Leads</span>
          </div>
          {leads.slice(0, 5).map(l => (
            <div key={l.id} className="lead-card" style={{ borderLeft: l.flagged ? "4px solid var(--accent)" : "" }}>
              <div className="lead-header">
                <div>
                  <span style={{ marginRight: 6 }}>{getCategoryIcon(l.category)}</span>
                  <span className="lead-title">{l.name} · {l.category}</span>
                  {l.flagged && <span style={{ marginLeft: 8 }}>🚩</span>}
                </div>
                <StatusPill status={l.status} />
              </div>
              <div className="lead-meta">
                <span> {l.location}</span>
                <span> {l.ts}</span>
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                <button className={`btn btn-sm ${l.flagged ? "btn-primary" : "btn-secondary"}`} onClick={() => toggleFlag(l.id)}>
                  {l.flagged ? "Unflag" : "Flag"}
                </button>
                <button className="btn btn-sm" style={{ background: "var(--red-bg)", color: "var(--accent)", border: "none", borderRadius: 8, padding: "10px 16px", fontSize: 13, cursor: "pointer" }} onClick={() => deleteLead(l.id)}>Delete</button>
              </div>
            </div>
          ))}
        </>
      )}
      {tab === "businesses" && (
        <>
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input placeholder="Search businesses..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          {filteredBusinesses.map(b => (
            <div key={b.id} className="card card-sm" style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 10 }}>
              <div style={{ fontSize: 28 }}>{b.icon || "🏢"}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700 }}>{b.name}</div>
                <div style={{ fontSize: 13, color: "var(--muted)" }}>{b.category} · {b.area}</div>
                <Stars rating={b.rating} size={12} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {b.approved
                  ? <span className="pill pill-accepted">✓ Active</span>
                  : <span className="pill pill-new">Pending</span>
                }
                {!b.approved && <button className="btn btn-sm btn-green" onClick={() => approve(b.id)}>Approve</button>}
                <button className="btn btn-sm btn-secondary" onClick={() => remove(b.id)}>Remove</button>
              </div>
            </div>
          ))}
          {filteredBusinesses.length === 0 && <div className="empty">No businesses found matching "{search}"</div>}
        </>
      )}
      {tab === "leads" && (
        <>
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input placeholder="Search leads by ID, name or category..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          {filteredLeads.map(l => (
            <div key={l.id} className="lead-card">
              <div className="lead-header">
                <span className="lead-title">#{l.id} · {l.name}</span>
                <StatusPill status={l.status} />
              </div>
              <div className="text-muted">{l.description.slice(0, 60)}…</div>
              <div className="lead-meta mt-8">
                <span> {l.location}</span>
                <span>{getCategoryIcon(l.category)} {l.category}</span>
                <span> {l.ts}</span>
              </div>
              <div style={{ marginTop: 10 }}>
                <button className="btn btn-sm btn-secondary" onClick={() => deleteLead(l.id)}>Delete Lead</button>
              </div>
            </div>
          ))}
          {filteredLeads.length === 0 && <div className="empty">No leads found matching "{search}"</div>}
        </>
      )}
      {tab === "users" && (
        <>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, marginBottom: 12 }}>Recent Users</div>
          {leads.map(l => (
            <div key={l.id} className="card card-sm flex gap-12 items-center" style={{ marginBottom: 8 }}>
              <div style={{ width: 40, height: 40, background: "var(--bg)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>👤</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{l.name}</div>
                <div style={{ fontSize: 12, color: "var(--muted)" }}>{l.email}</div>
              </div>
              <button className="btn btn-sm btn-secondary" onClick={() => block(l.email)}>Block</button>
            </div>
          ))}
        </>
      )}
    </div>
  );
}

function NotificationsScreen() {
  const notifs = [
    { id: 1, title: "ProFlow Plumbing responded to your request", time: "2h ago", read: false },
    { id: 2, title: "New quote received for Plumbing job", time: "3h ago", read: false },
    { id: 3, title: "Your request was matched with 4 businesses", time: "5h ago", read: true },
    { id: 4, title: "CleanCo Services sent a message", time: "Yesterday", read: true },
  ];
  return (
    <div className="content fade-in">
      <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 22, marginBottom: 20 }}>Notifications</h2>
      {notifs.map(n => (
        <div key={n.id} className="notif">
          <div className={`notif-dot ${n.read ? "read" : ""}`} />
          <div className="notif-body">
            <div className="notif-title">{n.title}</div>
            <div className="notif-time">{n.time}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function RoleSelector({ onSelect }) {
  const roleCardStyle = {
    cursor: "pointer",
    border: "2px solid var(--border)",
    transition: "all 0.2s ease",
    textAlign: "center",
    padding: "24px 20px",
  };
  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "32px 20px",
      background: "linear-gradient(168deg, #F7F5F0 0%, #FFF0EC 50%, #F7F5F0 100%)",
    }}>
      {/* Logo */}
      <div style={{ textAlign: "center", marginBottom: 44 }}>
        <div style={{
          fontFamily: "'Syne', sans-serif",
          fontWeight: 800,
          fontSize: "clamp(32px, 8vw, 42px)",
          color: "var(--ink)",
          marginBottom: 8,
          letterSpacing: "-1px",
          position: "relative",
          display: "inline-block",
        }}>
          <span>Casa</span>
          <span style={{
            background: "linear-gradient(135deg, #FF4D1C, #FF8C69)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}>fy</span>
          <span style={{
            position: "absolute",
            bottom: 4,
            right: -12,
            width: 8,
            height: 8,
            background: "var(--accent)",
            borderRadius: "50%",
          }} />
        </div>
        <div style={{
          color: "var(--muted)",
          fontSize: "clamp(13px, 3.5vw, 15px)",
          fontFamily: "'DM Sans', sans-serif",
          letterSpacing: "0.5px",
        }}>Local service marketplace</div>
      </div>

      {/* Role Cards */}
      <div style={{ width: "100%", maxWidth: 380, display: "flex", flexDirection: "column", gap: 14 }}>
        <div className="card" style={roleCardStyle}
          onClick={() => onSelect("customer")}
          onMouseOver={e => { e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(255,77,28,0.12)"; }}
          onMouseOut={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
        >
          <div style={{ fontSize: 36, marginBottom: 10 }}>🛍️</div>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "clamp(16px, 4vw, 18px)", marginBottom: 6, color: "var(--ink)" }}>Customer</div>
          <div style={{ fontSize: "clamp(12px, 3vw, 14px)", color: "var(--muted)", lineHeight: 1.5 }}>Find and hire local service providers</div>
        </div>

        <div className="card" style={roleCardStyle}
          onClick={() => onSelect("business")}
          onMouseOver={e => { e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(255,77,28,0.12)"; }}
          onMouseOut={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
        >
          <div style={{ fontSize: 36, marginBottom: 10 }}>💼</div>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "clamp(16px, 4vw, 18px)", marginBottom: 6, color: "var(--ink)" }}>Business</div>
          <div style={{ fontSize: "clamp(12px, 3vw, 14px)", color: "var(--muted)", lineHeight: 1.5, marginBottom: 12 }}>Receive and manage service leads</div>
          <button className="btn btn-sm btn-outline" style={{ maxWidth: 200, margin: "0 auto" }} onClick={(e) => { e.stopPropagation(); onSelect("business-reg"); }}>Register Business</button>
        </div>

        <div className="card" style={roleCardStyle}
          onClick={() => onSelect("admin")}
          onMouseOver={e => { e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(255,77,28,0.12)"; }}
          onMouseOut={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
        >
          <div style={{ fontSize: 36, marginBottom: 10 }}>🛡️</div>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "clamp(16px, 4vw, 18px)", marginBottom: 6, color: "var(--ink)" }}>Admin</div>
          <div style={{ fontSize: "clamp(12px, 3vw, 14px)", color: "var(--muted)", lineHeight: 1.5 }}>Manage the platform</div>
        </div>
      </div>

      {/* Footer */}
      <div style={{ marginTop: 32, fontSize: 12, color: "var(--muted)", fontFamily: "'DM Sans', sans-serif" }}>© 2026 Casafy · All rights reserved</div>
    </div>
  );
}

export default function App() {
  const [role, setRole] = useState(null);
  const [screen, setScreen] = useState("home");
  const [screenParams, setScreenParams] = useState({});
  const [leads, setLeads] = useState(MOCK_LEADS);
  const [businesses, setBusinesses] = useState(MOCK_BUSINESSES);
  const [allMessages, setAllMessages] = useState(MOCK_MESSAGES);
  const [allQuotes, setAllQuotes] = useState(MOCK_QUOTES);
  const [unread, setUnread] = useState(2);

  const navigate = (s, params = {}) => {
    setScreen(s);
    setScreenParams(params);
  };
  if (!role) return (
    <>
      <style>{css}</style>
      <RoleSelector onSelect={r => { setRole(r); setScreen("home"); }} />
    </>
  );
  const submitRequest = (form) => {
    const newLead = {
      id: `L${Date.now()}`,
      category: form.category,
      description: form.description,
      location: form.location,
      budget: form.budget,
      date: form.date,
      name: form.name,
      phone: form.phone,
      email: form.email,
      status: "new",
      ts: "Just now",
    };
    setLeads(prev => [newLead, ...prev]);
    navigate("matches", { lead: newLead });
  };

  const customerNav = [
    { key: "home", icon: "🏠", label: "Home" },
    { key: "myLeads", icon: "📋", label: "Requests" },
    { key: "fab", icon: "+", label: "" },
    { key: "notifications", icon: "🔔", label: "Alerts", badge: unread > 0 },
    { key: "bizProfile", icon: "👤", label: "Profile" },
  ];
  const bizNav = [
    { key: "home", icon: "📊", label: "Home" },
    { key: "bizInbox", icon: "📥", label: "Inbox" },
    { key: "notifications", icon: "🔔", label: "Alerts", badge: true },
    { key: "bizProfile", icon: "🏢", label: "Profile" },
  ];
  const adminNav = [
    { key: "home", icon: "🛡️", label: "Dashboard" },
    { key: "notifications", icon: "🔔", label: "Alerts" },
  ];
  const navItems = role === "customer" ? customerNav : role === "business" ? bizNav : adminNav;
  const isFullScreen = screen === "chat";
  const renderScreen = () => {
    const p = screenParams;
    if (role === "customer") {
      const approvedBusinesses = businesses.filter(b => b.approved);
      switch (screen) {
        case "home": return <CustomerHome onNav={navigate} leads={leads} />;
        case "request": return <RequestForm onNav={navigate} onSubmit={submitRequest} initialCategory={p.category} />;
        case "matches": return <MatchesScreen onNav={navigate} lead={p.lead} businesses={approvedBusinesses} />;
        case "bizProfile": return <BizProfileCustomer onNav={navigate} biz={p.biz || approvedBusinesses[0]} lead={p.lead} />;
        case "chat": return (
          <ChatScreen
            onNav={navigate}
            biz={p.biz}
            lead={p.lead}
            role="customer"
            setLeads={setLeads}
            allMessages={allMessages}
            setAllMessages={setAllMessages}
            allQuotes={allQuotes}
            setAllQuotes={setAllQuotes}
          />
        );
        case "myLeads": return <MyLeads onNav={navigate} leads={leads} />;
        case "leadDetail": return <LeadDetail onNav={navigate} lead={p.lead} businesses={approvedBusinesses} />;
        case "review": return <ReviewScreen onNav={navigate} lead={p.lead} biz={p.biz} setBusinesses={setBusinesses} />;
        case "notifications": return <NotificationsScreen />;
        default: return <CustomerHome onNav={navigate} leads={leads} />;
      }
    }
    if (role === "business") {
      const myBiz = businesses[0]; 
      switch (screen) {
        case "home": return <BizHome onNav={navigate} leads={leads} biz={myBiz} />;
        case "bizInbox": return <BizInbox onNav={navigate} leads={leads} />;
        case "bizLeadDetail": return <BizLeadDetail onNav={navigate} lead={p.lead} biz={myBiz} />;
        case "chat": return (
          <ChatScreen
            onNav={navigate}
            biz={myBiz}
            lead={p.lead}
            role="business"
            setLeads={setLeads}
            allMessages={allMessages}
            setAllMessages={setAllMessages}
            allQuotes={allQuotes}
            setAllQuotes={setAllQuotes}
          />
        );
        case "bizProfile": return <BizProfile onNav={navigate} biz={myBiz} setBusinesses={setBusinesses} />;
        case "notifications": return <NotificationsScreen />;
        default: return <BizHome onNav={navigate} leads={leads} biz={myBiz} />;
      }
    }
    if (role === "business-reg") {
      return <BizRegistration onNav={() => setRole(null)} onSubmit={(data) => {
        const newBiz = {
          ...data,
          id: `b${Date.now()}`,
          rating: 0,
          reviews: 0,
          approved: false
        };
        setBusinesses(prev => [...prev, newBiz]);
      }} />;
    }
    if (role === "admin") {
      switch (screen) {
        case "home": return <AdminDashboard onNav={navigate} leads={leads} setLeads={setLeads} businesses={businesses} setBusinesses={setBusinesses} />;
        case "notifications": return <NotificationsScreen />;
        default: return <AdminDashboard onNav={navigate} leads={leads} setLeads={setLeads} businesses={businesses} setBusinesses={setBusinesses} />;
      }
    }
  };
  if (isFullScreen) return (
    <>
      <style>{css}</style>
      <div className="app">{renderScreen()}</div>
    </>
  );
  return (
    <>
      <style>{css}</style>
      <div className="app">
        <div className="topbar">
          <div className="topbar-logo">
            <div className="logo-dot" />
            Casafy
          </div>
          <div className="topbar-actions">
            <button className="icon-btn" onClick={() => setRole(null)} title="Switch role">⇄</button>
            <button className="icon-btn" onClick={() => navigate("notifications")}>
              🔔
              {unread > 0 && <div className="badge" />}
            </button>
          </div>
        </div>
        <div style={{ flex: 1, overflowY: "auto" }}>
          {renderScreen()}
        </div>
        <div className="bottom-nav">
          {navItems.map((item, i) => {
            if (item.key === "fab") {
              return (
                <div key="fab" className="nav-center">
                  <button className="nav-fab" onClick={() => navigate("request")}>+</button>
                </div>
              );
            }
            return (
              <button
                key={item.key}
                className={`nav-item ${screen === item.key ? "active" : ""}`}
                onClick={() => { navigate(item.key); if (item.key === "notifications") setUnread(0); }}
              >
                <span className="nav-icon" style={{ position: "relative" }}>
                  {item.icon}
                  {item.badge && <span style={{ position: "absolute", top: -2, right: -4, width: 8, height: 8, background: "var(--accent)", borderRadius: "50%", border: "2px solid white" }} />}
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}