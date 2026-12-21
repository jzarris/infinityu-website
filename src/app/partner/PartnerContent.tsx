'use client';

import { useState } from 'react';
import Image from 'next/image';
import styles from './partner.module.css';
import { useSiteLanguage } from '@/i18n/site';

const LICENSE_OPTIONS = [
  { value: '', label: 'Select license type' },
  { value: 'none_business_owner', label: 'None — business owner / entrepreneur' },
  { value: 'rn', label: 'RN — Registered Nurse' },
  { value: 'np', label: 'NP — Nurse Practitioner' },
  { value: 'pa', label: 'PA — Physician Assistant' },
  { value: 'other', label: 'Other' },
];

const STAGE_OPTIONS = [
  { value: '', label: 'Select stage' },
  { value: 'planning', label: 'Planning / pre-launch' },
  { value: 'existing', label: 'Existing spa looking to add a medical director' },
  { value: 'other', label: 'Other' },
];

export function PartnerContent() {
  const { t } = useSiteLanguage();
  const p = t.partner;

  const FAQ_ITEMS = [
    { q: p.f1q, a: p.f1a },
    { q: p.f2q, a: p.f2a },
    { q: p.f3q, a: p.f3a },
    { q: p.f4q, a: p.f4a },
    { q: p.f5q, a: p.f5a },
    { q: p.f6q, a: p.f6a },
    { q: p.f7q, a: p.f7a },
  ];

  const PC_DUTIES = [p.pcDuty1, p.pcDuty2, p.pcDuty3, p.pcDuty4, p.pcDuty5];
  const MSO_DUTIES = [p.msoDuty1, p.msoDuty2, p.msoDuty3, p.msoDuty4, p.msoDuty5];

  const IQ_FEATURES = [
    { title: p.iqF1t, body: p.iqF1b },
    { title: p.iqF2t, body: p.iqF2b },
    { title: p.iqF3t, body: p.iqF3b },
    { title: p.iqF4t, body: p.iqF4b },
  ];

  const WHO_FOR = [p.whoItem1, p.whoItem2, p.whoItem3, p.whoItem4];
  const WHAT_BRING = [p.bringItem1, p.bringItem2, p.bringItem3, p.bringItem4, p.bringItem5];

  const PROCESS_STEPS = [
    { n: '01', title: p.proc1t, body: p.proc1b },
    { n: '02', title: p.proc2t, body: p.proc2b },
    { n: '03', title: p.proc3t, body: p.proc3b },
    { n: '04', title: p.proc4t, body: p.proc4b },
    { n: '05', title: p.proc5t, body: p.proc5b },
  ];

  const [form, setForm] = useState({
    name: '', email: '', phone: '', city: '', licenseType: '', stage: '', message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [formError, setFormError] = useState('');

  function set(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setFormError('validation');
      return;
    }
    setFormError('');
    setStatus('loading');

    const serviceLabel = LICENSE_OPTIONS.find((o) => o.value === form.licenseType)?.label ?? form.licenseType;
    const stageLabel   = STAGE_OPTIONS.find((o) => o.value === form.stage)?.label ?? form.stage;
    const composedMessage =
      `[Partnership Inquiry]\n` +
      `City / Region: ${form.city || 'Not provided'}\n` +
      `License type: ${serviceLabel || 'Not specified'}\n` +
      `Stage: ${stageLabel || 'Not specified'}\n\n` +
      form.message;

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          service: 'Partnership Inquiry',
          message: composedMessage,
          smsConsentTransactional: false,
          smsConsentMarketing: false,
        }),
      });
      setStatus(res.ok ? 'success' : 'error');
    } catch {
      setStatus('error');
    }
  }

  return (
    <div className={styles.page}>

      {/* ── Hero ─────────────────────────────────────── */}
      <div className={styles.hero}>
        <div className={styles.heroCopy}>
          <span className={styles.heroTag}>{p.heroTag}</span>
          <h1>{p.heroH1a} <em>{p.heroH1em}</em> {p.heroH1b}</h1>
          <p className={styles.heroIntro}>{p.heroIntro}</p>
          <div className={styles.heroActions}>
            <a className={styles.btn} href="#inquiry-form">{p.heroBtn1}</a>
            <a className={`${styles.btn} ${styles.btnOutline}`} href="#about">{p.heroBtn2}</a>
          </div>
        </div>
        <div className={styles.heroArt}>
          <div className={styles.heroRing} />
          <div className={styles.heroPhotoWrap}>
            <Image
              src="/images/doctors/dr_le.png"
              alt="Dr. Michael Le, Medical Director — InfinityU Med Spa"
              fill
              className="object-cover"
              sizes="268px"
              priority
            />
          </div>
          <div className={styles.heroCaption}>
            <span>Dr. Michael Le</span>
            <span>Medical Director · Physician Owner</span>
          </div>
        </div>
      </div>

      {/* ── Info strip ───────────────────────────────── */}
      <div className={styles.strip}>
        <span className={styles.stripItem}>{p.strip1}</span>
        <span className={styles.stripSep}>·</span>
        <span className={styles.stripItem}>{p.strip2}</span>
        <span className={styles.stripSep}>·</span>
        <span className={styles.stripItem}>{p.strip3}</span>
        <span className={styles.stripSep}>·</span>
        <span className={styles.stripItem}>{p.strip4}</span>
      </div>

      {/* ── About Dr. Le ─────────────────────────────── */}
      <section className={styles.band} id="about">
        <div className={styles.inner}>
          <div className={styles.aboutGrid}>
            <div>
              <span className={styles.eyebrow}>{p.aboutEye}</span>
              <h2>{p.aboutH2a}<br />{p.aboutH2b}</h2>
              <div className={styles.nameplate}>
                <strong>Dr. Michael Le</strong>
                <span>Medical Director · Physician Owner</span>
                <span>Internal Medicine</span>
              </div>
            </div>
            <div>
              <p>{p.aboutP1}</p>
              <p>{p.aboutP2}</p>
              <a
                href="#inquiry-form"
                style={{ color: 'var(--p-rose)', fontSize: 14, fontWeight: 500, display: 'inline-block', marginTop: 12 }}
              >
                {p.aboutLink}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── MSO–PC model ─────────────────────────────── */}
      <section className={`${styles.band} ${styles.bandSurface}`} id="model">
        <div className={styles.inner}>
          <div style={{ maxWidth: 680 }}>
            <span className={styles.eyebrow}>{p.modelEye}</span>
            <h2>{p.modelH2}</h2>
            <p>{p.modelP}</p>
          </div>
          <div className={styles.splitCards}>
            <div className={`${styles.splitCard} ${styles.splitCardPc}`}>
              <p className={styles.cardLabel}>{p.pcLabel}</p>
              <h3>{p.pcH3}</h3>
              <p style={{ fontSize: 14 }}>{p.pcP}</p>
              <ul className={styles.dutyList}>
                {PC_DUTIES.map((item) => (
                  <li key={item}><span className={styles.dotRose}>·</span>{item}</li>
                ))}
              </ul>
            </div>
            <div className={`${styles.splitCard} ${styles.splitCardMso}`}>
              <p className={styles.cardLabel}>{p.msoLabel}</p>
              <h3>{p.msoH3}</h3>
              <p style={{ fontSize: 14 }}>{p.msoP}</p>
              <ul className={styles.dutyList}>
                {MSO_DUTIES.map((item) => (
                  <li key={item}><span className={styles.dotInk}>·</span>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className={styles.legalNote}>{p.legalNote}</p>
        </div>
      </section>

      {/* ── What Dr. Le provides ─────────────────────── */}
      <section className={styles.band}>
        <div className={styles.inner}>
          <span className={styles.eyebrow}>{p.provEye}</span>
          <h2>{p.provH2}</h2>
          <div className={styles.services}>
            <div className={styles.service}>
              <p className={styles.serviceNum}>{p.svc1num}</p>
              <h3>{p.svc1h3}</h3>
              <p style={{ fontSize: 14 }}>{p.svc1p}</p>
            </div>
            <div className={styles.service}>
              <p className={styles.serviceNum}>{p.svc2num}</p>
              <h3>{p.svc2h3}</h3>
              <p style={{ fontSize: 14 }}>{p.svc2p}</p>
            </div>
            <div className={styles.service}>
              <p className={styles.serviceNum}>{p.svc3num}</p>
              <h3>{p.svc3h3}</h3>
              <p style={{ fontSize: 14 }}>{p.svc3p}</p>
            </div>
            <div className={styles.service}>
              <p className={styles.serviceNum}>{p.svc4num}</p>
              <h3>{p.svc4h3}</h3>
              <p style={{ fontSize: 14 }}>{p.svc4p}</p>
            </div>
          </div>
          <div className={styles.servicesNote}>
            <span style={{ opacity: 0.45, flexShrink: 0 }}>○</span>
            <span>{p.svcNote}</span>
          </div>
        </div>
      </section>

      {/* ── AestheticIQ ──────────────────────────────── */}
      <section className={`${styles.band} ${styles.bandSurface}`}>
        <div className={styles.inner}>
          <div style={{ maxWidth: 720 }}>
            <span className={styles.eyebrow}>{p.iqEye}</span>
            <h2>{p.iqH2}</h2>
            <p>{p.iqP1}</p>
            <p>{p.iqP2}</p>
          </div>
          <div className={styles.iqFeatures}>
            {IQ_FEATURES.map(({ title, body }) => (
              <div key={title} className={styles.iqFeature}>
                <h4>{title}</h4>
                <p style={{ fontSize: 14 }}>{body}</p>
              </div>
            ))}
          </div>
          <div className={styles.iqRequired}>{p.iqRequired}</div>
        </div>
      </section>

      {/* ── Who this is for ──────────────────────────── */}
      <section className={styles.band}>
        <div className={styles.inner}>
          <div className={styles.whoGrid}>
            <div>
              <span className={styles.eyebrow}>{p.whoEye}</span>
              <h2>{p.whoH2}</h2>
              <ul className={styles.checklist}>
                {WHO_FOR.map((item) => (
                  <li key={item}><span className={styles.chk}>—</span>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <span className={styles.eyebrow}>{p.bringEye}</span>
              <h2>{p.bringH2}</h2>
              <ul className={styles.checklist}>
                {WHAT_BRING.map((item) => (
                  <li key={item}><span className={styles.chk}>—</span>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Process ──────────────────────────────────── */}
      <section className={`${styles.band} ${styles.bandSurface}`}>
        <div className={styles.inner}>
          <div className={styles.processGrid}>
            <div>
              <span className={styles.eyebrow}>{p.procEye}</span>
              <h2>{p.procH2}</h2>
              <p>{p.procP}</p>
            </div>
            <div>
              {PROCESS_STEPS.map(({ n, title, body }) => (
                <div key={n} className={styles.step}>
                  <span className={styles.stepN}>{n}</span>
                  <div>
                    <h4>{title}</h4>
                    <p>{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────── */}
      <section className={styles.band}>
        <div className={styles.inner} style={{ maxWidth: 860 }}>
          <span className={styles.eyebrow}>{p.faqEye}</span>
          <h2>{p.faqH2}</h2>
          <div className={styles.faqWrap}>
            {FAQ_ITEMS.map(({ q, a }) => (
              <details key={q}>
                <summary>
                  {q} <span className={styles.faqPlus} aria-hidden="true">+</span>
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Inquiry form ─────────────────────────────── */}
      <section className={`${styles.band} ${styles.bandNight}`} id="inquiry-form">
        <div className={styles.inner}>
          <div className={styles.formGrid}>
            <div>
              <span className={styles.eyebrow}>{p.formEye}</span>
              <h2>{p.formH2}</h2>
              <p>{p.formP}</p>
              <div className={styles.avail}>{p.formAvail}</div>
            </div>
            <div>
              {status === 'success' ? (
                <div className={styles.formSuccess}>
                  <div className={styles.formSuccessCheck}>✓</div>
                  <h3>{p.successH3}</h3>
                  <p>{p.successP}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className={styles.formGroup}>
                    <label htmlFor="partner-name">{p.formName}</label>
                    <input
                      id="partner-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => set('name', e.target.value)}
                      className={styles.formInput}
                      placeholder="Your full name"
                    />
                  </div>
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label htmlFor="partner-email">{p.formEmail}</label>
                      <input
                        id="partner-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => set('email', e.target.value)}
                        className={styles.formInput}
                        placeholder="your@email.com"
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="partner-phone">{p.formPhone}</label>
                      <input
                        id="partner-phone"
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => set('phone', e.target.value)}
                        className={styles.formInput}
                        placeholder="(555) 123-4567"
                      />
                    </div>
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="partner-city">{p.formCity}</label>
                    <input
                      id="partner-city"
                      type="text"
                      autoComplete="address-level2"
                      value={form.city}
                      onChange={(e) => set('city', e.target.value)}
                      className={styles.formInput}
                      placeholder="e.g. Orange County, Los Angeles"
                    />
                  </div>
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label htmlFor="partner-license">{p.formLicense}</label>
                      <select
                        id="partner-license"
                        value={form.licenseType}
                        onChange={(e) => set('licenseType', e.target.value)}
                        className={styles.formSelect}
                      >
                        {LICENSE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                      </select>
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="partner-stage">{p.formStage}</label>
                      <select
                        id="partner-stage"
                        value={form.stage}
                        onChange={(e) => set('stage', e.target.value)}
                        className={styles.formSelect}
                      >
                        {STAGE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="partner-message">{p.formMessage}</label>
                    <textarea
                      id="partner-message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => set('message', e.target.value)}
                      className={styles.formTextarea}
                      placeholder={p.formMessagePh}
                    />
                  </div>
                  <p className={styles.formNote}>{p.formNote}</p>
                  {formError && <span className={styles.formError}>{p.formError}</span>}
                  {status === 'error' && (
                    <span className={styles.formError}>{p.submitError}</span>
                  )}
                  <button
                    type="submit"
                    className={`${styles.btn} ${styles.btnNight}`}
                    disabled={status === 'loading'}
                  >
                    {status === 'loading' ? p.formSending : p.formSubmit}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Disclaimer ───────────────────────────────── */}
      <section className={styles.band}>
        <div className={styles.inner}>
          <div className={styles.disclaimerWrap}>
            <p className={styles.disclaimerLabel}>{p.discLabel}</p>
            <p>{p.discP}</p>
          </div>
        </div>
      </section>

    </div>
  );
}
