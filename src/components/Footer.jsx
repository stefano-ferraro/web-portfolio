export default function Footer({ t }) {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <span>© 2026 Stefano Ferraro · {t.footer.place}</span>
        <span>{t.footer.made}</span>
        <nav aria-label="Link">
          <a href={t.contact.linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={t.contact.githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>
        </nav>
      </div>
    </footer>
  );
}
