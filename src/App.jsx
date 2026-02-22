import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";
import {
  Hammer,
  Wrench,
  Shield,
  Phone,
  Mail,
  MapPin,
  Menu,
  X
} from "lucide-react";
import "./index.css";
import gate from "./assets/gate1.jpg";
import welding from "./assets/fence1.jpg";
import stairs from "./assets/stairs1.jpg";
import fence from "./assets/designstair1.jpg";
import aboutImg from "./assets/aboutardi.jpg";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentSection, setCurrentSection] = useState("services"); // track current section
  const { t, i18n } = useTranslation();
  const [sent, setSent] = useState(false);




  // Map section IDs by language
  const sectionIds = {
    en: {
      services: "services",
      project: "project",
      about: "about",
      contact: "contact",
    },
    sq: {
      services: "sherbimet",
      project: "projektet",
      about: "rreth",
      contact: "kontakti",
    },
  };

  // Scroll to section and update URL hash
  const scrollToSection = (key) => {
    setCurrentSection(key); // update current section
    const lang = i18n.language || "en"; // fallback to en
    const id = sectionIds[lang]?.[key] || key; // safe access
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      window.history.replaceState(null, "", `#${id}`);
    }
    setMenuOpen(false); // close mobile menu
  };

  // Watch for language changes
  useEffect(() => {
    if (currentSection) {
      const lang = i18n.language || "en";
      const id = sectionIds[lang]?.[currentSection] || currentSection;
      const section = document.getElementById(id);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
        window.history.replaceState(null, "", `#${id}`);
      }
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.history.replaceState(null, "", window.location.pathname);
  }, [i18n.language]);

  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">
            <Hammer className="icon" />
            <span>ARDI</span>
          </div>

          {/* Desktop Links */}
          <div className="nav-links">
            <button onClick={() => scrollToSection("services")}>{t("nav.services")}</button>
            <button onClick={() => scrollToSection("project")}>{t("nav.project")}</button>
            <button onClick={() => scrollToSection("about")}>{t("nav.about")}</button>
            <button onClick={() => scrollToSection("contact")}>{t("nav.contact")}</button>
          </div>

          {/* Language Switcher */}
          <div className="lang-switcher">
            <button
              className={i18n.language === "en" ? "lang-btn active" : "lang-btn"}
              onClick={() => i18n.changeLanguage("en")}
            >
              EN
            </button>
            <button
              className={i18n.language === "sq" ? "lang-btn active" : "lang-btn"}
              onClick={() => i18n.changeLanguage("sq")}
            >
              SQ
            </button>
          </div>

          {/* Hamburger */}
          <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X className="icon" /> : <Menu className="icon" />}
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="mobile-menu">
            <button onClick={() => scrollToSection("services")}>{t("nav.services")}</button>
            <button onClick={() => scrollToSection("project")}>{t("nav.project")}</button>
            <button onClick={() => scrollToSection("about")}>{t("nav.about")}</button>
            <button onClick={() => scrollToSection("contact")}>{t("nav.contact")}</button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-grid">
          <div>
            <h1>
              {t("hero.title")} <br />
              <span>{t("hero.subtitle")}</span>
            </h1>
            <p>{t("hero.description")}</p>

            <div className="hero-buttons">
              <button
                className="outline-btn"
                onClick={() => scrollToSection("contact")}
              >
                {t("hero.contactButton")}
              </button>
            </div>
          </div>
          <div className="hero-image-container">
            <div className="hero-image">
              <Hammer className="huge-icon" />
            </div>
            <div className="experience-badge">{t("hero.experience")}</div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id={sectionIds[i18n.language]?.services || "services"} className="services">
        <div className="container">
          <h2>{t("services.title")}</h2>
          <p>{t("services.subtitle")}</p>

          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon"><Shield className="icon" /></div>
              <h3>{t("services.gates.title")}</h3>
              <p>{t("services.gates.desc")}</p>
            </div>

            <div className="service-card">
              <div className="service-icon"><Wrench className="icon" /></div>
              <h3>{t("services.structural.title")}</h3>
              <p>{t("services.structural.desc")}</p>
            </div>

            <div className="service-card">
              <div className="service-icon"><Hammer className="icon" /></div>
              <h3>{t("services.art.title")}</h3>
              <p>{t("services.art.desc")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Project Section */}
      <section id={sectionIds[i18n.language]?.project || "project"} className="portfolio">
        <div className="container">
          <h2>{t("portfolio.title")}</h2>
          <p>{t("portfolio.subtitle")}</p>

          <div className="portfolio-grid">
  {[gate, welding, stairs, fence].map((img, i) => (
    <div key={i} className="portfolio-card">
      <img src={img} alt="Metal Work" />
    </div>
  ))}
</div>
        </div>
      </section>

      {/* About Section */}
      <section id={sectionIds[i18n.language]?.about || "about"} className="about">
        <div className="container about-grid">
          <div>
            <h2>{t("about.title")}</h2>
            <p>{t("about.p1")}</p>
            <p>{t("about.p2")}</p>

            <div className="stats-grid">
              <div className="stat">
                <div className="number">500+</div>
                <div>{t("about.projects")}</div>
              </div>
              <div className="stat">
                <div className="number">25+</div>
                <div>{t("about.years")}</div>
              </div>
              <div className="stat">
                <div className="number">100%</div>
                <div>{t("about.satisfaction")}</div>
              </div>
            </div>
          </div>
          <div className="about-image">
        <img src={aboutImg} alt="Metalworker Ardi" />
        </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id={sectionIds[i18n.language]?.contact || "contact"} className="contact">
        <div className="container contact-grid">
          <div>
            <h3>{t("contact.title")}</h3>

            <div className="contact-info">
              <div className="contact-item">
                <div className="contact-icon"><Phone className="icon-small" /></div>
                <div>
                  <div className="label">{t("contact.phone")}</div>
                  <div>{t("contact.availablePhone")}</div>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon"><Mail className="icon-small" /></div>
                <div>
                  <div className="label">{t("contact.email")}</div>
                  <div>{t("contact.availableEmail")}</div>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon"><MapPin className="icon-small" /></div>
                <div>
                  <div className="label">{t("contact.location")}</div>
                  <div>{t("contact.availableLocation")}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form">
        < form
      onSubmit={(e) => {
      e.preventDefault();
      setSent(true);
      e.target.reset();
    }}
  >
    <div>
      <label>{t("contact.form.name")}</label>
      <input type="text" placeholder={t("contact.form.namePlaceholder")} />
    </div>
              <div>
                <label>{t("contact.form.email")}</label>
                <input type="email" placeholder={t("contact.form.emailPlaceholder")} />
              </div>
              <div>
                <label>{t("contact.form.message")}</label>
                <textarea placeholder={t("contact.form.messagePlaceholder")} />
              </div>
              <button type="submit">{t("contact.form.send")}</button>
              {sent && <p className="success-msg">{t("contact.sent")}</p>}
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-content">
          <div className="footer-logo">
            <Hammer className="icon" />
            <span>ARDI</span>
          </div>
          <p>{t("footer.tagline")}</p>
          <p>{t("footer.rights")}</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
