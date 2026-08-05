const features = [
  {
    number: "01",
    title: "Describe. Anfivid construye.",
    description:
      "Pide cambios con tus propias palabras y transforma estructura, contenido y estilo sin editar código.",
    bullets: [
      "Instrucciones en lenguaje natural",
      "Cambios de contenido y diseño",
      "Una experiencia sin código",
    ],
    accent: "coral",
  },
  {
    number: "02",
    title: "Mira antes de publicar.",
    description:
      "Cada ajuste aparece primero en una vista previa para que puedas decidir con calma qué llega al mundo.",
    bullets: [
      "Preview antes de publicar",
      "Producción siempre protegida",
      "Resultado visible al instante",
    ],
    accent: "lime",
  },
  {
    number: "03",
    title: "Cada versión queda contigo.",
    description:
      "Explora el historial visual y vuelve a un momento anterior sin perder el trabajo que vino después.",
    bullets: [
      "Historial visual completo",
      "Versiones inmutables",
      "Restauración sin pérdidas",
    ],
    accent: "blue",
  },
  {
    number: "04",
    title: "Publica cuando tú quieras.",
    description:
      "La preview puede seguir evolucionando mientras tu versión pública permanece intacta y estable.",
    bullets: [
      "Publicación bajo tu control",
      "Estados claros y visibles",
      "Sitio público siempre estable",
    ],
    accent: "violet",
  },
] as const;

const steps = [
  ["01", "Elige una base", "Parte desde una plantilla clara y lista para evolucionar."],
  ["02", "Cuéntale tu idea", "Escribe el cambio que imaginas como se lo dirías a una persona."],
  ["03", "Revisa el resultado", "Compara, recorre el historial y restaura si quieres probar otro camino."],
  ["04", "Hazlo público", "Publica la versión elegida cuando todo se sienta exactamente como debe."],
] as const;

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>

      <header className="site-header" id="inicio">
        <a className="brand" href="#inicio" aria-label="Anfivid, volver al inicio">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          ANFIVID
        </a>

        <nav className="main-nav" aria-label="Navegación principal">
          <a href="#caracteristicas">Características</a>
          <a href="#como-funciona">Cómo funciona</a>
        </nav>

        <a className="nav-cta" href="#proximamente">
          Próximamente <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main id="contenido">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow reveal-one">
              <span className="live-dot" aria-hidden="true" />
              Producto en desarrollo · Próximamente
            </p>
            <div className="hero-tags reveal-one" aria-label="Capacidades principales">
              <span>IA generativa</span>
              <span>Control de versiones</span>
              <span>Publicación segura</span>
            </div>
            <h1 id="hero-title" className="reveal-two">
              Tu próxima web empieza con una <em>conversación.</em>
            </h1>
            <p className="hero-description reveal-three">
              Convierte una idea en un sitio profesional con ayuda de IA.
              Describe lo que necesitas, revisa cada versión y publica solo
              cuando el resultado esté listo.
            </p>
            <div className="hero-actions reveal-four">
              <a className="button button-primary" href="#como-funciona">
                Conoce cómo funciona <span aria-hidden="true">→</span>
              </a>
              <a className="button button-quiet" href="#caracteristicas">
                Explora capacidades
              </a>
            </div>
            <p className="hero-footnote reveal-four">
              <span>Sin código</span><i /> <span>Sin perder versiones</span><i />
              <span>Tú decides cuándo publicar</span>
            </p>
          </div>

          <div className="product-stage reveal-three" aria-label="Vista conceptual del editor de Anfivid">
            <div className="orbit orbit-one" aria-hidden="true" />
            <div className="orbit orbit-two" aria-hidden="true" />
            <div className="editor-window">
              <div className="editor-topbar">
                <div className="window-controls" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="address-bar">anfivid.site/mi-proyecto</div>
                <div className="publish-state">
                  <span /> Cambios pendientes
                </div>
              </div>

              <div className="editor-body">
                <aside className="editor-history" aria-label="Historial conceptual">
                  <p className="panel-label">Historial</p>
                  <div className="history-line active">
                    <span className="history-node" />
                    <div>
                      <strong>Ahora</strong>
                      <small>Versión activa</small>
                    </div>
                  </div>
                  <div className="history-line">
                    <span className="history-node" />
                    <div>
                      <strong>Hace 8 min</strong>
                      <small>Nuevo mensaje</small>
                    </div>
                  </div>
                  <div className="history-line published">
                    <span className="history-node" />
                    <div>
                      <strong>Publicada</strong>
                      <small>Versión estable</small>
                    </div>
                  </div>
                </aside>

                <div className="editor-chat">
                  <p className="panel-label">Conversación</p>
                  <div className="chat-message user-message">
                    Haz el título más directo y agrega un acento coral.
                  </div>
                  <div className="chat-thinking">
                    <span aria-hidden="true" />
                    <span aria-hidden="true" />
                    <span aria-hidden="true" />
                    Creando una nueva versión
                  </div>
                  <div className="chat-message system-message">
                    Listo. El cambio está en preview y tu versión anterior sigue
                    disponible.
                  </div>
                  <div className="chat-input">
                    Describe el próximo cambio
                    <span aria-hidden="true">↑</span>
                  </div>
                </div>

                <div className="editor-preview">
                  <div className="preview-nav">
                    <span className="preview-logo">NORTE</span>
                    <span>Menú</span>
                  </div>
                  <div className="preview-content">
                    <p>NUEVA COLECCIÓN</p>
                    <h2>Ideas que se sienten vivas.</h2>
                    <span className="preview-copy" />
                    <span className="preview-copy short" />
                    <button type="button" tabIndex={-1}>
                      Descubrir ahora
                    </button>
                  </div>
                  <div className="cursor-note" aria-hidden="true">
                    <span className="cursor-shape" />
                    Preview lista
                  </div>
                </div>
              </div>
            </div>

            <div className="stage-badge badge-version">
              <span aria-hidden="true">↶</span>
              <div>
                <small>Siempre puedes volver</small>
                <strong>Historial intacto</strong>
              </div>
            </div>
            <div className="stage-badge badge-published">
              <span className="check-mark" aria-hidden="true">✓</span>
              <div>
                <small>Producción</small>
                <strong>Bajo tu control</strong>
              </div>
            </div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            <span>CREA SIN CÓDIGO</span><b>✦</b>
            <span>EDITA CONVERSANDO</span><b>✦</b>
            <span>PUBLICA CON CONFIANZA</span><b>✦</b>
            <span>CREA SIN CÓDIGO</span><b>✦</b>
            <span>EDITA CONVERSANDO</span><b>✦</b>
            <span>PUBLICA CON CONFIANZA</span><b>✦</b>
          </div>
        </div>

        <section className="manifesto section-shell" aria-labelledby="manifesto-title">
          <p className="section-kicker">Por qué Anfivid</p>
          <div className="manifesto-grid">
            <h2 id="manifesto-title">
              Tu idea, convertida en una web que puedes controlar.
            </h2>
            <div className="manifesto-copy">
              <p>
                Crear para la web no debería obligarte a dominar bloques,
                paneles y configuraciones. Anfivid comienza por algo mucho más
                natural: el resultado que quieres conseguir.
              </p>
              <p>
                Dilo, míralo y afínalo. Cada cambio queda guardado como una nueva
                versión, mientras producción permanece estable hasta que tú
                decidas publicar.
              </p>
            </div>
          </div>
        </section>

        <section className="value-band" aria-label="Beneficios principales">
          <div>
            <strong>Lenguaje natural</strong>
            <span>para dirigir cada cambio</span>
          </div>
          <div>
            <strong>Preview separada</strong>
            <span>para probar sin tocar producción</span>
          </div>
          <div>
            <strong>Historial visual</strong>
            <span>para avanzar sin perder versiones</span>
          </div>
        </section>

        <section className="features section-shell" id="caracteristicas" aria-labelledby="features-title">
          <div className="section-heading">
            <div>
              <p className="section-kicker">Capacidades</p>
              <h2 id="features-title">
                Todo lo que necesitas para crear y publicar con confianza.
              </h2>
            </div>
            <p>
              Un flujo completo que convierte tus instrucciones en resultados
              visibles, reversibles y listos para publicar.
            </p>
          </div>

          <div className="feature-grid">
            {features.map((feature) => (
              <article className={`feature-card ${feature.accent}`} key={feature.number}>
                <span className="feature-number">{feature.number}</span>
                <div className="feature-visual" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <ul>
                  {feature.bullets.map((bullet) => (
                    <li key={bullet}>
                      <span aria-hidden="true">→</span> {bullet}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="process" id="como-funciona" aria-labelledby="process-title">
          <div className="section-shell">
            <div className="process-intro">
              <p className="section-kicker light">Cómo funciona</p>
              <h2 id="process-title">De la idea al sitio publicado. Sin saltos.</h2>
              <p>
                Anfivid conecta creación, revisión, historial y publicación en
                una experiencia continua. Tú marcas la dirección; la plataforma
                se ocupa del flujo técnico.
              </p>
            </div>

            <ol className="process-list">
              {steps.map(([number, title, description]) => (
                <li key={number}>
                  <span className="step-number">{number}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                  <span className="step-arrow" aria-hidden="true">↘</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="control section-shell" aria-labelledby="control-title">
          <div className="control-copy">
            <p className="section-kicker">Control de principio a fin</p>
            <h2 id="control-title">Experimenta en preview. Publica con confianza.</h2>
            <p>
              Prueba ideas sin alterar tu sitio público. Cada resultado se
              convierte en una versión que puedes comparar o restaurar, y
              producción solo cambia cuando tú lo confirmas.
            </p>
            <div className="control-points">
              <span><b>✓</b> Versiones inmutables</span>
              <span><b>✓</b> Restauración sin pérdidas</span>
              <span><b>✓</b> Preview y producción separadas</span>
            </div>
          </div>

          <div className="version-stack" aria-label="Representación del historial de versiones">
            <div className="version-card back-card">
              <span>v.07</span><p>Portada inicial</p><small>Publicada</small>
            </div>
            <div className="version-card middle-card">
              <span>v.08</span><p>Nuevo mensaje</p><small>Guardada</small>
            </div>
            <div className="version-card front-card">
              <div className="version-card-top"><span>v.09</span><b>ACTIVA</b></div>
              <div className="mini-site">
                <span className="mini-label">NORTE / 26</span>
                <strong>Ideas que<br />se sienten vivas.</strong>
                <i />
              </div>
              <div className="version-card-bottom">
                <span>Hace un momento</span><button type="button" tabIndex={-1}>Restaurar</button>
              </div>
            </div>
          </div>
        </section>

        <section className="coming-soon" id="proximamente" aria-labelledby="coming-title">
          <div className="coming-grid" aria-hidden="true" />
          <div className="coming-orb" aria-hidden="true">
            <span className="orb-ring" />
            <span className="orb-core">P</span>
          </div>
          <p className="eyebrow dark-eyebrow">
            <span className="live-dot" aria-hidden="true" />
            Próximamente · Acceso anticipado
          </p>
          <h2 id="coming-title">La próxima forma de crear en la web está tomando forma.</h2>
          <p className="coming-copy">
            Anfivid reunirá creación asistida por IA, preview, historial y
            publicación en un solo lugar. Simple para comenzar, preparada para
            evolucionar contigo y siempre bajo tu control.
          </p>
          <div className="launch-status" role="list" aria-label="Estado del lanzamiento">
            <span role="listitem"><i className="status-ready" /> Núcleo en marcha</span>
            <span role="listitem"><i className="status-building" /> Experiencia en construcción</span>
            <span role="listitem"><i /> Lanzamiento por anunciar</span>
          </div>
          <a className="button button-light" href="#inicio">
            Volver al inicio <span aria-hidden="true">↑</span>
          </a>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#inicio" aria-label="Anfivid, volver al inicio">
          <span className="brand-mark" aria-hidden="true">
            <span /><span /><span />
          </span>
          ANFIVID
        </a>
        <p>Construyendo una web más humana, una conversación a la vez.</p>
        <p>© 2026 · Muy pronto</p>
      </footer>
    </>
  );
}
