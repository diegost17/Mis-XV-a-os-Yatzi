import "../styles/invitation.css";
import "../styles/gratitude.css";
import Countdown from "../components/Countdown";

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
            Me encantaría compartir contigo
            este día tan especial.
          </p>

          <div className="hero-divider">
            <span></span>
            <span className="divider-diamond">✧</span>
            <span></span>
          </div>

          <p className="scroll-text">
            DESLIZA PARA DESCUBRIR
          </p>

          <span className="scroll-arrow">↓</span>

        </div>
      </section>


{/* AGRADECIMIENTO ESPECIAL */}

{/* AGRADECIMIENTO ESPECIAL */}
<section className="gratitude-section">

  <span className="gratitude-ornament">✧</span>

  <p className="section-subtitle">
    CON AMOR Y AGRADECIMIENTO
  </p>

  <h2>A las personas especiales de mi vida</h2>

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

</section>




      {/* CUENTA REGRESIVA */}
      <section className="countdown-section">
        <p className="section-subtitle">
          UN DÍA INOLVIDABLE SE ACERCA
        </p>

        <Countdown />

      </section>


      {/* CEREMONIA RELIGIOSA */}
      <section className="event-section">
        <span className="event-icon">✧</span>
        <p className="section-subtitle">
          ACOMPAÑAME A CELEBRAR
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

      </section>


      {/* RECEPCIÓN */}
      <section className="event-section reception-section">

        <span className="event-icon">✧</span>

        <p className="section-subtitle">
          DESPUÉS DE LA CEREMONIA
        </p>

        <h2>Recepción</h2>

        <p className="event-time">
          18:00 horas
        </p>

        <p className="event-place">
          Salon Santa Cruz
        </p>

        <p className="event-address">
          Sta. Cruz 3, San Sebastian, 56600 Chalco de Díaz Covarrubias, Méx.
        </p>
        <a
          className="location-button"
          href="https://www.google.com/maps?q=Salon+Santa+Cruz,+Sta.+Cruz+3,+San+Sebastian,+56600+Chalco+de+Díaz+Covarrubias,+Méx."
          target="_blank"
          rel="noopener noreferrer"
        >
          VER UBICACIÓN
        </a>
        

      </section>


      {/* CÓDIGO DE VESTIMENTA */}
      <section className="event-section">

        <span className="event-icon">✧</span>

        <p className="section-subtitle">
          CÓDIGO DE VESTIMENTA
        </p>

        <h2>Formal</h2>

        <p className="event-address">
          Celebremos esta ocasión con elegancia.
        </p>

      </section>


{/* AGRADECIMIENTO FINAL */}
<section className="final-gratitude">

  <span className="final-ornament">✧</span>

  <h2>Gracias por acompañarme</h2>

  <p>
    Mi corazón se llena de alegría al poder compartir
    contigo este momento tan especial.
  </p>

  <p>
    Gracias por ser parte de mis XV años y por hacer
    que este día sea un recuerdo inolvidable.
  </p>

  <div className="final-divider">
    <span></span>
    <span>♡</span>
    <span></span>
  </div>

  <h3>Con cariño, Yatziri</h3>

  <span className="final-ornament">✧</span>

</section>


    </div>
  );
}

export default Hero; 