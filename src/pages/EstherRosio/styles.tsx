
// styles.ts
import { Global, css } from "@emotion/react";
import { styled } from "@mui/material/styles";
import rosio from "../../assets/images/esther/11.png";

export function EstherRosioStyles() {
  return (
    <Global
      styles={css`
        @import url("https://fonts.googleapis.com/css2?family=Parisienne&display=swap");

        .esther-rosio-page {
          --cream: #fff8e9;
          --paper: #f5ebd5;
          --ink: #3f4038;
          --muted: #77786e;
          --burgundy: #63764b;
          --gold: #c7a45a;
          --line: #e5d8b9;

          width: 100%;
          min-height: 100vh;
          overflow-x: clip;
          overflow-y: visible;
          position: relative;
          box-sizing: border-box;
          font-family: "DM Sans", sans-serif;
          color: var(--ink);
          background: var(--cream);
          font-synthesis: none;
          text-rendering: optimizeLegibility;
          -webkit-font-smoothing: antialiased;
        }

        .esther-rosio-page section {
          padding: 100px 24px;
          text-align: center;
        }

        .esther-rosio-page h1,
        .esther-rosio-page h2,
        .esther-rosio-page h3 {
          font-family: "Cormorant Garamond", serif;
          font-weight: 500;
          margin-top: 0;
        }

        .esther-rosio-page p {
          margin-top: 0;
        }

        .esther-rosio-page h2 {
          font-size: clamp(2.5rem, 5vw, 4.1rem);
          line-height: 1.02;
          margin-bottom: 24px;
        }

        .esther-rosio-page h2 em {
          color: var(--burgundy);
          font-weight: 400;
        }

        .esther-rosio-page .eyebrow {
          color: var(--burgundy);
          font-size: 0.69rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          margin: 0 0 18px;
        }

        .esther-rosio-page .script {
          font-family: "Parisienne", cursive;
          font-size: clamp(1.8rem, 4vw, 2.7rem);
          margin: 0 0 8px;
        }

        .esther-rosio-page .body-copy {
          color: var(--muted);
          line-height: 1.9;
          max-width: 590px;
          margin: 0 auto 28px;
          font-size: 0.96rem;
        }

        .esther-rosio-page .small-note {
          color: #929187;
          font-size: 0.77rem;
          margin: 25px auto 0;
          max-width: 520px;
          line-height: 1.7;
        }

        .esther-rosio-page .muted {
          color: var(--muted);
        }
        /* =========================================
           GIRASOLES INTERACTIVOS - TODA LA PÁGINA
        ========================================= */

        .floating-sunflowers {
          position: fixed;
          inset: 0;
          width: 100%;
          height: 100vh;
          overflow: hidden;
          pointer-events: none;
          z-index: 20;
        }

        .floating-sunflowers .sunflower-button {
          position: absolute;
          left: var(--left);
          bottom: -55px;
          display: block;
          padding: 0;
          border: 0;
          background: transparent;
          color: inherit;
          font-size: var(--size);
          line-height: 1;
          opacity: 0;
          cursor: pointer;
          pointer-events: auto;
          touch-action: manipulation;
          filter: drop-shadow(0 2px 5px #00000035);
          animation: sunflower-rise var(--duration) linear infinite;
          animation-delay: var(--delay);
          will-change: transform, opacity;
        }

        .floating-sunflowers .sunflower-button:hover {
          filter: drop-shadow(0 0 12px #e9bb39);
        }

        .floating-sunflowers .sunflower-button:focus-visible {
          outline: 2px solid #c7a45a;
          outline-offset: 5px;
          border-radius: 50%;
        }

        .sunflower-message {
          position: fixed;
          z-index: 40;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: min(340px, calc(100vw - 40px));
          padding: 28px 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          text-align: center;
          background: #fffdf4;
          border: 1px solid #e4d3a9;
          border-radius: 22px;
          box-shadow: 0 15px 50px #00000025, 0 0 30px #e9d8a866;
          pointer-events: none;
          animation: message-appear 0.5s ease both;
        }

        .sunflower-message p {
          margin: 0;
          color: #63764b;
          font-family: "Parisienne", cursive;
          font-size: clamp(1.7rem, 6vw, 2.2rem);
          line-height: 1.3;
        }

        .sunflower-message .message-heart {
          color: #d88a91;
          font-size: 25px;
          animation: heart-beat 1s ease-in-out infinite;
        }

        .sunflower-message .message-flower {
          font-size: 30px;
          animation: flower-bounce 1.5s ease-in-out infinite;
        }

        @keyframes sunflower-rise {
          0% {
            transform: translate3d(0, 0, 0) rotate(0deg) scale(0.75);
            opacity: 0;
          }
          8% { opacity: 0.95; }
          25% {
            transform: translate3d(calc(35px * var(--drift)), -25vh, 0)
              rotate(calc(var(--rotation) * 0.5)) scale(0.95);
            opacity: 0.9;
          }
          50% {
            transform: translate3d(calc(-25px * var(--drift)), -55vh, 0)
              rotate(var(--rotation)) scale(1);
            opacity: 0.85;
          }
          75% {
            transform: translate3d(calc(30px * var(--drift)), -85vh, 0)
              rotate(calc(var(--rotation) * -0.5)) scale(0.9);
            opacity: 0.75;
          }
          100% {
            transform: translate3d(calc(-15px * var(--drift)), -115vh, 0)
              rotate(0deg) scale(0.8);
            opacity: 0;
          }
        }

        @keyframes message-appear {
          from {
            opacity: 0;
            transform: translate(-50%, -40%) scale(0.8);
          }
          to {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
          }
        }

        @keyframes heart-beat {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.25); }
        }

        @keyframes flower-bounce {
          0%, 100% { transform: translateY(0) rotate(-5deg); }
          50% { transform: translateY(-7px) rotate(5deg); }
        }

        /* =========================================
           MÚSICA
        ========================================= */

        .esther-rosio-page .music-button {
          position: fixed;
          z-index: 50;
          top: 18px;
          right: 18px;
          display: flex;
          align-items: center;
          gap: 9px;
          border: 1px solid #ffffff85;
          background: #fffdf0e8;
          color: var(--ink);
          border-radius: 999px;
          padding: 11px 15px;
          box-shadow: 0 4px 20px #00000012;
          cursor: pointer;
          font-size: 0.75rem;
        }

        .esther-rosio-page .music-button.is-playing {
          background: var(--burgundy);
          color: white;
        }

        .esther-rosio-page .music-error {
          position: fixed;
          z-index: 50;
          top: 62px;
          right: 18px;
          max-width: min(320px, calc(100vw - 36px));
          margin: 0;
          padding: 9px 12px;
          border-radius: 8px;
          background: #fffdf0;
          color: #9b2c2c;
          font-size: 0.75rem;
          box-shadow: 0 4px 20px #00000012;
        }

        /* =========================================
           PORTADA
        ========================================= */

        .esther-rosio-page .hero-image,
        .esther-rosio-page .hero-overlay {
          position: absolute;
          inset: 0;
          z-index: -2;
        }

        .esther-rosio-page .hero-image {
          background-image: url(${rosio});
          background-size: cover;
          background-position: center 45%;
        }

        .esther-rosio-page .hero-overlay {
          z-index: -1;
          background: linear-gradient(
            180deg,
            #20251f5c,
            #24291f70 48%,
            #1f241f9c
          );
        }

        .esther-rosio-page .hero-content {
          position: relative;
          z-index: 2;
          max-width: 900px;
          width: 100%;
          animation: jn-appear 0.9s ease-out both;
        }

        .esther-rosio-page .hero-kicker {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 13px;
          letter-spacing: 0.28em;
          font-size: 0.95rem;
        }

        .esther-rosio-page .hero-kicker span {
          width: 30px;
          height: 1px;
          background: #e2d1ae;
        }

        .esther-rosio-page .hero .script {
          margin-top: 50px;
          color: #f3e4c7;
        }

        .esther-rosio-page .hero h1 {
          font-size: clamp(3.3rem, 10vw, 7.5rem);
          line-height: 0.96;
          margin: 12px 0 26px;
          text-wrap: balance;
        }

        .esther-rosio-page .hero-divider {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 14px;
          color: #e2c99b;
          margin-bottom: 24px;
        }

        .esther-rosio-page .hero-divider span {
          height: 1px;
          width: 50px;
          background: #e2c99b;
        }

        .esther-rosio-page .hero-date {
          letter-spacing: 0.12em;
          font-size: 0.85rem;
          margin-bottom: 34px;
        }

        .esther-rosio-page .hero-bottom {
          position: absolute;
          z-index: 2;
          bottom: 25px;
          font-size: 0.58rem;
          letter-spacing: 0.25em;
          color: #ffffffc9;
        }

        /* =========================================
           BOTONES
        ========================================= */

        .esther-rosio-page .button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          border: 0;
          border-radius: 2px;
          padding: 14px 23px;
          font-size: 0.78rem;
          letter-spacing: 0.02em;
          text-decoration: none;
          cursor: pointer;
          transition: transform 0.2s, background 0.2s;
        }

        .esther-rosio-page .button:hover {
          transform: translateY(-2px);
        }

        .esther-rosio-page .button-light {
          color: white;
          border: 1px solid #ffffffa6;
          background: #ffffff13;
        }

        .esther-rosio-page .button-light:hover {
          background: #ffffff28;
        }

        .esther-rosio-page .button-dark {
          background: var(--burgundy);
          color: white;
        }

        .esther-rosio-page .button-dark:hover {
          background: #4c2633;
        }

        /* =========================================
           INTRODUCCIÓN
        ========================================= */

        .esther-rosio-page .intro {
          background: var(--paper);
        }

        .esther-rosio-page .intro .body-copy {
          margin-top: 28px;
        }

        /* =========================================
           CARTA
        ========================================= */

        .esther-rosio-page .letter-section {
          background: var(--cream);
        }

        .esther-rosio-page .letter-card {
          position: relative;
          max-width: 700px;
          margin: 0 auto;
          padding: clamp(30px, 6vw, 65px);
          background: #fffdf6;
          border: 1px solid var(--line);
          box-shadow: 0 12px 35px #5d4b2510;
          text-align: left;
          line-height: 1.9;
        }

        .esther-rosio-page .letter-card p {
          color: var(--muted);
          margin-bottom: 18px;
        }

        .esther-rosio-page .letter-card .script {
          color: var(--burgundy);
          text-align: center;
          margin-bottom: 25px;
        }

        /* =========================================
           GALERÍA
        ========================================= */

        .esther-rosio-page .gallery-section {
          background: var(--paper);
        }

        .esther-rosio-page .section-heading {
          margin-bottom: 40px;
        }

        .esther-rosio-page .section-heading .eyebrow {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
        }

        .esther-rosio-page .gallery {
          display: grid;
          grid-template-columns: 1fr 1.1fr 1fr;
          gap: 18px;
          max-width: 1050px;
          margin: auto;
          align-items: center;
        }

        .esther-rosio-page .gallery-photo {
          overflow: hidden;
          margin: 0;
          background: #e6dfd2;
        }

        .esther-rosio-page .gallery-photo img {
          display: block;
          width: 100%;
          height: 360px;
          object-fit: cover;
          transition: transform 0.6s;
        }

        .esther-rosio-page .gallery-photo:hover img {
          transform: scale(1.04);
        }

        .esther-rosio-page .photo-2 img {
          height: 430px;
        }

        /* =========================================
           FINAL Y PIE DE PÁGINA
        ========================================= */

        .esther-rosio-page .final-section {
          background: var(--cream);
        }

        .esther-rosio-page .footer {
          text-align: center;
          padding: 65px 24px 35px;
          background: #63764b;
          color: #fffaf1;
        }

        .esther-rosio-page .footer > svg {
          color: #e6d4ae;
        }

        .esther-rosio-page .footer .script {
          margin-top: 15px;
          color: #e6d4ae;
        }

        .esther-rosio-page .footer h2 {
          font-size: clamp(2.5rem, 7vw, 4.5rem);
          margin: 0 0 15px;
        }

        .esther-rosio-page .footer > p:not(.script) {
          font-size: 0.8rem;
          letter-spacing: 0.08em;
        }

        .esther-rosio-page .footer-line {
          display: block;
          height: 1px;
          width: 50px;
          background: #e6d4ae;
          margin: 28px auto;
        }

        .esther-rosio-page .footer small {
          font-size: 0.57rem;
          letter-spacing: 0.18em;
          color: #ffffffa6;
        }

        @keyframes jn-appear {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* =========================================
           RESPONSIVE
        ========================================= */

        @media (max-width: 650px) {
          .esther-rosio-page section {
            padding: 25px 20px;
          }

          .esther-rosio-page .hero {
            min-height: 100svh;
          }

          .esther-rosio-page .hero-image {
            background-position: 57% center;
          }

          .esther-rosio-page .hero .script {
            margin-top: 38px;
          }

          .esther-rosio-page .hero-date {
            line-height: 1.8;
          }

          .esther-rosio-page .music-button {
            top: 12px;
            right: 12px;
            padding: 10px 12px;
          }

          .esther-rosio-page .music-button span {
            display: none;
          }

          .esther-rosio-page .gallery {
            grid-template-columns: 1fr 1fr;
            gap: 10px;
          }

          .esther-rosio-page .gallery-photo img,
          .esther-rosio-page .photo-2 img {
            height: 230px;
          }

          .esther-rosio-page .photo-2 {
            grid-column: span 2;
            grid-row: 1;
          }

          .esther-rosio-page .photo-2 img {
            height: 300px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .floating-sunflowers .sunflower-button {
            animation: none;
            opacity: 1;
            bottom: 12%;
          }


          .esther-rosio-page *,
          .esther-rosio-page *::before,
          .esther-rosio-page *::after {
            scroll-behavior: auto !important;
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}
    />
  );
}

export const CounselorsContainer = styled("div")({
  width: "100%",
  maxWidth: "420px",
  margin: "10px auto",
  padding: "10px",
  textAlign: "center",
});

export const LocationContainer = styled("div")({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  maxWidth: "420px",
  margin: "25px auto",
  padding: "10px",
  gap: "2rem",
  textAlign: "center",
});

export const SunflowerNote = styled("p")(({ theme }) => ({
  fontFamily: "'Parisienne', cursive",
  fontSize: "clamp(1.5rem, 3vw, 2rem)",
  fontWeight: 600,
  color: "#C7A45A",
  textAlign: "center",
  lineHeight: 1.5,
  marginTop: "24px",
  textShadow: "0 2px 8px rgba(199, 164, 90, 0.20)",

  [theme.breakpoints.down("sm")]: {
    fontSize: "1.45rem",
    padding: "0 12px",
  },
}));
