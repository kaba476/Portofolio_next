export default function Contact() {
  return (
    <section id="contact" className="py-5 bg-light">
      <div className="container">
        <div className="text-center mb-4">
          <h2>Contactez-moi</h2>
          <div className="bg-primary mx-auto" style={{ height: '3px', width: '60px' }}></div>
        </div>
        <div className="row g-4">
          
          <div className="col-md-6">
            <div className="card p-4 shadow-sm">
              <h5 className="mb-3">Envoyez-moi un message</h5>
              <form>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">Nom complet</label>
                  <input type="text" className="form-control" id="name" />
                </div>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">Email</label>
                  <input type="email" className="form-control" id="email" />
                </div>
                <div className="mb-3">
                  <label htmlFor="subject" className="form-label">Sujet</label>
                  <input type="text" className="form-control" id="subject" />
                </div>
                <div className="mb-3">
                  <label htmlFor="message" className="form-label">Message</label>
                  <textarea className="form-control" id="message" rows="4"></textarea>
                </div>
                <button type="submit" className="btn btn-primary w-100">Envoyer le message</button>
              </form>
            </div>
          </div>

          
          <div className="col-md-6">
            <div className="card p-4 shadow-sm">
              <h5 className="mb-3">Informations de contact</h5>
              <p><strong>Email:</strong> akeita476@gmail.com</p>
              <p><strong>Localisation:</strong> Dakar, Sénégal</p>
              <p><strong>LinkedIn:</strong> linkedin.com/in/abdoulayekaba</p>
              <p><strong>GitHub:</strong> github.com/kaba476</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
