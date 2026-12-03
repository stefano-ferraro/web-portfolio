import Nav from "../components/Nav.jsx";
import Hero from "../components/Hero.jsx";
import Ticker from "../components/Ticker.jsx";
import Services from "../components/Services.jsx";
import Pipeline from "../components/Pipeline.jsx";
import Works from "../components/Works.jsx";
import About from "../components/About.jsx";
import Contact from "../components/Contact.jsx";
import Footer from "../components/Footer.jsx";
import { usePageEffects } from "../lib/useEffects.js";
import { useEmail } from "../lib/useEmail.js";

export default function Home({ t, lang }) {
  usePageEffects();
  const email = useEmail();
  const mailHref = email ? `mailto:${email}?subject=${encodeURIComponent(t.contact.subject)}` : null;
  return (
    <>
      <Nav t={t} lang={lang} page="home" />
      <main id="main">
        <Hero t={t} mailHref={mailHref} />
        <Ticker items={t.ticker} />
        <Services t={t} />
        <Pipeline t={t} />
        <Works t={t} lang={lang} />
        <About t={t} />
        <Contact t={t} email={email} />
      </main>
      <Footer t={t} />
    </>
  );
}
