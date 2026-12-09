import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import "./App.css";
import invitationArt from "./assets/floral-wedding-arch.png";
import coupleAudio from "../public/Alhamdulillah.mp3";

const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Farsh%20Banquets%2C%20Mir%20Mehamood%20Pahadi%20Road%2C%20Al%20Fateh%20Colony%2C%20Kishan%20Bagh%2C%20Hyderabad";

function FamilyCard({ label, name, detail, relation }) {
  return (
    <article className="family-card">
      <p className="section-kicker">{label}</p>
      <h3>{name}</h3>
      <p className="family-detail">{detail}</p>
      <span className="gold-rule" aria-hidden="true" />
      <p className="family-relation">{relation}</p>
    </article>
  );
}

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = new Audio(coupleAudio);
    audio.loop = true;
    audio.preload = "auto";
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
    };
  }, []);

  const openInvitation = () => {
    setIsOpen(true);
    audioRef.current?.play().catch(() => {
      // Playback can be blocked by the browser's audio policy.
    });
  };

  return (
    <main className="invitation">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.section
            className="envelope-stage"
            key="envelope"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            aria-label="Junaid and Umra's engagement invitation"
          >
            <div className="stage-pattern" aria-hidden="true" />
            <div className="envelope" aria-hidden="true">
              <div className="envelope-door envelope-door-left" />
              <div className="envelope-door envelope-door-right" />
              <div className="envelope-border" />
            </div>
            <button
              className="open-invitation"
              type="button"
              onClick={openInvitation}
              aria-label="Open Junaid and Umra's engagement invitation"
            >
              <span className="seal-monogram">J&nbsp;&amp;&nbsp;U</span>
              <span className="seal-divider" aria-hidden="true" />
              <span className="seal-label">Tap to open</span>
            </button>
            <p className="stage-caption">Engagement ceremony · 14 December 2026</p>
          </motion.section>
        ) : (
          <motion.article
            className="invitation-card"
            key="invitation"
            initial={{ opacity: 0, y: 44 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <header className="hero">
              <img className="hero-art" src={invitationArt} alt="" />
              <div className="hero-content">
                <p className="arabic-blessing" lang="ar" dir="rtl">
                  بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                </p>
                <p className="hero-kicker">Engagement ceremony</p>
                <p className="hero-intro">With the blessings of Allah</p>
                <h1 className="hero-title">
                  <span>Junaid Khan</span>
                  <i>&amp;</i>
                  <span>Umra Fatima</span>
                </h1>
                <p className="hero-date">Monday · 14 December 2026</p>
                <div className="hero-dua">
                  <span className="hero-dua-ornament" aria-hidden="true">✦</span>
                  <p className="hero-dua-text">May Allah bless this new beginning with love, mercy and barakah.</p>
                  <span className="hero-dua-ameen">Ameen</span>
                </div>
              </div>
            </header>

            <div className="content-shell">
              <section className="welcome-section" aria-labelledby="welcome-heading">
                <p className="section-kicker">A joyous beginning</p>
                <h2 id="welcome-heading">Together with their families</h2>
                <p>
                  Request the honour of your presence and prayers at the engagement ceremony of
                </p>
              </section>

              <section className="family-grid" aria-label="Bride and groom details">
                <FamilyCard
                  label="The groom"
                  name="Junaid Khan"
                  detail="Optician"
                  relation="Son of Late Taj Mohammed Khan"
                />
                <div className="couple-divider" aria-hidden="true">
                  <span />
                  <i>&amp;</i>
                  <span />
                </div>
                <FamilyCard
                  label="The bride"
                  name="Umra Fatima"
                  detail="BA (Pursuing)"
                  relation="Daughter of Hamed Ali Sahab"
                />
              </section>

              <section className="date-section" aria-labelledby="date-heading">
                <p className="section-kicker">In shaa Allah</p>
                <h2 id="date-heading">Save the date</h2>
                <div className="date-lockup">
                  <span className="date-day">14</span>
                  <span className="date-month-year">
                    <span className="date-month">December</span>
                    <span className="date-year">2026</span>
                  </span>
                </div>
                <p className="weekday">Monday</p>
                <p className="hijri-date">4 Rajab 1448 AH</p>
              </section>

              <section className="venue-section" aria-labelledby="venue-heading">
                <p className="section-kicker">Venue</p>
                <h2 id="venue-heading">Farsh Banquets</h2>
                <address>
                  Mir Mehamood Pahadi Rd, Al Fateh Colony,<br />
                  Kishan Bagh, Hyderabad
                </address>
                <a
                  className="directions-link"
                  href={mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Get directions <span aria-hidden="true">↗</span>
                </a>
              </section>

              <footer className="invitation-footer">
                <span className="footer-ornament" aria-hidden="true">✦</span>
                <p>Your presence and duas will mean a lot.</p>
                <p className="footer-monogram">J&nbsp;&amp;&nbsp;U</p>
              </footer>
            </div>
          </motion.article>
        )}
      </AnimatePresence>
    </main>
  );
}
