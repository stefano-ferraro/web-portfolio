export default function About({ t }) {
  return (
    <section className="section" id="chi-sono" aria-labelledby="chi-t">
      <div className="wrap about">
        <div className="about__text">
          <div className="section__head">
            <span className="label reveal">{t.about.label}</span>
            <h2 id="chi-t" className="h2 reveal d1">{t.about.title}</h2>
          </div>
          {t.about.text.map((p, i) => <p key={i} className={`reveal d${i + 1}`}>{p}</p>)}
        </div>
        <ul className="rack reveal d2">
          <li className="rack__head" aria-hidden="true"><span>RACK-01</span><span>4U · online</span></li>
          {t.about.creds.map((c) => (
            <li key={c.v} className="unit">
              <span className="unit__k">{c.k}</span>
              <span className="unit__v"><b>{c.v}</b><small>{c.m}</small></span>
              <span className="leds" aria-hidden="true"><i /><i /><i /></span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
