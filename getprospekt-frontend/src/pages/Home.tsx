import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";

import marketingLeadersImg from "../assets/images/marketing-leaders.jpg";

// ========================================================
// DATA STRUCTURES (EXACT COPY FROM GETPROSPEKT.CO)
// ========================================================
interface SolutionCardItem {
  id: string;
  num: string;
  heading: string;
  badge: string;
  copy: string;
  to: string;
  statHighlight: string;
  icon: ReactNode;
}

const solutionsList: SolutionCardItem[] = [
  {
    id: "hvd",
    num: "01",
    heading: "Human-Verified Data",
    badge: "ACCURACY & RECENCY",
    copy: "Prospect data manually reviewed and verified for accuracy, completeness and recency.",
    to: "/article/human-verified-data",
    statHighlight: "100% Direct Verification",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <polyline points="16 11 18 13 22 9" />
      </svg>
    ),
  },
  {
    id: "mql",
    num: "02",
    heading: "MQL Generation",
    badge: "QUALIFIED ENGAGEMENT",
    copy: "Marketing-qualified leads generated and qualified against your agreed criteria.",
    to: "/article/mql-generation",
    statHighlight: "Target ICP Engagement",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
  },
  {
    id: "sql",
    num: "03",
    heading: "SQL Generation",
    badge: "SALES-READINESS",
    copy: "Sales-qualified leads that meet your agreed fit, need and sales-readiness criteria.",
    to: "/article/sql-generation",
    statHighlight: "Commercial Purchase Fit",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
  {
    id: "bant",
    num: "04",
    heading: "BANT-Qualified Leads",
    badge: "BUDGET • AUTHORITY • NEED • TIMING",
    copy: "Leads qualified against Budget, Authority, Need and Timing.",
    to: "/article/bant-qualified-leads",
    statHighlight: "Strict 4-Pillar Attestation",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
  },
  {
    id: "apt",
    num: "05",
    heading: "Appointment Generation",
    badge: "CONFIRMED MEETINGS",
    copy: "Confirmed meetings with your agreed target personas.",
    to: "/article/appointment-generation",
    statHighlight: "Direct Calendar Booking",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    id: "web",
    num: "06",
    heading: "Webinar Campaigns",
    badge: "EXECUTIVE AUDIENCE",
    copy: "Qualified registrations for your webinar from prospects matching your defined audience.",
    to: "/article/webinar-campaigns",
    statHighlight: "Verified Attendee Turnout",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
];

const trustStats = [
  {
    value: "100%",
    label: "Human-Verified Data",
    sub: "Manually checked accuracy & recency",
  },
  {
    value: "6",
    label: "Standalone Solutions",
    sub: "Buy only what your pipeline needs",
  },
  {
    value: "Director+",
    label: "Decision-Maker Focus",
    sub: "VP Marketing, CMOs, CIOs & CROs",
  },
  {
    value: "Zero",
    label: "Mandatory Bundling",
    sub: "Independent scope per campaign",
  },
];

const industriesList = [
  {
    name: "B2B Technology & SaaS",
    personas: "CIOs, CTOs, VPs of Product & Engineering",
    desc: "Precision pipeline for enterprise software, workflow automation, and SaaS platforms scaling across North America and EMEA.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
  },
  {
    name: "Cybersecurity & Risk",
    personas: "CISOs, Heads of InfoSec & SOC Leaders",
    desc: "Direct access to security architecture buyers evaluating zero-trust, endpoint containment, and threat intelligence.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    name: "Cloud & Infrastructure",
    personas: "Cloud Architects, DevOps & IT Directors",
    desc: "Qualified technical buyers across hybrid cloud, enterprise networking, data platforms, and AI readiness initiatives.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
      </svg>
    ),
  },
  {
    name: "Financial Services & Fintech",
    personas: "CROs, Compliance Heads & Payments VPs",
    desc: "Compliant, decision-maker engagement targeting digital banking, risk analytics, lending, and capital markets.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
  {
    name: "Healthcare & Life Sciences",
    personas: "CMIOs, Clinical IT & Ops Executives",
    desc: "Targeted outreach for healthtech, hospital systems, and regulated life-sciences technology procurement teams.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
  },
  {
    name: "Manufacturing & Industrial",
    personas: "COOs, Supply Chain & ERP Directors",
    desc: "Verified executive conversations across global manufacturing, logistics, industrial automation, and procurement.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
  },
];

const featuredResults = [
  {
    tag: "WEBINAR CAMPAIGNS",
    metric: "192 Registrations",
    subMetric: "1,500+ Decision-Makers Engaged",
    title: "Targeted Outreach for an AI & Business-Process Webinar",
    summary:
      "Identified and engaged 1,500+ managerial and senior US technology professionals across 500+ employee enterprises, delivering 192 targeted registrations against exact audience rules.",
    to: "/case-studies",
  },
  {
    tag: "BANT-QUALIFIED LEADS",
    metric: "125 BANT Leads",
    subMetric: "Delivered in 3-Month Campaign",
    title: "Targeted BANT Pipeline for an Enterprise Automation Platform",
    summary:
      "Executed multi-touch tele-calling across CIOs, CTOs, CMOs, and IT Directors in 250+ employee US enterprises — verifying Budget, Authority, Need, and Timing prior to handoff.",
    to: "/case-studies",
  },
];

const processSteps = [
  {
    num: "01",
    name: "Define",
    title: "Define Target Standards",
    desc: "We align on your target market, ideal buyer profile, selected solution and qualification criteria before any outreach begins.",
  },
  {
    num: "02",
    name: "Identify",
    title: "Identify & Research",
    desc: "Our research specialists pinpoint and cross-reference verified decision-makers across target accounts who match your defined parameters.",
  },
  {
    num: "03",
    name: "Engage",
    title: "Multi-Touch Engagement",
    desc: "We conduct personalized outreach across verified channels to connect directly with relevant prospects.",
  },
  {
    num: "04",
    name: "Qualify",
    title: "Conduct Qualification",
    desc: "Our team conducts in-depth qualification conversations against your specific agreed fit, need, BANT, or meeting criteria.",
  },
  {
    num: "05",
    name: "Deliver",
    title: "Deliver Verified Leads",
    desc: "We deliver leads that strictly meet your agreed standard directly into your pipeline. Your team takes the next step.",
  },
];

const howWeWorkSteps = [
  {
    phase: "Phase 01",
    subheading: "Discovery",
    copy: "We align on your target market, ideal buyer profile, selected solution and qualification criteria. That gives our team the definition we need to execute.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
  },
  {
    phase: "Phase 02",
    subheading: "Execution",
    copy: "We identify, research, engage and qualify prospects against your agreed criteria, then deliver the leads that meet that standard. Your team takes the next step.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
  {
    phase: "Phase 03",
    subheading: "Optimization",
    copy: "We learn from feedback on lead quality and fit, then adjust targeting, qualification or outreach where appropriate.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20v-6M6 20V10M18 20V4" />
      </svg>
    ),
  },
];

function Home() {
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <>
      <div id="top" className="gp-page-root">
        {/* =========================================================
            SUBTLE ARCHITECTURAL GRID LAYER
            ========================================================= */}
        <div className="gp-bg-animation-container" aria-hidden="true">
          <div className="gp-bg-grid-pattern" />
        </div>

        {/* =========================================================
            SECTION 1: HERO (INTERACTIVE & VISUAL)
            ========================================================= */}
        <section className="gp-hero-section">
          <div className="gp-hero-glow-layer" aria-hidden="true" />
          <div className="gp-container gp-hero-grid">
            <div className="gp-hero-content">
              <h1 className="gp-hero-title">
                Better pipeline starts with{" "}
                <span className="gp-text-gradient">better decisions.</span>
              </h1>

              <p className="gp-hero-desc">
                GETprospeKt combines intelligent targeting with human-led engagement to power qualified pipeline generation — delivering verified decision-makers calibrated to the exact qualification standards your business requires.
              </p>

              <div className="gp-hero-actions">
                <Link to="/contact" className="gp-btn-primary">
                  <span>Let&apos;s Build Your Pipeline</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </Link>

                <a href="#solutions" className="gp-btn-secondary">
                  <span>Explore Our Solutions</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </a>
              </div>

              <div className="gp-hero-trust-row">
                <div className="gp-trust-item">
                  <strong>100%</strong>
                  <span>Human-Verified</span>
                </div>
                <div className="gp-trust-separator" />
                <div className="gp-trust-item">
                  <strong>6</strong>
                  <span>Standalone Solutions</span>
                </div>
                <div className="gp-trust-separator" />
                <div className="gp-trust-item">
                  <strong>Zero</strong>
                  <span>Mandatory Bundling</span>
                </div>
              </div>
            </div>

            {/* Modern Pipeline Intelligence Dashboard Visual */}
            <div className="gp-hero-visual-card">
              <div className="gp-visual-header">
                <div className="gp-visual-dots">
                  <span className="dot red" />
                  <span className="dot yellow" />
                  <span className="dot green" />
                </div>
                <span className="gp-visual-label">GETprospeKt Qualification Engine</span>
                <span className="gp-visual-live-pill">
                  <span className="gp-live-dot" />
                  ACTIVE
                </span>
              </div>

              <div className="gp-intel-dashboard">
                {/* Module 1: Audience Targeting */}
                <div className="intel-module">
                  <div className="intel-module-head">
                    <span className="intel-tag">01 • AUDIENCE TARGETING</span>
                    <span className="intel-stat text-cyan">98.4% ICP Match</span>
                  </div>
                  <div className="intel-bars">
                    <div className="intel-bar-row">
                      <span>Enterprise Accounts</span>
                      <div className="intel-track">
                        <div className="intel-fill cyan-fill" style={{ width: "92%" }} />
                      </div>
                    </div>
                    <div className="intel-bar-row">
                      <span>Buying Committee</span>
                      <div className="intel-track">
                        <div className="intel-fill teal-fill" style={{ width: "86%" }} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Module 2: Lead Qualification */}
                <div className="intel-module">
                  <div className="intel-module-head">
                    <span className="intel-tag">02 • LEAD QUALIFICATION</span>
                    <span className="intel-stat text-teal">Custom Criteria</span>
                  </div>
                  <div className="intel-funnel-steps">
                    <div className="funnel-chip">
                      <small>Stage 1</small>
                      <strong>Targeted</strong>
                    </div>
                    <span className="funnel-arrow">→</span>
                    <div className="funnel-chip">
                      <small>Stage 2</small>
                      <strong>Verified</strong>
                    </div>
                    <span className="funnel-arrow">→</span>
                    <div className="funnel-chip active">
                      <small>Stage 3</small>
                      <strong>Sales-Ready</strong>
                    </div>
                  </div>
                </div>

                {/* Module 3: Verified Decision-Makers */}
                <div className="intel-module">
                  <div className="intel-module-head">
                    <span className="intel-tag">03 • VERIFIED DECISION-MAKERS</span>
                    <span className="intel-stat text-teal">Director+</span>
                  </div>
                  <div className="intel-persona-list">
                    <div className="persona-row">
                      <span className="persona-check" aria-hidden="true">✓</span>
                      <span className="persona-role">VP Demand Generation</span>
                      <span className="persona-badge">Verified</span>
                    </div>
                    <div className="persona-row">
                      <span className="persona-check" aria-hidden="true">✓</span>
                      <span className="persona-role">Chief Marketing Officer</span>
                      <span className="persona-badge">Verified</span>
                    </div>
                  </div>
                </div>

                {/* Module 4: Sales Engagement */}
                <div className="intel-module">
                  <div className="intel-module-head">
                    <span className="intel-tag">04 • SALES ENGAGEMENT</span>
                    <span className="intel-stat text-cyan">Human-Led</span>
                  </div>
                  <div className="intel-chart-row">
                    <div className="intel-spark-bars" aria-hidden="true">
                      <span className="spark-bar b1" />
                      <span className="spark-bar b2" />
                      <span className="spark-bar b3" />
                      <span className="spark-bar b4" />
                      <span className="spark-bar b5" />
                      <span className="spark-bar b6" />
                    </div>
                    <div className="intel-engage-meta">
                      <strong>Multi-Touch Outreach</strong>
                      <span>Direct executive conversations</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="gp-visual-footer-metrics">
                <div className="visual-metric">
                  <span className="label">Targeting</span>
                  <span className="value text-cyan">ICP-Calibrated</span>
                </div>
                <div className="visual-metric">
                  <span className="label">Decision-Makers</span>
                  <span className="value">100% Human-Verified</span>
                </div>
                <div className="visual-metric">
                  <span className="label">Pipeline Output</span>
                  <span className="value text-green">Sales-Ready Leads</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 2: TRUST INDICATORS & KEY STATISTICS (LIGHT BACKGROUND)
            ========================================================= */}
        <section className="gp-leaders-section">
          <div className="gp-container">
            <div className="gp-trust-stats-grid">
              {trustStats.map((stat) => (
                <div key={stat.label} className="gp-trust-stat-card">
                  <strong className="gp-stat-num">{stat.value}</strong>
                  <span className="gp-stat-label">{stat.label}</span>
                  <small className="gp-stat-sub">{stat.sub}</small>
                </div>
              ))}
            </div>

            <div className="gp-leaders-card">
              <div className="gp-leaders-media">
                <img
                  src={marketingLeadersImg}
                  alt="Enterprise Marketing Executive"
                  className="gp-leaders-image"
                  loading="lazy"
                  decoding="async"
                />
                <div className="gp-media-glass-pill">
                  <span className="pill-dot" />
                  <span>Serving High-Growth B2B Enterprises Globally</span>
                </div>
              </div>

              <div className="gp-leaders-content">
                <h2 className="gp-section-title">Built for Marketing Leaders</h2>
                <p className="gp-section-copy">
                  GETprospeKt works with Director-level and above marketing, growth, and demand generation leaders at B2B companies who need reliable, qualified lead generation.
                </p>

                <div className="gp-leaders-pillars">
                  <div className="pillar-item">
                    <svg
                      className="pillar-check"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <circle
                        cx="12"
                        cy="12"
                        r="10.5"
                        fill="rgba(18, 188, 235, 0.16)"
                        stroke="#0E8DB5"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M7 12L10.5 15.5L17 8.5"
                        stroke="#102C50"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <div className="pillar-text">
                      <strong>Director-Level &amp; Above Focus</strong>
                      <span>Tailored for VP Marketing, CMOs &amp; Demand Gen Heads</span>
                    </div>
                  </div>

                  <div className="pillar-item">
                    <svg
                      className="pillar-check"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <circle
                        cx="12"
                        cy="12"
                        r="10.5"
                        fill="rgba(18, 188, 235, 0.16)"
                        stroke="#0E8DB5"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M7 12L10.5 15.5L17 8.5"
                        stroke="#102C50"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <div className="pillar-text">
                      <strong>Custom-Aligned Criteria</strong>
                      <span>Never generic definitions — mapped to your sales motion</span>
                    </div>
                  </div>

                  <div className="pillar-item">
                    <svg
                      className="pillar-check"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <circle
                        cx="12"
                        cy="12"
                        r="10.5"
                        fill="rgba(18, 188, 235, 0.16)"
                        stroke="#0E8DB5"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M7 12L10.5 15.5L17 8.5"
                        stroke="#102C50"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <div className="pillar-text">
                      <strong>Predictable Pipeline Velocity</strong>
                      <span>Measurable output delivered directly to your reps</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 3: SOLUTIONS & SERVICES (WHITE BACKGROUND, BENTO GRID)
            ========================================================= */}
        <section id="solutions" className="gp-solutions-section">
          <div className="gp-container">
            <div className="gp-section-header text-center">
              <h2 className="gp-section-title">Six Standalone Lead-Generation Solutions</h2>
              <p className="gp-section-subhead">
                Every solution operates independently with transparent verification and dedicated qualification. Buy what your sales pipeline requires.
              </p>
            </div>

            <div className="gp-solutions-bento-grid">
              {solutionsList.map((sol, idx) => {
                const bentoClass =
                  idx === 0 || idx === 1
                    ? "bento-span-3"
                    : idx === 2
                      ? "bento-span-6 bento-full-row"
                      : "bento-span-2";

                return (
                  <Link
                    key={sol.heading}
                    to={sol.to}
                    className={`gp-solution-visual-card ${bentoClass} group`}
                  >
                    <div className="gp-card-body">
                      <div className="gp-bento-card-top">
                        <div className="gp-bento-icon-box" aria-hidden="true">
                          {sol.icon}
                        </div>
                        <span className="gp-card-badge">
                          {sol.num} • {sol.badge}
                        </span>
                      </div>

                      <div className="gp-bento-text-group">
                        <h3 className="gp-card-title">{sol.heading}</h3>
                        <p className="gp-card-desc">{sol.copy}</p>
                      </div>

                      <div className="gp-card-footer">
                        <span className="gp-card-stat-chip">{sol.statHighlight}</span>
                        <span className="gp-card-link-text">
                          Explore Solution
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="gp-hover-arrow"
                          >
                            <line x1="5" y1="12" x2="19" y2="12" />
                            <polyline points="12 5 19 12 12 19" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

            <div className="gp-solutions-compare-cta">
              <Link to="/solutions" className="gp-solutions-compare-link">
                Compare All 6 Solutions &amp; Qualification Scope →
              </Link>
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 4: OUR METHODOLOGY (DARK NAVY WITH VISUAL PROCESS FLOW)
            ========================================================= */}
        <section className="gp-methodology-section">
          <div className="gp-container">
            <div className="gp-section-header text-center">
              <span className="gp-methodology-eyebrow">OUR METHODOLOGY</span>
              <h2 className="gp-section-title">Why Better Lead Generation Starts Before Outreach</h2>
              <p className="gp-section-subhead">
                Select any stage in our 5-step process flow to see how pre-outreach alignment drives lead quality and eliminates wasted sales bandwidth.
              </p>
            </div>

            {/* Interactive Visual Process Flow */}
            <div className="gp-interactive-steps-container">
              <div className="gp-steps-bar">
                {processSteps.map((step, idx) => {
                  const isActive = activeStep === idx;
                  return (
                    <button
                      key={step.name}
                      type="button"
                      className={`gp-step-pill-btn ${isActive ? "active" : ""}`}
                      onClick={() => setActiveStep(idx)}
                    >
                      <span className="step-num">{step.num}</span>
                      <span className="step-name">{step.name}</span>
                      {isActive && <span className="active-indicator" />}
                    </button>
                  );
                })}
              </div>

              <div className="gp-active-step-panel">
                <div className="step-panel-left">
                  <span className="panel-step-badge">STEP {processSteps[activeStep].num} OF 05</span>
                  <h3 className="panel-step-title">{processSteps[activeStep].title}</h3>
                  <p className="panel-step-desc">{processSteps[activeStep].desc}</p>
                </div>

                <div className="step-panel-right">
                  <div className="step-visual-box">
                    <div className="step-icon-glow">
                      {activeStep === 0 && (
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#12BCEB" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="step-pro-svg">
                          <circle cx="12" cy="12" r="10" stroke="rgba(18, 188, 235, 0.35)" />
                          <circle cx="12" cy="12" r="6" stroke="#12BCEB" strokeWidth="2" />
                          <circle cx="12" cy="12" r="2" fill="#18C5A5" />
                          <line x1="12" y1="2" x2="12" y2="4" stroke="#12BCEB" strokeWidth="2.2" />
                          <line x1="12" y1="20" x2="12" y2="22" stroke="#12BCEB" strokeWidth="2.2" />
                          <line x1="2" y1="12" x2="4" y2="12" stroke="#12BCEB" strokeWidth="2.2" />
                          <line x1="20" y1="12" x2="22" y2="12" stroke="#12BCEB" strokeWidth="2.2" />
                        </svg>
                      )}
                      {activeStep === 1 && (
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#12BCEB" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="step-pro-svg">
                          <circle cx="11" cy="11" r="8" stroke="#12BCEB" strokeWidth="2" />
                          <line x1="21" y1="21" x2="16.65" y2="16.65" stroke="#12BCEB" strokeWidth="2.2" />
                          <circle cx="11" cy="11" r="3" stroke="rgba(24, 197, 165, 0.6)" />
                          <path d="M11 6a5 5 0 0 1 5 5" stroke="#18C5A5" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                      )}
                      {activeStep === 2 && (
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#12BCEB" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="step-pro-svg">
                          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" stroke="#12BCEB" strokeWidth="2" fill="rgba(18, 188, 235, 0.12)" />
                          <circle cx="8" cy="12" r="1.5" fill="#18C5A5" />
                          <circle cx="12" cy="12" r="1.5" fill="#18C5A5" />
                          <circle cx="16" cy="12" r="1.5" fill="#18C5A5" />
                        </svg>
                      )}
                      {activeStep === 3 && (
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#12BCEB" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="step-pro-svg">
                          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="#12BCEB" strokeWidth="2" fill="rgba(18, 188, 235, 0.14)" />
                          <polyline points="9 12 11 14 15 10" stroke="#18C5A5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                      {activeStep === 4 && (
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#12BCEB" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="step-pro-svg">
                          <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" stroke="#12BCEB" strokeWidth="1.8" />
                          <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" stroke="#12BCEB" strokeWidth="2" fill="rgba(24, 197, 165, 0.14)" />
                          <circle cx="15.5" cy="8.5" r="1.5" fill="#18C5A5" />
                          <path d="M9 12l2 2" stroke="#18C5A5" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                      )}
                    </div>
                    <span className="step-status-chip">
                      <span className="chip-pulse-dot" />
                      Stage {processSteps[activeStep].num} Active
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 3-Phase Execution Cadence */}
            <div className="gp-how-cards-grid">
              {howWeWorkSteps.map((step) => (
                <div key={step.subheading} className="gp-how-work-card">
                  <div className="how-work-top">
                    <span className="how-work-phase">{step.phase}</span>
                    <div className="how-work-icon">{step.icon}</div>
                  </div>
                  <h3 className="how-work-title">{step.subheading}</h3>
                  <p className="how-work-desc">{step.copy}</p>
                </div>
              ))}
            </div>

            <div className="gp-foundational-quote-card">
              <p className="quote-text">
                The quality of a lead is determined before the first message is sent. Before outreach begins, we align on who you want to reach and what qualifies as a lead for your business. We then identify, engage and qualify prospects against those criteria before delivering them to your team. <strong>You define what qualified means. We execute against it.</strong>
              </p>
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 5: INDUSTRIES WE SERVE (LIGHT BACKGROUND)
            ========================================================= */}
        <section className="gp-industries-section">
          <div className="gp-container">
            <div className="gp-section-header text-center">
              <h2 className="gp-section-title">Industries We Serve</h2>
              <p className="gp-section-subhead">
                Specialized B2B audience research and executive outreach calibrated for complex buying committees across six enterprise sectors.
              </p>
            </div>

            <div className="gp-industries-grid">
              {industriesList.map((ind) => (
                <div key={ind.name} className="gp-industry-card">
                  <div className="industry-icon-wrap">{ind.icon}</div>
                  <h3 className="industry-title">{ind.name}</h3>
                  <span className="industry-personas">{ind.personas}</span>
                  <p className="industry-desc">{ind.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 6: CASE STUDIES & PERFORMANCE RESULTS (WHITE BACKGROUND)
            ========================================================= */}
        <section className="gp-results-section">
          <div className="gp-container">
            <div className="gp-section-header text-center">
              <h2 className="gp-section-title">Proven Pipeline &amp; Performance Results</h2>
              <p className="gp-section-subhead">
                Real-world execution across US and global enterprise campaigns — delivering verified decision-makers matched strictly to client specifications.
              </p>
            </div>

            <div className="gp-results-grid">
              {featuredResults.map((res) => (
                <article key={res.title} className="gp-result-card">
                  <div className="result-card-top">
                    <span className="result-tag">{res.tag}</span>
                    <span className="result-metric-badge">{res.metric}</span>
                  </div>
                  <span className="result-submetric">{res.subMetric}</span>
                  <h3 className="result-card-title">{res.title}</h3>
                  <p className="result-card-summary">{res.summary}</p>
                  <Link to={res.to} className="result-card-link">
                    Read Full Case Study →
                  </Link>
                </article>
              ))}
            </div>

            <div className="gp-results-footer-actions">
              <Link to="/case-studies" className="gp-btn-primary">
                <span>View All Case Studies</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
              <Link to="/faq" className="gp-results-faq-link">
                Have questions? Visit our FAQ &amp; Learning Center →
              </Link>
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 7: FINAL CTA SECTION (DARK NAVY WITH CYAN HIGHLIGHTS)
            ========================================================= */}
        <section className="gp-bottom-cta-section">
          <div className="gp-container">
            <div className="gp-bottom-cta-card">
              <div className="cta-glow-circle" aria-hidden="true" />
              <div className="cta-content-wrapper">
                <span className="gp-cta-pill">LET'S START CONVERSATIONS</span>
                <h2 className="gp-cta-title">Discuss Your Lead-Generation Needs</h2>
                <p className="gp-cta-desc">
                  Tell us what your marketing team needs. We'll discuss which of our six solutions fits your business and what success looks like for you.
                </p>

                <div className="gp-cta-btn-group">
                  <Link to="/contact" className="gp-btn-primary large">
                    <span>Let&apos;s Build Your Pipeline</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </Link>

                  <Link to="/solutions" className="gp-btn-secondary large">
                    <span>Explore Our Solutions</span>
                  </Link>
                </div>

                <div className="gp-cta-guarantees">
                  <span>✓ 100% Client-Defined Standards</span>
                  <span>•</span>
                  <span>✓ Independent Solution Sourcing</span>
                  <span>•</span>
                  <span>✓ Direct Rep Handoff</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <style>{`
        /* =========================================================
           GLOBAL DARK LUXURY STYLES FOR HOMEPAGE
           ========================================================= */
        .gp-page-root {
          min-height: 100vh;
          background: var(--gp-navy, #07172B);
          color: #FFFFFF;
          font-family: inherit;
          overflow-x: hidden;
          position: relative;
        }

        /* SUBTLE ARCHITECTURAL BACKGROUND GRID */
        .gp-bg-animation-container {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          overflow: hidden;
        }

        .gp-bg-grid-pattern {
          position: absolute;
          inset: 0;
          background-color: var(--gp-navy, #07172B);
          background-image: 
            radial-gradient(ellipse 85% 50% at 50% -10%, rgba(16, 44, 80, 0.4) 0%, transparent 65%),
            url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg stroke='%23CBD5E1' stroke-width='0.5' stroke-opacity='0.05'%3E%3Cpath d='M30 0v60M0 30h60'/%3E%3C/g%3E%3Ccircle cx='30' cy='30' r='1' fill='%2312BCEB' fill-opacity='0.18'/%3E%3C/g%3E%3C/svg%3E");
          background-size: 100% 100%, 60px 60px;
          background-position: center top, center center;
        }

        .gp-hero-section,
        .gp-leaders-section,
        .gp-solutions-section,
        .gp-methodology-section,
        .gp-industries-section,
        .gp-results-section,
        .gp-bottom-cta-section {
          position: relative;
          z-index: 1;
        }

        .gp-container {
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          padding: 64px 20px;
          box-sizing: border-box;
        }

        @media (min-width: 768px) {
          .gp-container {
            padding: 88px 32px;
          }
        }

        /* TYPOGRAPHY & BADGES */
        .gp-tag-pill {
          display: inline-block;
          font-size: 11.5px;
          font-weight: 800;
          letter-spacing: 1.2px;
          color: #12BCEB;
          background: rgba(18, 188, 235, 0.12);
          border: 1px solid rgba(18, 188, 235, 0.35);
          border-radius: 20px;
          padding: 5px 14px;
          margin-bottom: 14px;
          text-transform: uppercase;
        }

        .text-center {
          text-align: center !important;
        }

        .gp-section-header {
          text-align: center;
          max-width: 860px;
          margin-left: auto;
          margin-right: auto;
          margin-bottom: 40px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .gp-page-root p {
          hyphens: none;
          -webkit-hyphens: none;
          word-break: normal;
          overflow-wrap: break-word;
          line-height: 1.68;
        }

        .gp-section-title {
          font-family: var(--font-display);
          font-size: clamp(28px, 4vw, 42px);
          font-weight: 800;
          line-height: 1.2;
          letter-spacing: -0.025em;
          color: #FFFFFF;
          margin: 0 auto;
          text-align: center !important;
          text-align-last: center !important;
          width: 100%;
        }

        .gp-section-subhead {
          font-size: clamp(16px, 2.2vw, 18px);
          line-height: 1.65;
          color: #CBD5E1;
          max-width: 68ch;
          margin: 14px auto 0;
          text-align: center !important;
          text-align-last: center !important;
          width: 100%;
        }

        .gp-why-header {
          text-align: center;
          max-width: 860px;
          margin-left: auto;
          margin-right: auto;
          margin-bottom: 40px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .gp-why-header .gp-section-title {
          text-align: center !important;
          text-align-last: center !important;
          width: 100%;
        }

        .gp-why-tagline {
          font-size: clamp(19px, 2.5vw, 22px);
          font-weight: 700;
          color: #FFFFFF;
          margin: 14px auto 0;
          text-align: center !important;
          text-align-last: center !important;
          text-justify: auto !important;
          width: 100%;
        }

        .gp-section-copy {
          font-size: clamp(16px, 2.2vw, 18px);
          line-height: 1.65;
          color: #CBD5E1;
          margin: 16px 0 0;
        }

        .gp-text-gradient {
          background: linear-gradient(135deg, #12BCEB 0%, #18C5A5 60%, #FFFFFF 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        /* BUTTONS */
        .gp-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: linear-gradient(135deg, #12BCEB 0%, #18C5A5 100%);
          color: #07172B;
          padding: 14px 28px;
          border-radius: 9px;
          font-size: 15.5px;
          font-weight: 800;
          text-decoration: none;
          box-shadow: 0 4px 18px rgba(18, 188, 235, 0.32), 0 0 12px rgba(24, 197, 165, 0.22);
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
          border: 1px solid rgba(18, 188, 235, 0.5);
          cursor: pointer;
        }

        .gp-btn-primary:hover {
          background: linear-gradient(135deg, #25C9F5 0%, #24D6B5 100%);
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(18, 188, 235, 0.45), 0 0 20px rgba(24, 197, 165, 0.32);
          color: #07172B;
          text-decoration: none;
        }

        .gp-btn-primary.large {
          padding: 16px 34px;
          font-size: 16.5px;
        }

        .gp-btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(16, 44, 80, 0.85);
          color: #FFFFFF;
          padding: 14px 24px;
          border-radius: 9px;
          font-size: 15px;
          font-weight: 600;
          text-decoration: none;
          border: 1px solid rgba(18, 188, 235, 0.3);
          transition: all 0.2s ease;
        }

        .gp-btn-secondary:hover {
          background: #102C50;
          border-color: #12BCEB;
          color: #12BCEB;
          transform: translateY(-1px);
        }

        .gp-btn-secondary.large {
          padding: 16px 30px;
          font-size: 16px;
        }

        /* =========================================================
           SECTION 1: HERO
           ========================================================= */
        .gp-hero-section {
          position: relative;
          padding: 30px 0 20px;
          border-bottom: 1px solid rgba(18, 188, 235, 0.14);
        }

        .gp-hero-glow-layer {
          position: absolute;
          top: -120px;
          left: 50%;
          transform: translateX(-50%);
          width: 900px;
          height: 480px;
          background: radial-gradient(circle, rgba(16, 44, 80, 0.45) 0%, rgba(18, 188, 235, 0.12) 45%, transparent 70%);
          filter: blur(60px);
          pointer-events: none;
        }

        .gp-hero-grid {
          display: grid;
          gap: 48px;
          grid-template-columns: 1fr;
          align-items: center;
        }

        @media (min-width: 1024px) {
          .gp-hero-grid {
            grid-template-columns: 1fr 1.08fr;
            gap: 48px;
          }
        }

        .gp-eyebrow-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(16, 44, 80, 0.85);
          border: 1px solid rgba(18, 188, 235, 0.4);
          border-radius: 20px;
          padding: 6px 14px;
          font-size: 11.5px;
          font-weight: 800;
          letter-spacing: 1.4px;
          color: #12BCEB;
          margin-bottom: 20px;
        }

        .gp-eyebrow-dot {
          width: 8px;
          height: 8px;
          background: #18C5A5;
          border-radius: 50%;
          box-shadow: 0 0 10px #18C5A5;
          animation: pulseGlow 2s infinite ease-in-out;
        }

        @keyframes pulseGlow {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.3); opacity: 0.6; }
        }

        .gp-hero-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
        }

        .gp-hero-title {
          font-family: var(--font-display);
          font-size: clamp(34px, 4.8vw, 56px);
          font-weight: 800;
          line-height: 1.14;
          letter-spacing: -0.03em;
          margin: 0;
          color: #FFFFFF;
          text-align: left;
        }

        .gp-hero-desc {
          margin: 22px 0 0;
          font-size: clamp(16.5px, 2.2vw, 19px);
          line-height: 1.68;
          color: #CBD5E1;
          max-width: 60ch;
          text-align: left !important;
        }

        .gp-hero-actions {
          margin-top: 34px;
          display: flex;
          flex-wrap: wrap;
          justify-content: flex-start;
          gap: 14px;
        }

        .gp-hero-trust-row {
          margin-top: 36px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: flex-start;
          gap: 16px 24px;
          padding-top: 24px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          width: 100%;
        }

        @media (max-width: 480px) {
          .gp-hero-actions .gp-btn-primary,
          .gp-hero-actions .gp-btn-secondary,
          .gp-cta-btn-group .gp-btn-primary,
          .gp-cta-btn-group .gp-btn-secondary {
            width: 100%;
            justify-content: center;
          }

          .gp-trust-separator {
            display: none;
          }
        }

        .gp-trust-item {
          display: flex;
          flex-direction: column;
        }

        .gp-trust-item strong {
          font-size: 21px;
          font-weight: 800;
          color: #12BCEB;
          line-height: 1.1;
        }

        .gp-trust-item span {
          font-size: 12px;
          color: #94A3B8;
          margin-top: 4px;
        }

        .gp-trust-separator {
          width: 1px;
          height: 32px;
          background: rgba(255, 255, 255, 0.12);
        }

        /* HERO VISUAL CARD */
        .gp-hero-visual-card {
          background: #102C50;
          border: 1px solid rgba(18, 188, 235, 0.35);
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 16px 44px rgba(0, 0, 0, 0.55), 0 0 30px rgba(18, 188, 235, 0.14);
          transition: transform 0.3s ease;
        }

        .gp-hero-visual-card:hover {
          transform: translateY(-3px);
        }

        .gp-visual-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 18px;
          background: #07172B;
          border-bottom: 1px solid rgba(18, 188, 235, 0.14);
        }

        .gp-visual-dots {
          display: flex;
          gap: 6px;
        }

        .gp-visual-dots .dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
        }

        .gp-visual-dots .dot.red { background: #EF4444; }
        .gp-visual-dots .dot.yellow { background: #F59E0B; }
        .gp-visual-dots .dot.green { background: #10B981; }

        .gp-visual-label {
          font-size: 12px;
          font-weight: 600;
          color: #94A3B8;
          letter-spacing: 0.3px;
        }

        .gp-visual-live-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 10.5px;
          font-weight: 800;
          letter-spacing: 0.8px;
          color: #18C5A5;
          background: rgba(24, 197, 165, 0.14);
          border: 1px solid rgba(24, 197, 165, 0.35);
          border-radius: 20px;
          padding: 3px 10px;
        }

        .gp-live-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #18C5A5;
          box-shadow: 0 0 8px #18C5A5;
          animation: pulseGlow 2s infinite ease-in-out;
        }

        .gp-intel-dashboard {
          padding: 16px;
          display: grid;
          grid-template-columns: 1fr;
          gap: 12px;
          background: linear-gradient(180deg, rgba(16, 44, 80, 0.72) 0%, rgba(7, 23, 43, 0.92) 100%);
        }

        @media (min-width: 560px) {
          .gp-intel-dashboard {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        .intel-module {
          background: rgba(7, 23, 43, 0.78);
          border: 1px solid rgba(18, 188, 235, 0.22);
          border-radius: 12px;
          padding: 14px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 10px;
          transition: border-color 0.25s ease, transform 0.25s ease;
        }

        .intel-module:hover {
          border-color: rgba(18, 188, 235, 0.55);
          transform: translateY(-2px);
        }

        .intel-module-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }

        .intel-tag {
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.7px;
          color: #94A3B8;
        }

        .intel-stat {
          font-size: 11px;
          font-weight: 700;
          white-space: nowrap;
        }

        .intel-stat.text-cyan { color: #12BCEB; }
        .intel-stat.text-teal { color: #18C5A5; }

        .intel-bars {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .intel-bar-row {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .intel-bar-row span {
          font-size: 11.5px;
          font-weight: 600;
          color: #E2E8F0;
        }

        .intel-track {
          height: 6px;
          border-radius: 99px;
          background: rgba(255, 255, 255, 0.08);
          overflow: hidden;
        }

        .intel-fill {
          height: 100%;
          border-radius: 99px;
          animation: barGrow 1.1s ease-out;
        }

        .cyan-fill {
          background: linear-gradient(90deg, #12BCEB, #38BDF8);
        }

        .teal-fill {
          background: linear-gradient(90deg, #18C5A5, #12BCEB);
        }

        @keyframes barGrow {
          from { transform: scaleX(0); transform-origin: left; }
          to { transform: scaleX(1); transform-origin: left; }
        }

        .intel-funnel-steps {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 6px;
        }

        .funnel-chip {
          flex: 1;
          background: rgba(16, 44, 80, 0.65);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 8px;
          padding: 7px 6px;
          text-align: center;
        }

        .funnel-chip.active {
          background: rgba(24, 197, 165, 0.16);
          border-color: rgba(24, 197, 165, 0.5);
        }

        .funnel-chip small {
          display: block;
          font-size: 9.5px;
          color: #94A3B8;
        }

        .funnel-chip strong {
          display: block;
          font-size: 11px;
          color: #FFFFFF;
          margin-top: 2px;
        }

        .funnel-arrow {
          font-size: 12px;
          color: #12BCEB;
          font-weight: 700;
        }

        .intel-persona-list {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .persona-row {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(16, 44, 80, 0.45);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 8px;
          padding: 6px 9px;
        }

        .persona-check {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: rgba(24, 197, 165, 0.2);
          color: #18C5A5;
          font-size: 11px;
          font-weight: 800;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .persona-role {
          font-size: 11.5px;
          font-weight: 600;
          color: #F1F5F9;
          flex: 1;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .persona-badge {
          font-size: 10px;
          font-weight: 700;
          color: #18C5A5;
        }

        .intel-chart-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .intel-spark-bars {
          display: flex;
          align-items: flex-end;
          gap: 4px;
          height: 42px;
          padding: 4px 6px;
          background: rgba(16, 44, 80, 0.45);
          border-radius: 8px;
        }

        .spark-bar {
          width: 6px;
          border-radius: 3px;
          background: linear-gradient(180deg, #12BCEB 0%, #18C5A5 100%);
          animation: sparkPulse 2.6s ease-in-out infinite;
        }

        .spark-bar.b1 { height: 42%; animation-delay: 0s; }
        .spark-bar.b2 { height: 68%; animation-delay: 0.2s; }
        .spark-bar.b3 { height: 54%; animation-delay: 0.4s; }
        .spark-bar.b4 { height: 85%; animation-delay: 0.6s; }
        .spark-bar.b5 { height: 72%; animation-delay: 0.8s; }
        .spark-bar.b6 { height: 96%; animation-delay: 1s; }

        @keyframes sparkPulse {
          0%, 100% { opacity: 0.78; transform: scaleY(0.92); transform-origin: bottom; }
          50% { opacity: 1; transform: scaleY(1); transform-origin: bottom; }
        }

        .intel-engage-meta strong {
          display: block;
          font-size: 12px;
          color: #FFFFFF;
        }

        .intel-engage-meta span {
          display: block;
          font-size: 11px;
          color: #94A3B8;
          margin-top: 2px;
        }

        .gp-visual-footer-metrics {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          background: #07172B;
          padding: 14px 18px;
          border-top: 1px solid rgba(18, 188, 235, 0.14);
          gap: 12px;
        }

        .visual-metric {
          display: flex;
          flex-direction: column;
        }

        .visual-metric .label {
          font-size: 11px;
          color: #94A3B8;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .visual-metric .value {
          font-size: 13.5px;
          font-weight: 700;
          color: #F1F5F9;
          margin-top: 2px;
        }

        .visual-metric .value.text-cyan { color: #12BCEB; }
        .visual-metric .value.text-green { color: #18C5A5; }

        /* =========================================================
           SECTION 2: TRUST INDICATORS & KEY STATISTICS (LIGHT)
           ========================================================= */
        .gp-leaders-section {
          border-bottom: 1px solid #E2E8F0;
          background: var(--gp-offwhite, #F4F7FC);
          color: var(--gp-navy, #07172B);
        }

        .gp-trust-stats-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 16px;
          margin-bottom: 48px;
        }

        @media (min-width: 640px) {
          .gp-trust-stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (min-width: 1024px) {
          .gp-trust-stats-grid {
            grid-template-columns: repeat(4, 1fr);
            gap: 20px;
          }
        }

        .gp-trust-stat-card {
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          border-radius: 14px;
          padding: 22px 20px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          box-shadow: 0 4px 14px rgba(7, 23, 43, 0.04);
          transition: transform 0.2s ease, border-color 0.2s ease;
        }

        .gp-trust-stat-card:hover {
          transform: translateY(-2px);
          border-color: #12BCEB;
        }

        .gp-stat-num {
          font-family: var(--font-display);
          font-size: 30px;
          font-weight: 800;
          color: #102C50;
          line-height: 1.1;
        }

        .gp-stat-label {
          font-size: 14.5px;
          font-weight: 700;
          color: #07172B;
          margin-top: 4px;
        }

        .gp-stat-sub {
          font-size: 12.5px;
          color: #475569;
          line-height: 1.45;
        }

        .gp-leaders-card {
          display: grid;
          gap: 40px;
          grid-template-columns: 1fr;
          align-items: center;
        }

        @media (min-width: 1024px) {
          .gp-leaders-card {
            grid-template-columns: 1.05fr 1fr;
            gap: 48px;
          }
        }

        .gp-leaders-content {
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .gp-leaders-content .gp-section-title {
          text-align: center;
          width: 100%;
          color: #07172B;
        }

        .gp-leaders-content .gp-section-copy {
          text-align: center;
          margin-top: 16px;
          color: #334155;
        }

        .gp-leaders-pillars {
          margin-top: 28px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .pillar-item {
          display: flex;
          align-items: flex-start;
          gap: 14px;
        }

        .pillar-check,
        .pillar-item .pillar-check,
        svg.pillar-check {
          width: 24px !important;
          height: 24px !important;
          min-width: 24px !important;
          min-height: 24px !important;
          max-width: 24px !important;
          max-height: 24px !important;
          aspect-ratio: 1 / 1 !important;
          display: block !important;
          flex-shrink: 0 !important;
          align-self: flex-start !important;
          margin: 0 !important;
          margin-top: 2px !important;
          padding: 0 !important;
          box-sizing: border-box !important;
          background: transparent !important;
          border: none !important;
          border-radius: 0 !important;
        }

        .pillar-item strong,
        .pillar-text strong {
          display: block;
          font-size: 16px;
          color: #07172B;
        }

        .pillar-item .pillar-text span,
        .pillar-item div > span {
          display: block;
          font-size: 14px;
          color: #475569;
          margin-top: 2px;
        }

        .gp-leaders-media {
          position: relative;
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid #CBD5E1;
          box-shadow: 0 14px 36px rgba(7, 23, 43, 0.12);
        }

        .gp-leaders-image {
          width: 100%;
          height: 410px;
          object-fit: cover;
          display: block;
        }

        .gp-media-glass-pill {
          position: absolute;
          bottom: 18px;
          left: 18px;
          right: 18px;
          background: rgba(7, 23, 43, 0.9);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(18, 188, 235, 0.45);
          border-radius: 10px;
          padding: 12px 18px;
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 13.5px;
          font-weight: 600;
          color: #FFFFFF;
        }

        .gp-media-glass-pill .pill-dot {
          width: 8px;
          height: 8px;
          background: #18C5A5;
          border-radius: 50%;
          box-shadow: 0 0 8px #18C5A5;
        }

        /* =========================================================
           SECTION 3: SOLUTIONS & SERVICES (WHITE, MODERN BENTO GRID)
           ========================================================= */
        .gp-solutions-section {
          border-bottom: 1px solid #E2E8F0;
          background: var(--gp-white, #FFFFFF);
          color: var(--gp-navy, #07172B);
        }

        .gp-solutions-section .gp-section-title {
          color: #07172B;
        }

        .gp-solutions-section .gp-section-subhead {
          color: #475569;
        }

        .gp-solutions-bento-grid {
          margin-top: 48px;
          display: grid;
          gap: 22px;
          grid-template-columns: 1fr;
        }

        @media (min-width: 640px) {
          .gp-solutions-bento-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .bento-span-6 {
            grid-column: 1 / -1;
          }
        }

        @media (min-width: 640px) and (max-width: 1023px) {
          .gp-solutions-bento-grid > :last-child {
            grid-column: 1 / -1;
          }
        }

        @media (min-width: 1024px) {
          .gp-solutions-bento-grid {
            grid-template-columns: repeat(6, 1fr);
            gap: 22px;
          }

          .bento-span-6 {
            grid-column: span 6;
          }

          .bento-span-3 {
            grid-column: span 3;
          }

          .bento-span-2 {
            grid-column: span 2;
          }

          /* Row 2 Full-Width Interactive Banner Card (Slightly Reduced Height) */
          .bento-full-row {
            background: #F4F7FC;
          }

          .bento-full-row .gp-card-body {
            padding: 18px 28px;
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
            gap: 24px;
          }

          .bento-full-row .gp-bento-card-top {
            margin-bottom: 0;
            flex-direction: column;
            align-items: flex-start;
            gap: 8px;
            flex-shrink: 0;
          }

          .bento-full-row .gp-bento-text-group {
            flex: 1;
            min-width: 0;
          }

          .bento-full-row .gp-card-desc {
            margin-top: 4px;
          }

          .bento-full-row .gp-card-footer {
            margin-top: 0;
            padding-top: 0;
            border-top: none;
            flex-direction: column;
            align-items: flex-end;
            gap: 8px;
            flex-shrink: 0;
          }
        }

        .gp-solutions-compare-cta {
          margin-top: 32px;
          text-align: center;
        }

        .gp-solutions-compare-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 15px;
          font-weight: 700;
          color: #102C50;
          text-decoration: none;
          padding: 12px 22px;
          border-radius: 9px;
          background: #F4F7FC;
          border: 1px solid #CBD5E1;
          transition: border-color 0.2s ease, background 0.2s ease, color 0.2s ease;
        }

        .gp-solutions-compare-link:hover {
          border-color: #12BCEB;
          background: #EBF8FE;
          color: #07172B;
        }

        .gp-solution-visual-card {
          display: flex;
          flex-direction: column;
          background: #F4F7FC;
          border: 1px solid #E2E8F0;
          border-radius: 18px;
          overflow: hidden;
          text-decoration: none;
          box-shadow: 0 4px 18px rgba(7, 23, 43, 0.04);
          transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
        }

        .gp-solution-visual-card:hover {
          transform: translateY(-4px);
          border-color: #12BCEB;
          box-shadow: 0 14px 32px rgba(7, 23, 43, 0.09);
        }

        .gp-bento-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 16px;
          flex-wrap: wrap;
        }

        .gp-bento-icon-box {
          width: 46px;
          height: 46px;
          border-radius: 12px;
          background: #102C50;
          color: #12BCEB;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: background 0.2s ease, color 0.2s ease;
        }

        .gp-solution-visual-card:hover .gp-bento-icon-box {
          background: #07172B;
          color: #18C5A5;
        }

        .gp-card-badge {
          background: #FFFFFF;
          border: 1px solid #CBD5E1;
          border-radius: 20px;
          padding: 4px 11px;
          font-size: 10.5px;
          font-weight: 800;
          color: #102C50;
          letter-spacing: 0.7px;
        }

        .gp-card-stat-chip {
          font-size: 12px;
          font-weight: 700;
          color: #0D9488;
        }

        .gp-card-body {
          padding: 26px;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }

        .gp-bento-text-group {
          flex-grow: 1;
        }

        .gp-card-title {
          margin: 0;
          font-size: 21px;
          font-weight: 800;
          line-height: 1.3;
          color: #07172B;
          transition: color 0.2s ease;
        }

        .gp-solution-visual-card:hover .gp-card-title {
          color: #102C50;
        }

        .gp-card-desc {
          margin: 10px 0 0;
          font-size: 15px;
          line-height: 1.62;
          color: #475569;
        }

        .gp-card-footer {
          margin-top: 22px;
          padding-top: 16px;
          border-top: 1px solid #E2E8F0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          flex-wrap: wrap;
        }

        .gp-card-link-text {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 14px;
          font-weight: 700;
          color: #102C50;
          transition: gap 0.2s ease, color 0.2s ease;
        }

        .gp-solution-visual-card:hover .gp-card-link-text {
          gap: 9px;
          color: #0E8DB5;
        }

        .gp-hover-arrow {
          transition: transform 0.2s ease;
        }

        /* =========================================================
           SECTION 4: OUR METHODOLOGY (DARK NAVY + VISUAL PROCESS FLOW)
           ========================================================= */
        .gp-methodology-section {
          border-bottom: 1px solid rgba(18, 188, 235, 0.14);
          background: var(--gp-navy, #07172B);
          color: #FFFFFF;
        }

        .gp-methodology-eyebrow {
          display: inline-block;
          font-size: 11.5px;
          font-weight: 800;
          letter-spacing: 1.4px;
          color: #12BCEB;
          background: rgba(18, 188, 235, 0.12);
          border: 1px solid rgba(18, 188, 235, 0.35);
          border-radius: 20px;
          padding: 5px 14px;
          margin-bottom: 14px;
        }

        .gp-methodology-section .gp-section-title {
          color: #FFFFFF;
        }

        .gp-methodology-section .gp-section-subhead {
          color: #CBD5E1;
        }

        .gp-interactive-steps-container {
          margin-top: 40px;
        }

        .gp-steps-bar {
          position: relative;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px;
          margin-bottom: 24px;
        }

        @media (min-width: 768px) {
          .gp-steps-bar {
            grid-template-columns: repeat(5, 1fr);
            gap: 14px;
          }

          .gp-steps-bar::before {
            content: "";
            position: absolute;
            top: 50%;
            left: 8%;
            right: 8%;
            height: 2px;
            background: linear-gradient(90deg, rgba(18, 188, 235, 0.35), rgba(24, 197, 165, 0.35));
            z-index: 0;
            pointer-events: none;
          }
        }

        .gp-step-pill-btn {
          position: relative;
          z-index: 1;
          background: #102C50;
          border: 1px solid rgba(18, 188, 235, 0.25);
          border-radius: 12px;
          padding: 16px 14px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          cursor: pointer;
          transition: all 0.22s ease;
          font-family: inherit;
        }

        .gp-step-pill-btn:hover {
          border-color: #12BCEB;
          background: #153864;
        }

        .gp-step-pill-btn.active {
          background: linear-gradient(135deg, #12BCEB 0%, #18C5A5 100%);
          border-color: #FFFFFF;
          box-shadow: 0 8px 24px rgba(18, 188, 235, 0.28);
        }

        .gp-step-pill-btn .step-num {
          font-size: 12px;
          font-weight: 800;
          color: #12BCEB;
        }

        .gp-step-pill-btn.active .step-num {
          color: #07172B;
        }

        .gp-step-pill-btn .step-name {
          font-size: 16px;
          font-weight: 800;
          color: #FFFFFF;
        }

        .gp-step-pill-btn.active .step-name {
          color: #07172B;
        }

        .active-indicator {
          position: absolute;
          bottom: -2px;
          left: 50%;
          transform: translateX(-50%);
          width: 24px;
          height: 3px;
          background: #07172B;
          border-radius: 2px;
        }

        .gp-active-step-panel {
          background: #102C50;
          border: 1px solid rgba(18, 188, 235, 0.32);
          border-radius: 16px;
          padding: 32px;
          display: grid;
          gap: 28px;
          grid-template-columns: 1fr;
          align-items: center;
          box-shadow: 0 14px 36px rgba(0, 0, 0, 0.35);
        }

        @media (min-width: 768px) {
          .gp-active-step-panel {
            grid-template-columns: 1fr auto;
            padding: 36px 44px;
          }
        }

        .panel-step-badge {
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1px;
          color: #12BCEB;
        }

        .panel-step-title {
          font-size: clamp(22px, 3vw, 28px);
          font-weight: 800;
          color: #FFFFFF;
          margin: 8px 0 0;
        }

        .panel-step-desc {
          font-size: 16.5px;
          line-height: 1.68;
          color: #CBD5E1;
          margin: 12px 0 0;
          max-width: 64ch;
        }

        .step-visual-box {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 14px;
          background: #07172B;
          border: 1.5px solid rgba(18, 188, 235, 0.4);
          border-radius: 16px;
          padding: 26px 36px;
          min-width: 170px;
          box-shadow: 0 10px 26px rgba(0, 0, 0, 0.35);
          transition: border-color 0.25s ease, box-shadow 0.25s ease;
        }

        .step-visual-box:hover {
          border-color: #12BCEB;
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45), 0 0 20px rgba(18, 188, 235, 0.22);
        }

        .step-icon-glow {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(18, 188, 235, 0.22) 0%, rgba(24, 197, 165, 0.1) 60%, transparent 80%);
          border: 1.5px solid rgba(18, 188, 235, 0.5);
          box-shadow: 0 0 24px rgba(18, 188, 235, 0.28);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .step-visual-box:hover .step-icon-glow {
          transform: scale(1.08);
          border-color: #12BCEB;
        }

        .step-pro-svg {
          display: block;
          filter: drop-shadow(0 0 8px rgba(18, 188, 235, 0.45));
        }

        .step-status-chip {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-size: 12px;
          font-weight: 700;
          color: #18C5A5;
          background: rgba(24, 197, 165, 0.14);
          border: 1px solid rgba(24, 197, 165, 0.4);
          border-radius: 20px;
          padding: 4px 12px;
          letter-spacing: 0.3px;
        }

        .chip-pulse-dot {
          width: 6px;
          height: 6px;
          background: #18C5A5;
          border-radius: 50%;
          box-shadow: 0 0 8px #18C5A5;
          animation: chipPulse 1.8s infinite ease-in-out;
        }

        @keyframes chipPulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.4); opacity: 0.5; }
        }

        .gp-how-cards-grid {
          margin-top: 32px;
          display: grid;
          gap: 20px;
          grid-template-columns: 1fr;
        }

        @media (min-width: 768px) {
          .gp-how-cards-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        .gp-how-work-card {
          background: #102C50;
          border: 1px solid rgba(18, 188, 235, 0.24);
          border-radius: 16px;
          padding: 26px;
          display: flex;
          flex-direction: column;
          transition: transform 0.25s ease, border-color 0.25s ease;
        }

        .gp-how-work-card:hover {
          transform: translateY(-4px);
          border-color: #12BCEB;
        }

        .how-work-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 14px;
        }

        .how-work-phase {
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1px;
          color: #12BCEB;
          background: rgba(18, 188, 235, 0.14);
          border-radius: 6px;
          padding: 4px 10px;
        }

        .how-work-icon {
          color: #18C5A5;
        }

        .how-work-title {
          font-size: 20px;
          font-weight: 800;
          color: #FFFFFF;
          margin: 0;
        }

        .how-work-desc {
          font-size: 15px;
          line-height: 1.65;
          color: #CBD5E1;
          margin: 10px 0 0;
        }

        .gp-foundational-quote-card {
          margin-top: 32px;
          background: rgba(16, 44, 80, 0.72);
          border: 1px solid rgba(18, 188, 235, 0.28);
          border-left: 4px solid #12BCEB;
          border-radius: 14px;
          padding: 24px 28px;
        }

        .quote-text {
          margin: 0;
          font-size: 16px;
          line-height: 1.7;
          color: #E2E8F0;
        }

        .quote-text strong {
          color: #18C5A5;
        }

        /* =========================================================
           SECTION 5: INDUSTRIES WE SERVE (LIGHT OFF-WHITE)
           ========================================================= */
        .gp-industries-section {
          border-bottom: 1px solid #E2E8F0;
          background: var(--gp-offwhite, #F4F7FC);
          color: var(--gp-navy, #07172B);
        }

        .gp-industries-section .gp-section-title {
          color: #07172B;
        }

        .gp-industries-section .gp-section-subhead {
          color: #475569;
        }

        .gp-industries-grid {
          margin-top: 44px;
          display: grid;
          gap: 22px;
          grid-template-columns: 1fr;
        }

        @media (min-width: 640px) {
          .gp-industries-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (min-width: 1024px) {
          .gp-industries-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        .gp-industry-card {
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          border-radius: 16px;
          padding: 28px 24px;
          display: flex;
          flex-direction: column;
          box-shadow: 0 4px 16px rgba(7, 23, 43, 0.04);
          transition: transform 0.24s ease, border-color 0.24s ease, box-shadow 0.24s ease;
        }

        .gp-industry-card:hover {
          transform: translateY(-4px);
          border-color: #12BCEB;
          box-shadow: 0 12px 28px rgba(7, 23, 43, 0.09);
        }

        .industry-icon-wrap {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          background: #102C50;
          border: 1px solid rgba(18, 188, 235, 0.35);
          color: #12BCEB;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 18px;
        }

        .industry-title {
          margin: 0;
          font-size: 19px;
          font-weight: 800;
          color: #07172B;
        }

        .industry-personas {
          margin-top: 6px;
          font-size: 12.5px;
          font-weight: 700;
          color: #0E8DB5;
        }

        .industry-desc {
          margin: 12px 0 0;
          font-size: 14.5px;
          line-height: 1.65;
          color: #475569;
        }

        /* =========================================================
           SECTION 6: CASE STUDIES / PERFORMANCE RESULTS (WHITE)
           ========================================================= */
        .gp-results-section {
          border-bottom: 1px solid #E2E8F0;
          background: var(--gp-white, #FFFFFF);
          color: var(--gp-navy, #07172B);
        }

        .gp-results-section .gp-section-title {
          color: #07172B;
        }

        .gp-results-section .gp-section-subhead {
          color: #475569;
        }

        .gp-results-grid {
          margin-top: 44px;
          display: grid;
          gap: 24px;
          grid-template-columns: 1fr;
        }

        @media (min-width: 768px) {
          .gp-results-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        .gp-result-card {
          background: #F4F7FC;
          border: 1px solid #E2E8F0;
          border-radius: 16px;
          padding: 32px 28px;
          display: flex;
          flex-direction: column;
          transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
        }

        .gp-result-card:hover {
          transform: translateY(-4px);
          border-color: #12BCEB;
          box-shadow: 0 12px 30px rgba(7, 23, 43, 0.09);
        }

        .result-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
          margin-bottom: 14px;
        }

        .result-tag {
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.9px;
          color: #0E8DB5;
          text-transform: uppercase;
        }

        .result-metric-badge {
          font-size: 13px;
          font-weight: 800;
          color: #FFFFFF;
          background: #102C50;
          border: 1px solid rgba(18, 188, 235, 0.45);
          padding: 5px 12px;
          border-radius: 20px;
        }

        .result-submetric {
          font-size: 13px;
          font-weight: 700;
          color: #0D9488;
          margin-bottom: 8px;
        }

        .result-card-title {
          margin: 0;
          font-size: 21px;
          font-weight: 800;
          line-height: 1.3;
          color: #07172B;
        }

        .result-card-summary {
          margin: 12px 0 20px;
          font-size: 15px;
          line-height: 1.65;
          color: #475569;
          flex-grow: 1;
        }

        .result-card-link {
          font-size: 14.5px;
          font-weight: 700;
          color: #102C50;
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .result-card-link:hover {
          color: #0E8DB5;
        }

        .gp-results-footer-actions {
          margin-top: 38px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }

        .gp-results-faq-link {
          font-size: 14.5px;
          font-weight: 700;
          color: #0E8DB5;
          text-decoration: none;
        }

        .gp-results-faq-link:hover {
          text-decoration: underline;
        }

        /* =========================================================
           SECTION 9: BOTTOM CTA BANNER
           ========================================================= */
        .gp-bottom-cta-section {
          padding: 40px 0 60px;
          background: var(--gp-navy, #07172B);
        }

        .gp-bottom-cta-card {
          position: relative;
          background: linear-gradient(135deg, #102C50 0%, #07172B 100%);
          border: 1.5px solid rgba(18, 188, 235, 0.45);
          border-radius: 20px;
          padding: 56px 24px;
          overflow: hidden;
          text-align: center;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55), 0 0 30px rgba(18, 188, 235, 0.16);
        }

        @media (min-width: 768px) {
          .gp-bottom-cta-card {
            padding: 72px 48px;
          }
        }

        .cta-glow-circle {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 600px;
          height: 350px;
          background: radial-gradient(circle, rgba(18, 188, 235, 0.22) 0%, rgba(24, 197, 165, 0.14) 40%, transparent 70%);
          filter: blur(50px);
          pointer-events: none;
        }

        .cta-content-wrapper {
          position: relative;
          max-width: 740px;
          margin: 0 auto;
        }

        .gp-cta-pill {
          display: inline-block;
          font-size: 11.5px;
          font-weight: 800;
          letter-spacing: 1.4px;
          color: #12BCEB;
          background: rgba(18, 188, 235, 0.14);
          border: 1px solid rgba(18, 188, 235, 0.4);
          border-radius: 20px;
          padding: 5px 14px;
          margin-bottom: 18px;
        }

        .gp-cta-title {
          font-family: var(--font-display);
          font-size: clamp(30px, 4.2vw, 44px);
          font-weight: 800;
          line-height: 1.2;
          letter-spacing: -0.025em;
          color: #FFFFFF;
          margin: 0 auto;
          text-align: center !important;
          text-align-last: center !important;
          width: 100%;
        }

        .gp-cta-desc {
          margin: 18px auto 0;
          max-width: 64ch;
          font-size: clamp(16.5px, 2.2vw, 18.5px);
          line-height: 1.68;
          color: #CBD5E1;
          text-align: center !important;
        }

        .gp-cta-btn-group {
          margin-top: 36px;
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 16px;
        }

        .gp-cta-guarantees {
          margin-top: 32px;
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          align-items: center;
          gap: 12px;
          font-size: 13.5px;
          color: #94A3B8;
        }

        .gp-cta-guarantees span {
          white-space: nowrap;
        }
      `}</style>
    </>
  );
}

export default Home;
