import React from 'react';
import { cvData } from './data/cvData';
import './App.css';

function App() {
  const { personal, experience, skills, education, languages } = cvData;

  const handleDownloadPDF = () => {
    window.print();
  };

  return (
    <div className="cv-container">
      {/* Botón de descarga oculto al imprimir */}
      <button className="download-btn" onClick={handleDownloadPDF}>
        📥 Descargar en PDF
      </button>
      
      {/* Cabecera / Info Personal */}
      <header className="cv-header">
        <h1>{personal.name}</h1>
        <h2>{personal.title}</h2>
        <div className="cv-contact">
          <span>📧 {personal.email}</span>
          <span>📱 {personal.phone}</span>
          <span>💻 <a href={`https://${personal.github}`} target="_blank" rel="noreferrer">GitHub</a></span>
          <span>🔗 <a href={`https://${personal.linkedin}`} target="_blank" rel="noreferrer">LinkedIn</a></span>
        </div>
        <p className="cv-summary">{personal.summary}</p>
      </header>

      <div className="cv-content">
        {/* Columna Principal: Experiencia */}
        <main className="cv-main">
          <section className="cv-section">
            <h3>Experiencia Profesional</h3>
            {experience.map((exp, index) => (
              <div key={index} className="cv-item">
                <div className="cv-item-header">
                  <h4>{exp.role}</h4>
                  <span className="cv-date">{exp.period}</span>
                </div>
                <h5>{exp.company}</h5>
                <p>{exp.description}</p>
              </div>
            ))}
          </section>
        </main>

        {/* Columna Lateral: Habilidades,  Educación y lenguas */}
        <aside className="cv-sidebar">
          <section className="cv-section">
            <h3>Habilidades</h3>
            <div className="cv-skills-grid">
              {skills.map((skill, index) => (
                <span key={index} className="cv-skill-tag">{skill}</span>
              ))}
            </div>
          </section>

          <section className="cv-section">
            <h3>Educación</h3>
            {education.map((edu, index) => (
              <div key={index} className="cv-item">
                <h4>{edu.degree}</h4>
                <p>{edu.institution} — {edu.year}</p>
              </div>
            ))}
          </section>

          <section className="cv-section">
            <h3>Idiomas</h3>
            {languages.map((lang, index) => (
              <div key={index} className="cv-item" style={{ marginBottom: '12px' }}>
                <h4 style={{ display: 'inline-block', margin: 0 }}>{lang.name}</h4>
                <span className="cv-date" style={{ marginLeft: '10px', fontWeight: '500', color: 'var(--accent-color)' }}>
                  {lang.level}
                </span>
              </div>
            ))}
          </section>
        </aside>
      </div>
    </div>
  );
}

export default App;

