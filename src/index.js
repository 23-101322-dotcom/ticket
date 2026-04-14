import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import Header from "./components/header";
import Home from "./pages/home";

const flipStyle = document.createElement("style");
flipStyle.textContent = `
  .tw-flip-overlay {
    position: fixed;
    inset: 0;
    background: #d4a843;
    z-index: 9998;
    transform: scaleX(0);
    transform-origin: left;
    pointer-events: none;
    will-change: transform;
  }
  .tw-flip-overlay--animate {
    animation: tw-flip 0.72s cubic-bezier(0.86, 0, 0.07, 1) forwards;
  }
  @keyframes tw-flip {
    0%   { transform: scaleX(0); transform-origin: left; }
    50%  { transform: scaleX(1); transform-origin: left; }
    51%  { transform: scaleX(1); transform-origin: right; }
    100% { transform: scaleX(0); transform-origin: right; }
  }
`;
document.head.appendChild(flipStyle);

/* ── App ── */
function App() {
  const [lang, setLang]         = useState("en");
  const [flipping, setFlipping] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir  = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const handleToggleLang = () => {
    if (flipping) return;
    setFlipping(true);
    setTimeout(() => {
      setLang(prev => (prev === "en" ? "ar" : "en"));
    }, 360);
    setTimeout(() => setFlipping(false), 730);
  };

  return (
    <>

      <div className={`tw-flip-overlay ${flipping ? "tw-flip-overlay--animate" : ""}`} />


      <Header lang={lang} onToggleLang={handleToggleLang} />
      <main style={{ paddingTop: "70px" }}>
        <Home lang={lang} />
      </main>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<React.StrictMode><App /></React.StrictMode>);