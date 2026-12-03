import { useState } from "react";

export default function Contact({ t, email }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch { /* clipboard non disponibile: resta il link "scrivi" */ }
  };
  const mailto = email ? `mailto:${email}?subject=${encodeURIComponent(t.contact.subject)}` : null;
  const li = t.contact.linkedinUrl.replace("https://www.linkedin.com/", "");

  return (
    <section className="section" id="contatti" aria-labelledby="contatti-t">
      <div className="wrap contact">
        <div className="section__head">
          <span className="label reveal">{t.contact.label}</span>
          <h2 id="contatti-t" className="h2 reveal d1">{t.contact.title}</h2>
          <p className="lead reveal d2">{t.contact.lead}</p>
        </div>
        <div className="console reveal d2">
          <div className="console__bar" aria-hidden="true"><i /><i /><i /><span>~/contatti</span></div>
          <div className="console__body">
            <p className="console__cmd" aria-hidden="true"><b>$</b> {t.contact.cmd}</p>
            <div className="row">
              <span className="row__k">{t.contact.email}</span>
              {email ? (
                <span className="row__v">{email}</span>
              ) : (
                <span className="row__v is-hint">{t.contact.emailHint}</span>
              )}
              {email && (
                <span className="row__a">
                  <button type="button" onClick={copy} className={copied ? "is-done" : undefined} aria-live="polite">
                    {copied ? t.contact.copied : t.contact.copy}
                  </button>
                  <a href={mailto}>{t.contact.write}</a>
                </span>
              )}
            </div>
            <div className="row">
              <span className="row__k">{t.contact.linkedin}</span>
              <span className="row__v">{li}</span>
              <span className="row__a">
                <a href={t.contact.linkedinUrl} target="_blank" rel="noopener noreferrer">{t.contact.open}</a>
              </span>
            </div>
            <div className="row">
              <span className="row__k">{t.contact.zone}</span>
              <span className="row__v">{t.contact.zoneValue}</span>
              <span />
            </div>
            <p className="console__foot" aria-hidden="true"># {t.contact.lead}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
