export default function Skills() {
  const skills = [
    { name: "JavaScript", percent: 90 },
    { name: "HTML/CSS", percent: 85 },
    { name: "TypeScript", percent: 75 },
    { name: "SQL/NoSQL", percent: 80 },
    { name: "React.js", percent: 85 },
    { name: "Node.js", percent: 80 },
    { name: "Next.js", percent: 70 },
    { name: "Bootstrap", percent: 90 }
  ];

  return (
    <section id="skills" className="py-5">
      <div className="container">
        <div className="text-center mb-4">
          <h2>Mes compétences</h2>
          <div className="bg-primary mx-auto" style={{ height: '3px', width: '60px' }}></div>
        </div>
        <div className="row g-4">
          {skills.map((skill, index) => (
            <div className="col-md-6 col-lg-3" key={index}>
              <div className="card p-3 shadow-sm">
                <h5 className="card-title">{skill.name}</h5>
                <div className="progress">
                  <div 
                    className="progress-bar bg-primary" 
                    role="progressbar" 
                    style={{ width: `${skill.percent}%` }} 
                    aria-valuenow={skill.percent} 
                    aria-valuemin="0" 
                    aria-valuemax="100"
                  ></div>
                </div>
                <p className="text-end mt-1">{skill.percent}%</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
