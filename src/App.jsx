import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import DigitalMandir from "./pages/DigitalMandir";
import YouMustKnow from "./pages/YouMustKnow";
import MaanBingo from "./pages/MaanBingo";

import "./App.css";

const apps = [
  {
    to: "/digital-mandir",
    name: "Digital Mandir",
    desc: "Your digital companion for daily spiritual activities, darshan, aartis and devotional content.",
    tags: ["Daily Darshan", "Aarti Collection", "Bhajan Audio"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2.5 5 8h14l-7-5.5Z" />
        <path d="M4 21h16" />
        <path d="M6 21v-9M10 21v-9M14 21v-9M18 21v-9" />
        <path d="M3.5 12h17" />
      </svg>
    ),
  },
  {
    to: "/you-must-know",
    name: "You Must Know",
    desc: "Daily learning application designed to improve general awareness, technology knowledge, practical life skills and useful facts.",
    tags: ["Daily 10 Questions", "General Knowledge", "Current Affairs"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15Z" />
        <path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5" />
        <path d="M9 7h7M9 11h5" />
      </svg>
    ),
  },
  {
    to: "/maan-bingo",
    name: "Maan Bingo",
    desc: "Play the classic 1-to-25 Bingo game with a friend on two phones — online with a join code, or nearby by Bluetooth or Wi-Fi.",
    tags: ["Online Mode", "Bluetooth", "Wi-Fi"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4" />
        <circle cx="8.2" cy="8.2" r="1.15" fill="currentColor" stroke="none" />
        <circle cx="15.8" cy="8.2" r="1.15" fill="currentColor" stroke="none" />
        <circle cx="12" cy="12" r="1.15" fill="currentColor" stroke="none" />
        <circle cx="8.2" cy="15.8" r="1.15" fill="currentColor" stroke="none" />
        <circle cx="15.8" cy="15.8" r="1.15" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

function HomePage() {
  return (
    <div className="site">
      <header className="navbar">
        <div className="navbarInner">
          <a href="#home" className="logoBox">
            <img src="/logo.png" alt="SS Studio logo" />
            <span>
              SS <span className="logoAccent">STUDIO</span>
            </span>
          </a>

          <nav>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#apps">My Apps</a>
            <a href="#contact" className="navCta">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="wrap">
          <span className="heroBadge">
            <span className="dot" />
            SS Studio — Android, Flutter &amp; Web Apps
          </span>

          <div className="profileWrap">
            <img
              src="/profile.png"
              alt="Samit Singh"
              className="profileImg"
            />
          </div>

          <h1>
            Samit <span className="grad">Singh</span>
          </h1>

          <p className="heroRole">Software &amp; App Developer</p>

          <p className="heroText">
            Passionate Flutter and Android developer focused on
            building useful, modern and user-friendly mobile
            applications.
          </p>

          <div className="heroButtons">
            <a href="#apps" className="primaryBtn">
              View My Apps
              <span aria-hidden="true">→</span>
            </a>

            <a href="#contact" className="secondaryBtn">
              Contact Me
            </a>
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="wrap">
          <div className="sectionHead">
            <span className="eyebrow">About</span>
            <h2>About Me</h2>
          </div>

          <div className="aboutCard">
            <p>
              I am Samit Singh, a software and mobile application
              developer. I create Android, Flutter and Web
              applications focused on productivity, learning,
              spirituality and useful digital experiences.
            </p>

            <div className="skills">
              <span>Flutter</span>
              <span>Dart</span>
              <span>Firebase</span>
              <span>Android</span>
              <span>React</span>
              <span>Web Development</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="apps">
        <div className="wrap">
          <div className="sectionHead">
            <span className="eyebrow">Portfolio</span>
            <h2>My Applications</h2>
            <p>
              Android applications built at SS Studio — for
              spirituality, daily learning and playing with
              friends.
            </p>
          </div>

          <div className="appsGrid">
            {apps.map((app) => (
              <Link key={app.to} to={app.to} className="appCard">
                <div className="appIcon">{app.icon}</div>
                <h3>{app.name}</h3>
                <p>{app.desc}</p>
                <div className="appTags">
                  {app.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <span className="appLink">
                  View App
                  <span className="arrow" aria-hidden="true">
                    →
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="contact">
        <div className="wrap">
          <div className="sectionHead">
            <span className="eyebrow">Get in Touch</span>
            <h2>Contact</h2>
          </div>

          <div className="contactCard">
            <p className="label">Email</p>
            <a
              className="mail"
              href="mailto:tinnu.maan@gmail.com"
            >
              tinnu.maan@gmail.com
            </a>
            <p className="note">
              For questions about SS Studio applications, write
              to the email above.
            </p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="wrap">
          <div className="logoBox">
            <img src="/logo.png" alt="SS Studio logo" />
            <span>
              SS <span className="logoAccent">STUDIO</span>
            </span>
          </div>

          <p className="footerTag">
            Building useful Android and Flutter applications.
          </p>

          <div className="footerLinks">
            <Link to="/digital-mandir">Digital Mandir</Link>
            <Link to="/you-must-know">You Must Know</Link>
            <Link to="/maan-bingo">Maan Bingo</Link>
            <a
              href="/privacy-policy.html"
              target="_blank"
              rel="noreferrer"
            >
              Privacy Policy
            </a>
            <a
              href="/terms-conditions.html"
              target="_blank"
              rel="noreferrer"
            >
              Terms &amp; Conditions
            </a>
          </div>

          <p className="footerMeta">
            Contact:{" "}
            <a href="mailto:tinnu.maan@gmail.com">
              tinnu.maan@gmail.com
            </a>
            <br />
            © 2026 SS Studio. All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/digital-mandir" element={<DigitalMandir />} />
        <Route path="/you-must-know" element={<YouMustKnow />} />
        <Route path="/maan-bingo" element={<MaanBingo />} />
      </Routes>
    </Router>
  );
}

export default App;
