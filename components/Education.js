export default function Education() {
  const education = [
    {
      title: "Licence 2 Génie Logiciel",
      school: "Institut Supérieur d'Informatique (ISI)",
      period: "2025 - Présent",
      description: "Formation approfondie en génie logiciel avec spécialisation en développement d'applications complexes."
    },
    {
      title: "Licence 1 Big Data",
      school: "Dakar Institut of Technology",
      period: "2024 - 2025",
      description: "Introduction aux concepts fondamentaux du Big Data et des technologies associées."
    },
    {
      title: "Certificat Web Design",
      school: "British American College School",
      period: "2023 - 2024",
      description: "Formation en conception et développement de sites web modernes et responsives."
    },
    {
      title: "Certificate of Participation",
      school: "Eagle Vision Language Institute",
      period: "2021 - 2022",
      description: "Programme intensif de développement des compétences linguistiques et techniques."
    },
    {
      title: "Malian Baccalaureate",
      school: "Diplôme de fin d'études secondaires",
      period: "2020 - 2021",
      description: "Parcours scientifique avec mention, incluant des matières fondamentales en mathématiques et sciences."
    }
  ];

  return (
    <section id="education" className="py-5 bg-light">
      <div className="container">
        <div className="text-center mb-4">
          <h2>Formation académique</h2>
          <div className="bg-primary mx-auto" style={{ height: '3px', width: '60px' }}></div>
        </div>
        <div className="timeline position-relative">
          {education.map((edu, index) => (
            <div className="card mb-3 shadow-sm" key={index}>
              <div className="card-body">
                <div className="d-flex justify-content-between">
                  <h5 className="card-title">{edu.title}</h5>
                  <span className="badge bg-primary">{edu.period}</span>
                </div>
                <h6 className="card-subtitle mb-2 text-muted">{edu.school}</h6>
                <p className="card-text">{edu.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
