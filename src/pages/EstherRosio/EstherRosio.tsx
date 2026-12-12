import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

import { Music2, Pause, Play, Heart } from "lucide-react";

import {
  Envelope,
  BirthdayCard,
  HeartDivider,
  BibleVerse,
  Hero,
  BirthdayCalendar,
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
  "I love you ❤️",
  "Eres mi alegría y mi inspiración.",
  "Siempre estás en mis pensamientos.",
  "Eres mi razón de sonreír.",
  "Te quiero más de lo que las palabras pueden expresar.",
  "Eres mi sol en los días nublados.",
  "Me haces sentir muy feliz.",
  "Eres la persona más maravillosa que conozco.",
  "Siempre me haces sentir especial.",
  "Eres mi todo, mi amor eterno.",
  "Te quiero con todo mi corazón.",
  "Eres la luz que ilumina mi vida.",
  "Me haces sentir completo/a y amado/a.",
  "Me haces sentir como la persona más afortunada del mundo.",
  "Eres mi refugio seguro y mi lugar feliz.",
  "Siempre me haces sentir una persona increíblemente afortunada.",
  "Eres una muy especial y única en mi vida.",
  "No puedo evitar sonreír cuando pienso en ti.",
  "Entre todas las flores del mundo, tú eres la más hermosa.",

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

  useEffect(() => {
    document.title = "¡Feliz cumpleaños, Esther! 🌻";

    return () => {
      document.title = "Momentos especiales";
    };
  }, []);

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
            coupleName="Con mucho cariño"
            guestName="Esther Rosio Correa C."
            setOpenCard={openInvitation}
          />
        ) : (
          <>
            <BirthdayCard image={esther} nombreInvitado={nombreInvitado} />
            <HeartDivider width="280px" size={22} />
            <BibleVerse
              frase="Las muchas aguas no podrán apagar el amor, ni lo ahogarán los ríos."
              cita="Cantares 8:7"
            />

            <HeartDivider width="280px" size={22} />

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
                  HOY SELEBRAMOS TU DIA
                  <span />
                </p>

                <h1>Querida Esther</h1>

                <div className="hero-divider">
                  <span />
                  <Heart size={16} />
                  <span />
                </div>

                {/* <p className="hero-date">12 DE DICIEMBRE</p> */}
                <p className="body-copy">
                  Que cada día de tu vida esté lleno de amor, alegría y momentos
                  que hagan sonreír tu corazón. Que Dios te cuide, ilumine tus
                  pasos y llene tu camino de bendiciones. Nunca dejes de brillar
                  con esa luz tan hermosa que te hace única.
                </p>
              </div>

              <div className="hero-bottom">CON CARIÑO Y MUCHO AMOR</div>
            </section>

            <section className="intro">
              <p className="eyebrow">ESTE DÍA TAN ESPECIAL</p>

              <h2>
                Quiero <em>celebrar contigo</em>
              </h2>

              <p className="body-copy">
                Hay fechas que se convierten en únicas e inolvidables, y hoy es
                una de ellas. Quiero aprovechar este momento para agradecerte
                por tu amistad, tu cariño, tu presencia en mi vida y por todos
                esos momentos tan bonitos e inolvidables que me has regalado.{" "}
                <br />
                También le agradezco a Dios por el regalo de la vida y por
                haberme permitido conocerte, compartir sonrisas, disfrutar de
                esos momentos únicos y crear recuerdos que llevaré siempre en mi
                corazón. Gracias por ser una persona tan especial y admirable.{" "}
                <br />
                Deseo que la vida nos permita volver a vernos y nos siga
                regalando muchos momentos hermosos para compartir y convrtir en
                esos momentos que nunca mueren...
              </p>
              <BirthdayCalendar />

              <p className="script">¡Feliz cumpleaños!</p>
            </section>

            <HeartDivider width="280px" size={22} />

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

            <section className="final-section">
              <Heart size={32} color="#C7A45A" strokeWidth={1.5} />

              <p className="script">Que nunca te falten motivos para sonreír</p>

              <h2>¡Feliz cumpleaños!</h2>

              <p className="body-copy">
                Que Dios te regale muchos años más de vida, llenos de amor, paz
                y felicidad.
              </p>
              <p className="body-copy">
                ¡Y que tus días sean siempre tan radiantes como tu sonrisa!
              </p>
            </section>

            <footer className="footer">
              <Heart size={25} strokeWidth={1.5} />

              <p className="script">Con cariño</p>

              <h2>Xavier M. Acuña</h2>
              <p>UN RECUERDO ESPECIAL PARA UN DÍA ESPECIAL</p>
              <span className="footer-line" />

              <p className="script">
                Tengo algunas palabras bonitas escondidas para ti... ¡Toca cada
                girasol🌻 y déjate sorprender!
              </p>
              <span className="footer-line" />
              <small>HECHO CON MUCHO CARIÑO Y AMOR</small>
            </footer>
          </>
        )}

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

        <audio
          ref={audioRef}
          src="/music/amorporsiempre.mp3"
          loop
          preload="none"
        />
      </main>

      {isOpenCard && (
        <>
          <div
            className="floating-sunflowers"
            aria-label="Girasoles interactivos"
          >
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
              <span className="message-heart" aria-hidden="true">
                ♥
              </span>
              <p>{activeMessage}</p>
              <span className="message-flower" aria-hidden="true">
                🌻
              </span>
            </div>
          )}
        </>
      )}
    </>
  );
};

export default EstherRosio;
