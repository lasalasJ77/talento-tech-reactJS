
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

import './../styles/admin-login.css';

const AdminLogin = () => {

  // Estado del correo.
  const [email, setEmail] = useState('');

  // Estado de la contraseña.
  const [password, setPassword] = useState('');

  // Estado del mensaje de error.
  const [error, setError] = useState('');

  // Estado del proceso de inicio de sesión.
  const [submitting, setSubmitting] = useState(false);

  // Obtenemos la función login y el usuario.
  const { login, user, logout } = useAuth();

  // Procesar el formulario.
  const handleSubmit = async (event) => {

    // Evitamos que el formulario recargue la página.
    event.preventDefault();

    // Limpiamos errores anteriores.
    setError('');

    // Indicamos que estamos procesando.
    setSubmitting(true);

    try {

      // Intentamos iniciar sesión.
      await login(email, password);

    } catch (error) {

      console.error('Error de autenticación:', error);

      // Traducimos algunos errores de Firebase.
      switch (error.code) {

        case 'auth/invalid-credential':
          setError('Correo o contraseña incorrectos.');
          break;

        case 'auth/invalid-email':
          setError('El correo electrónico no es válido.');
          break;

        case 'auth/too-many-requests':
          setError('Demasiados intentos. Intentá más tarde.');
          break;

        default:
          setError('No se pudo iniciar sesión.');
      }

    } finally {

      setSubmitting(false);
    }
  };

  // Si existe una sesión iniciada.
  if (user) {
    return (
      <main className="admin-login-page">
        <section className="admin-login">

          <div className="admin-login-logo">
            <span>⚡</span>
          </div>

          <h1>Sesión iniciada</h1>

          <p className="admin-login-user">
            Usuario: {user.email}
          </p>

          <button
            className="admin-login-button admin-login-logout"
            type="button"
            onClick={logout}
          >
            Cerrar sesión
          </button>

        </section>
      </main>
    );
  }

  return (
    <main className="admin-login-page">
      <section className="admin-login">

        <div className="admin-login-logo">
          <span>TS</span>
        </div>

        <div className="admin-login-heading">
          <span>TECHSTORE</span>
          <h1>Acceso administrativo</h1>
          <p>Ingresá tus credenciales para continuar.</p>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="admin-login-group">
            <label htmlFor="email">
              Correo electrónico
            </label>

            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="admin@admin.com"
              required
            />
          </div>

          <div className="admin-login-group">
            <label htmlFor="password">
              Contraseña
            </label>

            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Ingresá tu contraseña"
              required
            />
          </div>

          {error && (
            <p className="admin-login-error" role="alert">
              {error}
            </p>
          )}

          <button
            className="admin-login-button"
            type="submit"
            disabled={submitting}
          >
            {submitting ? 'Ingresando...' : 'Iniciar sesión'}
          </button>

        </form>

        <p className="admin-login-footer">
          Panel de administración · TechStore
        </p>

      </section>
    </main>
  );
};

export default AdminLogin;
