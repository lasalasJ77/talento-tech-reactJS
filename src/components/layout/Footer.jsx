
function Footer() {
  // Información de los integrantes del equipo.
  // Posteriormente podemos reemplazar estos
  // datos por los nombres reales.

  const teamMembers = [
    {
      id: 1,
      name: 'Integrante 1',
      role: 'Desarrollador Frontend',
      description: 'Responsable de la interfaz.'
    },
    {
      id: 2,
      name: 'Integrante 2',
      role: 'Desarrollador Backend',
      description: 'Responsable de la lógica.'
    },
    {
      id: 3,
      name: 'Integrante 3',
      role: 'Diseñador UX/UI',
      description: 'Responsable de la experiencia.'
    }
  ];

  return (
    <footer className="footer">

      {/* Información de la empresa */}
      <div className="footer-company">

        <h2>TechStore</h2>

        <p>
          Somos una tienda especializada en
          productos tecnológicos. Trabajamos
          para ofrecer calidad, innovación
          y una excelente experiencia.
        </p>

      </div>

      {/* Información de los integrantes */}
      <div className="footer-team">

        <h3>Nuestro equipo</h3>

        <div className="team-cards">

          {teamMembers.map((member) => (
            <article
              className="team-card"
              key={member.id}
            >

              <div className="team-avatar">
                {member.name.charAt(0)}
              </div>

              <h4>{member.name}</h4>

              <span>{member.role}</span>

              <p>{member.description}</p>

            </article>
          ))}

        </div>

      </div>

      {/* Derechos reservados */}
      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} TechStore.
          Todos los derechos reservados.
        </p>

      </div>

    </footer>
  );
}

export default Footer;
