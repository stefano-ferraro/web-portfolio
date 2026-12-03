import Nav from "../components/Nav.jsx";
import Hero from "../components/Hero.jsx";
import Ticker from "../components/Ticker.jsx";
import Works from "../components/Works.jsx";
import Skills from "../components/Skills.jsx";
import Pipeline from "../components/Pipeline.jsx";
import About from "../components/About.jsx";
import Contact from "../components/Contact.jsx";
import Footer from "../components/Footer.jsx";
import { usePageEffects } from "../lib/useEffects.js";
import { useEmail } from "../lib/useEmail.js";

export default function Home({ t, lang }) {
  usePageEffects();
  const email = useEmail();
  return (
    <>
      <Nav t={t} lang={lang} page="home" />
      <main id="main">
        <Hero t={t} />
        <Ticker items={t.ticker} />
        <Works t={t} lang={lang} />
        <Skills t={t} />
        <Pipeline t={t} />
        <About t={t} />
        <Contact t={t} email={email} />
      </main>
      <Footer t={t} />
    </>
  );
}
