import "../styles/invitation.css";
import "../styles/gratitude.css";
import Countdown from "../components/Countdown";
import RevealSection from "../components/RevealSection";
import {
  Church,
  Building2,
  Shirt
} from "lucide-react";

function Hero() {
  return (
    <div className="invitation-container">

      {/* PORTADA */}
      <section className="hero">

        <div className="hero-decoration"></div>

        <div className="hero-content">

          <p className="hero-subtitle">
            CON LA BENDICIÓN DE DIOS Y DE MIS PADRES
          </p>

          <div className="hero-divider">
            <span></span>
            <span className="divider-diamond">✧</span>
            <span></span>
          </div>

          <h1>Mis XV Años</h1>

          <h2>Yatziri</h2>

          <p className="hero-invitation">
            Me encantaría que compartieras conmigo
            este día tan especial.
          </p>

          <div className="hero-divider">
            <span></span>
            <span className="divider-diamond">✧</span>
            <span></span>
          </div>

          <div className="scroll-indicator">

            <span className="scroll-text">
              DESCUBRE
            </span>

            <span className="scroll-line"></span>

            <span className="scroll-arrow">
              ↓
            </span>

          </div>
        </div>
      </section>


{/* AGRADECIMIENTO ESPECIAL */}

{/* AGRADECIMIENTO ESPECIAL */}
<RevealSection className="gratitude-section">

  <span className="gratitude-ornament">✧</span>

  <p className="section-subtitle">
    CON AMOR Y AGRADECIMIENTO
  </p>

  <h2>A las personas más especiales de mi vida</h2>

  <div className="gratitude-divider">
    <span></span>
    <span>♡</span>
    <span></span>
  </div>

  <div className="gratitude-person">
    <p className="gratitude-role">A mi mamá</p>
    <h3>Cirila Trejo García</h3>
  </div>

  <div className="gratitude-person">
    <p className="gratitude-role">A mi madrina</p>
    <h3>Yesenia Salinas Trejo</h3>
  </div>

  <p className="gratitude-text">
    Gracias por su amor, apoyo y por acompañarme
    en cada paso de mi vida. Este momento tan
    especial no sería lo mismo sin ustedes.
  </p>

  <p className="gratitude-highlight">
    Con todo mi cariño, ¡gracias por ser parte de mi historia!
  </p>

  <span className="gratitude-ornament">✧</span>

</RevealSection>




      {/* CUENTA REGRESIVA */}
      <RevealSection className="countdown-section">
        <p className="section-subtitle">
          SE ACERCA UN DÍA INOLVIDABLE
        </p>

        <Countdown />

      </RevealSection>


      {/* CEREMONIA RELIGIOSA */}
      <RevealSection className="event-section">
        <span className="event-icon"><Church /></span>
        <p className="section-subtitle">
          ACOMPÁÑAME A CELEBRAR
        </p>
        <h2>Ceremonia religiosa</h2>
        <p className="event-time">
          13:00 horas
        </p>
        <p className="event-place">
          Parroquia Santiago Apóstol
        </p>

        <p className="event-address">
          C. Riva Palacio 244, Chalco Centro, 56600 Chalco de Díaz Covarrubias, Méx.
        </p>

        <a
            className="location-button"
            href="https://www.google.com/maps?q=Parroquia+Santiago+Apóstol,+C.+Riva+Palacio+244,+Chalco+Centro,+Chalco+de+Díaz+Covarrubias,+Méx."
            target="_blank"
            rel="noopener noreferrer"
          >
            VER UBICACIÓN
          </a>

      </RevealSection>


      {/* RECEPCIÓN */}
      <RevealSection className="event-section reception-section">

        <span className="event-icon"><Building2 /></span>

        <p className="section-subtitle">
          DESPUÉS DE LA CEREMONIA
        </p>

        <h2>Recepción</h2>

        <p className="event-time">
          18:00 horas
        </p>

        <p className="event-place">
          Salón Santa Cruz
        </p>

        <p className="event-address">
          Sta. Cruz 3, San Sebastián, 56600 Chalco de Díaz Covarrubias, Méx.
        </p>
        <a
          className="location-button"
          href="https://www.google.com/maps?q=Salon+Santa+Cruz,+Sta.+Cruz+3,+San+Sebastian,+56600+Chalco+de+Díaz+Covarrubias,+Méx."
          target="_blank"
          rel="noopener noreferrer"
        >
          VER UBICACIÓN
        </a>
        

      </RevealSection>


      {/* CÓDIGO DE VESTIMENTA */}
      <RevealSection className="event-section">

  <span className="event-icon"><Shirt /></span>

  <p className="section-subtitle">
    CÓDIGO DE VESTIMENTA
  </p>

  <h2>Formal</h2>
  <div className="dresscode-note">
    <span>♡</span>
    <p>
      El color <strong>verde olivo</strong> estará reservado
      exclusivamente para la quinceañera.
    </p>
    <p>
      Agradeceremos su comprensión.
    </p>
  </div>


  

</RevealSection>


{/* AGRADECIMIENTO FINAL */}
<RevealSection className="final-gratitude">

  <span className="final-ornament">✧</span>

  <h2>Gracias por acompañarme</h2>

  <p>
    Mi corazón se llena de alegría al poder compartir
    contigo este momento tan especial.
  </p>

  <p>
   Gracias por acompañarme en la celebración de mis XV años 
   y por hacer que este día sea un recuerdo inolvidable.
  </p>

  <div className="final-divider">
    <span></span>
    <span>♡</span>
    <span></span>
  </div>

  <h3>Con cariño, Yatziri</h3>

  <span className="final-ornament">✧</span>

</RevealSection>


    </div>
  );
}

export default Hero; 