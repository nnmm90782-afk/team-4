import "./Footer.css";

const Footer = () => {
  return (
    <div>
      <footer className="footer">
        <div className="footer-logo">Logo</div>

        <nav className="footer-nav">
          <a href="/">Главная</a>
          <a href="/about">О нас</a>
          <a href="/services">Услуги</a>
          <a href="/contacts">Контакты</a>
        </nav>

        <p className="footer-copy">© 2026 Все права защищены.</p>
      </footer>
    </div>
  );
};

export default Footer;
