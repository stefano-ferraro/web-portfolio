export default function About({ t }) {
  return (
    <section className="section" id="chi-sono" aria-labelledby="chi-t">
      <div className="wrap about">
        <figure className="cam reveal">
          <img src="/assets/stefano-profile.jpg" alt={t.about.photoAlt} width="1200" height="1600" loading="lazy" decoding="async" />
          <figcaption aria-hidden="true">
            <span><i /> REC</span>
            <span>CAM-01 · {t.about.photoPlace}</span>
          </figcaption>
        </figure>
        <div className="about__main">
          <div className="section__head">
            <span className="label reveal">{t.about.label}</span>
            <h2 id="chi-t" className="h2 reveal d1">{t.about.title}</h2>
          </div>
          <div className="about__text">
            {t.about.text.map((p, i) => <p key={i} className={`reveal d${i + 1}`}>{p}</p>)}
          </div>
          <ul className="rack reveal d2">
            <li className="rack__head" aria-hidden="true"><span>RACK-01</span><span>{t.about.rack}</span></li>
            {t.about.units.map((c) => (
              <li key={c.v} className={"unit" + (c.k === t.about.units[0].k ? " unit--work" : "")}>
                <span className="unit__k">{c.k}</span>
                <span className="unit__v"><b>{c.v}</b><small>{c.m}</small></span>
                <span className="leds" aria-hidden="true"><i /><i /><i /></span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
