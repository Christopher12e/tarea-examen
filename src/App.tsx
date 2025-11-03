import React from 'react';

function Hero() {
  return (
    <header className="hero">
      <div className="container">
        <h1>Veterinaria "Tu Amigo Saludable"</h1>
        <p>Cuidados, consultas y cariño para tus mascotas.</p>
        <a className="btn" href="#contact">Pedir Cita</a>
      </div>
    </header>
  );
}

function Services() {
  const servicios = [
    { title: 'Consultas generales', desc: 'Revisiones, diagnósticos y seguimiento.' },
    { title: 'Vacunación', desc: 'Calendario y administración de vacunas.' },
    { title: 'Cirugías', desc: 'Procedimientos seguros y recuperación.' },
    { title: 'Urgencias 24/7', desc: 'Atención inmediata para casos críticos.' }
  ];
  return (
    <section className="services container">
      <h2>Nuestros servicios</h2>
      <div className="grid">
        {servicios.map(s => (
          <article key={s.title} className="card">
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="contact container">
      <h2>Contacto</h2>
      <p>Teléfono: <strong>+1 555 123 4567</strong></p>
      <p>Dirección: Calle Falsa 123, Ciudad</p>

      <form className="form" onSubmit={(e) => { e.preventDefault(); alert('Formulario simulado: cita solicitada'); }}>
        <label>
          Nombre
          <input name="nombre" required />
        </label>
        <label>
          Teléfono o email
          <input name="contacto" required />
        </label>
        <label>
          Mascota / Observaciones
          <textarea name="obs" rows={3} />
        </label>
        <button className="btn" type="submit">Enviar</button>
      </form>
    </section>
  );
}

export default function App() {
  return (
    <div>
      <Hero />
      <main>
        <Services />
        <Contact />
      </main>
      <footer className="footer">
        <div className="container">
          <p>© {new Date().getFullYear()} Veterinaria Tu Amigo Saludable — Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
