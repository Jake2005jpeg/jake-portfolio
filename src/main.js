
import './style.css'
import profileImage from './assets/profile.jpg'

document.querySelector('#app').innerHTML = `
  <nav class="navbar">
    <a href="#home" class="brand">J<span>.</span>DC</a>

    <div class="nav-links" id="navLinks">
      <a href="#home">Home</a>
      <a href="#about">About</a>
      <a href="#education">Education</a>
      <a href="#skills">Skills</a>
      <a href="#experiences">Experiences</a>
      <a href="#contact">Contact</a>
    </div>

    <div class="nav-actions">
      <button class="theme-toggle" id="themeToggle" aria-label="Toggle theme">☼</button>
      <button class="menu-toggle" id="menuToggle" aria-label="Toggle menu">☰</button>
    </div>
  </nav>

  <main>
    <section class="hero section" id="home">
      <div class="hero-content reveal">
        <h1>Hi, welcome<br><span>to my page.</span></h1>

        <p class="hero-description">
          An aspiring IT professional passionate about technology,
          web development, and continuous learning.
          Currently building my knowledge and exploring the world of technology.
        </p>

        <div class="hero-buttons">
          <a href="#about" class="btn btn-primary">Explore my portfolio <span>↗</span></a>
          <a href="https://github.com/Jake2005jpeg" target="_blank" rel="noopener noreferrer" class="btn btn-outline">GitHub ↗</a>
        </div>

        <div class="hero-meta">
          <span>BASED IN DAVAO CITY, PHILIPPINES</span>
          <span>© 2026</span>
        </div>
      </div>

      <div class="hero-visual reveal">
        <div class="visual-glow"></div>
        <div class="profile-card">
          <div class="profile-top">
            <span>PERSONAL PROFILE</span>
            <span class="profile-indicator"></span>
          </div>

          <div class="profile-placeholder">
            <img
              src="${profileImage}"
              alt="Portrait of Jake Lawrence S. Del Campo"
              class="profile-image"
            />
          </div>

          <div class="profile-bottom">
            <div>
              <h3>Jake Lawrence S. Del Campo</h3>
              <p>IT Student · Web Development Enthusiast</p>
            </div>
            <span class="profile-arrow">↗</span>
          </div>
        </div>

        <div class="floating-tag tag-one">HTML · CSS · JS</div>
        <div class="floating-tag tag-two">Always Learning ↗</div>
      </div>

      <div class="scroll-indicator">
        <span></span> SCROLL TO EXPLORE
      </div>
    </section>

    <section class="section about-section" id="about">
      <div class="section-heading reveal">
        <p class="eyebrow">01 / ABOUT ME</p>
        <h2>A little about <span>myself.</span></h2>
      </div>

      <div class="about-grid">
        <div class="about-main glass-card reveal">
          <span class="card-label">WHO I AM</span>
          <h3>Learning, growing,<br>and building my future.</h3>
          <p>
            I am Jake Lawrence S. Del Campo, a third-year Information
            Technology student at Holy Cross of Davao College.
            I have an interest in technology and web development,
            and I continuously seek opportunities to expand my skills
            and knowledge.
          </p>
          <p>
            Outside academics, I have been serving as an altar server
            since 2018. This involvement has helped me value service,
            responsibility, and community.
          </p>
        </div>

        <div class="about-side reveal">
          <div class="mini-card glass-card">
            <span class="card-label">CURRENTLY</span>
            <h3>3rd Year IT Student</h3>
            <p>Holy Cross of Davao College</p>
          </div>
          <div class="mini-card glass-card">
            <span class="card-label">INTERESTS</span>
            <h3>Technology & Web Development</h3>
            <p>Exploring and learning new things.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section education-section" id="education">
      <div class="section-heading reveal">
        <p class="eyebrow">02 / EDUCATION</p>
        <h2>My academic <span>journey.</span></h2>
        <p class="section-subtitle">The schools that have been part of my learning journey.</p>
      </div>

      <div class="timeline">
        <article class="timeline-item reveal">
          <div class="timeline-marker"></div>
          <div class="timeline-date">2024 — PRESENT</div>
          <div class="timeline-card glass-card">
            <span class="current-label">CURRENTLY STUDYING</span>
            <h3>Holy Cross of Davao College</h3>
            <p>Third-Year Information Technology Student</p>
            <span class="timeline-number">01</span>
          </div>
        </article>

        <article class="timeline-item reveal">
          <div class="timeline-marker"></div>
          <div class="timeline-date">2022 — 2024</div>
          <div class="timeline-card glass-card">
            <h3>Holy Cross of Agdao</h3>
            <p>Senior High School Graduate · ICT Strand</p>
            <span class="timeline-number">02</span>
          </div>
        </article>

        <article class="timeline-item reveal">
          <div class="timeline-marker"></div>
          <div class="timeline-date">2020 — 2022</div>
          <div class="timeline-card glass-card">
            <h3>Davao City National High School</h3>
            <p>Junior High School Graduate</p>
            <span class="timeline-number">03</span>
          </div>
        </article>

        <article class="timeline-item reveal">
          <div class="timeline-marker"></div>
          <div class="timeline-date">2012 — 2018</div>
          <div class="timeline-card glass-card">
            <h3>Don Julian Rodriguez Sr. Elementary School</h3>
            <p>Elementary School Graduate</p>
            <span class="timeline-number">04</span>
          </div>
        </article>
      </div>
    </section>

    <section class="section skills-section" id="skills">
      <div class="section-heading reveal">
        <p class="eyebrow">03 / TECHNICAL SKILLS</p>
        <h2>My current <span>toolkit.</span></h2>
        <p class="section-subtitle">Technologies I have worked with and continue to explore.</p>
      </div>

      <div class="skills-grid">
        <div class="skill-card glass-card reveal">
          <div class="skill-icon html-icon">5</div>
          <h3>HTML</h3>
          <p>Web structure and content</p>
          <span>01</span>
        </div>

        <div class="skill-card glass-card reveal">
          <div class="skill-icon css-icon">#</div>
          <h3>CSS</h3>
          <p>Styling and visual design</p>
          <span>02</span>
        </div>

        <div class="skill-card glass-card reveal">
          <div class="skill-icon js-icon">JS</div>
          <h3>JavaScript</h3>
          <p>Interactive web experiences</p>
          <span>03</span>
        </div>

        <div class="skill-card glass-card reveal">
          <div class="skill-icon tw-icon">✦</div>
          <h3>Tailwind CSS</h3>
          <p>Utility-first styling · Learning</p>
          <span>04</span>
        </div>
      </div>
    </section>

    <section class="section experience-section" id="experiences">
      <div class="section-heading reveal">
        <p class="eyebrow">04 / EXPERIENCES</p>
        <h2>Learning beyond the <span>classroom.</span></h2>
        <p class="section-subtitle">
          Experiences, activities, and opportunities that contribute
          to my personal and professional development.
        </p>
      </div>

      <article class="experience-card glass-card reveal">
        <div class="experience-symbol">✧</div>

        <div class="experience-content">
          <span class="card-label">COMMUNITY INVOLVEMENT</span>
          <h3>Altar Server</h3>
          <p class="experience-date">2018 — PRESENT</p>
          <p>
            Actively serving as an altar server, participating in
            liturgical celebrations and assisting in church activities.
            This long-standing involvement reflects my commitment
            to service, responsibility, and community.
          </p>
        </div>

        <span class="experience-badge">ONGOING</span>
      </article>

      <a
        href="./educ-tour.html"
        class="tour-card glass-card reveal"
        style="display: block; color: inherit; text-decoration: none;"
        aria-label="View the complete HCDC Educational Tour experience"
      >
        <div class="tour-header">
          <div>
            <span class="card-label">ACADEMIC EXPERIENCE</span>
            <h3>HCDC Educational Tour</h3>
            <p class="experience-date">NOVEMBER 25, 2026</p>
          </div>
          <span class="tour-number">01</span>
        </div>

        <p class="tour-intro">
          Participated in an educational tour organized by Holy Cross
          of Davao College for third-year students. The experience
          provided an opportunity to gain firsthand exposure to
          technology companies, software solutions, and public safety
          operations in Davao City.
        </p>

        <div class="tour-gallery-note">
          <span>✦</span>
          <p>View the complete tour documentation, destinations, photographs, and personal reflection.</p>
        </div>
      </a>
    </section>

    <section class="section projects-section" id="projects">
      <div class="section-heading reveal">
        <p class="eyebrow">05 / SELECTED WORK</p>
        <h2>Things I'm looking to <span>build.</span></h2>
        <p class="section-subtitle">A space for projects and practical work as I continue learning.</p>
      </div>

      <div class="project-empty glass-card reveal">
        <div class="project-plus">+</div>
        <h3>My first project is on the way.</h3>
        <p>
          I'm currently developing my skills and looking forward
          to sharing my future projects here.
        </p>
        <span>MORE TO COME</span>
      </div>
    </section>

    <section class="section contact-section" id="contact">
      <div class="contact-box reveal">
        <p class="eyebrow">06 / GET IN TOUCH</p>
        <h2>Let's connect and<br><span>stay in touch.</span></h2>
        <p>
          I'm open to connecting with fellow students, developers,
          and people who share an interest in technology.
        </p>

        <div class="contact-actions">
          <a href="https://github.com/Jake2005jpeg" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Visit my GitHub ↗</a>
          <a href="#" class="btn btn-outline" id="emailButton">Email me ↗</a>
        </div>

        <p class="email-note" id="emailNote">Email contact details will be added soon.</p>
      </div>
    </section>
  </main>

  <footer class="footer">
    <a href="#home" class="brand">J<span>.</span>DC</a>
    <p>Designed & developed by Jake Lawrence S. Del Campo</p>
    <a href="#home" class="back-top">BACK TO TOP ↑</a>
  </footer>
`

const menuToggle = document.querySelector('#menuToggle')
const navLinks = document.querySelector('#navLinks')

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active')
})

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('active'))
})

const themeToggle = document.querySelector('#themeToggle')

const savedTheme = localStorage.getItem('portfolio-theme')

if (savedTheme === 'light') {
  document.body.classList.add('light-theme')
}

themeToggle.textContent = document.body.classList.contains('light-theme') ? '☾' : '☼'

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-theme')

  const isLight = document.body.classList.contains('light-theme')

  localStorage.setItem('portfolio-theme', isLight ? 'light' : 'dark')

  themeToggle.textContent = isLight ? '☾' : '☼'
})

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible')
      observer.unobserve(entry.target)
    }
  })
}, { threshold: 0.12 })

document.querySelectorAll('.reveal').forEach(element => observer.observe(element))

document.querySelector('#emailButton').addEventListener('click', event => {
  event.preventDefault()

  document.querySelector('#emailNote').textContent =
    'Email contact details will be added soon.'
})
