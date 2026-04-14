import React from "react";
import "./header.css";

const Header = ({ lang, onToggleLang }) => {
  const t = {
    en: {
      home: "Home",
      events: "Events",
      categories: "Categories",
      about: "About",
      book: "Book Now",
      toggle: "عربي",
      flagSrc: "/images/ticketwave20.png",
      flagAlt: "Egypt flag",
    },
    ar: {
      home: "الرئيسية",
      events: "الفعاليات",
      categories: "الفئات",
      about: "عن المنصة",
      book: "احجز الآن",
      toggle: "English",
      flagSrc: "/images/ticketwave21.png",
      flagAlt: "US flag",
    },
  };

  const tx = t[lang];

  return (
    <header className={`header ${lang === "ar" ? "headerRtl" : ""}`}>

      <div className="headerLogo">
        Ticket<span>Wave</span>
      </div>

      <nav className="headerNav">
        <a href="#home">{tx.home}</a>
        <a href="#events">{tx.events}</a>
        <a href="#categories">{tx.categories}</a>
        <a href="#about">{tx.about}</a>
      </nav>

      <div className="headerActions">
        <button className="langBtn" onClick={onToggleLang}>
          <img className="langFlag" src={tx.flagSrc} alt={tx.flagAlt} />
          <span className="langLabel">{tx.toggle}</span>
        </button>
        <button className="btn btnPrimary">{tx.book}</button>
      </div>

    </header>
  );
};

export default Header;