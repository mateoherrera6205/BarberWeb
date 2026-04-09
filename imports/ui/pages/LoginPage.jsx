import { useState } from 'react';
import { Meteor } from 'meteor/meteor';
import { Accounts } from 'meteor/accounts-base';
import { ErrorMsg } from '../components/ErrorMsg';

export const LoginPage = () => {
  const [modo, setModo] = useState('login'); // 'login' | 'registro'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nombre, setNombre] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    setCargando(true);
    Meteor.loginWithPassword(email, password, (err) => {
      setCargando(false);
      if (err) setError(traducirError(err));
    });
  };

  const handleRegistro = (e) => {
    e.preventDefault();
    setError('');
    if (password.length < 6) {
      return setError('La contraseña debe tener al menos 6 caracteres');
    }
    setCargando(true);
    Accounts.createUser({ email, password, profile: { nombre } }, (err) => {
      setCargando(false);
      if (err) setError(traducirError(err));
    });
  };

  const traducirError = (err) => {
    if (err.reason === 'User not found') return 'Usuario no encontrado';
    if (err.reason === 'Incorrect password') return 'Contraseña incorrecta';
    if (err.reason?.includes('already exists')) return 'Ese email ya está registrado';
    return err.reason || err.message || 'Error desconocido';
  };

  return (
    <div className="login-bg">
      <div className="login-card">
        <div className="login-logo">💈</div>
        <h1 className="login-title">BarberMS</h1>
        <p className="login-sub">
          {modo === 'login' ? 'Inicia sesión para continuar' : 'Crea tu cuenta'}
        </p>

        <form onSubmit={modo === 'login' ? handleLogin : handleRegistro} className="form">
          {modo === 'registro' && (
            <>
              <label className="form-label">Nombre</label>
              <input
                className="form-input"
                type="text"
                placeholder="Tu nombre"
                value={nombre}
                onChange={e => setNombre(e.target.value)}
                required
              />
            </>
          )}

          <label className="form-label">Email</label>
          <input
            className="form-input"
            type="email"
            placeholder="correo@ejemplo.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />

          <label className="form-label">Contraseña</label>
          <input
            className="form-input"
            type="password"
            placeholder={modo === 'registro' ? 'Mínimo 6 caracteres' : '••••••••'}
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />

          <ErrorMsg msg={error} />

          <button className="btn btn--primary login-btn" type="submit" disabled={cargando}>
            {cargando ? 'Cargando...' : modo === 'login' ? 'Iniciar sesión' : 'Registrarse'}
          </button>
        </form>

        <p className="login-toggle">
          {modo === 'login' ? '¿No tienes cuenta? ' : '¿Ya tienes cuenta? '}
          <button
            className="login-link"
            onClick={() => { setModo(modo === 'login' ? 'registro' : 'login'); setError(''); }}
          >
            {modo === 'login' ? 'Regístrate' : 'Inicia sesión'}
          </button>
        </p>
      </div>
    </div>
  );
};
