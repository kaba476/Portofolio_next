import Image from 'next/image';

export default function Hero() {
  return (
    <header className="bg-light py-5">
      <div className="container d-flex flex-column flex-md-row align-items-center">
        <div className="me-md-5 mb-4 mb-md-0">
          <h1 className="display-4">Abdoulaye Kaba Keita surnomé Kvlvsh</h1>
          <h2 className="h4 text-primary">Développeur Full-Stack en formation</h2>
          <p>Passionné par le développement web et la Big Data, je mets mes compétences au service de projets innovants.</p>
          <a href="#contact" className="btn btn-primary me-2">Me contacter</a>
          <a href="#about" className="btn btn-outline-primary">En savoir plus</a>
        </div>
        <div>
          <div className="rounded-circle overflow-hidden shadow" style={{ width: '250px', height: '250px' }}>
            <Image src="/Yamatoo.jpg" alt="Profil" width={250} height={250} />
          </div>
        </div>
      </div>
    </header>
  );
}
