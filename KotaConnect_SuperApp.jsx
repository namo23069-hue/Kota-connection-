import { useState, useEffect, useRef } from "react";

// ============================================================
// KOTA CONNECT — LOCAL SUPER APP
// Aesthetic: Refined editorial meets vibrant Indian digital culture
// Fonts: Clash Display + DM Sans
// Palette: Deep navy, saffron gold, coral red, mint green
// ============================================================

const FONT_LINK = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Playfair+Display:wght@700;900&display=swap');
`;

// ─── DATA ───────────────────────────────────────────────────

const NEWS_DATA = [
  { id:1, category:"Breaking", title:"Kota Coaching Hub Sees Record Enrollment of 2.8 Lakh Students This Year", time:"2 min ago", views:"12.4K", img:"📰", color:"#FF4444", hot:true },
  { id:2, category:"Politics", title:"Rajasthan CM Announces ₹500 Crore Infrastructure Development Plan for Tier-2 Cities", time:"18 min ago", views:"8.2K", img:"🏛️", color:"#FF8C42", hot:false },
  { id:3, category:"Sports", title:"Local Athlete Priya Sharma Qualifies for National Athletics Championship", time:"1 hr ago", views:"6.1K", img:"🏃", color:"#00B894", hot:false },
  { id:4, category:"Business", title:"New IT Park to Create 5,000 Jobs in Kota by 2026", time:"2 hr ago", views:"9.8K", img:"💼", color:"#0984E3", hot:false },
  { id:5, category:"Technology", title:"BYJU'S Opens New Ed-Tech Innovation Center in Kota Amid Growing Competition", time:"3 hr ago", views:"7.3K", img:"💻", color:"#6C5CE7", hot:false },
  { id:6, category:"Local", title:"Chambal River Festival 2026 Dates Announced — 3-Day Cultural Extravaganza", time:"5 hr ago", views:"14.2K", img:"🎭", color:"#00CEC9", hot:false },
];

const JOBS_DATA = [
  { id:1, title:"Senior Physics Faculty", company:"Allen Career Institute", salary:"₹80K–₹1.2L/mo", type:"Full-time", location:"Kota", posted:"Today", applicants:42, logo:"🎓", featured:true },
  { id:2, title:"React Native Developer", company:"TechKota Solutions", salary:"₹60K–₹90K/mo", type:"Full-time", location:"Kota", posted:"Yesterday", applicants:18, logo:"⚛️", featured:false },
  { id:3, title:"Digital Marketing Manager", company:"LocalBazaar.in", salary:"₹40K–₹55K/mo", type:"Full-time", location:"Kota", posted:"2 days ago", applicants:67, logo:"📱", featured:true },
  { id:4, title:"Civil Engineer", company:"Rajasthan Infra Ltd", salary:"₹45K–₹65K/mo", type:"Full-time", location:"Kota", posted:"3 days ago", applicants:29, logo:"🏗️", featured:false },
  { id:5, title:"Content Writer (Hindi/English)", company:"NewsKota Media", salary:"₹25K–₹35K/mo", type:"Part-time", location:"Remote", posted:"4 days ago", applicants:91, logo:"✍️", featured:false },
];

const ROOMS_DATA = [
  { id:1, title:"Spacious 2BHK Near Vigyan Nagar", price:"₹12,000/mo", type:"Flat", location:"Vigyan Nagar", beds:2, baths:1, area:"850 sq.ft", img:"🏢", amenities:["WiFi","AC","Parking"], verified:true, popular:true },
  { id:2, title:"Boys PG with Meals Included", price:"₹6,500/mo", type:"PG", location:"Talwandi", beds:1, baths:1, area:"Shared", img:"🏠", amenities:["Meals","WiFi","Laundry"], verified:true, popular:false },
  { id:3, title:"Premium Girls Hostel — All Facilities", price:"₹8,000/mo", type:"PG", location:"Kunhadi", beds:1, baths:1, area:"Shared", img:"🏗️", amenities:["AC","Meals","Security","WiFi"], verified:true, popular:true },
  { id:4, title:"Single Room for Students Near Allen", price:"₹4,500/mo", type:"Room", location:"Rangpur", beds:1, baths:1, area:"200 sq.ft", img:"🪟", amenities:["WiFi","Fan"], verified:false, popular:false },
];

const PROPERTIES_DATA = [
  { id:1, title:"3BHK Ready-to-Move Villa", price:"₹85 Lakh", type:"House", location:"Indraprastha Colony", area:"1,800 sq.ft", year:2022, img:"🏡", tag:"HOT DEAL", tagColor:"#FF4444" },
  { id:2, title:"Commercial Plot — 500 sq.yd", price:"₹1.2 Cr", type:"Land", location:"Near RIICO Industrial Area", area:"500 sq.yd", year:null, img:"🗺️", tag:"PRIME LOCATION", tagColor:"#FF8C42" },
  { id:3, title:"2BHK Apartment with River View", price:"₹45 Lakh", type:"Apartment", location:"Chambal Heights", area:"1,100 sq.ft", year:2020, img:"🌅", tag:"NEW", tagColor:"#00B894" },
  { id:4, title:"Agricultural Land — 5 Bigha", price:"₹28 Lakh", type:"Land", location:"Digod Road", area:"5 Bigha", year:null, img:"🌾", tag:"INVESTMENT", tagColor:"#6C5CE7" },
];

const BUS_DATA = [
  { id:1, route:"Route 1", from:"Railway Station", to:"Vigyan Nagar", frequency:"Every 15 min", firstBus:"5:30 AM", lastBus:"10:30 PM", fare:"₹15", stops:12, live:true },
  { id:2, route:"Route 3", from:"Nayapura", to:"Dadabari", frequency:"Every 20 min", firstBus:"6:00 AM", lastBus:"9:45 PM", fare:"₹12", stops:8, live:true },
  { id:3, route:"Route 7", from:"Chambal Bridge", to:"RIICO Industrial", frequency:"Every 30 min", firstBus:"6:30 AM", lastBus:"8:30 PM", fare:"₹18", stops:16, live:false },
  { id:4, route:"Route 12", from:"Bus Stand", to:"Kunhadi", frequency:"Every 25 min", firstBus:"5:45 AM", lastBus:"10:00 PM", fare:"₹10", stops:6, live:true },
  { id:5, route:"Route 15", from:"Rangpur", to:"Talwandi", frequency:"Every 35 min", firstBus:"7:00 AM", lastBus:"8:00 PM", fare:"₹14", stops:10, live:false },
];

const ADS_DATA = [
  { id:1, business:"Allen Career Institute", type:"Featured Banner", module:"Home", expires:"Mar 15, 2026", status:"Active", spend:"₹4,999", impressions:"84.2K", clicks:"3.1K" },
  { id:2, business:"Kota Royal Hotel", type:"Sponsored Listing", module:"Ads", expires:"Mar 20, 2026", status:"Active", spend:"₹1,499", impressions:"12.6K", clicks:"892" },
  { id:3, business:"TechKota Solutions", type:"Job Spotlight", module:"Jobs", expires:"Mar 10, 2026", status:"Expiring Soon", spend:"₹2,999", impressions:"29.4K", clicks:"1.7K" },
];

// ─── STYLES ─────────────────────────────────────────────────

const css = `
${FONT_LINK}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --navy: #0A0F1E;
  --navy-2: #111827;
  --navy-3: #1A2235;
  --navy-4: #243046;
  --saffron: #F5A623;
  --coral: #FF5252;
  --mint: #00D4AA;
  --sky: #38BDF8;
  --purple: #818CF8;
  --border: rgba(255,255,255,0.07);
  --text-primary: #F0F4FF;
  --text-secondary: #8B9CC8;
  --text-muted: #4A5A7A;
  --card-bg: rgba(26,34,53,0.95);
  --glass: rgba(255,255,255,0.04);
}

body {
  font-family: 'DM Sans', sans-serif;
  background: var(--navy);
  color: var(--text-primary);
  overflow-x: hidden;
}

.app-shell {
  max-width: 430px;
  margin: 0 auto;
  min-height: 100vh;
  background: var(--navy);
  position: relative;
  overflow: hidden;
}

/* ── NOISE TEXTURE OVERLAY ── */
.app-shell::before {
  content: '';
  position: fixed;
  inset: 0;
  max-width: 430px;
  margin: 0 auto;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E");
  pointer-events: none;
  z-index: 1000;
  opacity: 0.4;
}

/* ── HEADER ── */
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(10,15,30,0.92);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--border);
  padding: 0 20px;
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 60px;
}

.logo-mark {
  display: flex;
  align-items: center;
  gap: 10px;
}

.logo-icon {
  width: 36px;
  height: 36px;
  background: linear-gradient(135deg, var(--saffron), var(--coral));
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  box-shadow: 0 4px 16px rgba(245,166,35,0.3);
}

.logo-text {
  font-family: 'Playfair Display', serif;
  font-size: 20px;
  font-weight: 900;
  background: linear-gradient(135deg, #F5A623, #FF8C42);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  letter-spacing: -0.5px;
}

.logo-sub {
  font-size: 9px;
  color: var(--text-muted);
  letter-spacing: 2px;
  text-transform: uppercase;
  margin-top: -2px;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.icon-btn {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: var(--glass);
  border: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 16px;
  color: var(--text-secondary);
}

.icon-btn:hover { background: var(--navy-3); color: var(--text-primary); }

.notif-dot {
  position: relative;
}
.notif-dot::after {
  content: '';
  position: absolute;
  top: 6px; right: 6px;
  width: 8px; height: 8px;
  background: var(--coral);
  border-radius: 50%;
  border: 2px solid var(--navy);
}

.avatar {
  width: 34px; height: 34px;
  border-radius: 50%;
  background: linear-gradient(135deg, #6C5CE7, #a29bfe);
  border: 2px solid var(--saffron);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  cursor: pointer;
  font-weight: 700;
  color: white;
}

/* ── BOTTOM NAV ── */
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 430px;
  max-width: 100%;
  background: rgba(10,15,30,0.97);
  backdrop-filter: blur(24px);
  border-top: 1px solid var(--border);
  display: flex;
  align-items: flex-end;
  padding: 8px 4px 16px;
  z-index: 200;
}

.nav-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  cursor: pointer;
  padding: 6px 4px;
  border-radius: 14px;
  transition: all 0.2s;
  position: relative;
}

.nav-icon {
  font-size: 22px;
  transition: transform 0.2s;
  line-height: 1;
}

.nav-label {
  font-size: 10px;
  font-weight: 500;
  color: var(--text-muted);
  letter-spacing: 0.3px;
  transition: color 0.2s;
}

.nav-item.active .nav-label { color: var(--saffron); }
.nav-item.active .nav-icon { transform: scale(1.15); }

.nav-item.active::before {
  content: '';
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 32px; height: 3px;
  background: var(--saffron);
  border-radius: 0 0 3px 3px;
}

.nav-item.center-fab {
  position: relative;
  top: -18px;
}

.fab-btn {
  width: 56px; height: 56px;
  background: linear-gradient(135deg, var(--saffron), var(--coral));
  border-radius: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  box-shadow: 0 8px 24px rgba(245,166,35,0.4);
  transition: transform 0.2s, box-shadow 0.2s;
  cursor: pointer;
}

.fab-btn:hover { transform: scale(1.08); box-shadow: 0 12px 32px rgba(245,166,35,0.5); }

/* ── SCROLL AREA ── */
.scroll-area {
  height: calc(100vh - 60px - 80px);
  overflow-y: auto;
  scroll-behavior: smooth;
  -webkit-overflow-scrolling: touch;
}

.scroll-area::-webkit-scrollbar { display: none; }

/* ── PAGE ── */
.page {
  padding: 20px 20px 20px;
  animation: fadeSlide 0.3s ease;
}

@keyframes fadeSlide {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}

/* ── SEARCH BAR ── */
.search-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  background: var(--navy-3);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 0 16px;
  height: 48px;
  transition: border-color 0.2s;
  margin-bottom: 20px;
}

.search-bar:focus-within {
  border-color: var(--saffron);
  box-shadow: 0 0 0 3px rgba(245,166,35,0.08);
}

.search-bar input {
  flex: 1;
  background: none;
  border: none;
  outline: none;
  color: var(--text-primary);
  font-family: 'DM Sans', sans-serif;
  font-size: 14px;
}

.search-bar input::placeholder { color: var(--text-muted); }

/* ── SECTION HEADER ── */
.section-header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 14px;
}

.section-title {
  font-family: 'Playfair Display', serif;
  font-size: 20px;
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: -0.3px;
}

.section-link {
  font-size: 12px;
  color: var(--saffron);
  cursor: pointer;
  font-weight: 500;
  letter-spacing: 0.3px;
}

/* ── CARDS ── */
.card {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 18px;
  overflow: hidden;
  transition: transform 0.2s, border-color 0.2s, box-shadow 0.2s;
  cursor: pointer;
}

.card:hover {
  transform: translateY(-2px);
  border-color: rgba(245,166,35,0.2);
  box-shadow: 0 8px 32px rgba(0,0,0,0.3);
}

/* ── BADGE ── */
.badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 9px;
  border-radius: 20px;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}

/* ── PILL FILTERS ── */
.pill-row {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 4px;
  margin-bottom: 16px;
  -ms-overflow-style: none;
  scrollbar-width: none;
}
.pill-row::-webkit-scrollbar { display: none; }

.pill {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 7px 14px;
  border-radius: 20px;
  border: 1px solid var(--border);
  background: var(--glass);
  font-size: 12px;
  font-weight: 500;
  color: var(--text-secondary);
  white-space: nowrap;
  cursor: pointer;
  transition: all 0.2s;
  flex-shrink: 0;
}

.pill.active {
  background: rgba(245,166,35,0.12);
  border-color: var(--saffron);
  color: var(--saffron);
}

/* ── HOME SPECIFIC ── */
.hero-banner {
  border-radius: 20px;
  background: linear-gradient(135deg, #1A1040 0%, #0F2744 50%, #0A1A30 100%);
  border: 1px solid rgba(99,102,241,0.2);
  padding: 24px 20px;
  margin-bottom: 20px;
  position: relative;
  overflow: hidden;
}

.hero-banner::before {
  content: '';
  position: absolute;
  width: 200px; height: 200px;
  background: radial-gradient(circle, rgba(245,166,35,0.15), transparent 70%);
  top: -60px; right: -40px;
  border-radius: 50%;
}

.hero-banner::after {
  content: '';
  position: absolute;
  width: 150px; height: 150px;
  background: radial-gradient(circle, rgba(56,189,248,0.1), transparent 70%);
  bottom: -40px; left: -20px;
  border-radius: 50%;
}

.hero-greeting {
  font-size: 13px;
  color: var(--text-muted);
  letter-spacing: 0.5px;
  margin-bottom: 4px;
}

.hero-city {
  font-family: 'Playfair Display', serif;
  font-size: 28px;
  font-weight: 900;
  color: var(--text-primary);
  line-height: 1.1;
}

.hero-city span {
  background: linear-gradient(135deg, var(--saffron), var(--coral));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero-stats {
  display: flex;
  gap: 16px;
  margin-top: 16px;
}

.hero-stat {
  display: flex;
  flex-direction: column;
}

.hero-stat-num {
  font-size: 20px;
  font-weight: 700;
  color: var(--text-primary);
}

.hero-stat-label {
  font-size: 10px;
  color: var(--text-muted);
  letter-spacing: 0.5px;
}

.breaking-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: var(--coral);
  color: white;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(255,82,82,0.4); }
  50% { box-shadow: 0 0 0 6px rgba(255,82,82,0); }
}

.module-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin-bottom: 24px;
}

.module-card {
  background: var(--navy-3);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 16px 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  transition: all 0.25s;
}

.module-card:hover {
  transform: translateY(-3px);
  border-color: rgba(245,166,35,0.3);
  box-shadow: 0 8px 24px rgba(0,0,0,0.2);
}

.module-icon {
  width: 48px; height: 48px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
}

.module-name {
  font-size: 11px;
  font-weight: 600;
  color: var(--text-secondary);
  text-align: center;
  letter-spacing: 0.2px;
}

/* ── NEWS CARDS ── */
.news-hero-card {
  border-radius: 18px;
  background: var(--navy-3);
  border: 1px solid var(--border);
  padding: 18px;
  margin-bottom: 12px;
  cursor: pointer;
  transition: all 0.2s;
}

.news-hero-card:hover { transform: translateY(-2px); }

.news-category-dot {
  width: 8px; height: 8px;
  border-radius: 50%;
  display: inline-block;
  margin-right: 6px;
}

.news-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  color: var(--text-muted);
  margin-top: 10px;
}

.news-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
  line-height: 1.4;
  margin-top: 8px;
}

/* ── JOB CARDS ── */
.job-card {
  padding: 16px;
  margin-bottom: 10px;
  position: relative;
}

.job-logo {
  width: 44px; height: 44px;
  border-radius: 12px;
  background: var(--navy-4);
  border: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  flex-shrink: 0;
}

.job-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.job-company {
  font-size: 12px;
  color: var(--text-secondary);
  margin-top: 2px;
}

.job-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
}

.job-tag {
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 500;
  background: var(--navy-4);
  color: var(--text-secondary);
  border: 1px solid var(--border);
}

.featured-crown {
  position: absolute;
  top: 12px; right: 12px;
  background: rgba(245,166,35,0.12);
  color: var(--saffron);
  padding: 3px 8px;
  border-radius: 20px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.5px;
  border: 1px solid rgba(245,166,35,0.2);
}

.apply-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--saffron), var(--coral));
  color: white;
  font-family: 'DM Sans', sans-serif;
  font-weight: 600;
  font-size: 13px;
  border: none;
  border-radius: 12px;
  padding: 10px 20px;
  cursor: pointer;
  transition: all 0.2s;
  margin-top: 12px;
  width: 100%;
  letter-spacing: 0.3px;
}

.apply-btn:hover { transform: scale(1.02); box-shadow: 0 4px 16px rgba(245,166,35,0.3); }

/* ── ROOMS CARDS ── */
.room-card {
  padding: 0;
  margin-bottom: 12px;
}

.room-img {
  height: 130px;
  background: linear-gradient(135deg, var(--navy-3), var(--navy-4));
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48px;
  position: relative;
  border-radius: 18px 18px 0 0;
}

.room-type-badge {
  position: absolute;
  top: 12px; left: 12px;
  background: rgba(10,15,30,0.85);
  backdrop-filter: blur(8px);
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;
  color: var(--text-primary);
  border: 1px solid var(--border);
}

.room-price-badge {
  position: absolute;
  top: 12px; right: 12px;
  background: linear-gradient(135deg, var(--saffron), var(--coral));
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 700;
  color: white;
}

.room-body {
  padding: 14px;
}

.room-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.room-loc {
  font-size: 12px;
  color: var(--text-muted);
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 4px;
}

.amenity-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-top: 10px;
}

.amenity-tag {
  padding: 3px 9px;
  border-radius: 20px;
  font-size: 10px;
  font-weight: 500;
  background: rgba(0,212,170,0.08);
  color: var(--mint);
  border: 1px solid rgba(0,212,170,0.15);
}

/* ── PROPERTY CARDS ── */
.property-card {
  padding: 0;
  margin-bottom: 12px;
}

.property-img {
  height: 150px;
  border-radius: 18px 18px 0 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 56px;
  position: relative;
}

.property-tag {
  position: absolute;
  top: 12px; left: 12px;
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.5px;
  color: white;
}

.property-body {
  padding: 14px;
}

.property-price {
  font-family: 'Playfair Display', serif;
  font-size: 22px;
  font-weight: 700;
  color: var(--saffron);
  letter-spacing: -0.5px;
}

.map-placeholder {
  height: 160px;
  background: linear-gradient(135deg, #0D1B2A, #1A3348);
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: var(--text-muted);
  flex-direction: column;
  gap: 8px;
  border: 1px solid var(--border);
  margin-top: 12px;
  position: relative;
  overflow: hidden;
}

.map-grid {
  position: absolute;
  inset: 0;
  background-image: linear-gradient(rgba(56,189,248,0.05) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(56,189,248,0.05) 1px, transparent 1px);
  background-size: 24px 24px;
}

.map-dot {
  width: 12px; height: 12px;
  background: var(--coral);
  border-radius: 50%;
  box-shadow: 0 0 0 4px rgba(255,82,82,0.2);
  position: relative;
  z-index: 2;
}

/* ── BUS ── */
.bus-card {
  padding: 16px;
  margin-bottom: 10px;
  position: relative;
}

.bus-route-badge {
  display: inline-flex;
  align-items: center;
  background: rgba(56,189,248,0.1);
  color: var(--sky);
  border: 1px solid rgba(56,189,248,0.2);
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
}

.bus-route-line {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 8px 0;
}

.bus-stop {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
}

.bus-arrow {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, var(--text-muted), transparent);
  position: relative;
}

.bus-arrow::after {
  content: '→';
  position: absolute;
  right: 0;
  top: -8px;
  font-size: 14px;
  color: var(--text-muted);
}

.live-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: rgba(0,212,170,0.1);
  color: var(--mint);
  border: 1px solid rgba(0,212,170,0.2);
  padding: 3px 9px;
  border-radius: 20px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.5px;
  position: absolute;
  top: 14px; right: 14px;
}

.live-dot {
  width: 6px; height: 6px;
  background: var(--mint);
  border-radius: 50%;
  animation: blink 1.2s infinite;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
}

.bus-info-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin-top: 10px;
}

.bus-info-item {
  background: var(--navy-4);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.bus-info-label {
  font-size: 9px;
  color: var(--text-muted);
  letter-spacing: 0.5px;
  text-transform: uppercase;
}

.bus-info-val {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-primary);
}

/* ── ADS / ADMIN PANEL ── */
.admin-stat-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  margin-bottom: 20px;
}

.admin-stat-card {
  background: var(--navy-3);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 16px;
  position: relative;
  overflow: hidden;
}

.admin-stat-card::before {
  content: '';
  position: absolute;
  top: 0; right: 0;
  width: 60px; height: 60px;
  border-radius: 50%;
  opacity: 0.08;
}

.admin-stat-num {
  font-family: 'Playfair Display', serif;
  font-size: 24px;
  font-weight: 700;
}

.admin-stat-label {
  font-size: 11px;
  color: var(--text-muted);
  margin-top: 2px;
  letter-spacing: 0.3px;
}

.admin-stat-change {
  font-size: 11px;
  font-weight: 600;
  margin-top: 6px;
}

.ad-card {
  padding: 14px;
  margin-bottom: 10px;
}

.ad-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.ad-business {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.ad-type {
  font-size: 11px;
  color: var(--text-muted);
  margin-top: 2px;
}

.status-active {
  background: rgba(0,212,170,0.1);
  color: var(--mint);
  border: 1px solid rgba(0,212,170,0.2);
  padding: 3px 9px;
  border-radius: 20px;
  font-size: 10px;
  font-weight: 700;
}

.status-expiring {
  background: rgba(245,166,35,0.1);
  color: var(--saffron);
  border: 1px solid rgba(245,166,35,0.2);
  padding: 3px 9px;
  border-radius: 20px;
  font-size: 10px;
  font-weight: 700;
}

.ad-metrics {
  display: flex;
  gap: 16px;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid var(--border);
}

.ad-metric {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.ad-metric-val {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.ad-metric-label {
  font-size: 10px;
  color: var(--text-muted);
  letter-spacing: 0.3px;
}

/* ── POST AD BANNER ── */
.post-ad-banner {
  background: linear-gradient(135deg, #1A1040, #0F2744);
  border: 1px solid rgba(129,140,248,0.2);
  border-radius: 18px;
  padding: 20px;
  margin-bottom: 20px;
  position: relative;
  overflow: hidden;
}

.post-ad-banner::before {
  content: '✦ ✦ ✦';
  position: absolute;
  right: -10px; top: 10px;
  font-size: 36px;
  color: rgba(129,140,248,0.1);
  letter-spacing: 8px;
}

.post-ad-title {
  font-family: 'Playfair Display', serif;
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 6px;
}

.post-ad-sub {
  font-size: 12px;
  color: var(--text-secondary);
  line-height: 1.5;
  margin-bottom: 14px;
}

.post-ad-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: linear-gradient(135deg, #6C5CE7, #818CF8);
  color: white;
  font-family: 'DM Sans', sans-serif;
  font-weight: 600;
  font-size: 13px;
  border: none;
  border-radius: 10px;
  padding: 10px 18px;
  cursor: pointer;
  transition: all 0.2s;
}

.post-ad-btn:hover { transform: scale(1.03); }

/* ── STAT ROW INLINE ── */
.inline-stat {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: var(--text-muted);
}

.divider {
  height: 1px;
  background: var(--border);
  margin: 16px 0;
}

/* ── FLOAT BADGE ── */
.float-badge {
  position: fixed;
  bottom: 100px;
  right: max(20px, calc(50% - 195px));
  background: var(--coral);
  color: white;
  padding: 8px 14px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 700;
  box-shadow: 0 4px 16px rgba(255,82,82,0.4);
  z-index: 150;
  animation: slideIn 0.3s ease, pulse 2s infinite 1s;
  display: flex;
  align-items: center;
  gap: 5px;
}

@keyframes slideIn {
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

/* ── TABS ── */
.tab-row {
  display: flex;
  gap: 4px;
  margin-bottom: 16px;
  background: var(--navy-3);
  border-radius: 12px;
  padding: 4px;
  border: 1px solid var(--border);
}

.tab {
  flex: 1;
  padding: 8px;
  border-radius: 9px;
  font-size: 12px;
  font-weight: 500;
  color: var(--text-muted);
  text-align: center;
  cursor: pointer;
  transition: all 0.2s;
}

.tab.active {
  background: var(--navy-4);
  color: var(--text-primary);
  box-shadow: 0 2px 8px rgba(0,0,0,0.2);
}

/* ── CHART STUB ── */
.bar-chart {
  display: flex;
  align-items: flex-end;
  gap: 6px;
  height: 60px;
  padding: 0 2px;
}

.bar {
  flex: 1;
  border-radius: 4px 4px 0 0;
  transition: height 0.6s ease;
}
`;

// ─── COMPONENTS ─────────────────────────────────────────────

function SearchBar({ placeholder }) {
  return (
    <div className="search-bar">
      <span style={{ fontSize: 16, color: "var(--text-muted)" }}>🔍</span>
      <input placeholder={placeholder || "Search anything..."} />
      <span style={{ fontSize: 14, color: "var(--saffron)", fontWeight: 600, cursor: "pointer" }}>Filter</span>
    </div>
  );
}

function PillFilters({ items, active, onSelect }) {
  return (
    <div className="pill-row">
      {items.map(p => (
        <div key={p} className={`pill ${active === p ? "active" : ""}`} onClick={() => onSelect(p)}>
          {p}
        </div>
      ))}
    </div>
  );
}

// ─── HOME PAGE ───────────────────────────────────────────────
function HomePage({ navigate }) {
  const modules = [
    { icon: "📰", name: "News", color: "#FF4444", page: "news" },
    { icon: "💼", name: "Jobs", color: "#F5A623", page: "jobs" },
    { icon: "🏠", name: "Rooms", color: "#00D4AA", page: "rooms" },
    { icon: "🏡", name: "Property", color: "#38BDF8", page: "property" },
    { icon: "🚌", name: "Bus", color: "#818CF8", page: "bus" },
    { icon: "📣", name: "Ads", color: "#FF8C42", page: "ads" },
  ];

  return (
    <div className="page">
      {/* Hero Banner */}
      <div className="hero-banner">
        <div className="hero-greeting">🌅 Good Morning, Rahul</div>
        <div className="hero-city">Welcome to<br /><span>Kota Connect</span></div>
        <div className="hero-stats">
          <div className="hero-stat">
            <span className="hero-stat-num">2.4L+</span>
            <span className="hero-stat-label">Users</span>
          </div>
          <div style={{ width: 1, background: "var(--border)", alignSelf: "stretch" }} />
          <div className="hero-stat">
            <span className="hero-stat-num">1,840</span>
            <span className="hero-stat-label">Active Jobs</span>
          </div>
          <div style={{ width: 1, background: "var(--border)", alignSelf: "stretch" }} />
          <div className="hero-stat">
            <span className="hero-stat-num">6,200+</span>
            <span className="hero-stat-label">Listings</span>
          </div>
        </div>
      </div>

      {/* Global Search */}
      <SearchBar placeholder="Search news, jobs, rooms, property..." />

      {/* Modules */}
      <div className="section-header">
        <span className="section-title">Explore</span>
        <span className="section-link">Customize →</span>
      </div>
      <div className="module-grid">
        {modules.map(m => (
          <div key={m.page} className="module-card" onClick={() => navigate(m.page)}>
            <div className="module-icon" style={{ background: `${m.color}18`, border: `1px solid ${m.color}30` }}>
              {m.icon}
            </div>
            <span className="module-name">{m.name}</span>
          </div>
        ))}
      </div>

      {/* Breaking News Strip */}
      <div className="section-header">
        <span className="section-title">Breaking Now</span>
        <span className="section-link" onClick={() => navigate("news")}>All News →</span>
      </div>

      {NEWS_DATA.filter(n => n.hot || n.id <= 3).slice(0, 3).map(n => (
        <div key={n.id} className="news-hero-card">
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            {n.hot && <span className="breaking-badge">🔴 Breaking</span>}
            <span className="badge" style={{ background: `${n.color}15`, color: n.color, border: `1px solid ${n.color}25` }}>
              {n.category}
            </span>
          </div>
          <div className="news-title">{n.title}</div>
          <div className="news-meta">
            <span>🕐 {n.time}</span>
            <span>·</span>
            <span>👁 {n.views} views</span>
          </div>
        </div>
      ))}

      {/* Featured Jobs */}
      <div className="section-header" style={{ marginTop: 8 }}>
        <span className="section-title">Featured Jobs</span>
        <span className="section-link" onClick={() => navigate("jobs")}>View All →</span>
      </div>

      {JOBS_DATA.filter(j => j.featured).map(job => (
        <div key={job.id} className="card job-card">
          <div style={{ display: "flex", gap: 12 }}>
            <div className="job-logo">{job.logo}</div>
            <div style={{ flex: 1 }}>
              <div className="job-title">{job.title}</div>
              <div className="job-company">{job.company}</div>
            </div>
          </div>
          <div className="job-tags">
            <span className="job-tag">📍 {job.location}</span>
            <span className="job-tag">💰 {job.salary}</span>
          </div>
        </div>
      ))}

      <div style={{ height: 12 }} />
    </div>
  );
}

// ─── NEWS PAGE ───────────────────────────────────────────────
function NewsPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const filters = ["All", "Breaking", "Politics", "Sports", "Business", "Technology", "Local"];
  const filtered = activeFilter === "All" ? NEWS_DATA : NEWS_DATA.filter(n => n.category === activeFilter);

  return (
    <div className="page">
      <div style={{ marginBottom: 16 }}>
        <div className="section-title" style={{ fontSize: 24, marginBottom: 4 }}>📰 Local News</div>
        <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Kota & Rajasthan — Updated live</div>
      </div>
      <SearchBar placeholder="Search news..." />
      <PillFilters items={filters} active={activeFilter} onSelect={setActiveFilter} />

      {filtered.map((n, i) => (
        <div key={n.id} className="news-hero-card" style={{ animationDelay: `${i * 0.05}s` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
            <span style={{ fontSize: 24 }}>{n.img}</span>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                {n.hot && <span className="breaking-badge">🔴 Breaking</span>}
                <span className="badge" style={{ background: `${n.color}15`, color: n.color, border: `1px solid ${n.color}25` }}>
                  {n.category}
                </span>
              </div>
            </div>
          </div>
          <div className="news-title">{n.title}</div>
          <div style={{ marginTop: 8, fontSize: 12, color: "var(--text-secondary)", lineHeight: 1.5 }}>
            Tap to read the full article with photos, video coverage, and expert analysis from our local reporters on the ground.
          </div>
          <div className="news-meta" style={{ marginTop: 10 }}>
            <span>🕐 {n.time}</span>
            <span>·</span>
            <span>👁 {n.views}</span>
            <span>·</span>
            <span style={{ cursor: "pointer", color: "var(--saffron)" }}>Share</span>
            <span style={{ cursor: "pointer", color: "var(--sky)" }}>Save</span>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── JOBS PAGE ───────────────────────────────────────────────
function JobsPage() {
  const [activeTab, setActiveTab] = useState("browse");
  const [applied, setApplied] = useState({});

  return (
    <div className="page">
      <div style={{ marginBottom: 16 }}>
        <div className="section-title" style={{ fontSize: 24, marginBottom: 4 }}>💼 Jobs & Hiring</div>
        <div style={{ fontSize: 12, color: "var(--text-muted)" }}>1,840 active openings in Kota</div>
      </div>

      <div className="tab-row">
        {["browse", "applied", "post job"].map(t => (
          <div key={t} className={`tab ${activeTab === t ? "active" : ""}`} onClick={() => setActiveTab(t)}>
            {t === "browse" ? "🔍 Browse" : t === "applied" ? "📋 Applied" : "➕ Post Job"}
          </div>
        ))}
      </div>

      {activeTab === "browse" && (
        <>
          <SearchBar placeholder="Job title, skills, company..." />
          <PillFilters items={["All", "Full-time", "Part-time", "Remote", "Internship", "Fresher"]} active="All" onSelect={() => {}} />
          {JOBS_DATA.map((job, i) => (
            <div key={job.id} className="card job-card" style={{ animationDelay: `${i * 0.06}s` }}>
              {job.featured && <div className="featured-crown">⭐ Featured</div>}
              <div style={{ display: "flex", gap: 12 }}>
                <div className="job-logo">{job.logo}</div>
                <div style={{ flex: 1, paddingRight: job.featured ? 60 : 0 }}>
                  <div className="job-title">{job.title}</div>
                  <div className="job-company">{job.company}</div>
                </div>
              </div>
              <div className="job-tags">
                <span className="job-tag">📍 {job.location}</span>
                <span className="job-tag">💰 {job.salary}</span>
                <span className="job-tag">⏰ {job.type}</span>
                <span className="job-tag">👥 {job.applicants} applied</span>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button className="apply-btn" style={{ flex: 1, background: applied[job.id] ? "var(--navy-4)" : undefined, color: applied[job.id] ? "var(--mint)" : undefined }}
                  onClick={() => setApplied(a => ({ ...a, [job.id]: true }))}>
                  {applied[job.id] ? "✅ Applied!" : "Apply Now"}
                </button>
                <button style={{ padding: "10px 14px", background: "var(--navy-4)", border: "1px solid var(--border)", borderRadius: 12, cursor: "pointer", fontSize: 16 }}>🔖</button>
              </div>
            </div>
          ))}
        </>
      )}

      {activeTab === "applied" && (
        <div style={{ textAlign: "center", padding: "40px 20px" }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>📋</div>
          <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 6 }}>Your Applications</div>
          <div style={{ fontSize: 13, color: "var(--text-muted)" }}>
            {Object.keys(applied).length === 0 ? "No applications yet. Browse jobs and apply!" : `${Object.keys(applied).length} job(s) applied`}
          </div>
        </div>
      )}

      {activeTab === "post job" && (
        <div>
          <div className="post-ad-banner">
            <div className="post-ad-title">Hire Top Talent in Kota</div>
            <div className="post-ad-sub">Post a job and reach 2.4 lakh professionals. Get verified applicants with resumes in 24 hours.</div>
            <button className="post-ad-btn">💼 Post a Job — from ₹999</button>
          </div>
          <div className="card" style={{ padding: 16 }}>
            <div style={{ fontSize: 13, color: "var(--text-muted)", textAlign: "center" }}>Employer dashboard & full posting form available after login</div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── ROOMS PAGE ──────────────────────────────────────────────
function RoomsPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const filters = ["All", "Room", "PG", "Flat", "Boys", "Girls"];

  return (
    <div className="page">
      <div style={{ marginBottom: 16 }}>
        <div className="section-title" style={{ fontSize: 24, marginBottom: 4 }}>🏠 Room & PG Rent</div>
        <div style={{ fontSize: 12, color: "var(--text-muted)" }}>320 listings in Kota · Updated today</div>
      </div>
      <SearchBar placeholder="Location, PG name, landmark..." />
      <PillFilters items={filters} active={activeFilter} onSelect={setActiveFilter} />

      {ROOMS_DATA.map((room, i) => (
        <div key={room.id} className="card room-card" style={{ animationDelay: `${i * 0.07}s` }}>
          <div className="room-img" style={{ background: `linear-gradient(135deg, ${["#1A1040","#0F2744","#0D1B2A","#162032"][i % 4]}, var(--navy-3))` }}>
            <span>{room.img}</span>
            <div className="room-type-badge">{room.type}</div>
            <div className="room-price-badge">{room.price}</div>
          </div>
          <div className="room-body">
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
              <div className="room-title">{room.title}</div>
              {room.verified && <span className="badge" style={{ background: "rgba(0,212,170,0.08)", color: "var(--mint)", border: "1px solid rgba(0,212,170,0.15)", flexShrink: 0, marginLeft: 8 }}>✓ Verified</span>}
            </div>
            <div className="room-loc">📍 {room.location} · {room.area}</div>
            <div className="amenity-tags">
              {room.amenities.map(a => <span key={a} className="amenity-tag">{a}</span>)}
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
              <button className="apply-btn" style={{ flex: 1 }}>📞 Contact Owner</button>
              <button style={{ padding: "10px 14px", background: "var(--navy-4)", border: "1px solid var(--border)", borderRadius: 12, cursor: "pointer", fontSize: 16 }}>💬</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── PROPERTY PAGE ───────────────────────────────────────────
function PropertyPage() {
  const [activeTab, setActiveTab] = useState("buy");

  return (
    <div className="page">
      <div style={{ marginBottom: 16 }}>
        <div className="section-title" style={{ fontSize: 24, marginBottom: 4 }}>🏡 House & Land</div>
        <div style={{ fontSize: 12, color: "var(--text-muted)" }}>480 properties listed · Kota & NCR</div>
      </div>

      <div className="tab-row">
        {["buy", "sell", "map view"].map(t => (
          <div key={t} className={`tab ${activeTab === t ? "active" : ""}`} onClick={() => setActiveTab(t)}>
            {t === "buy" ? "🏠 Buy" : t === "sell" ? "📋 Sell" : "🗺️ Map View"}
          </div>
        ))}
      </div>

      {activeTab === "map view" && (
        <div className="map-placeholder" style={{ marginBottom: 20 }}>
          <div className="map-grid" />
          <div className="map-dot" />
          <div style={{ fontSize: 13, color: "var(--sky)", fontWeight: 600, zIndex: 2 }}>📍 Kota, Rajasthan</div>
          <div style={{ fontSize: 11, color: "var(--text-muted)", zIndex: 2 }}>Google Maps integration · 480 properties nearby</div>
        </div>
      )}

      <SearchBar placeholder="Area, locality, pincode..." />
      <PillFilters items={["All", "House", "Apartment", "Land", "Villa", "Plot"]} active="All" onSelect={() => {}} />

      {PROPERTIES_DATA.map((p, i) => (
        <div key={p.id} className="card property-card" style={{ animationDelay: `${i * 0.07}s` }}>
          <div className="property-img" style={{ background: `linear-gradient(135deg, ${["#1A1040","#0F2744","#0D1B2A","#162032"][i % 4]}, var(--navy-3))` }}>
            <span>{p.img}</span>
            <div className="property-tag" style={{ background: p.tagColor }}>{p.tag}</div>
          </div>
          <div className="property-body">
            <div className="property-price">{p.price}</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)", marginTop: 4 }}>{p.title}</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4, display: "flex", gap: 8, flexWrap: "wrap" }}>
              <span>📍 {p.location}</span>
              <span>·</span>
              <span>📐 {p.area}</span>
              {p.year && <><span>·</span><span>🗓 Built {p.year}</span></>}
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
              <button className="apply-btn" style={{ flex: 1 }}>📞 Contact Seller</button>
              <button style={{ padding: "10px 14px", background: "var(--navy-4)", border: "1px solid var(--border)", borderRadius: 12, cursor: "pointer", fontSize: 16 }}>📤</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── BUS PAGE ────────────────────────────────────────────────
function BusPage() {
  const [search, setSearch] = useState("");

  const filtered = BUS_DATA.filter(b =>
    search === "" ||
    b.from.toLowerCase().includes(search.toLowerCase()) ||
    b.to.toLowerCase().includes(search.toLowerCase()) ||
    b.route.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page">
      <div style={{ marginBottom: 16 }}>
        <div className="section-title" style={{ fontSize: 24, marginBottom: 4 }}>🚌 Bus Timings</div>
        <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Kota City Bus Service · Live tracking</div>
      </div>

      {/* Custom search */}
      <div className="search-bar" style={{ marginBottom: 12 }}>
        <span style={{ fontSize: 16 }}>🔍</span>
        <input placeholder="From, To, or Route number..." value={search} onChange={e => setSearch(e.target.value)} />
        {search && <span style={{ fontSize: 14, cursor: "pointer", color: "var(--text-muted)" }} onClick={() => setSearch("")}>✕</span>}
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <div className="card" style={{ flex: 1, padding: "10px 14px", display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 18 }}>📍</span>
          <div>
            <div style={{ fontSize: 10, color: "var(--text-muted)", letterSpacing: "0.5px", textTransform: "uppercase" }}>From</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-primary)" }}>Railway Station</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", fontSize: 20, color: "var(--text-muted)" }}>⇄</div>
        <div className="card" style={{ flex: 1, padding: "10px 14px", display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 18 }}>🏁</span>
          <div>
            <div style={{ fontSize: 10, color: "var(--text-muted)", letterSpacing: "0.5px", textTransform: "uppercase" }}>To</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-primary)" }}>Anywhere</div>
          </div>
        </div>
      </div>

      <div className="section-header">
        <span className="section-title" style={{ fontSize: 16 }}>All Routes</span>
        <span style={{ fontSize: 11, color: "var(--mint)", display: "flex", alignItems: "center", gap: 4 }}>
          <span className="live-dot" /> Live Updates
        </span>
      </div>

      {filtered.map((bus, i) => (
        <div key={bus.id} className="card bus-card" style={{ animationDelay: `${i * 0.06}s` }}>
          {bus.live && (
            <div className="live-badge">
              <span className="live-dot" /> LIVE
            </div>
          )}
          <div className="bus-route-badge">{bus.route}</div>
          <div className="bus-route-line">
            <span className="bus-stop">{bus.from}</span>
            <div className="bus-arrow" />
            <span className="bus-stop">{bus.to}</span>
          </div>
          <div className="bus-info-grid">
            <div className="bus-info-item">
              <span className="bus-info-label">Frequency</span>
              <span className="bus-info-val">{bus.frequency}</span>
            </div>
            <div className="bus-info-item">
              <span className="bus-info-label">First Bus</span>
              <span className="bus-info-val" style={{ color: "var(--sky)" }}>{bus.firstBus}</span>
            </div>
            <div className="bus-info-item">
              <span className="bus-info-label">Fare</span>
              <span className="bus-info-val" style={{ color: "var(--mint)" }}>{bus.fare}</span>
            </div>
          </div>
          <div style={{ marginTop: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 11, color: "var(--text-muted)" }}>🛑 {bus.stops} stops</span>
            <span style={{ fontSize: 11, color: "var(--text-muted)" }}>Last: {bus.lastBus}</span>
          </div>
        </div>
      ))}

      {filtered.length === 0 && (
        <div style={{ textAlign: "center", padding: "40px 0" }}>
          <div style={{ fontSize: 40, marginBottom: 10 }}>🚌</div>
          <div style={{ fontSize: 14, color: "var(--text-muted)" }}>No routes match "{search}"</div>
        </div>
      )}
    </div>
  );
}

// ─── ADS / ADMIN PAGE ────────────────────────────────────────
function AdsPage() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const bars = [40, 65, 50, 80, 70, 90, 75];
  const barColors = ["var(--purple)", "var(--sky)", "var(--saffron)", "var(--coral)", "var(--mint)", "var(--saffron)", "var(--purple)"];

  return (
    <div className="page">
      <div style={{ marginBottom: 16 }}>
        <div className="section-title" style={{ fontSize: 24, marginBottom: 4 }}>📣 Ads & Admin</div>
        <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Advertise your business · Admin panel</div>
      </div>

      <div className="tab-row">
        {["dashboard", "active ads", "post ad"].map(t => (
          <div key={t} className={`tab ${activeTab === t ? "active" : ""}`} onClick={() => setActiveTab(t)}>
            {t === "dashboard" ? "📊 Dashboard" : t === "active ads" ? "📋 My Ads" : "➕ New Ad"}
          </div>
        ))}
      </div>

      {activeTab === "dashboard" && (
        <>
          <div className="admin-stat-row">
            {[
              { label: "Total Revenue", val: "₹2.84L", change: "+18.4% this month", color: "var(--saffron)" },
              { label: "Active Listings", val: "6,240", change: "+342 new today", color: "var(--mint)" },
              { label: "Total Users", val: "2.41L", change: "+1,840 this week", color: "var(--sky)" },
              { label: "Ad Impressions", val: "1.26M", change: "+94K this week", color: "var(--purple)" },
            ].map((s, i) => (
              <div key={i} className="admin-stat-card" style={{ "--accent": s.color }}>
                <div className="admin-stat-num" style={{ color: s.color }}>{s.val}</div>
                <div className="admin-stat-label">{s.label}</div>
                <div className="admin-stat-change" style={{ color: "var(--mint)" }}>↑ {s.change}</div>
              </div>
            ))}
          </div>

          <div className="card" style={{ padding: 16, marginBottom: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
              <span style={{ fontSize: 14, fontWeight: 600 }}>Revenue — Last 7 Days</span>
              <span style={{ fontSize: 11, color: "var(--saffron)" }}>₹18,420 total</span>
            </div>
            <div className="bar-chart">
              {bars.map((h, i) => (
                <div key={i} className="bar" style={{ height: `${h}%`, background: barColors[i] + "99", border: `1px solid ${barColors[i]}55` }} />
              ))}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
              {["M","T","W","T","F","S","S"].map((d, i) => (
                <span key={i} style={{ flex: 1, textAlign: "center", fontSize: 10, color: "var(--text-muted)" }}>{d}</span>
              ))}
            </div>
          </div>

          <div className="section-header">
            <span className="section-title" style={{ fontSize: 16 }}>Recent Activity</span>
          </div>
          {[
            { icon: "💼", text: "New job posted by TechKota Solutions", time: "5 min ago", color: "var(--saffron)" },
            { icon: "🏠", text: "Room listing verified in Vigyan Nagar", time: "12 min ago", color: "var(--mint)" },
            { icon: "📰", text: "Breaking news published: Student protest", time: "28 min ago", color: "var(--coral)" },
            { icon: "💳", text: "Ad payment received: ₹4,999 from Allen", time: "1 hr ago", color: "var(--sky)" },
          ].map((a, i) => (
            <div key={i} style={{ display: "flex", gap: 12, padding: "12px 0", borderBottom: "1px solid var(--border)" }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: `${a.color}15`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>
                {a.icon}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, color: "var(--text-primary)", fontWeight: 500 }}>{a.text}</div>
                <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>{a.time}</div>
              </div>
            </div>
          ))}
        </>
      )}

      {activeTab === "active ads" && (
        <>
          {ADS_DATA.map((ad, i) => (
            <div key={ad.id} className="card ad-card" style={{ animationDelay: `${i * 0.07}s` }}>
              <div className="ad-header">
                <div>
                  <div className="ad-business">{ad.business}</div>
                  <div className="ad-type">{ad.type} · {ad.module}</div>
                </div>
                <span className={ad.status === "Active" ? "status-active" : "status-expiring"}>{ad.status}</span>
              </div>
              <div className="ad-metrics">
                <div className="ad-metric">
                  <span className="ad-metric-val" style={{ color: "var(--saffron)" }}>{ad.spend}</span>
                  <span className="ad-metric-label">Spend</span>
                </div>
                <div className="ad-metric">
                  <span className="ad-metric-val">{ad.impressions}</span>
                  <span className="ad-metric-label">Impressions</span>
                </div>
                <div className="ad-metric">
                  <span className="ad-metric-val" style={{ color: "var(--mint)" }}>{ad.clicks}</span>
                  <span className="ad-metric-label">Clicks</span>
                </div>
                <div className="ad-metric">
                  <span className="ad-metric-val">{ad.expires}</span>
                  <span className="ad-metric-label">Expires</span>
                </div>
              </div>
            </div>
          ))}
        </>
      )}

      {activeTab === "post ad" && (
        <>
          <div className="post-ad-banner">
            <div className="post-ad-title">Grow Your Business in Kota</div>
            <div className="post-ad-sub">Reach 2.4 lakh local users. Banner ads, sponsored listings, and featured placements available from just ₹499/week.</div>
            <button className="post-ad-btn">🚀 Start Advertising</button>
          </div>
          <div className="section-header">
            <span className="section-title" style={{ fontSize: 16 }}>Ad Packages</span>
          </div>
          {[
            { name: "Starter Banner", price: "₹499/week", reach: "10K–25K impressions", icon: "📸", color: "var(--sky)" },
            { name: "Home Carousel Spot", price: "₹1,499/week", reach: "40K–80K impressions", icon: "🎠", color: "var(--saffron)" },
            { name: "Featured Listing", price: "₹999/month", reach: "20K–50K impressions", icon: "⭐", color: "var(--purple)" },
            { name: "Full-Page Sponsorship", price: "₹4,999/week", reach: "1L+ impressions", icon: "👑", color: "var(--coral)" },
          ].map((pkg, i) => (
            <div key={i} className="card" style={{ padding: 14, marginBottom: 10, display: "flex", gap: 12, alignItems: "center" }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: `${pkg.color}15`, border: `1px solid ${pkg.color}30`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>
                {pkg.icon}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>{pkg.name}</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>{pkg.reach}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: pkg.color }}>{pkg.price}</div>
                <div style={{ fontSize: 10, color: "var(--saffron)", marginTop: 4, cursor: "pointer" }}>Select →</div>
              </div>
            </div>
          ))}
        </>
      )}
    </div>
  );
}

// ─── MAIN APP ────────────────────────────────────────────────
export default function KotaConnectApp() {
  const [activePage, setActivePage] = useState("home");
  const [showBreaking, setShowBreaking] = useState(true);

  const pages = {
    home: <HomePage navigate={setActivePage} />,
    news: <NewsPage />,
    jobs: <JobsPage />,
    rooms: <RoomsPage />,
    property: <PropertyPage />,
    bus: <BusPage />,
    ads: <AdsPage />,
  };

  const navItems = [
    { id: "home", icon: "🏠", label: "Home" },
    { id: "news", icon: "📰", label: "News" },
    { id: null, icon: null, label: null, fab: true },
    { id: "bus", icon: "🚌", label: "Bus" },
    { id: "ads", icon: "📣", label: "Ads" },
  ];

  useEffect(() => {
    const timer = setTimeout(() => setShowBreaking(false), 6000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="app-shell">
        {/* Header */}
        <div className="header">
          <div className="header-inner">
            <div className="logo-mark" onClick={() => setActivePage("home")} style={{ cursor: "pointer" }}>
              <div className="logo-icon">🌐</div>
              <div>
                <div className="logo-text">KotaConnect</div>
                <div className="logo-sub">Local Super App</div>
              </div>
            </div>
            <div className="header-actions">
              <div className="icon-btn notif-dot" onClick={() => {}}>🔔</div>
              <div className="icon-btn" onClick={() => {}}>📍</div>
              <div className="avatar" onClick={() => {}}>R</div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="scroll-area">
          {pages[activePage] || pages.home}
        </div>

        {/* Bottom Nav */}
        <div className="bottom-nav">
          {navItems.map((item, i) => {
            if (item.fab) return (
              <div key="fab" className="nav-item center-fab">
                <div className="fab-btn" onClick={() => {}}>+</div>
              </div>
            );
            return (
              <div key={item.id} className={`nav-item ${activePage === item.id ? "active" : ""}`} onClick={() => setActivePage(item.id)}>
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </div>
            );
          })}
        </div>

        {/* More nav items as swipeable overflow row */}
        <div style={{ position: "fixed", bottom: 82, left: "50%", transform: "translateX(-50%)", width: 430, maxWidth: "100%", display: "flex", justifyContent: "center", gap: 8, padding: "0 20px", zIndex: 150 }}>
          {[
            { id: "jobs", label: "Jobs", icon: "💼" },
            { id: "rooms", label: "Rooms", icon: "🏠" },
            { id: "property", label: "Property", icon: "🏡" },
          ].map(item => (
            <div key={item.id}
              onClick={() => setActivePage(item.id)}
              style={{
                background: activePage === item.id ? "rgba(245,166,35,0.15)" : "rgba(10,15,30,0.92)",
                backdropFilter: "blur(12px)",
                border: `1px solid ${activePage === item.id ? "rgba(245,166,35,0.3)" : "rgba(255,255,255,0.07)"}`,
                borderRadius: 20,
                padding: "6px 14px",
                fontSize: 11,
                fontWeight: 600,
                color: activePage === item.id ? "var(--saffron)" : "var(--text-muted)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 5,
                transition: "all 0.2s",
              }}>
              {item.icon} {item.label}
            </div>
          ))}
        </div>

        {/* Breaking News Toast */}
        {showBreaking && (
          <div className="float-badge" onClick={() => { setActivePage("news"); setShowBreaking(false); }}>
            🔴 Breaking News — Tap to read
          </div>
        )}
      </div>
    </>
  );
}
