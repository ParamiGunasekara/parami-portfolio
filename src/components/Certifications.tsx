
import "./Certifications.css";

interface Certificate {
  id: string;
  category: string;
  title: string;
  issuer: string;
  date?: string;
  file: string;
}

const certificates: Certificate[] = [
  {
    id: "devops-microservices",
    category: "DevOps",
    title: "DevOps Foundations: Microservices",
    issuer: "LinkedIn Learning",
    date: "July 2026",
    file: "/certificates/devops-microservices.pdf",
  },
  {
    id: "kubernetes-fundamentals",
    category: "Kubernetes",
    title: "Kubernetes From 10000 Feet",
    issuer: "CoDeKu DevOps Academy",
    file: "/certificates/kubernetes-fundamentals.pdf",
  },
];

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="certification-showcase"
    >
      <p className="section-label">
        MY LEARNING JOURNEY
      </p>

      <h2 className="section-title">
        My <span>Certifications.</span>
      </h2>

      <div className="cert-showcase-grid">
        {certificates.map((certificate) => (
          <article
            key={certificate.id}
            className="cert-showcase-card"
          >
            <div className="cert-showcase-header">

              <div className="cert-showcase-icon">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="8" r="6" />
                  <path d="M8 13l-2 9 6-3 6 3-2-9" />
                  <path d="m9 8 2 2 4-4" />
                </svg>
              </div>

              <span className="cert-showcase-category">
                {certificate.category}
              </span>

            </div>

            <h3 className="cert-showcase-title">
              {certificate.title}
            </h3>

            <div className="cert-showcase-information">

              <p className="cert-showcase-issuer">
                {certificate.issuer}
              </p>

              <div className="cert-showcase-date">
                {certificate.date && (
                  <span>{certificate.date}</span>
                )}
              </div>

            </div>

            <div className="cert-showcase-footer">

              <a
                href={certificate.file}
                target="_blank"
                rel="noopener noreferrer"
                className="cert-showcase-link"
                aria-label={`View ${certificate.title} certificate`}
              >
                <span>View Certificate</span>

                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7 17 17 7M7 7h10v10" />
                </svg>

              </a>

            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
