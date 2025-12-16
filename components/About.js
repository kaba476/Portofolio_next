export default function About() {
    return (
        <section id="about" className="py-5">
            <div className="container">
                <div className="text-center mb-4">
                    <h2>À propos de moi</h2>
                    <div className="bg-primary mx-auto" style={{ height: '3px', width: '60px' }}></div>
                </div>
                <div className="row">
                    <div className="col-md-6">
                        <h3>Mon parcours</h3>
                        <p>Je suis un étudiant passionné par le développement web et la Big Data, actuellement en formation Full-Stack. Mon objectif est de devenir un développeur polyvalent capable de créer des applications web performantes et évolutives.</p>
                        <p>Je m'intéresse particulièrement aux nouvelles technologies et à l'innovation dans le domaine du développement logiciel. Mon approche combine rigueur technique et créativité pour offrir des solutions adaptées aux besoins des utilisateurs</p>
                    </div>
                    <div className="col-md-6">
                        <h3>Mes hobbies</h3>
                        <ul>
                            <li>Développement web</li>
                            <li>Analyse de données</li>
                            <li>Jeux vidéo</li>
                            <li>Lecture tech</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
