import React from 'react';
import useFetch from '../../hooks/useFetch';
import { certificatesAPI } from '../../services/api';
import './CertificatesSection.css';

const DEFAULT = [
  { _id:'1', issuer:'Meta / Coursera',       name:'Frontend Developer Professional Certificate', issueDate:'June 2024' },
  { _id:'2', issuer:'MongoDB University',     name:'MongoDB for JavaScript Developers',           issueDate:'March 2024' },
  { _id:'3', issuer:'Udemy',                  name:'The Complete Node.js Developer Course',       issueDate:'Jan 2024' },
  { _id:'4', issuer:'Scrimba / freeCodeCamp', name:'React Developer Certification',               issueDate:'Dec 2023' },
];

const CertificatesSection = () => {
  const { data: certs, loading } = useFetch(certificatesAPI.getAll);
  const display = (certs && certs.length) ? certs : DEFAULT;

  return (
    <section className="certs section" id="certificates">
      <div className="section-inner">
        <div className="section-label">Credentials</div>
        <div className="divider" />
        <h2 className="section-title">Certifications</h2>
        <p className="section-sub">Verified learning milestones from leading platforms.</p>

        {loading ? (
          <div className="loading-spinner"><div className="spinner" /></div>
        ) : (
          <div className="certs__grid">
            {display.map(cert => (
              <div className="certs__card card" key={cert._id}>
                <div className="certs__badge">🏆</div>
                <div className="certs__org">{cert.issuer}</div>
                <div className="certs__name">{cert.name}</div>
                <div className="certs__date">{cert.issueDate}</div>
                {cert.credentialUrl && (
                  <a href={cert.credentialUrl} target="_blank" rel="noreferrer" className="certs__link">View Credential ↗</a>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default CertificatesSection;
