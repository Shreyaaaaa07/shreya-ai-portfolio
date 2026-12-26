import React from "react";
import "./App.css";

const profile = {
  name: "Shreya Sharma",
  photo: `${import.meta.env.BASE_URL}profile.jpeg`,
  resume: `${import.meta.env.BASE_URL}Shreya_Sharma_AI_ML_Engineer_Resume.pdf`,
  email: "sharmashreya7676@gmail.com",
  github: "https://github.com/Shreyaaaaa07",
  linkedin: "https://www.linkedin.com/in/shreya-sharma-111906285/",
  cgpa: "9.09",
  graduation: "2027",
};

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Tech Stack", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Achievements", href: "#achievements" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

const expertise = [
  {
    icon: "01",
    title: "Machine Learning",
    description:
      "Developing, training and evaluating ML models, from data preprocessing and feature engineering to performance analysis.",
  },
  {
    icon: "02",
    title: "Generative AI",
    description:
      "Building RAG pipelines, LLM-powered workflows, semantic search and intelligent document and code assistants.",
  },
  {
    icon: "03",
    title: "Computer Vision",
    description:
      "Applying deep learning, image segmentation and explainable AI to medical imaging and visual analysis.",
  },
  {
    icon: "04",
    title: "Full-Stack AI",
    description:
      "Connecting models with REST APIs, databases and interactive interfaces to deliver usable AI applications.",
  },
];

const skills = [
  {
    title: "Programming & Fundamentals",
    items: [
      "Python",
      "C++",
      "SQL",
      "MySQL",
      "OOP",
      "DSA",
    ],
  },
  {
    title: "Machine Learning",
    items: [
      "Scikit-learn",
      "Supervised Learning",
      "Unsupervised Learning",
      "Model Training",
      "Model Evaluation",
      "Feature Engineering",
      "Data Preprocessing",
      "Pandas",
      "NumPy",
    ],
  },
  {
    title: "Deep Learning & Computer Vision",
    items: [
      "PyTorch",
      "TensorFlow",
      "Keras",
      "CNN",
      "U-Net",
      "ResNet",
      "MobileNetV2",
      "OpenCV",
      "Grad-CAM",
      "Image Segmentation",
      "Data Augmentation",
    ],
  },
  {
    title: "Generative AI & LLMs",
    items: [
      "OpenAI API",
      "Hugging Face",
      "LangChain",
      "LangGraph",
      "RAG",
      "Agentic AI",
      "Embeddings",
      "Semantic Search",
      "Prompt Engineering",
      "Context Engineering",
      "LLM Evaluation",
      "Qdrant",
    ],
  },
  {
    title: "Backend & Application Development",
    items: [
      "FastAPI",
      "Flask",
      "REST APIs",
      "React",
      "JavaScript",
      "HTML",
      "CSS",
      "Streamlit",
      "PostgreSQL",
      "SQLite",
    ],
  },
  {
    title: "Development Tools & Cloud",
    items: [
      "Git",
      "GitHub",
      "CI/CD",
      "AWS",
      "GCP",
      "Jupyter Notebook",
      "Google Colab",
      "VS Code",
      "Swagger",
    ],
  },
];

const projects = [
  {
    number: "01",
    title: "RepoMind AI",
    category: "Generative AI · RAG",
    problem:
      "Developers often spend significant time understanding unfamiliar repositories, locating functions and tracing application architecture.",
    built:
      "An enterprise code intelligence platform that uses AST-based analysis, embeddings and retrieval-augmented generation to answer natural-language questions about GitHub repositories.",
    delivered:
      "A full-stack code exploration application with repository indexing, contextual answers, source references, architecture explanations and developer onboarding support.",
    stack: [
      "Python",
      "FastAPI",
      "React",
      "Tree-sitter",
      "Qdrant",
      "LangChain",
      "RAG",
      "LLMs",
    ],
    github: "https://github.com/Shreyaaaaa07/Repo_Mind_AI",
    live: "https://repomind-frontend-t538.onrender.com/",
  },
  {
    number: "02",
    title: "ArteryVision AI",
    category: "Computer Vision · Healthcare",
    problem:
      "Reviewing artery images and identifying possible narrowing requires careful visual analysis.",
    built:
      "A full-stack AI prototype for artery segmentation and stenosis detection, using deep learning and the ARCADE dataset.",
    delivered:
      "An interactive application with image uploads, segmentation and stenosis visualizations, prediction retrieval, explainability and downloadable reports.",
    stack: [
      "Python",
      "Deep Learning",
      "OpenCV",
      "React",
      "FastAPI",
      "PostgreSQL",
      "XAI",
    ],
    live: "https://arteryvision.vercel.app/",
  },
  {
    number: "03",
    title: "Brain Tumour Analysis & Segmentation",
    category: "Deep Learning · MRI",
    problem:
      "MRI analysis requires precise identification of tumour regions and interpretable model predictions.",
    built:
      "A U-Net segmentation pipeline trained on 3,929 MRI images, achieving a Dice coefficient of 0.87. I also integrated MobileNetV2 classification and Grad-CAM visualizations.",
    delivered:
      "A Streamlit prototype with MRI upload, predicted masks, classification, SQLite record management and automated PDF reports.",
    stack: [
      "Python",
      "PyTorch",
      "TensorFlow",
      "U-Net",
      "MobileNetV2",
      "Grad-CAM",
      "Streamlit",
      "SQLite",
    ],
    github:
      "https://github.com/Shreyaaaaa07/Brain_tumour_segmentation",
  },
  {
    number: "04",
    title: "AI Recruitment Copilot",
    category: "NLP · Intelligent Automation",
    problem:
      "Manual resume screening is time-consuming, especially when comparing many candidates against job requirements.",
    built:
      "An NLP-based candidate-ranking prototype using transformer embeddings, semantic similarity and OCR-based document processing.",
    delivered:
      "A resume-processing workflow with candidate matching, structured information extraction, summarization and a FastAPI backend.",
    stack: [
      "Python",
      "FastAPI",
      "Hugging Face",
      "PyMuPDF",
      "Tesseract",
      "OCR",
      "Streamlit",
    ],
  },
];

const experience = [
  {
    role: "Generative AI Intern",
    organization: "SURE Trust ProEd",
    period: "March 2026 – September 2026",
    duration: "6 months",
    mode: "Remote",
    points: [
      "Designed and tested multi-step LLM workflows using prompt and context engineering.",
      "Built RAG pipelines integrating document processing, embeddings and semantic search for context-aware question answering.",
      "Evaluated AI-generated outputs through structured testing and collaborated with team members to improve workflow reliability.",
      "Worked on practical generative AI implementations and communicated technical progress and findings within the team.",
    ],
    stack: [
      "Python",
      "LLMs",
      "LangChain",
      "OpenAI API",
      "RAG",
      "Streamlit",
    ],
  },
  {
    role: "AI/ML Virtual Intern",
    organization: "Infosys Springboard",
    period: "October 2026 – December 2026",
    duration: "2 months",
    mode: "Virtual",
    points: [
      "Completed a virtual internship focused on artificial intelligence, machine learning and practical model development.",
      "Applied ML concepts through hands-on data preparation, model training, evaluation and deep learning implementations.",
      "Contributed to ArteryVision AI, a full-stack AI project for artery segmentation and stenosis detection using the ARCADE dataset.",
      "Worked with deep learning frameworks, image processing, FastAPI, React and database integration to connect AI models with an interactive application.",
      "Strengthened teamwork, technical communication and collaborative problem-solving through project development and documentation.",
    ],
    stack: [
      "Python",
      "PyTorch",
      "TensorFlow",
      "OpenCV",
      "FastAPI",
      "React",
      "PostgreSQL",
    ],
  },
];

const achievements = [
  {
    number: "01",
    title: "Smart India Hackathon",
    category: "Hackathon",
    period: "2024 & 2025",
    description:
      "Selected for Smart India Hackathon in 2024 and 2025, contributing to collaborative problem-solving and technology-driven solutions.",
  },
  {
    number: "02",
    title: "LinkedIn Learning Campus Ambassador",
    category: "Leadership",
    period: "Campus Ambassador",
    description:
      "Promoted professional learning resources among 100+ students and supported campus engagement with LinkedIn Learning.",
  },
  {
    number: "03",
    title: "AHEADD Campus Ambassador",
    category: "AI Community",
    period: "Campus Ambassador",
    description:
      "Supported 5+ AI workshops and helped students explore emerging technologies, practical AI skills and learning opportunities.",
  },
  {
    number: "04",
    title: "JLU Hackathon",
    category: "Innovation",
    period: "Hackathon",
    description:
      "Collaborated on a prototype at Jagran Lakecity University Hackathon, applying technical skills and teamwork to a practical problem.",
  },
];

const education = [
  {
    degree: "B.Tech — Computer Science & Engineering",
    specialization: "Artificial Intelligence & Machine Learning",
    institution: "LNCT University",
    location: "Bhopal, Madhya Pradesh",
    period: "2023 – 2027",
    result: "CGPA: 9.09/10",
  },
  {
    degree: "Class XII",
    specialization: "Higher Secondary Education",
    institution: "SNBP International School",
    period: "2023",
  },
  {
    degree: "Class X",
    specialization: "Secondary Education",
    institution: "Pratibha International School",
    period: "2021",
  },
];

function Tags({ items }) {
  return (
    <div className="pf-tags">
      {items.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </div>
  );
}

function SectionHeading({
  number,
  eyebrow,
  title,
  description,
}) {
  return (
    <div className="pf-heading">
      <p className="pf-eyebrow">
        {number} / {eyebrow}
      </p>
      <h2>{title}</h2>
      {description && (
        <p className="pf-description">{description}</p>
      )}
    </div>
  );
}

function PortfolioHero() {
  return (
    <section className="profile-hero" id="home">
      <div className="hero-content">
        <div className="hero-status">
          <span className="hero-status-dot" />
          Open to AI/ML opportunities
        </div>

        <p className="hero-eyebrow">HELLO, I’M</p>

        <h1 className="hero-name">{profile.name}</h1>

        <h2 className="hero-role">
          AI/ML Engineer <span>·</span> B.Tech Student
        </h2>

        <p className="hero-description">
          I build intelligent applications across machine learning,
          generative AI and computer vision. From training models to
          developing APIs and interactive interfaces, I turn AI
          concepts into practical, end-to-end solutions.
        </p>

        <div className="hero-actions">
          <a className="hero-primary" href="#projects">
            Explore projects ↗
          </a>

          <a
            className="hero-secondary"
            href={profile.resume}
            download="Shreya_Sharma_AI_ML_Engineer_Resume.pdf"
          >
            Download resume ↓
          </a>

          <a className="hero-secondary" href="#contact">
            Contact me ↗
          </a>
        </div>

        <div className="hero-highlights">
          <div>
            <strong>{profile.cgpa}</strong>
            <small>CGPA</small>
          </div>
          <div>
            <strong>{profile.graduation}</strong>
            <small>Graduation</small>
          </div>
          <div>
            <strong>AI/ML</strong>
            <small>Specialization</small>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-portrait">
          <img
            src={profile.photo}
            alt={profile.name}
            className="hero-photo"
          />
          <div className="hero-photo-caption">
            <span>AI / ML ENGINEERING</span>
            <strong>{profile.name}</strong>
          </div>
        </div>

        <div className="hero-socials">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="pf-section" id="about">
      <SectionHeading
        number="01"
        eyebrow="ABOUT ME"
        title="From AI models to meaningful products."
      />

      <div className="about-intro">
        <div className="about-copy">
          <p className="pf-eyebrow">MY STORY</p>

          <h3>Curious about AI. Driven to build.</h3>

          <p>
            I'm Shreya, a final-year B.Tech Computer Science
            student at LNCT University, specializing in Artificial
            Intelligence and Machine Learning, with a CGPA of
            9.09/10.
          </p>

          <p>
            What excites me about AI is the opportunity to take
            a complex problem, understand the data behind it and
            build a solution that people can actually use. My
            experience spans medical image analysis, intelligent
            code search, document processing and LLM-powered
            applications.
          </p>

          <p>
            I enjoy working across the entire development lifecycle:
            data preprocessing, model training, evaluation,
            explainability, API integration and frontend development.
            My internships have also strengthened my ability to
            collaborate, test solutions and communicate technical
            ideas clearly.
          </p>

          <p>
            Beyond individual projects, I've been selected for
            Smart India Hackathon in 2024 and 2025, supported
            AI workshops as a campus ambassador and promoted
            LinkedIn Learning among 100+ students.
            I'm now seeking graduate opportunities where I can
            contribute to real-world AI products and grow as
            an engineer.
          </p>

          <a className="about-link" href="#projects">
            Explore my work ↗
          </a>
        </div>

        <div className="about-stats">
          <div className="about-stat">
            <strong>{profile.cgpa}</strong>
            <span>Academic CGPA</span>
          </div>
          <div className="about-stat">
            <strong>{projects.length}</strong>
            <span>Featured portfolio projects</span>
          </div>
          <div className="about-stat">
            <strong>{experience.length}</strong>
            <span>Internship experiences</span>
          </div>
          <div className="about-stat">
            <strong>100+</strong>
            <span>Students reached through LinkedIn Learning</span>
          </div>
        </div>
      </div>

      <div className="expertise-grid">
        {expertise.map((item) => (
          <article className="expertise-card" key={item.title}>
            <span className="expertise-number">{item.icon}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="pf-card pf-project">
      <div className="pf-card-top">
        <span className="pf-tag">{project.category}</span>
        <span className="pf-index">{project.number}</span>
      </div>

      <h3>{project.title}</h3>

      <div className="project-detail">
        <strong>Problem</strong>
        <p>{project.problem}</p>
      </div>

      <div className="project-detail">
        <strong>What I built</strong>
        <p>{project.built}</p>
      </div>

      <div className="project-detail">
        <strong>What I delivered</strong>
        <p>{project.delivered}</p>
      </div>

      <Tags items={project.stack} />

      <div className="pf-links">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
          >
            View GitHub ↗
          </a>
        )}

        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
          >
            Live demo ↗
          </a>
        )}
      </div>
    </article>
  );
}

function App() {
  return (
    <div className="pf-app">
      <style>{`
        html {
          scroll-behavior: smooth;
        }

        body {
          margin: 0;
          background: #0b1216;
        }

        #root {
          width: 100%;
          max-width: none;
          margin: 0;
          padding: 0;
        }

        .pf-app {
          --pf-bg: #0b1216;
          --pf-panel: #111e23;
          --pf-border: rgba(150, 215, 202, .16);
          --pf-mint: #62e8c2;
          --pf-text: #eef9f6;
          --pf-muted: #a9bdbd;
          min-height: 100vh;
          color: var(--pf-text);
          background: var(--pf-bg);
          font-family: Inter, "Segoe UI", Arial, sans-serif;
          text-align: left;
          line-height: 1.5;
        }

        .pf-app * {
          box-sizing: border-box;
        }

        .pf-shell {
          width: min(1500px, calc(100% - 48px));
          margin: 0 auto;
        }

        .pf-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 18px;
          padding: 22px 0;
          border-bottom: 1px solid var(--pf-border);
        }

        .pf-brand {
          color: var(--pf-text);
          font-size: 24px;
          font-weight: 750;
          text-decoration: none;
          letter-spacing: -.05em;
        }

        .pf-brand span {
          color: var(--pf-mint);
        }

        .pf-nav-links {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 20px;
        }

        .pf-nav-links a {
          color: var(--pf-muted);
          text-decoration: none;
          font-size: 14px;
          font-weight: 550;
        }

        .pf-nav-links a:hover,
        .pf-links a:hover,
        .hero-socials a:hover {
          color: var(--pf-mint);
        }

        .profile-hero {
          display: grid;
          grid-template-columns: minmax(0, 1.6fr) minmax(260px, .8fr);
          align-items: center;
          gap: clamp(32px, 6vw, 100px);
          padding: clamp(55px, 8vw, 120px) 0;
          scroll-margin-top: 20px;
        }

        .hero-status {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 9px 15px;
          border: 1px solid var(--pf-border);
          border-radius: 30px;
          color: var(--pf-mint);
          background: rgba(98, 232, 194, .06);
          font-size: 13px;
          font-weight: 600;
        }

        .hero-status-dot {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: var(--pf-mint);
          box-shadow: 0 0 12px rgba(98, 232, 194, .6);
        }

        .hero-eyebrow {
          color: var(--pf-muted);
          font: 600 13px/1.5 monospace;
          letter-spacing: .18em;
          margin: 32px 0 10px;
        }

        .hero-name {
          font-size: clamp(46px, 6.5vw, 96px);
          line-height: 1.04;
          letter-spacing: -.065em;
          margin: 0;
          color: var(--pf-text);
        }

        .hero-role {
          color: var(--pf-mint);
          font-size: clamp(19px, 2.2vw, 32px);
          font-weight: 600;
          letter-spacing: -.035em;
          margin: 18px 0;
        }

        .hero-role span {
          color: var(--pf-muted);
        }

        .hero-description {
          color: var(--pf-muted);
          font-size: clamp(16px, 1.4vw, 20px);
          line-height: 1.8;
          max-width: 740px;
          margin: 0;
        }

        .hero-actions,
        .hero-socials {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 12px;
        }

        .hero-actions {
          margin-top: 30px;
        }

        .hero-primary,
        .hero-secondary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 14px 20px;
          border-radius: 10px;
          text-decoration: none;
          font-size: 15px;
          font-weight: 650;
          transition: transform .2s ease, background .2s ease;
        }

        .hero-primary {
          color: #10221e;
          background: var(--pf-mint);
          border: 1px solid var(--pf-mint);
        }

        .hero-secondary {
          color: var(--pf-text);
          border: 1px solid var(--pf-border);
          background: var(--pf-panel);
        }

        .hero-primary:hover,
        .hero-secondary:hover {
          transform: translateY(-2px);
        }

        .hero-highlights {
          display: flex;
          flex-wrap: wrap;
          gap: clamp(20px, 4vw, 64px);
          margin-top: 38px;
          padding-top: 25px;
          border-top: 1px solid var(--pf-border);
        }

        .hero-highlights > div {
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        .hero-highlights strong {
          font-size: 26px;
          color: var(--pf-text);
        }

        .hero-highlights small {
          font-size: 13px;
          color: var(--pf-muted);
        }

        .hero-visual {
          width: 100%;
          max-width: 420px;
          justify-self: center;
        }

        .hero-portrait {
          position: relative;
          overflow: hidden;
          border: 1px solid var(--pf-border);
          border-radius: 28px;
          background: var(--pf-panel);
          box-shadow: 0 0 50px rgba(98, 232, 194, .08);
        }

        .hero-photo {
          display: block;
          width: 100%;
          aspect-ratio: 4 / 5;
          object-fit: cover;
          object-position: center;
        }

        .hero-photo-caption {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          display: flex;
          flex-direction: column;
          gap: 5px;
          padding: 50px 24px 24px;
          background: linear-gradient(transparent, rgba(6, 18, 20, .9));
          color: white;
        }

        .hero-photo-caption span {
          color: var(--pf-mint);
          font: 600 11px/1.5 monospace;
          letter-spacing: .12em;
        }

        .hero-photo-caption strong {
          font-size: 24px;
        }

        .hero-socials {
          justify-content: center;
          margin-top: 18px;
        }

        .hero-socials a {
          color: var(--pf-muted);
          font-size: 14px;
          text-decoration: none;
          padding: 8px 16px;
        }

        .pf-section {
          padding: clamp(38px, 6vw, 88px) 0;
          scroll-margin-top: 20px;
        }

        .pf-heading {
          margin-bottom: 28px;
        }

        .pf-eyebrow {
          color: var(--pf-mint);
          font: 600 12px/1.5 monospace;
          letter-spacing: .14em;
          margin: 0 0 10px;
        }

        .pf-heading h2 {
          margin: 0;
          color: var(--pf-text);
          font-size: clamp(30px, 3.6vw, 48px);
          letter-spacing: -.04em;
          line-height: 1.15;
        }

        .pf-description {
          color: var(--pf-muted);
          max-width: 800px;
          font-size: 16px;
          line-height: 1.8;
          margin: 12px 0 0;
        }

        .pf-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 20px;
        }

        .pf-card {
          min-width: 0;
          padding: clamp(22px, 2.5vw, 34px);
          border: 1px solid var(--pf-border);
          border-radius: 20px;
          background: linear-gradient(145deg, #15262b, #101a1e);
        }

        .pf-card h3 {
          color: var(--pf-text);
          margin: 16px 0 10px;
          font-size: 24px;
          letter-spacing: -.025em;
        }

        .pf-card p,
        .pf-card li {
          color: var(--pf-muted);
          font-size: 15px;
          line-height: 1.75;
        }

        .pf-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
        }

        .pf-tag {
          color: var(--pf-mint);
          font: 600 12px/1.5 monospace;
        }

        .pf-index {
          color: var(--pf-muted);
          font: 14px monospace;
        }

        .pf-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 18px;
        }

        .pf-tags span {
          border: 1px solid var(--pf-border);
          border-radius: 20px;
          background: rgba(98, 232, 194, .05);
          padding: 7px 12px;
          color: var(--pf-text);
          font-size: 13px;
        }

        .pf-links {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          margin-top: 22px;
        }

        .pf-links a,
        .about-link {
          color: var(--pf-mint);
          font-size: 15px;
          font-weight: 600;
          text-decoration: none;
        }

        .pf-links a {
          border: 1px solid var(--pf-border);
          border-radius: 9px;
          padding: 10px 14px;
        }

        .pf-card ul {
          padding-left: 20px;
        }

        .pf-card li + li {
          margin-top: 8px;
        }

        .about-intro {
          display: grid;
          grid-template-columns: minmax(0, 1.8fr) minmax(220px, .7fr);
          gap: 24px;
          padding: clamp(24px, 3.5vw, 48px);
          border: 1px solid var(--pf-border);
          border-radius: 24px;
          background:
            radial-gradient(ellipse at top right,
              rgba(98, 232, 194, .12), transparent 45%),
            linear-gradient(135deg, #15272b, #101a1e);
        }

        .about-copy h3 {
          margin: 10px 0 18px;
          font-size: clamp(25px, 2.7vw, 36px);
          line-height: 1.2;
          letter-spacing: -.035em;
        }

        .about-copy > p:not(.pf-eyebrow) {
          color: var(--pf-muted);
          font-size: 16px;
          line-height: 1.85;
          margin: 0 0 16px;
        }

        .about-link {
          display: inline-block;
          margin-top: 8px;
        }

        .about-stats {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          align-content: center;
          gap: 12px;
        }

        .about-stat {
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding: 20px 14px;
          border: 1px solid var(--pf-border);
          border-radius: 16px;
          background: rgba(98, 232, 194, .045);
        }

        .about-stat strong {
          color: var(--pf-mint);
          font-size: clamp(25px, 2.5vw, 38px);
          line-height: 1.1;
        }

        .about-stat span {
          color: var(--pf-muted);
          font-size: 13px;
          line-height: 1.5;
        }

        .expertise-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
          margin-top: 20px;
        }

        .expertise-card {
          padding: 24px;
          border: 1px solid var(--pf-border);
          border-radius: 18px;
          background: var(--pf-panel);
          transition: border-color .2s ease, transform .2s ease;
        }

        .expertise-card:hover {
          border-color: var(--pf-mint);
          transform: translateY(-3px);
        }

        .expertise-number {
          color: var(--pf-mint);
          font: 600 13px monospace;
        }

        .expertise-card h3 {
          margin: 18px 0 10px;
          font-size: 20px;
          letter-spacing: -.025em;
        }

        .expertise-card p {
          color: var(--pf-muted);
          font-size: 14px;
          line-height: 1.7;
          margin: 0;
        }

        .pf-project {
          display: flex;
          flex-direction: column;
        }

        .pf-project .pf-links {
          margin-top: auto;
          padding-top: 22px;
        }

        .project-detail {
          margin-top: 18px;
        }

        .project-detail strong {
          color: var(--pf-mint);
          font-size: 13px;
          letter-spacing: .04em;
        }

        .project-detail p {
          margin: 5px 0 0;
        }

        .achievement-card {
          position: relative;
          overflow: hidden;
        }

        .achievement-card::before {
          content: "";
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 3px;
          background: var(--pf-mint);
        }

        .education-list {
          display: grid;
          gap: 16px;
        }

        .education-card {
          border-left: 3px solid var(--pf-mint);
        }

        .contact-card {
          padding: clamp(24px, 4vw, 52px);
          border: 1px solid var(--pf-border);
          border-radius: 22px;
          background:
            radial-gradient(ellipse at top right,
              rgba(98, 232, 194, .12), transparent 55%),
            var(--pf-panel);
        }

        .contact-card h3 {
          font-size: clamp(23px, 2.5vw, 34px);
          margin: 0;
        }

        .contact-links {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 24px;
        }

        .contact-links a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 14px 20px;
          border: 1px solid var(--pf-border);
          border-radius: 10px;
          color: var(--pf-text);
          text-decoration: none;
          font-weight: 600;
        }

        .contact-links a:first-child {
          background: var(--pf-mint);
          color: #10221e;
          border-color: var(--pf-mint);
        }

        .contact-email {
          color: var(--pf-muted);
          overflow-wrap: anywhere;
          margin-top: 18px;
        }

        .pf-footer {
          padding: 24px 0;
          border-top: 1px solid var(--pf-border);
          color: var(--pf-muted);
          font-size: 13px;
        }

        .pf-app a:focus-visible {
          outline: 2px solid var(--pf-mint);
          outline-offset: 4px;
        }

        @media (max-width: 1050px) {
          .expertise-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .about-intro {
            grid-template-columns: 1fr;
          }

          .about-stats {
            grid-template-columns: repeat(4, minmax(0, 1fr));
          }

          .profile-hero {
            gap: 32px;
          }
        }

        @media (max-width: 760px) {
          .pf-shell {
            width: calc(100% - 28px);
          }

          .profile-hero {
            grid-template-columns: 1fr;
            padding: 42px 0;
          }

          .hero-visual {
            max-width: 320px;
          }

          .pf-grid {
            grid-template-columns: 1fr;
          }

          .pf-nav-links {
            gap: 12px;
          }

          .pf-nav-links a {
            font-size: 13px;
          }

          .about-stats {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .hero-name {
            font-size: clamp(44px, 10vw, 68px);
          }
        }

        @media (max-width: 480px) {
          .expertise-grid {
            grid-template-columns: 1fr;
          }

          .hero-actions {
            align-items: stretch;
          }

          .hero-primary,
          .hero-secondary {
            flex: 1 1 auto;
          }

          .hero-highlights {
            gap: 22px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          html {
            scroll-behavior: auto;
          }

          .expertise-card,
          .hero-primary,
          .hero-secondary {
            transition: none;
          }
        }
      `}</style>

      <div className="pf-shell">
        <header className="pf-nav">
          <a href="#home" className="pf-brand">
            Shreya<span>.</span>
          </a>

          <nav
            className="pf-nav-links"
            aria-label="Main navigation"
          >
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
        </header>

        <main>
          <PortfolioHero />

          <AboutSection />

          <section className="pf-section" id="skills">
            <SectionHeading
              number="02"
              eyebrow="TECHNICAL STACK"
              title="Skills & technologies"
              description="The tools, frameworks and engineering fundamentals I use to build AI-powered applications."
            />

            <div className="pf-grid">
              {skills.map((group) => (
                <article className="pf-card" key={group.title}>
                  <h3>{group.title}</h3>
                  <Tags items={group.items} />
                </article>
              ))}
            </div>
          </section>

          <section className="pf-section" id="projects">
            <SectionHeading
              number="03"
              eyebrow="PROJECTS"
              title="Projects"
              description="Practical AI solutions, from identifying the problem to building and delivering an end-to-end application."
            />

            <div className="pf-grid">
              {projects.map((project) => (
                <ProjectCard
                  key={project.title}
                  project={project}
                />
              ))}
            </div>
          </section>

          <section className="pf-section" id="experience">
            <SectionHeading
              number="04"
              eyebrow="EXPERIENCE"
              title="Internship experience"
              description="Hands-on experience in generative AI, machine learning, deep learning and full-stack AI application development."
            />

            <div className="pf-grid">
              {experience.map((item) => (
                <article
                  className="pf-card"
                  key={item.organization}
                >
                  <div className="pf-card-top">
                    <span className="pf-tag">{item.period}</span>
                    <span className="pf-index">{item.duration}</span>
                  </div>

                  <h3>{item.role}</h3>

                  <p>
                    {item.organization} · {item.mode}
                  </p>

                  <ul>
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>

                  <Tags items={item.stack} />
                </article>
              ))}
            </div>
          </section>

          <section className="pf-section" id="achievements">
            <SectionHeading
              number="05"
              eyebrow="ACHIEVEMENTS"
              title="Achievements & leadership"
              description="Hackathons, campus leadership and community initiatives that complement my technical experience."
            />

            <div className="pf-grid">
              {achievements.map((item) => (
                <article
                  className="pf-card achievement-card"
                  key={item.title}
                >
                  <div className="pf-card-top">
                    <span className="pf-tag">{item.category}</span>
                    <span className="pf-index">{item.number}</span>
                  </div>

                  <h3>{item.title}</h3>

                  <p className="pf-tag">{item.period}</p>

                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="pf-section" id="education">
            <SectionHeading
              number="06"
              eyebrow="EDUCATION"
              title="Academic background"
            />

            <div className="education-list">
              {education.map((item) => (
                <article
                  className="pf-card education-card"
                  key={item.degree}
                >
                  <div className="pf-card-top">
                    <span className="pf-tag">{item.period}</span>
                    {item.result && (
                      <span className="pf-index">{item.result}</span>
                    )}
                  </div>

                  <h3>{item.degree}</h3>

                  <p>{item.specialization}</p>

                  <p>
                    {item.institution}
                    {item.location && ` · ${item.location}`}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="pf-section" id="contact">
            <SectionHeading
              number="07"
              eyebrow="CONTACT"
              title="Let's connect."
            />

            <div className="contact-card">
              <h3>Have an AI opportunity in mind?</h3>

              <p className="pf-description">
                I'm open to graduate roles in AI/ML engineering,
                generative AI, computer vision, Python development
                and software engineering. I'd love to connect with
                recruiters, engineers and teams building
                meaningful technology.
              </p>

              <div className="contact-links">
                <a href={`mailto:${profile.email}`}>
                  Email me ↗
                </a>

                <a
                  href={profile.resume}
                  download="Shreya_Sharma_AI_ML_Engineer_Resume.pdf"
                >
                  Download resume ↓
                </a>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn ↗
                </a>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>
              </div>

              <p className="contact-email">
                {profile.email}
              </p>
            </div>
          </section>
        </main>

        <footer className="pf-footer">
          © {new Date().getFullYear()} {profile.name} · AI/ML Portfolio
        </footer>
      </div>
    </div>
  );
}

export default App;