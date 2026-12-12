import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

import { Music2, Pause, Play, Heart } from "lucide-react";

import {
  Envelope,
  BirthdayCard,
  HeartDivider,
  BibleVerse,
  Hero,
} from "../../components";

import esther from "../../assets/images/esther/3.png";
import { CONFIG } from "../../config/esther";
import { EstherRosioStyles } from "./styles";

const SUNFLOWERS = Array.from({ length: 18 }, (_, index) => ({
  id: index + 1,
  style: {
    // Distribución variada: evita que todos aparezcan en una misma línea.
    "--left": `${(index * 37 + 7) % 96}%`,
    "--size": `${18 + (index % 5) * 7}px`,
    "--duration": `${12 + (index % 6) * 2}s`,
    "--delay": `${-(index * 1.4)}s`,
    "--drift": `${index % 2 === 0 ? 1 : -1}`,
    "--rotation": `${(index % 4) * 18 - 27}deg`,
  } as CSSProperties,
}));


const LOVE_MESSAGES = [
  // Tus frases originales
  "Te quiero ❤️",
  "Te extraño muchísimo.",
  "Eres la mujer a quien más quiero en la vida.",
  "Eres una mujer muy especial para mí.",
  "Te adoro, mi niña hermosa.",
  "Eres mi princesita hermosa.",
  "Mi pedacito de cielo. ☁️",
  "Te quiero, mi niña hermosa.",
  "Me encanta cuando sonríes.",
  "Te amo ❤️",

  // Más frases románticas
  "Eres mi pensamiento favorito.",
  "Qué bonita eres, Esther.",
  "Siempre tendrás un lugar especial en mi corazón.",
  "Tu sonrisa ilumina mis días.",
  "Si pudiera, te daría un abrazo ahora mismo.",
  "Eres una bendición en mi vida.",
  "Me encantas tal y como eres.",
  "No sabes cuánto te quiero.",
  "Eres mi flor más bonita. 🌻",
  "Ojalá pudiera verte ahora.",
  "Me haces sonreír con solo recordarte.",
  "Eres un regalo hermoso de la vida.",
  "Nunca olvides lo especial que eres.",
  "Te mando un millón de besitos.",
  "Mi niña bonita, te adoro.",
  "Eres mi rayito de sol. ☀️",
  "Qué suerte la mía de haberte conocido.",
  "Siempre deseo verte feliz.",
  "Tu sonrisa es mi debilidad.",
  "Te llevo siempre en mi corazón.",
  "Eres más bonita que mil girasoles.",
  "Quisiera abrazarte muy fuerte.",
  "Me encanta tu forma de ser.",
  "Eres una persona maravillosa.",
  "No hay flor que supere tu belleza.",
  "Te pienso más de lo que imaginas.",
  "Mi corazón siempre te guarda cariño.",
  "Que nunca te falten motivos para sonreír.",
  "Eres mi pedacito de felicidad.",
  "Hoy y siempre deseo lo mejor para ti.",
  "Te mereces todo lo bonito del mundo.",
  "Si sonríes, mi día ya es más bonito.",
  "Un besito para mi princesita.",
  "Eres única, nunca lo olvides.",
  "Te quiero más de lo que las palabras pueden decir.",
  "Siempre serás alguien muy especial para mí.",
];

const EstherRosio = () => {
  const [musicOn, setMusicOn] = useState(false);
  const [musicError, setMusicError] = useState("");
  const [isOpenCard, setIsOpenCard] = useState(false);
  const [activeMessage, setActiveMessage] = useState("");
  const [messageKey, setMessageKey] = useState(0);

  const audioRef = useRef<HTMLAudioElement>(null);

  const params = new URLSearchParams(window.location.search);

  const nombreInvitado = params.get("invitado")?.trim() || "Familia invitada";



  async function toggleMusic() {
    const audio = audioRef.current;

    if (!audio) return;

    try {
      if (audio.paused) {
        await audio.play();
        setMusicOn(true);
        setMusicError("");
      } else {
        audio.pause();
        setMusicOn(false);
      }
    } catch {
      setMusicOn(false);
      setMusicError("No se pudo reproducir la música. Inténtalo nuevamente.");
    }
  }

  // =========================================
  // ABRIR INVITACIÓN
  // =========================================

  async function openInvitation() {
    setIsOpenCard(true);

    const audio = audioRef.current;

    if (!audio) return;

    try {
      if (audio.currentTime === 0) {
        audio.currentTime = 0;
      }

      await audio.play();

      setMusicOn(true);
      setMusicError("");
    } catch {
      setMusicOn(false);
      setMusicError(
        "No se pudo reproducir la música. Puedes activarla desde el botón.",
      );
    }
  }
  const handleSunflowerClick = () => {
    const randomIndex = Math.floor(Math.random() * LOVE_MESSAGES.length);

    setActiveMessage(LOVE_MESSAGES[randomIndex]);
    setMessageKey((previous) => previous + 1);
  };

  useEffect(() => {
    if (!activeMessage) return;

    const timeout = window.setTimeout(() => {
      setActiveMessage("");
    }, 3000);

    return () => window.clearTimeout(timeout);
  }, [activeMessage, messageKey]);

  return (
    <>
      <EstherRosioStyles />

      <main className="esther-rosio-page">
        {!isOpenCard ? (
          <Envelope
            coupleName="Con Cariño"
            guestName="Esther Rosio Correa C."
            setOpenCard={openInvitation}
          />
        ) : (
          <>
            {/* =====================================
                TARJETA PRINCIPAL
            ===================================== */}

            <BirthdayCard image={esther} nombreInvitado={nombreInvitado} />

            <HeartDivider width="280px" size={22} />

            {/* =====================================
                VERSÍCULO BÍBLICO
            ===================================== */}

            <BibleVerse
              frase="Este es el día que hizo el Señor; alegrémonos y gocémonos en él."
              cita="Salmos 118:24"
            />

            <HeartDivider width="280px" size={22} />

            {/* =====================================
                PORTADA PRINCIPAL
            ===================================== */}

            <section className="hero" id="inicio">
              <div
                className="hero-image"
                role="img"
                aria-label="Fotografía de Esther Rosio"
              />

              <div className="hero-overlay" />
              {/* CONTENIDO DE PORTADA */}

              <div className="hero-content">
                <p className="script">
                  Un día especial, una vida llena de bendiciones y muchos
                  motivos para celebrar.
                </p>

                <div className="hero-divider">
                  <span />
                  <Heart size={18} />
                  <span />
                </div>

                <p className="hero-kicker">
                  <span />
                  CELEBRAMOS LA VIDA
                  <span />
                </p>

                <h1>Esther Rosio</h1>

                <div className="hero-divider">
                  <span />
                  <Heart size={16} />
                  <span />
                </div>

                <p className="hero-date">12 DE DICIEMBRE</p>

                <p className="body-copy">
                  Que este nuevo año de vida esté lleno de alegría, amor, salud
                  y hermosos momentos. Que Dios ilumine siempre tu camino.
                </p>
              </div>

              <div className="hero-bottom">CON CARIÑO Y BUENOS DESEOS</div>
            </section>

            {/* =====================================
                INTRODUCCIÓN
            ===================================== */}

            <section className="intro">
              <p className="eyebrow">UN DÍA PARA RECORDAR</p>

              <h2>
                Hoy celebramos <em>tu vida</em>
              </h2>

              <p className="body-copy">
                Hay fechas que se convierten en recuerdos especiales. Hoy es una
                oportunidad para agradecer por la vida, compartir sonrisas y
                disfrutar de cada momento.
              </p>

              <p className="script">¡Feliz cumpleaños!</p>
            </section>

            <HeartDivider width="280px" size={22} />

            {/* =====================================
                MENSAJE ESPECIAL
            ===================================== */}

            <section className="letter-section">
              <div className="letter-card">
                <p className="script">Querida Esther:</p>

                <p>
                  Hoy quiero desearte un cumpleaños maravilloso. Hay recuerdos
                  que conservan un lugar especial, incluso cuando el tiempo y la
                  distancia hacen que los caminos se separen.
                </p>

                <p>
                  Siempre he admirado la persona que eres y deseo que la vida te
                  regale muchas razones para sonreír.
                </p>

                <p>
                  Que Dios bendiga tus sueños, ilumine tus pasos y te acompañe
                  en cada nuevo comienzo.
                </p>

                <p className="script">Con muchísimo cariño.</p>
              </div>
            </section>

            <HeartDivider width="280px" size={22} />

            {/* =====================================
                GALERÍA DE FOTOGRAFÍAS
            ===================================== */}

            <section className="gallery-section">
              <div className="section-heading">
                <p className="eyebrow">MOMENTOS ESPECIALES</p>

                <h2>
                  Recuerdos <em>inolvidables</em>
                </h2>

                <p className="body-copy">
                  Cada fotografía guarda una historia, una sonrisa y un momento
                  que merece ser recordado.
                </p>
              </div>

              <Hero images={CONFIG.gallery} />
            </section>

            <HeartDivider width="280px" size={22} />

            {/* =====================================
                MENSAJE FINAL
            ===================================== */}

            <section className="final-section">
              <Heart size={32} color="#C7A45A" strokeWidth={1.5} />

              <p className="script">Que nunca falten motivos para sonreír</p>

              <h2>¡Feliz cumpleaños!</h2>

              <p className="body-copy">
                Que Dios te regale muchos años más de vida, llenos de amor, paz
                y felicidad.
              </p>
            </section>

            {/* =====================================
                PIE DE PÁGINA
            ===================================== */}

            <footer className="footer">
              <Heart size={25} strokeWidth={1.5} />

              <p className="script">Con cariño</p>

              <h2>Xavier M. Acuña</h2>

              <span className="footer-line" />

              <p>UN RECUERDO ESPECIAL PARA UN DÍA ESPECIAL</p>

              <small>HECHO CON CARIÑO</small>
            </footer>
          </>
        )}

        {/* =====================================
            CONTROL DE MÚSICA
        ===================================== */}

        {isOpenCard && (
          <>
            <button
              type="button"
              className={`music-button ${musicOn ? "is-playing" : ""}`}
              onClick={toggleMusic}
              aria-label={musicOn ? "Pausar música" : "Reproducir música"}
            >
              {musicOn ? <Pause size={17} /> : <Play size={17} />}

              <Music2 size={17} />

              <span>{musicOn ? "Pausar música" : "Reproducir música"}</span>
            </button>

            {musicError && <p className="music-error">{musicError}</p>}
          </>
        )}

        {/* =====================================
            AUDIO
        ===================================== */}

        <audio
          ref={audioRef}
          src="/music/amorporsiempre.mp3"
          loop
          preload="none"
        />
      </main>

      {/* GIRASOLES INTERACTIVOS EN TODA LA PÁGINA */}
      {isOpenCard && (
        <>
          <div className="floating-sunflowers" aria-label="Girasoles interactivos">
            {SUNFLOWERS.map((flower) => (
              <button
                key={flower.id}
                type="button"
                className="sunflower-button"
                style={flower.style}
                onClick={handleSunflowerClick}
                aria-label="Descubrir un mensaje especial"
                title="Tócame 🌻"
              >
                🌻
              </button>
            ))}
          </div>

          {activeMessage && (
            <div
              key={messageKey}
              className="sunflower-message"
              role="status"
              aria-live="polite"
            >
              <span className="message-heart" aria-hidden="true">♥</span>
              <p>{activeMessage}</p>
              <span className="message-flower" aria-hidden="true">🌻</span>
            </div>
          )}
        </>
      )}
    </>
  );
};

export default EstherRosio;
