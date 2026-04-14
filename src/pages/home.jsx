import React, { useState, useEffect, useRef, useCallback } from "react";
import "./home.css";

const TX = {
  en: {
    heroBadge:    "Cairo's Premier Ticketing Platform",
    heroH1a:      "Unforgettable",
    heroH1em:     "Experiences",
    heroH1b:      "Await You",
    heroSub:      "From electrifying concerts to thought-provoking talks — discover, book, and experience the best events in Egypt.",
    heroExplore:  "Explore Events",
    heroBrowse:   "Browse All",
    statEvents:   "Events",
    statCities:   "Cities",
    statAttendees:"Attendees",
    featLabel:    "Featured Event",
    featVenue:    "Cairo Opera House",
    featTitle:    "Cairo Jazz & Blues Festival 2025",
    featDate:     "July 18-20, 2025",
    featLoc:      "Cairo Opera House, Garden City",
    featDesc:     "Three nights of world-class jazz, blues, and soul music under the Cairo sky. Featuring 30+ international and local artists, food stalls, and art installations.",
    featPrice:    "From EGP 350",
    featPriceSub: "per person",
    featBadge:    "Selling Fast",
    featBtn:      "Book Tickets",
    catLabel:     "Browse by Category",
    catTitle:     "Find what moves you",
    cats:         ["All", "Music", "Comedy", "Theatre", "Talks", "Workshops", "Community"],
    upcomingLabel:"Upcoming Events",
    upcomingSub:  "Don't miss out — tickets go fast",
    bookNow:      "Book Now",
    ticketsLeft:  "left",
    whyLabel:     "Your gateway to extraordinary experiences",
    whyTitle:     "Why TicketWave?",
    whyDesc:      "TicketWave is Egypt's fastest growing event ticketing platform. We connect passionate audiences with world-class events — from intimate jazz nights to stadium concerts. Secure booking, instant e-tickets, and unmatched customer support.",
    whyBtn:       "Book Your Tickets",
    feats: [
      { img: "/images/ticketwave12.png", alt: "E-Tickets", title: "Instant E-Tickets", desc: "Delivered to your inbox in seconds" },
      { img: "/images/ticketwave13.png", alt: "Support",   title: "24/7 Support",      desc: "Always here when you need us" },
      { img: "/images/ticketwave14.png", alt: "Secure",    title: "Secure Payments",   desc: "SSL encrypted & PCI compliant" },
      { img: "/images/ticketwave15.png", alt: "Refunds",   title: "Easy Refunds",      desc: "Hassle-free cancellation policy" },
    ],
    bookLabel:   "Book Your Tickets",
    bookTitle:   "Secure your spot in minutes",
    formName:    "Full Name",
    formEmail:   "Email Address",
    formTickets: "Number of Tickets",
    formEvent:   "Select Event",
    formSubmit:  "Confirm Booking",
    formSuccess: "Booked!",
    namePH:      "Ahmed Hassan",
    emailPH:     "ahmed@example.com",
    testiLabel:  "What People Say",
    testiTitle:  "Thousands of happy attendees",
    testimonials: [
      { text: "TicketWave made booking so seamless. Got my tickets in 30 seconds!", name: "Sara Khalil",  role: "Music Lover",       initials: "SK" },
      { text: "Best ticketing experience in Egypt. The Arabic support is perfect!", name: "Omar Farouk", role: "Theatre Enthusiast", initials: "OF" },
      { text: "As an organizer, the platform tools are incredibly powerful and intuitive.", name: "Nour Hesham", role: "Event Organizer", initials: "NH" },
      { text: "Attended TEDx Cairo through TicketWave — the process was flawless.", name: "Karim Adel",  role: "Tech Entrepreneur",  initials: "KA" },
    ],
    newsTitle:       "Stay in the Loop",
    newsSub:         "Get early access to tickets and exclusive offers",
    newsPlaceholder: "Your email address",
    newsBtn:         "Subscribe",
    footerTag:       "Your gateway to extraordinary experiences.",
    quickLinks:      "Quick Links",
    legal:           "Legal",
    contact:         "Contact",
    fLinks:  ["Home", "Events", "Categories", "About", "Book Now"],
    fLegal:  ["Privacy Policy", "Terms of Service"],
    copy:    "© 2025 TicketWave. All rights reserved.",
  },
  ar: {
    heroBadge:    "المنصة الأولى للتذاكر في القاهرة",
    heroH1a:      "تجارب لا",
    heroH1em:     "تُنسى",
    heroH1b:      "تنتظرك",
    heroSub:      "من الحفلات الموسيقية المثيرة إلى المحادثات الملهمة — اكتشف واحجز وعش أفضل الفعاليات في مصر.",
    heroExplore:  "استكشف الفعاليات",
    heroBrowse:   "تصفح الكل",
    statEvents:   "فعالية",
    statCities:   "مدينة",
    statAttendees:"حاضر",
    featLabel:    "الفعالية المميزة",
    featVenue:    "دار أوبرا القاهرة",
    featTitle:    "مهرجان القاهرة للجاز والبلوز 2025",
    featDate:     "١٨–٢٠ يوليو ٢٠٢٥",
    featLoc:      "دار أوبرا القاهرة، جاردن سيتي",
    featDesc:     "ثلاث ليالٍ من موسيقى الجاز والبلوز والسول على مستوى عالمي تحت سماء القاهرة. يضم أكثر من ٣٠ فناناً محلياً ودولياً، أكشاك طعام، ومنشآت فنية.",
    featPrice:    "من ٣٥٠ جنيه",
    featPriceSub: "للشخص",
    featBadge:    "يُباع بسرعة",
    featBtn:      "احجز التذاكر",
    catLabel:     "تصفح حسب الفئة",
    catTitle:     "اكتشف ما يحرّكك",
    cats:         ["الكل", "موسيقى", "كوميديا", "مسرح", "محادثات", "ورش عمل", "مجتمع"],
    upcomingLabel:"الفعاليات القادمة",
    upcomingSub:  "لا تفوّت الفرصة — التذاكر تنتهي بسرعة",
    bookNow:      "احجز الآن",
    ticketsLeft:  "متبقية",
    whyLabel:     "بوابتك لتجارب استثنائية",
    whyTitle:     "لماذا تيكت ويف؟",
    whyDesc:      "تيكت ويف هي منصة بيع تذاكر الفعاليات الأسرع نمواً في مصر. نربط الجماهير الشغوفة بفعاليات عالمية المستوى — من حفلات الجاز الصغيرة إلى حفلات الاستاد. حجز آمن، تذاكر إلكترونية فورية، ودعم عملاء لا مثيل له.",
    whyBtn:       "احجز تذاكرك",
    feats: [
      { img: "/images/ticketwave12.png", alt: "تذاكر",   title: "تذاكر إلكترونية فورية", desc: "تصل إلى بريدك الوارد في ثوانٍ" },
      { img: "/images/ticketwave13.png", alt: "دعم",     title: "دعم ٢٤/٧",              desc: "دائماً هنا عندما تحتاجنا" },
      { img: "/images/ticketwave14.png", alt: "أمان",    title: "دفع آمن",               desc: "مشفّر بـ SSL ومتوافق مع PCI" },
      { img: "/images/ticketwave15.png", alt: "استرداد", title: "استرداد سهل",           desc: "سياسة إلغاء بدون متاعب" },
    ],
    bookLabel:   "احجز تذاكرك",
    bookTitle:   "احجز مكانك في دقائق",
    formName:    "الاسم الكامل",
    formEmail:   "البريد الإلكتروني",
    formTickets: "عدد التذاكر",
    formEvent:   "اختر الفعالية",
    formSubmit:  "تأكيد الحجز",
    formSuccess: "تم الحجز!",
    namePH:      "أحمد حسن",
    emailPH:     "ahmed@example.com",
    testiLabel:  "ماذا يقول الناس",
    testiTitle:  "آلاف الحاضرين السعداء",
    testimonials: [
      { text: "تيكت ويف جعل الحجز سلساً جداً. حصلت على تذاكري في ٣٠ ثانية!", name: "سارة خليل", role: "محبة للموسيقى",   initials: "SK" },
      { text: "أفضل تجربة لشراء التذاكر في مصر. الدعم باللغة العربية مثالي!", name: "عمر فاروق", role: "عاشق المسرح",     initials: "OF" },
      { text: "كمنظّم للفعاليات، أدوات المنصة قوية للغاية وسهلة الاستخدام.",  name: "نور هشام",  role: "منظّم فعاليات",   initials: "NH" },
      { text: "حضرت TEDx القاهرة عبر تيكت ويف — كانت العملية سلسة تماماً.",   name: "كريم عادل", role: "رائد أعمال تقني", initials: "KA" },
    ],
    newsTitle:       "ابقَ على اطلاع",
    newsSub:         "احصل على وصول مبكر للتذاكر وعروض حصرية",
    newsPlaceholder: "بريدك الإلكتروني",
    newsBtn:         "اشترك",
    footerTag:       "بوابتك لتجارب استثنائية.",
    quickLinks:      "روابط سريعة",
    legal:           "قانوني",
    contact:         "تواصل معنا",
    fLinks:  ["الرئيسية", "الفعاليات", "الفئات", "عن المنصة", "احجز الآن"],
    fLegal:  ["سياسة الخصوصية", "شروط الخدمة"],
    copy:    "© ٢٠٢٥ تيكت ويف. جميع الحقوق محفوظة.",
  },
};

const EVENTS = {
  en: [
    { cat: "music",     key: "music",     img: "/images/ticketwave6.png",  title: "Cairokee Live in Concert",        date: "Jun 14, 2025", venue: "Cairo Stadium",            tickets: 120, price: "EGP 250", free: false },
    { cat: "comedy",    key: "comedy",    img: "/images/ticketwave7.png",  title: "Stand-Up Night with Ahmed Magdy", date: "Jun 21, 2025", venue: "El Sawy Culturewheel",     tickets: 45,  price: "EGP 180", free: false },
    { cat: "theatre",   key: "theatre",   img: "/images/ticketwave8.png",  title: "Romeo & Juliet Arabic Theatre",   date: "Jul 5, 2025",  venue: "National Theatre",         tickets: 80,  price: "EGP 200", free: false },
    { cat: "talks",     key: "talks",     img: "/images/ticketwave9.png",  title: "TEDx Cairo: Future Minds",        date: "Jul 12, 2025", venue: "AUC New Cairo",            tickets: 200, price: "EGP 300", free: false },
    { cat: "workshops", key: "workshops", img: "/images/ticketwave10.png", title: "Photography Masterclass",         date: "Jul 19, 2025", venue: "GrEEK Campus",             tickets: 30,  price: "EGP 450", free: false },
    { cat: "community", key: "community", img: "/images/ticketwave11.png", title: "Nile Cleanup Community Day",      date: "Aug 2, 2025",  venue: "Corniche El Nile",         tickets: 500, price: "Free",    free: true  },
  ],
  ar: [
    { cat: "music",     key: "music",     img: "/images/ticketwave6.png",  title: "كايروكي حفلة مباشرة",            date: "١٤ يونيو ٢٠٢٥", venue: "استاد القاهرة",              tickets: 120, price: "٢٥٠ جنيه", free: false },
    { cat: "comedy",    key: "comedy",    img: "/images/ticketwave7.png",  title: "ليلة ستاند آب مع أحمد مجدي",    date: "٢١ يونيو ٢٠٢٥", venue: "رواق السوي الثقافي",         tickets: 45,  price: "١٨٠ جنيه", free: false },
    { cat: "theatre",   key: "theatre",   img: "/images/ticketwave8.png",  title: "روميو وجولييت - مسرح عربي",     date: "٥ يوليو ٢٠٢٥",  venue: "المسرح القومي",              tickets: 80,  price: "٢٠٠ جنيه", free: false },
    { cat: "talks",     key: "talks",     img: "/images/ticketwave9.png",  title: "TEDx القاهرة: عقول المستقبل",   date: "١٢ يوليو ٢٠٢٥", venue: "الجامعة الأمريكية بالقاهرة", tickets: 200, price: "٣٠٠ جنيه", free: false },
    { cat: "workshops", key: "workshops", img: "/images/ticketwave10.png", title: "ماستركلاس التصوير الفوتوغرافي", date: "١٩ يوليو ٢٠٢٥", venue: "الحرم اليوناني",             tickets: 30,  price: "٤٥٠ جنيه", free: false },
    { cat: "community", key: "community", img: "/images/ticketwave11.png", title: "يوم تنظيف نهر النيل المجتمعي", date: "٢ أغسطس ٢٠٢٥",  venue: "كورنيش النيل",               tickets: 500, price: "مجاناً",    free: true  },
  ],
};

const CAT_KEYS = ["all", "music", "comedy", "theatre", "talks", "workshops", "community"];

function usePiano() {
  const ctxRef   = useRef(null);
  const timerRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const getCtx = useCallback(() => {
    if (!ctxRef.current) {
      ctxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    return ctxRef.current;
  }, []);

  const playNote = useCallback((ctx, freq, startTime, duration, vel = 0.22) => {
    const osc  = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    const filt = ctx.createBiquadFilter();

    osc.type  = "triangle";
    osc2.type = "sine";
    osc.frequency.setValueAtTime(freq, startTime);
    osc2.frequency.setValueAtTime(freq * 2.001, startTime);

    filt.type = "lowpass";
    filt.frequency.setValueAtTime(2800, startTime);

    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(vel, startTime + 0.006);
    gain.gain.setValueAtTime(vel, startTime + 0.06);
    gain.gain.exponentialRampToValueAtTime(vel * 0.55, startTime + 0.25);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filt);
    osc2.connect(filt);
    filt.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc2.start(startTime);
    osc.stop(startTime + duration + 0.05);
    osc2.stop(startTime + duration + 0.05);
  }, []);

  const MOONLIGHT = [
    { f: 138.59, t: 0.00, d: 2.8,  v: 0.10 },
    { f: 164.81, t: 0.00, d: 0.55, v: 0.13 },
    { f: 207.65, t: 0.00, d: 0.55, v: 0.13 },
    { f: 277.18, t: 0.00, d: 0.55, v: 0.13 },
    { f: 164.81, t: 0.20, d: 0.50, v: 0.11 },
    { f: 207.65, t: 0.40, d: 0.50, v: 0.11 },
    { f: 277.18, t: 0.60, d: 0.50, v: 0.11 },
    { f: 164.81, t: 0.80, d: 0.50, v: 0.11 },
    { f: 207.65, t: 1.00, d: 0.50, v: 0.11 },
    { f: 277.18, t: 1.20, d: 0.50, v: 0.11 },
    { f: 415.30, t: 0.00, d: 1.20, v: 0.20 },
    { f: 493.88, t: 1.20, d: 0.80, v: 0.20 },
    { f: 659.25, t: 2.00, d: 1.60, v: 0.22 },
    { f: 138.59, t: 2.80, d: 2.8,  v: 0.10 },
    { f: 164.81, t: 2.80, d: 0.50, v: 0.11 },
    { f: 207.65, t: 3.00, d: 0.50, v: 0.11 },
    { f: 277.18, t: 3.20, d: 0.50, v: 0.11 },
    { f: 164.81, t: 3.40, d: 0.50, v: 0.11 },
    { f: 207.65, t: 3.60, d: 0.50, v: 0.11 },
    { f: 277.18, t: 3.80, d: 0.50, v: 0.11 },
    { f: 739.99, t: 2.80, d: 0.90, v: 0.20 },
    { f: 659.25, t: 3.70, d: 0.70, v: 0.20 },
    { f: 554.37, t: 4.40, d: 1.20, v: 0.22 },
    { f: 110.00, t: 5.60, d: 2.8,  v: 0.10 },
    { f: 164.81, t: 5.60, d: 0.50, v: 0.11 },
    { f: 220.00, t: 5.80, d: 0.50, v: 0.11 },
    { f: 277.18, t: 6.00, d: 0.50, v: 0.11 },
    { f: 164.81, t: 6.20, d: 0.50, v: 0.11 },
    { f: 220.00, t: 6.40, d: 0.50, v: 0.11 },
    { f: 277.18, t: 6.60, d: 0.50, v: 0.11 },
    { f: 493.88, t: 5.60, d: 0.90, v: 0.20 },
    { f: 440.00, t: 6.50, d: 0.70, v: 0.20 },
    { f: 415.30, t: 7.20, d: 1.20, v: 0.22 },
    { f: 138.59, t: 8.40, d: 2.8,  v: 0.10 },
    { f: 164.81, t: 8.40, d: 0.50, v: 0.11 },
    { f: 207.65, t: 8.60, d: 0.50, v: 0.11 },
    { f: 277.18, t: 8.80, d: 0.50, v: 0.11 },
    { f: 164.81, t: 9.00, d: 0.50, v: 0.11 },
    { f: 207.65, t: 9.20, d: 0.50, v: 0.11 },
    { f: 277.18, t: 9.40, d: 0.50, v: 0.11 },
    { f: 415.30, t: 8.40, d: 1.60, v: 0.20 },
    { f: 554.37, t: 10.00, d: 2.20, v: 0.22 },
  ];

  const LOOP_S = 12.8;

  const scheduleLoop = useCallback(() => {
    const ctx = getCtx();
    if (ctx.state === "suspended") ctx.resume();
    const now = ctx.currentTime;
    MOONLIGHT.forEach(n => playNote(ctx, n.f, now + n.t, n.d, n.v));
    timerRef.current = setTimeout(scheduleLoop, LOOP_S * 1000 - 200);
  }, [getCtx, playNote]);

  const toggle = useCallback(() => {
    if (playing) {
      clearTimeout(timerRef.current);
      setPlaying(false);
    } else {
      scheduleLoop();
      setPlaying(true);
    }
  }, [playing, scheduleLoop]);

  useEffect(() => () => clearTimeout(timerRef.current), []);
  return { playing, toggle };
}

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setVisible(true); obs.unobserve(el); }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function MusicNotes({ active }) {
  const [notes, setNotes] = useState([]);
  useEffect(() => {
    if (!active) return;
    const symbols = ["♪", "♫", "♩", "♬"];
    const id = setInterval(() => {
      const note = {
        id: Date.now(),
        symbol: symbols[Math.floor(Math.random() * symbols.length)],
        x: Math.random() * 85 + 5,
        hue: Math.random() * 60 + 30,
      };
      setNotes(prev => [...prev.slice(-8), note]);
      setTimeout(() => setNotes(prev => prev.filter(n => n.id !== note.id)), 2800);
    }, 700);
    return () => clearInterval(id);
  }, [active]);

  return (
    <div className="musicNotes" aria-hidden="true">
      {notes.map(n => (
        <span
          key={n.id}
          className="musicNote"
          style={{ left: `${n.x}vw`, color: `hsl(${n.hue},90%,68%)` }}
        >
          {n.symbol}
        </span>
      ))}
    </div>
  );
}

function FloatCard({ imgSrc, imgAlt, title, meta, price }) {
  return (
    <div className="floatCard">
      <img className="floatCardIcon" src={imgSrc} alt={imgAlt} />
      <div>
        <p className="floatCardTitle">{title}</p>
        <p className="floatCardMeta">{meta}</p>
      </div>
      <span className="floatCardPrice">{price}</span>
    </div>
  );
}

function EventCard({ event, bookLabel }) {
  const catStyles = {
    music:     { tag: "tagMusic",     bg: "cardImgMusic"     },
    comedy:    { tag: "tagComedy",    bg: "cardImgComedy"    },
    theatre:   { tag: "tagTheatre",   bg: "cardImgTheatre"   },
    talks:     { tag: "tagTalks",     bg: "cardImgTalks"     },
    workshops: { tag: "tagWorkshop",  bg: "cardImgWorkshop"  },
    community: { tag: "tagCommunity", bg: "cardImgCommunity" },
  };
  const c = catStyles[event.key] || {};
  const [ref, visible] = useReveal();

  return (
    <div ref={ref} className={`eventCard ${visible ? "eventCardVisible" : ""}`}>
      <div className={`cardImg ${c.bg}`}>
        <img className="cardThumb" src={event.img} alt={event.title} />
        <span className={`catTag ${c.tag}`}>{event.cat.toUpperCase()}</span>
        <span className="ticketsLeft">
          <img src="/images/ticketwave19.png" alt="" />
          {event.tickets}
        </span>
      </div>
      <div className="cardBody">
        <h3 className="cardTitle">{event.title}</h3>
        <p className="cardInfo">
          {event.date}
          <br />
          {event.venue}
        </p>
        <div className="cardFooter">
          <span className={`cardPrice ${event.free ? "cardPriceFree" : ""}`}>{event.price}</span>
          <button className="btn btnPrimary btnSm">{bookLabel}</button>
        </div>
      </div>
    </div>
  );
}

const Home = ({ lang }) => {
  const t    = TX[lang];
  const isAr = lang === "ar";
  const { playing, toggle: togglePiano } = usePiano();
  const [activeCat, setActiveCat] = useState("all");
  const [booked, setBooked]       = useState(false);

  const filteredEvents = (EVENTS[lang] || EVENTS.en).filter(
    e => activeCat === "all" || e.key === activeCat
  );

  const handleBook = () => {
    setBooked(true);
    setTimeout(() => setBooked(false), 2600);
  };

  const [featRef,  featVis]  = useReveal();
  const [catRef,   catVis]   = useReveal();
  const [whyRef,   whyVis]   = useReveal();
  const [bookRef,  bookVis]  = useReveal();
  const [testiRef, testiVis] = useReveal();
  const [newsRef,  newsVis]  = useReveal();

  return (
    <div className={`home ${isAr ? "homeRtl" : ""}`}>

      <MusicNotes active={playing} />

      <button
        className={`pianoBtn ${playing ? "pianoBtnOn" : ""}`}
        onClick={togglePiano}
        title="Toggle Classic Piano"
        aria-label="Toggle piano music"
      >
        <img src="/images/ticketwave16.png" alt="Piano" />
      </button>

      <section className="hero" id="home">
        <div className="heroBg" />
        <div className="heroNoise" />

        <div className="heroContent">
          <span className="heroBadge">
            <img src="/images/ticketwave1.png" alt="" />
            {t.heroBadge}
          </span>
          <h1 className="heroH1">
            {t.heroH1a}
            <em>{t.heroH1em}</em>
            {t.heroH1b}
          </h1>
          <p className="heroSub">{t.heroSub}</p>
          <div className="heroBtns">
            <button className="btn btnPrimary">{t.heroExplore}</button>
            <button className="btn btnOutline">{t.heroBrowse}</button>
          </div>
          <div className="heroStats">
            <div className="stat"><span className="statNum">500+</span><span className="statLabel">{t.statEvents}</span></div>
            <div className="stat"><span className="statNum">12</span><span className="statLabel">{t.statCities}</span></div>
            <div className="stat"><span className="statNum">200K+</span><span className="statLabel">{t.statAttendees}</span></div>
          </div>
        </div>

        <div className="heroCards">
          <FloatCard imgSrc="/images/ticketwave2.png" imgAlt="TEDx"         title="TEDx Cairo"          meta="Jul 12 · AUC"             price="EGP 300" />
          <FloatCard imgSrc="/images/ticketwave3.png" imgAlt="Jazz"         title="Cairo Jazz Festival"  meta="Jul 18–20 · Opera House"  price="EGP 350" />
          <FloatCard imgSrc="/images/ticketwave4.png" imgAlt="Romeo Juliet" title="Romeo & Juliet"       meta="Jul 5 · National Theatre" price="EGP 200" />
        </div>
      </section>

      <section
        ref={featRef}
        className={`section featured ${featVis ? "sectionVisible" : ""}`}
        id="events"
      >
        <div className="container">
          <p className="sectionLabel">{t.featLabel}</p>
          <div className="featuredInner">
            <div className="featuredImg">
              <img src="/images/ticketwave5.png" alt="Cairo Jazz Festival" />
              <span className="featuredBadge">{t.featBadge}</span>
            </div>
            <div className="featuredBody">
              <p className="sectionLabel">{t.featVenue}</p>
              <h2 className="featuredTitle">{t.featTitle}</h2>
              <ul className="eventMeta">
                <li>
                  <img src="/images/ticketwave17.png" alt="Date" />
                  {t.featDate}
                </li>
                <li>
                  <img src="/images/ticketwave18.png" alt="Location" />
                  {t.featLoc}
                </li>
              </ul>
              <p className="featuredDesc">{t.featDesc}</p>
              <p className="featuredPrice">
                {t.featPrice} <small>{t.featPriceSub}</small>
              </p>
              <button className="btn btnPrimary btnLg">{t.featBtn}</button>
            </div>
          </div>
        </div>
      </section>

      <section
        ref={catRef}
        className={`section categories ${catVis ? "sectionVisible" : ""}`}
        id="categories"
      >
        <div className="container">
          <div className="sectionHeader">
            <p className="sectionLabel">{t.catLabel}</p>
            <h2 className="sectionTitle">{t.catTitle}</h2>
          </div>

          <div className="catFilters">
            {CAT_KEYS.map((key, i) => (
              <button
                key={key}
                className={`catBtn ${activeCat === key ? "catBtnActive" : ""}`}
                onClick={() => setActiveCat(key)}
              >
                {t.cats[i]}
              </button>
            ))}
          </div>

          <p className="sectionLabel">{t.upcomingLabel}</p>
          <p className="upcomingSub">{t.upcomingSub}</p>

          <div className="eventsGrid">
            {filteredEvents.map((ev, i) => (
              <EventCard key={`${ev.key}-${i}`} event={ev} bookLabel={t.bookNow} />
            ))}
          </div>
        </div>
      </section>

      <section
        ref={whyRef}
        className={`section why ${whyVis ? "sectionVisible" : ""}`}
        id="about"
      >
        <div className="container">
          <div className="whyGrid">
            <div className="whyText">
              <p className="sectionLabel">{t.whyLabel}</p>
              <h2 className="sectionTitle">{t.whyTitle}</h2>
              <p className="whyDesc">{t.whyDesc}</p>
              <button className="btn btnPrimary">{t.whyBtn}</button>
            </div>
            <div className="whyFeats">
              {t.feats.map((f, i) => (
                <div key={i} className="whyFeat" style={{ animationDelay: `${i * 0.1}s` }}>
                  <img className="whyFeatIcon" src={f.img} alt={f.alt} />
                  <h4 className="whyFeatTitle">{f.title}</h4>
                  <p className="whyFeatDesc">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        ref={bookRef}
        className={`section booking ${bookVis ? "sectionVisible" : ""}`}
        id="booking"
      >
        <div className="container containerCenter">
          <p className="sectionLabel">{t.bookLabel}</p>
          <h2 className="sectionTitle">{t.bookTitle}</h2>
          <div className="formCard">
            <div className="formGrid">
              <div className="formRow">
                <label className="formLabel">{t.formName}</label>
                <input className="formInput" type="text" placeholder={t.namePH} />
              </div>
              <div className="formRow">
                <label className="formLabel">{t.formEmail}</label>
                <input className="formInput" type="email" placeholder={t.emailPH} />
              </div>
              <div className="formRow">
                <label className="formLabel">{t.formTickets}</label>
                <input className="formInput" type="number" min="1" max="20" defaultValue="1" />
              </div>
              <div className="formRow">
                <label className="formLabel">{t.formEvent}</label>
                <select className="formInput">
                  {(EVENTS[lang] || EVENTS.en).map((e, i) => (
                    <option key={i}>{e.title}</option>
                  ))}
                </select>
              </div>
            </div>
            <button
              className={`btn btnPrimary formSubmit ${booked ? "formSubmitSuccess" : ""}`}
              onClick={handleBook}
            >
              {booked ? t.formSuccess : t.formSubmit}
            </button>
          </div>
        </div>
      </section>

      <section
        ref={testiRef}
        className={`section testimonials ${testiVis ? "sectionVisible" : ""}`}
      >
        <div className="container">
          <div className="sectionHeader sectionHeaderCenter">
            <p className="sectionLabel">{t.testiLabel}</p>
            <h2 className="sectionTitle">{t.testiTitle}</h2>
          </div>
          <div className="testiGrid">
            {t.testimonials.map((te, i) => (
              <div key={i} className="testiCard" style={{ animationDelay: `${i * 0.1}s` }}>
                <p className="testiStars">★★★★★</p>
                <p className="testiText">"{te.text}"</p>
                <div className="testiAuthor">
                  <div className="testiAvatar">{te.initials}</div>
                  <div>
                    <p className="testiName">{te.name}</p>
                    <p className="testiRole">{te.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        ref={newsRef}
        className={`newsletter ${newsVis ? "sectionVisible" : ""}`}
      >
        <div className="container containerCenter">
          <h2 className="newsletterTitle">{t.newsTitle}</h2>
          <p className="newsletterSub">{t.newsSub}</p>
          <div className="newsletterForm">
            <input className="newsletterInput" type="email" placeholder={t.newsPlaceholder} />
            <button className="newsletterBtn">{t.newsBtn}</button>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footerTop">
            <div>
              <p className="footerLogo">Ticket<span>Wave</span></p>
              <p className="footerTag">{t.footerTag}</p>
            </div>
            <div className="footerCol">
              <h4>{t.quickLinks}</h4>
              {t.fLinks.map((l, i) => <a key={i} href="#">{l}</a>)}
            </div>
            <div className="footerCol">
              <h4>{t.legal}</h4>
              {t.fLegal.map((l, i) => <a key={i} href="#">{l}</a>)}
            </div>
            <div className="footerCol">
              <h4>{t.contact}</h4>
              <a href="mailto:hello@ticketwave.eg">hello@ticketwave.eg</a>
              <a href="tel:+201000000000">+20 100 000 0000</a>
              <a href="#">Cairo, Egypt</a>
            </div>
          </div>
          <p className="footerCopy">{t.copy}</p>
        </div>
      </footer>

    </div>
  );
};

export default Home;