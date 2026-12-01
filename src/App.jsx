function App() {
  return (
    <div className="app">

      <nav className="navbar">
        <h2 className="logo">Aditya<span>.</span></h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">Hire Me</a>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">

          <p className="hero-tag">WELCOME TO MY PORTFOLIO</p>

          <h1>
            Hi, I'm <span>Aditya Kumar</span>
          </h1>

          <h2>Computer Science Student & Aspiring Developer</h2>

          <p className="hero-description">
            I enjoy building applications, solving problems and
            exploring new technologies. I'm currently learning
            and developing my skills in software development.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Projects
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>
          </div>

        </div>

        <div className="hero-side">
          <div className="hero-circle">
            <span>AK</span>
          </div>
          <p>Building. Learning. Creating.</p>
        </div>
      </section>
      <section className="about" id="about">

  <div className="about-heading">
    <p className="section-label">01 — ABOUT ME</p>
    <h2>A little about <span>myself.</span></h2>
  </div>

  <div className="about-content">

    <div className="about-text">
      <p>
        I'm Aditya Kumar, a Computer Science undergraduate
        at GLA University, Mathura.
      </p>

      <p>
        I'm interested in software development, web technologies
        and problem solving. I enjoy turning ideas into practical
        projects while continuously improving my technical skills.
      </p>

      <p>
        Currently, I'm exploring new technologies, strengthening
        my programming fundamentals and building projects that
        help me learn by doing.
      </p>
    </div>

    <div className="education">
      <p className="section-label">EDUCATION</p>

      <div className="education-item">
        <span>2025 — 2029</span>
        <h3>B.Tech — Computer Science</h3>
        <p>GLA University, Mathura</p>
      </div>

      <div className="education-item">
        <span>2024 — 2025</span>
        <h3>Class XII — CBSE</h3>
        <p>Bridgewell Global School</p>
      </div>

      <div className="education-item">
        <span>2022 — 2023</span>
        <h3>Class X — CBSE</h3>
        <p>DPS Paradip</p>
      </div>
    </div>

  </div>

</section>
<section className="skills" id="skills">

  <div className="skills-heading">
    <p className="section-label">02 — MY EXPERTISE</p>
    <h2>Skills & <span>Technologies.</span></h2>
    <p>
      Technologies and tools I'm learning and working with
      throughout my development journey.
    </p>
  </div>

  <div className="skills-list">

    <div className="skill-row">
      <span className="skill-number">01</span>
      <h3>Programming Languages</h3>
      <p>C · Java · JavaScript</p>
    </div>

    <div className="skill-row">
      <span className="skill-number">02</span>
      <h3>Web Development</h3>
      <p>HTML · CSS · React.js</p>
    </div>

    <div className="skill-row">
      <span className="skill-number">03</span>
      <h3>Database</h3>
      <p>MySQL</p>
    </div>

    <div className="skill-row">
      <span className="skill-number">04</span>
      <h3>Developer Tools</h3>
      <p>Git · GitHub · VS Code</p>
    </div>

  </div>

</section>
<section className="projects" id="projects">
  <div className="projects-heading">
    <p className="section-label">03 — SELECTED WORK</p>
    <h2>Projects & <span>Experiments.</span></h2>
    <p>Some things I've built while learning and exploring development.</p>
  </div>

  <div className="project-grid">

    {/* PROJECT 1 */}
    <div className="project-card">
      <p className="project-number">01 / FEATURED PROJECT</p>
      <h3>Smart Route Finder</h3>
      <p>
        An interactive pathfinding visualizer built with React.
        It demonstrates BFS, DFS, and Dijkstra's algorithm through
        an interactive grid with obstacles and animated paths.
      </p>

      <div className="project-tags">
        <span>React</span>
        <span>JavaScript</span>
        <span>CSS</span>
        <span>Algorithms</span>
      </div>

      <div className="project-links">
        <a
          href="https://github.com/kumaaraditya11/Smart-Route-Finder-Pathfinding-Visualizer"
          target="_blank"
          rel="noreferrer"
        >
          GitHub ↗
        </a>

        <a
          href="https://smart-route-finder-chi.vercel.app/"
          target="_blank"
          rel="noreferrer"
        >
          Live Demo ↗
        </a>
      </div>
    </div>

    {/* PROJECT 2 */}
    <div className="project-card">
      <p className="project-number">02 / COURSEWORK</p>
      <h3>React Projects Collection</h3>
      <p>
        A collection of React practice projects covering reusable
        components, product cards, controlled forms, and client-side
        routing.
      </p>

      <div className="project-tags">
        <span>React</span>
        <span>JavaScript</span>
        <span>HTML</span>
        <span>CSS</span>
      </div>

      <div className="project-links">
        <a
          href="https://github.com/kumaaraditya11/FrontEndLabratory_Task"
          target="_blank"
          rel="noreferrer"
        >
          GitHub ↗
        </a>
      </div>
    </div>

    {/* PROJECT 3 */}
    <div className="project-card">
      <p className="project-number">03 / MUSIC PROJECT</p>
      <h3>Melody 2.0</h3>
      <p>
        A Spotify-inspired music player built using HTML, CSS,
        and JavaScript, featuring a custom music-listening interface.
      </p>

      <div className="project-tags">
        <span>HTML</span>
        <span>CSS</span>
        <span>JavaScript</span>
        <span>Music Player</span>
      </div>

      <div className="project-links">
        <a
          href="https://github.com/kumaaraditya11/Melody-Spotify-Clone"
          target="_blank"
          rel="noreferrer"
        >
          GitHub ↗
        </a>

        <a
          href="https://melody-clone.vercel.app/"
          target="_blank"
          rel="noreferrer"
        >
          Live Demo ↗
        </a>
      </div>
    </div>

  </div>
</section>
<section className="contact" id="contact">
  <p className="section-label">04 — GET IN TOUCH</p>

  <h2>Have a project in <span>mind?</span></h2>

  <p className="contact-description">
    I'm always open to discussing new projects, opportunities,
    or ideas. Feel free to reach out!
  </p>

  <a href="mailto:your-email@example.com" className="contact-button">
    Let's Talk ↗
  </a>

  <div className="social-links">
    <a
      href="https://github.com/kumaaraditya11"
      target="_blank"
      rel="noreferrer"
    >
      GitHub ↗
    </a>

    <a
      href="https://www.linkedin.com/in/aditya-kumar-415b71389"
      target="_blank"
      rel="noreferrer"
    >
      LinkedIn ↗
    </a>
  </div>
</section>

<footer className="footer">
  <p>© 2026 Aditya Kumar. Designed & built with React.</p>
  <a href="#home">Back to top ↑</a>
</footer>
    </div>
  );
}

export default App;