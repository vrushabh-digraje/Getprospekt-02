import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  GETPROSPEKT_CONTACT,
  LEGAL_DOC_TABS,
  LEGAL_DOCUMENTS,
  type LegalDocKey,
} from "../data/legalContent";
import { enquiriesApi } from "../services/api";

interface LegalComplianceProps {
  docKey: LegalDocKey;
}

function LegalCompliance({ docKey }: LegalComplianceProps) {
  const doc = LEGAL_DOCUMENTS[docKey];
  const [activeSectionId, setActiveSectionId] = useState<string>(
    doc.sections[0]?.id || ""
  );

  // Interactive DSAR / CCPA compliance request form state
  const [reqFirstName, setReqFirstName] = useState("");
  const [reqLastName, setReqLastName] = useState("");
  const [reqEmail, setReqEmail] = useState("");
  const [reqCompany, setReqCompany] = useState("");
  const [reqType, setReqType] = useState(
    doc.showPrivacyRequestForm?.defaultSubject || "Privacy Request"
  );
  const [reqDetails, setReqDetails] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    document.title = `${doc.title} | GETprospeKt`;
    setActiveSectionId(doc.sections[0]?.id || "");
    setReqType(doc.showPrivacyRequestForm?.defaultSubject || "Privacy Request");
    setSubmitted(false);
    setSubmitError("");
  }, [doc]);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const ids = doc.sections.map((s) => s.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          );
        if (visible[0]?.target?.id) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      { rootMargin: "-110px 0px -65% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [doc]);

  const scrollToSection = (sectionId: string) => {
    setActiveSectionId(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleRequestSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!doc.showPrivacyRequestForm) return;

    setSubmitting(true);
    setSubmitError("");
    try {
      await enquiriesApi.submit({
        firstName: reqFirstName.trim(),
        lastName: reqLastName.trim(),
        email: reqEmail.trim(),
        company: reqCompany.trim(),
        subject: reqType,
        message:
          reqDetails.trim() ||
          `Submitted via ${doc.navLabel} compliance portal (${reqType}).`,
        type: "contact",
      });
      setSubmitted(true);
      setReqFirstName("");
      setReqLastName("");
      setReqEmail("");
      setReqCompany("");
      setReqDetails("");
    } catch (err: any) {
      setSubmitError(
        err?.message || "Unable to submit request right now. Please email us directly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="gp-legal-page">
      {/* HERO HEADER */}
      <section className="gp-legal-hero">
        <div className="gp-legal-container">
          <nav className="gp-legal-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span className="gp-legal-crumb-muted">Legal &amp; Compliance</span>
            <span>/</span>
            <span className="gp-legal-crumb-current">{doc.navLabel}</span>
          </nav>

          <p className="gp-legal-eyebrow">{doc.eyebrow}</p>
          <h1>{doc.title}</h1>
          <p className="gp-legal-subtitle">{doc.subtitle}</p>

          <div className="gp-legal-meta-bar">
            <span>Reference: {doc.docRef}</span>
            <span className="gp-meta-sep">|</span>
            <span>Effective: {doc.effectiveDate}</span>
            <span className="gp-meta-sep">|</span>
            <span>Last Updated: {doc.lastUpdated}</span>
          </div>

          <div className="gp-legal-tab-strip" role="navigation" aria-label="Compliance Documents">
            {LEGAL_DOC_TABS.map((tab) => (
              <Link
                key={tab.key}
                to={tab.to}
                className={`gp-legal-tab ${tab.key === doc.key ? "is-active" : ""}`}
              >
                {tab.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* MAIN READING WORKSPACE */}
      <section className="gp-legal-body">
        <div className="gp-legal-container gp-legal-layout">
          {/* STICKY TABLE OF CONTENTS */}
          <aside className="gp-legal-sidebar" aria-label="Table of Contents">
            <div className="gp-toc-card">
              <div className="gp-toc-heading">Table of Contents</div>
              <ul className="gp-toc-list">
                {doc.sections.map((section) => (
                  <li key={section.id}>
                    <button
                      type="button"
                      className={`gp-toc-link ${
                        activeSectionId === section.id ? "is-active" : ""
                      }`}
                      onClick={() => scrollToSection(section.id)}
                    >
                      <span className="gp-toc-num">{section.number}.</span>
                      <span>{section.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="gp-assist-card">
              <div className="gp-assist-badge">COMPLIANCE SUPPORT</div>
              <h3>Questions or DPA Requests?</h3>
              <p>
                Connect with GETprospeKt's privacy and commercial operations team
                for formal documentation or suppression updates.
              </p>
              <a
                href={`mailto:${GETPROSPEKT_CONTACT.email}`}
                className="gp-assist-email"
              >
                {GETPROSPEKT_CONTACT.email}
              </a>
              <Link to="/contact" className="gp-assist-btn">
                Contact GETprospeKt Team →
              </Link>
            </div>
          </aside>

          {/* DOCUMENT ARTICLE CARD */}
          <article className="gp-legal-article">
            <div className="gp-preamble-box">
              <div className="gp-preamble-label">Executive Summary</div>
              <p>{doc.preamble}</p>
            </div>

            {doc.highlights && doc.highlights.length > 0 && (
              <div className="gp-highlights-grid">
                {doc.highlights.map((item) => (
                  <div className="gp-highlight-card" key={item.title}>
                    <div className="gp-highlight-eyebrow">{item.eyebrow}</div>
                    <h2>{item.title}</h2>
                    <p>{item.description}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="gp-sections-stack">
              {doc.sections.map((section) => (
                <section
                  className="gp-doc-section"
                  id={section.id}
                  key={section.id}
                >
                  <h2>
                    <span className="gp-sec-num">{section.number}.</span>{" "}
                    {section.title}
                  </h2>

                  {section.paragraphs?.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}

                  {section.subsections && section.subsections.length > 0 && (
                    <div className="gp-subsec-list">
                      {section.subsections.map((sub) => (
                        <div className="gp-subsec-card" key={sub.title}>
                          <h3>{sub.title}</h3>
                          <p>{sub.text}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="gp-doc-bullets">
                      {section.bullets.map((bullet, idx) => (
                        <li key={idx}>
                          {bullet.label && <strong>{bullet.label}: </strong>}
                          <span>{bullet.text}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.callout && (
                    <div className="gp-doc-callout">
                      <div className="gp-callout-title">{section.callout.label}</div>
                      <p>{section.callout.text}</p>
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* OPTIONAL INTERACTIVE PRIVACY REQUEST PORTAL FOR GDPR / CCPA */}
            {doc.showPrivacyRequestForm && (
              <section
                className="gp-privacy-form-card"
                id="privacy-request-portal"
              >
                <div className="gp-pf-badge">
                  {doc.showPrivacyRequestForm.badge}
                </div>
                <h2>{doc.showPrivacyRequestForm.heading}</h2>
                <p className="gp-pf-desc">
                  {doc.showPrivacyRequestForm.description}
                </p>

                {submitted ? (
                  <div className="gp-pf-success">
                    <strong>Request Received.</strong> Your compliance inquiry has
                    been logged with GETprospeKt's privacy team. We will verify
                    your business email and follow up within applicable statutory
                    timelines.
                  </div>
                ) : (
                  <form className="gp-pf-form" onSubmit={handleRequestSubmit}>
                    <div className="gp-pf-row">
                      <label>
                        <span>First Name *</span>
                        <input
                          type="text"
                          required
                          placeholder="First Name"
                          value={reqFirstName}
                          onChange={(e) => setReqFirstName(e.target.value)}
                        />
                      </label>
                      <label>
                        <span>Last Name *</span>
                        <input
                          type="text"
                          required
                          placeholder="Last Name"
                          value={reqLastName}
                          onChange={(e) => setReqLastName(e.target.value)}
                        />
                      </label>
                    </div>

                    <div className="gp-pf-row">
                      <label>
                        <span>Business Email *</span>
                        <input
                          type="email"
                          required
                          placeholder="name@company.com"
                          value={reqEmail}
                          onChange={(e) => setReqEmail(e.target.value)}
                        />
                      </label>
                      <label>
                        <span>Company Name</span>
                        <input
                          type="text"
                          placeholder="Organization"
                          value={reqCompany}
                          onChange={(e) => setReqCompany(e.target.value)}
                        />
                      </label>
                    </div>

                    <label>
                      <span>Request Category</span>
                      <select
                        value={reqType}
                        onChange={(e) => setReqType(e.target.value)}
                      >
                        {doc.showPrivacyRequestForm.requestTypes.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label>
                      <span>Additional Verification Context (Optional)</span>
                      <textarea
                        rows={3}
                        placeholder="Share any relevant campaign or publication context..."
                        value={reqDetails}
                        onChange={(e) => setReqDetails(e.target.value)}
                      />
                    </label>

                    {submitError && (
                      <div className="gp-pf-error">{submitError}</div>
                    )}

                    <div className="gp-pf-actions">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="gp-pf-submit"
                      >
                        {submitting
                          ? "Submitting Request..."
                          : doc.showPrivacyRequestForm.submitLabel}
                      </button>
                      <a
                        href={`mailto:${GETPROSPEKT_CONTACT.email}?subject=${encodeURIComponent(
                          reqType
                        )}`}
                        className="gp-pf-mailto"
                      >
                        Or email {GETPROSPEKT_CONTACT.email}
                      </a>
                    </div>
                  </form>
                )}
              </section>
            )}

            {/* BOTTOM RELATED NAVIGATION */}
            <div className="gp-doc-footer-nav">
              <div>
                <strong>Need direct assistance?</strong>
                <span>
                  Reach GETprospeKt at{" "}
                  <a href={`mailto:${GETPROSPEKT_CONTACT.email}`}>
                    {GETPROSPEKT_CONTACT.email}
                  </a>{" "}
                  or{" "}
                  <a href={`tel:${GETPROSPEKT_CONTACT.phone}`}>
                    {GETPROSPEKT_CONTACT.phone}
                  </a>
                  .
                </span>
              </div>
              <div className="gp-footer-nav-links">
                {LEGAL_DOC_TABS.filter((t) => t.key !== doc.key).map((tab) => (
                  <Link key={tab.key} to={tab.to} className="gp-doc-pill-link">
                    {tab.label}
                  </Link>
                ))}
              </div>
            </div>
          </article>
        </div>
      </section>

      <style>{`
        .gp-legal-page {
          width: 100%;
          min-height: 75vh;
          font-family: var(--font-sans);
          background: var(--gp-offwhite, #F4F7FC);
          color: #07172B;
        }

        .gp-legal-container {
          width: min(1320px, calc(100% - 48px));
          margin: 0 auto;
        }

        /* HERO */
        .gp-legal-hero {
          background: linear-gradient(180deg, #102C50 0%, #07172B 100%);
          border-bottom: 1px solid rgba(18, 188, 235, 0.2);
          padding: 46px 0 44px;
          color: #FFFFFF;
        }

        .gp-legal-breadcrumb {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 8px;
          margin-bottom: 20px;
          font-size: 13.5px;
          color: #94A3B8;
        }

        .gp-legal-breadcrumb a {
          color: #CBD5E1;
          text-decoration: none;
          font-weight: 500;
        }

        .gp-legal-breadcrumb a:hover {
          color: #12BCEB;
          text-decoration: underline;
        }

        .gp-legal-crumb-current {
          color: #12BCEB;
          font-weight: 600;
        }

        .gp-legal-eyebrow {
          margin: 0 0 10px;
          color: #12BCEB;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.14em;
          text-transform: uppercase;
        }

        .gp-legal-hero h1 {
          margin: 0 0 14px;
          color: #FFFFFF;
          font-size: clamp(32px, 4.4vw, 50px);
          line-height: 1.08;
          letter-spacing: -0.025em;
        }

        .gp-legal-subtitle {
          margin: 0;
          max-width: 780px;
          font-size: 17px;
          line-height: 1.62;
          color: #CBD5E1;
        }

        .gp-legal-meta-bar {
          margin-top: 20px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 10px;
          font-size: 13px;
          font-weight: 600;
          color: #94A3B8;
        }

        .gp-meta-sep {
          color: rgba(18, 188, 235, 0.45);
        }

        .gp-legal-tab-strip {
          margin-top: 26px;
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .gp-legal-tab {
          padding: 9px 16px;
          border-radius: 999px;
          font-size: 13.5px;
          font-weight: 600;
          color: #E2E8F0;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.14);
          text-decoration: none;
          transition: all 0.2s ease;
        }

        .gp-legal-tab:hover {
          border-color: rgba(18, 188, 235, 0.6);
          color: #FFFFFF;
          background: rgba(18, 188, 235, 0.12);
        }

        .gp-legal-tab.is-active {
          background: #12BCEB;
          border-color: #12BCEB;
          color: #07172B;
          font-weight: 700;
        }

        /* WORKSPACE LAYOUT */
        .gp-legal-body {
          padding: 44px 0 84px;
        }

        .gp-legal-layout {
          display: grid;
          grid-template-columns: 290px minmax(0, 1fr);
          gap: 32px;
          align-items: start;
        }

        /* SIDEBAR */
        .gp-legal-sidebar {
          position: sticky;
          top: 92px;
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .gp-toc-card {
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          border-radius: 16px;
          padding: 20px 18px;
          box-shadow: 0 8px 24px rgba(7, 23, 43, 0.04);
        }

        .gp-toc-heading {
          font-family: var(--font-display);
          font-size: 12px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: #0E8DB5;
          margin-bottom: 12px;
          padding-bottom: 10px;
          border-bottom: 1px solid #E2E8F0;
        }

        .gp-toc-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .gp-toc-link {
          width: 100%;
          border: 0;
          background: transparent;
          padding: 7px 10px;
          border-radius: 8px;
          display: flex;
          align-items: flex-start;
          gap: 7px;
          text-align: left;
          font-size: 13.2px;
          line-height: 1.42;
          font-weight: 500;
          color: #475569;
          cursor: pointer;
          transition: background 0.15s ease, color 0.15s ease;
        }

        .gp-toc-link:hover {
          background: #F1F5F9;
          color: #07172B;
        }

        .gp-toc-link.is-active {
          background: rgba(18, 188, 235, 0.12);
          color: #07172B;
          font-weight: 700;
        }

        .gp-toc-num {
          color: #0E8DB5;
          font-weight: 700;
          flex-shrink: 0;
        }

        .gp-assist-card {
          background: #07172B;
          color: #E2E8F0;
          border-radius: 16px;
          padding: 22px 20px;
          border: 1px solid rgba(18, 188, 235, 0.25);
        }

        .gp-assist-badge {
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.1em;
          color: #12BCEB;
          margin-bottom: 8px;
        }

        .gp-assist-card h3 {
          margin: 0 0 8px;
          font-size: 17px;
          color: #FFFFFF;
        }

        .gp-assist-card p {
          margin: 0 0 12px;
          font-size: 13.5px;
          line-height: 1.55;
          color: #CBD5E1;
        }

        .gp-assist-email {
          display: inline-block;
          margin-bottom: 14px;
          font-size: 14px;
          font-weight: 700;
          color: #12BCEB;
          text-decoration: none;
          word-break: break-all;
        }

        .gp-assist-email:hover {
          text-decoration: underline;
        }

        .gp-assist-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          padding: 10px 14px;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.16);
          color: #FFFFFF;
          font-size: 13.5px;
          font-weight: 600;
          text-decoration: none;
          transition: background 0.2s ease, border-color 0.2s ease;
        }

        .gp-assist-btn:hover {
          background: #12BCEB;
          border-color: #12BCEB;
          color: #07172B;
        }

        /* ARTICLE CONTENT */
        .gp-legal-article {
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          border-radius: 20px;
          padding: 36px 40px 42px;
          box-shadow: 0 12px 32px rgba(7, 23, 43, 0.05);
        }

        .gp-preamble-box {
          padding: 20px 22px;
          border-radius: 12px;
          background: #F8FAFC;
          border: 1px solid #E2E8F0;
          border-left: 4px solid #12BCEB;
          margin-bottom: 28px;
        }

        .gp-preamble-label {
          font-size: 11.5px;
          font-weight: 800;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #0E8DB5;
          margin-bottom: 6px;
        }

        .gp-preamble-box p {
          margin: 0;
          color: #334155;
          font-size: 15.2px;
          line-height: 1.68;
        }

        .gp-highlights-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
          margin-bottom: 32px;
        }

        .gp-highlight-card {
          background: #F8FAFC;
          border: 1px solid #E2E8F0;
          border-radius: 14px;
          padding: 18px;
        }

        .gp-highlight-eyebrow {
          font-size: 11px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #0E8DB5;
          margin-bottom: 6px;
        }

        .gp-highlight-card h2 {
          margin: 0 0 6px;
          font-size: 17px;
          color: #07172B;
        }

        .gp-highlight-card p {
          margin: 0;
          font-size: 13.5px;
          line-height: 1.55;
          color: #475569;
        }

        .gp-sections-stack {
          display: flex;
          flex-direction: column;
          gap: 30px;
        }

        .gp-doc-section {
          scroll-margin-top: 96px;
          padding-top: 26px;
          border-top: 1px solid #E2E8F0;
        }

        .gp-doc-section:first-child {
          padding-top: 0;
          border-top: 0;
        }

        .gp-doc-section h2 {
          margin: 0 0 12px;
          font-size: 21px;
          color: #07172B;
          letter-spacing: -0.015em;
        }

        .gp-sec-num {
          color: #0E8DB5;
        }

        .gp-doc-section p {
          margin: 0 0 12px;
          font-size: 15.3px;
          line-height: 1.72;
          color: #334155;
        }

        .gp-doc-section p:last-child {
          margin-bottom: 0;
        }

        .gp-subsec-list {
          display: grid;
          grid-template-columns: 1fr;
          gap: 12px;
          margin-top: 14px;
        }

        .gp-subsec-card {
          background: #F8FAFC;
          border: 1px solid #E2E8F0;
          border-radius: 12px;
          padding: 16px 18px;
        }

        .gp-subsec-card h3 {
          margin: 0 0 6px;
          font-size: 15.5px;
          color: #07172B;
        }

        .gp-subsec-card p {
          margin: 0;
          font-size: 14.5px;
          line-height: 1.62;
          color: #475569;
        }

        .gp-doc-bullets {
          margin: 12px 0 0;
          padding-left: 20px;
          display: flex;
          flex-direction: column;
          gap: 9px;
          color: #334155;
        }

        .gp-doc-bullets li {
          font-size: 15px;
          line-height: 1.66;
        }

        .gp-doc-bullets strong {
          color: #07172B;
        }

        .gp-doc-callout {
          margin-top: 16px;
          padding: 16px 18px;
          border-radius: 12px;
          background: rgba(24, 197, 165, 0.08);
          border: 1px solid rgba(24, 197, 165, 0.35);
        }

        .gp-callout-title {
          font-size: 12px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #0D7A66;
          margin-bottom: 5px;
        }

        .gp-doc-callout p {
          margin: 0;
          font-size: 14.5px;
          line-height: 1.62;
          color: #1E293B;
        }

        /* COMPLIANCE REQUEST FORM */
        .gp-privacy-form-card {
          margin-top: 38px;
          padding: 28px 30px;
          border-radius: 16px;
          background: #07172B;
          color: #E2E8F0;
          border: 1px solid rgba(18, 188, 235, 0.3);
        }

        .gp-pf-badge {
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #12BCEB;
          margin-bottom: 8px;
        }

        .gp-privacy-form-card h2 {
          margin: 0 0 8px;
          font-size: 22px;
          color: #FFFFFF;
        }

        .gp-pf-desc {
          margin: 0 0 22px;
          font-size: 14.5px;
          line-height: 1.6;
          color: #CBD5E1;
        }

        .gp-pf-form {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .gp-pf-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }

        .gp-pf-form label {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .gp-pf-form label span {
          font-size: 12.5px;
          font-weight: 600;
          color: #CBD5E1;
        }

        .gp-pf-form input,
        .gp-pf-form select,
        .gp-pf-form textarea {
          width: 100%;
          border-radius: 10px;
          border: 1px solid rgba(203, 213, 225, 0.22);
          background: rgba(16, 44, 80, 0.55);
          color: #FFFFFF;
          padding: 11px 13px;
          font-size: 14px;
          font-family: var(--font-sans);
          outline: none;
          transition: border-color 0.2s ease, background 0.2s ease;
        }

        .gp-pf-form select option {
          background: #07172B;
          color: #FFFFFF;
        }

        .gp-pf-form input:focus,
        .gp-pf-form select:focus,
        .gp-pf-form textarea:focus {
          border-color: #12BCEB;
          background: rgba(16, 44, 80, 0.85);
        }

        .gp-pf-error {
          padding: 10px 12px;
          border-radius: 8px;
          background: rgba(239, 68, 68, 0.16);
          border: 1px solid rgba(248, 113, 113, 0.4);
          color: #FCA5A5;
          font-size: 13.5px;
        }

        .gp-pf-success {
          padding: 16px 18px;
          border-radius: 12px;
          background: rgba(24, 197, 165, 0.14);
          border: 1px solid rgba(24, 197, 165, 0.45);
          color: #D1FAE5;
          font-size: 14.5px;
          line-height: 1.6;
        }

        .gp-pf-actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 16px;
          margin-top: 4px;
        }

        .gp-pf-submit {
          padding: 12px 22px;
          border: 0;
          border-radius: 10px;
          background: #12BCEB;
          color: #07172B;
          font-size: 14.5px;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.2s ease, transform 0.15s ease;
        }

        .gp-pf-submit:hover:not(:disabled) {
          background: #2FD0FA;
          transform: translateY(-1px);
        }

        .gp-pf-submit:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .gp-pf-mailto {
          color: #12BCEB;
          font-size: 13.5px;
          font-weight: 600;
          text-decoration: none;
        }

        .gp-pf-mailto:hover {
          text-decoration: underline;
        }

        /* DOCUMENT FOOTER NAV */
        .gp-doc-footer-nav {
          margin-top: 38px;
          padding-top: 24px;
          border-top: 1px solid #E2E8F0;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }

        .gp-doc-footer-nav > div:first-child {
          display: flex;
          flex-direction: column;
          gap: 4px;
          font-size: 14px;
          color: #475569;
        }

        .gp-doc-footer-nav > div:first-child strong {
          color: #07172B;
          font-size: 15px;
        }

        .gp-doc-footer-nav a {
          color: #0E8DB5;
          font-weight: 600;
          text-decoration: none;
        }

        .gp-doc-footer-nav a:hover {
          text-decoration: underline;
        }

        .gp-footer-nav-links {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .gp-doc-pill-link {
          padding: 8px 14px;
          border-radius: 999px;
          border: 1px solid #CBD5E1;
          background: #F8FAFC;
          color: #07172B !important;
          font-size: 13px;
          font-weight: 600;
          text-decoration: none !important;
          transition: border-color 0.2s ease, background 0.2s ease;
        }

        .gp-doc-pill-link:hover {
          border-color: #12BCEB;
          background: rgba(18, 188, 235, 0.1);
        }

        /* RESPONSIVE */
        @media (max-width: 980px) {
          .gp-legal-layout {
            grid-template-columns: 1fr;
            gap: 24px;
          }

          .gp-legal-sidebar {
            position: static;
          }

          .gp-toc-list {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 6px 10px;
          }
        }

        @media (max-width: 720px) {
          .gp-legal-container {
            width: calc(100% - 28px);
          }

          .gp-legal-hero {
            padding: 34px 0 32px;
          }

          .gp-legal-article {
            padding: 24px 20px 28px;
            border-radius: 16px;
          }

          .gp-highlights-grid,
          .gp-toc-list,
          .gp-pf-row {
            grid-template-columns: 1fr;
          }

          .gp-privacy-form-card {
            padding: 22px 18px;
          }
        }
      `}</style>
    </main>
  );
}

export default LegalCompliance;
