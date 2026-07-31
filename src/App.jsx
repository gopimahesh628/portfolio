// App.jsx - Updated Portfolio (No MNIST, No Sri Balaji, No Contact Form)
import React, { useEffect, useRef, useState } from "react";
import "./index.css";

const profilePhoto = "/pic.jpeg"; // Ensure this path is correct or use an online image URL

const projects = [
  {
    title: "AttendX – Smart School Management System",
    description: "Full-stack school management and attendance tracking platform with role-based modules.",
    highlights: [
      "Role-based dashboards for Admins, Teachers, and Students",
      "Attendance management, marks entry, student management",
      "Secure authentication and authorization systems",
      "Student export systems, invite systems, subscription handling",
    ],
    tech: ["React.js", "FastAPI", "Python", "REST APIs", "CSS", "GitHub"],
    // IMPORTANT: NO github line here for AttendX
    demo: "https://portal.attendx.ai/",
    fullDescription: "AttendX revolutionizes attendance tracking using modern web technologies. It provides separate dashboards for principals, headmasters, and teachers, automated report generation, and supports multiple tenants. Built with React frontend and FastAPI backend, it ensures accuracy and efficiency for educational institutions."
  },
  {
    title: "Geo-Oriented Intelligence (GOI)",
    description: "Web-based intelligence system integrating YouTube, Weather, and Firebase APIs.",
    highlights: [
      "YouTube API integration for trending content",
      "Weather API for real-time forecasts",
      "Firebase Realtime Database for data management",
      "Location-based multimedia information visualization",
    ],
    tech: ["HTML", "CSS", "JavaScript", "Firebase", "REST APIs"],
    github: "https://github.com/gopimahesh628/scmaps2",
    fullDescription: "A location intelligence platform that fetches real-time weather, trending YouTube content, and local insights based on user's geolocation. Built with vanilla JavaScript and Firebase for real-time data sync."
  },
  {
    title: "Biscuit Quality Classification Using CNN",
    description: "Deep learning computer vision system for automated biscuit defect detection.",
    highlights: [
      "CNN-based classification model",
      "Defect detection (cracks, burns, shape defects)",
      "Image preprocessing and normalization",
      "Real-time inference capability",
    ],
    tech: ["Python", "TensorFlow", "Keras", "OpenCV", "NumPy", "Pandas"],
    github: "https://github.com/gopimahesh628/biscuit-classification",
    fullDescription: "A deep learning pipeline that detects defects in biscuits using convolutional neural networks. The model achieves high accuracy through extensive image augmentation and is deployable on edge devices for quality control."
  },
  {
    title: "Speech to Text using Whisper Model",
    description: "Speech recognition system using OpenAI Whisper model for audio transcription.",
    highlights: [
      "OpenAI Whisper model implementation",
      "Multi-language audio transcription",
      "Real-time transcription capabilities",
      "Handles noisy audio with timestamps",
    ],
    tech: ["Python", "Whisper", "Google Colab", "Deep Learning"],
    github: "https://github.com/gopimahesh628/sst",
    fullDescription: "Implementation of OpenAI's Whisper model for accurate speech-to-text transcription. Supports multiple languages and can handle noisy audio. Optimized for Google Colab with easy-to-use interface and real-time transcription capabilities."
  },
  {
    title: "Accd Bazaar – Circular Marketplace",
    description: "Full-stack marketplace platform for buying and selling second-hand goods.",
    highlights: [
      "Product listings and search functionality",
      "User authentication and profiles",
      "Django backend with SQLite",
      "Responsive Bootstrap UI",
    ],
    tech: ["Python", "Django", "Bootstrap", "SQLite", "HTML", "CSS"],
    github: "https://github.com/gopimahesh628/accd",
    fullDescription: "A sustainable marketplace promoting reuse of goods. Users can list, search, and buy/sell second-hand items. Features user authentication, product filtering, and a clean responsive interface using Django and Bootstrap."
  },
  {
    title: "WhatsApp Bulk Blast – Automated Messaging System",
    description: "Bulk messaging platform for WhatsApp and email with automated campaign management.",
    highlights: [
      "Send bulk messages via WhatsApp and email",
      "Template management and scheduling",
      "Contact list import/export",
      "Delivery tracking and analytics",
    ],
    tech: ["Python", "Flask", "Twilio API", "SMTP", "HTML/CSS"],
    github: "https://github.com/gopimahesh628/bulkblast",
    fullDescription: "A comprehensive bulk messaging system that enables users to send personalized messages to thousands of contacts via WhatsApp and email. Features include message scheduling, template management, and real-time delivery status tracking."
  },
];

// Updated skills as per your request
const skills = {
  "Programming & Web Development": ["Python", "C", "JavaScript", "React.js", "HTML", "CSS", "Bootstrap"],
  "Backend & APIs": ["Django", "Flask", "FastAPI", "Node.js", "REST API Development & Integration"],
  "AI / Machine Learning": ["TensorFlow", "Keras", "PyTorch", "OpenCV", "CNN", "Whisper Model", "Computer Vision", "Face Recognition", "Speech to Text", "Image Classification"],
  "AI & Generative AI": ["LLM Integration", "Prompt Engineering", "OpenAI (ChatGPT) API", "Google Gemini API", "Vertex AI"],
  "AI-Assisted Development Tools": ["GitHub Copilot", "Cursor AI", "Claude AI"],
  "Databases": ["PostgreSQL", "SQLite", "MySQL", "Firebase"],
  "Tools & Others": ["Git", "GitHub", "Docker", "VS Code", "Google Colab", "Jupyter Notebook"]
};

function SkillSection({ title, items }) {
  return (
    <div className="skill-card">
      <h3>{title}</h3>
      <div className="chip-wrap">
        {items.map((item) => (
          <span className="chip" key={item}>{item}</span>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ project, onOpenModal }) {
  return (
    <div className="project-card" onClick={() => onOpenModal(project)}>
      <div className="project-icon">⚡</div>
      <div className="project-content">
        <div className="project-header">
          <h3>{project.title}</h3>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="github-icon-link"
              onClick={(e) => e.stopPropagation()}
            >
              <span>🐙</span> GitHub
            </a>
          )}
        </div>
        <p className="project-description">{project.description}</p>
        <div className="chip-wrap">
          {project.tech.map((tech) => (
            <span className="chip" key={tech}>{tech}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-content">
          <div className="modal-header">
            <h2>{project.title}</h2>
            <button className="close-modal" onClick={onClose}>✕</button>
          </div>
          <div className="modal-body">
            <p>{project.fullDescription || project.description}</p>
            <h4>✨ Key Highlights</h4>
            <ul>
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h4>🛠️ Technologies</h4>
            <div className="chip-wrap">
              {project.tech.map((tech) => (
                <span className="chip" key={tech}>{tech}</span>
              ))}
            </div>
            <div className="modal-links">
              {project.title !== "AttendX – Smart School Management System" && project.github && (
                <a href={project.github} target="_blank" rel="noreferrer" className="modal-link-btn">
                  🐙 GitHub Repository
                </a>
              )}
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noreferrer" className="modal-link-btn">
                  🌐 Live Demo
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const blobRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!blobRef.current) return;
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;
      blobRef.current.style.transform = `translate(${x * 30}px, ${y * 30}px)`;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const openModal = (project) => setSelectedProject(project);
  const closeModal = () => setSelectedProject(null);

  // Order categories exactly as you provided
  const skillsOrdered = [
    { title: "💻 Programming & Web Development", items: skills["Programming & Web Development"] },
    { title: "⚙️ Backend & APIs", items: skills["Backend & APIs"] },
    { title: "🤖 AI / Machine Learning", items: skills["AI / Machine Learning"] },
    { title: "🧠 AI & Generative AI", items: skills["AI & Generative AI"] },
    { title: "🛠️ AI-Assisted Development Tools", items: skills["AI-Assisted Development Tools"] },
    { title: "🗄️ Databases", items: skills["Databases"] },
    { title: "🔧 Tools & Others", items: skills["Tools & Others"] },
  ];

  return (
    <div className="page">
      <div className="bg-gradient"></div>
      <div className="bg-blob" ref={blobRef}></div>
      <div className="bg-blob-2"></div>
      <div className="grid-pattern"></div>

      <header className="navbar">
        <div className="nav-brand">
          <h2>Gopi Hari Narayana Mahesh</h2>
          <p>AI-FOCUSED FULL-STACK PRODUCT DEVELOPER</p>
        </div>
        <nav className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-left">
          <h1 style={{ fontSize: '2.2rem' }}>
            Full Stack Developer | React.js • Python • FastAPI | Building AI-Powered Web Applications
          </h1>
          <p>
            Computer Science undergraduate (AI & ML) and Google Hackathon finalist seeking a software development internship to apply strong project-based experience in web development, backend engineering, AI/ML applications, and data-driven solutions.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn primary-btn">View Projects</a>
            <a href="#contact" className="btn secondary-btn">Contact Me</a>
          </div>
        </div>
        <div className="hero-right">
          <div className="profile-card">
            <div className="profile-photo-wrap">
              <img
                src={profilePhoto}
                alt="Gopi Mahesh"
                className="profile-photo"
                onError={(e) => {
                  e.currentTarget.src =
                    "https://ui-avatars.com/api/?background=4f46e5&color=fff&rounded=true&size=140&bold=true&name=Gopi+Mahesh";
                }}
              />
            </div>
            <h3>Gopi Hari Narayana Mahesh</h3>
            <div className="contact-mini">
              <p>📍 Hyderabad, Telangana, India</p>
              <p>✉️ gopimahesh993@gmail.com</p>
              <p>📞 +91 6281987403</p>
              <p>🐙 github.com/gopimahesh628</p>
              <p>🔗 linkedin.com/in/gopi-mahesh-789852348</p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <div className="section-title">
          <p>ABOUT</p>
          <h2>A quick introduction</h2>
        </div>
        <div className="about-box">
          <div className="about-text">
            <p>
              I am a B.Tech student in CSE (AI & ML) with strong interest in software development, backend engineering, deep learning, and intelligent applications. My work focuses on building useful systems that combine clean interfaces, strong APIs, automation, and AI-driven solutions.
            </p>
            <p>
              I enjoy turning ideas into real products—from dashboards and web platforms to computer vision systems, speech-to-text models, and AI-based attendance applications. I am especially interested in projects where backend logic, databases, machine learning, and user experience come together to solve practical problems.
            </p>
          </div>
          <div className="about-highlights">
            <div className="info-card">
              <div className="info-icon">🏆</div>
              <h3>Achievement</h3>
              <p>Google Hackathon Finalist</p>
            </div>
            <div className="info-card">
              <div className="info-icon">🎓</div>
              <h3>Degree</h3>
              <p>B.Tech in CSE (AI & ML)</p>
            </div>
            <div className="info-card">
              <div className="info-icon">💼</div>
              <h3>Internship</h3>
              <p>Visys Cloud Technology (Jan 2026 - Apr 2026)</p>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="section">
        <div className="section-title">
          <p>SKILLS</p>
          <h2>Technologies I work with</h2>
        </div>
        <div className="skills-grid">
          {skillsOrdered.map((skill) => (
            <SkillSection key={skill.title} title={skill.title} items={skill.items} />
          ))}
        </div>
      </section>

      <section id="projects" className="section">
        <div className="section-title">
          <p>PROJECTS</p>
          <h2>Featured work</h2>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} onOpenModal={openModal} />
          ))}
        </div>
      </section>

      <section id="education" className="section">
        <div className="section-title">
          <p>EDUCATION</p>
          <h2>Academic background</h2>
        </div>
        <div className="education-grid">
          <div className="edu-card">
            <h3>B.Tech in CSE (AI & ML)</h3>
            <p>Malla Reddy Engineering College and Management Science</p>
            <span>2023 – 2026 | Expected Graduation: 2026</span>
          </div>
          <div className="edu-card">
            <h3>Diploma in Mechanical Engineering</h3>
            <p>QQ Govt Polytechnic College</p>
            <span>Graduated: 2023 | CGPA: 8.23 / 10.0</span>
          </div>
          <div className="edu-card">
            <h3>SSC</h3>
            <p>St Joseph's High School</p>
            <span>Graduated: 2020 | GPA: 10.0 / 10.0</span>
          </div>
        </div>
      </section>

      <section id="experience" className="section">
        <div className="section-title">
          <p>EXPERIENCE</p>
          <h2>Internship</h2>
        </div>
        <div className="experience-grid">
          <div className="exp-card">
            <h3>Visys Cloud Technology</h3>
            <p>Internship | Jan 2026 – Apr 2026</p>
            <p>Completed 4 months internship in cloud technologies and software development. Gained hands-on experience in real-world projects and collaborative team environments.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-title">
          <p>ACHIEVEMENTS</p>
          <h2>Highlights</h2>
        </div>
        <div className="experience-grid">
          <div className="exp-card">
            <h3>🏆 Google Hackathon – Finalist</h3>
            <p>Built a data-driven civic intelligence dashboard using Firebase and multiple API integrations. Reached finalist level among hundreds of participants.</p>
          </div>
          <div className="exp-card">
            <h3>📱 AttendX Project Development</h3>
            <p>Successfully developed and deployed a full-stack school management system with role-based authentication, real-time attendance tracking, and responsive dashboards using React.js and FastAPI.</p>
          </div>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="section-title">
          <p>CONTACT</p>
          <h2>Let's build something meaningful</h2>
        </div>
        <div className="contact-simple">
          <div className="contact-grid-simple">
            {/* Left column: contact info */}
            <div className="contact-info">
              <h3>Get in touch</h3>
              <p>I'm actively seeking internship and full-time opportunities where I can contribute my skills in AI, full-stack development, and problem-solving.</p>
              <div className="contact-items">
                <div className="contact-item">
                  <div className="contact-icon">📧</div>
                  <a href="mailto:gopimahesh993@gmail.com">gopimahesh993@gmail.com</a>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">📞</div>
                  <a href="tel:6281987403">+91 6281987403</a>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">📍</div>
                  <span>Hyderabad, Telangana, India</span>
                </div>
              </div>
              <div className="social-links">
                <a href="https://github.com/gopimahesh628" target="_blank" rel="noreferrer" className="social-link">
                  🐙 GitHub
                </a>
                <a href="https://www.linkedin.com/in/gopi-mahesh-789852348" target="_blank" rel="noreferrer" className="social-link">
                  🔗 LinkedIn
                </a>
              </div>
            </div>

            {/* Right column: Hire Me */}
            <div className="contact-message">
              <h4>💼 Hire Me</h4>
              <p>
                I am seeking opportunities as a Software Developer or Full-Stack Intern,
                focusing on scalable backend systems, cloud deployment, and AI product development.
              </p>
              <a
                href="/GOPI%20MAHESH%20RESUME.PDF"
                target="_blank"
                rel="noopener noreferrer"
                className="btn primary-btn"
              >
                📄 Download Resume
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>© 2025 Gopi Hari Narayana Mahesh. All rights reserved.</p>
      </footer>

      {selectedProject && <ProjectModal project={selectedProject} onClose={closeModal} />}
    </div>
  );
}