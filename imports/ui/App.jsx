import { useState } from 'react';
import { Meteor } from 'meteor/meteor';
import { useTracker } from 'meteor/react-meteor-data';
import { ServiciosPage } from './pages/ServiciosPage';
import { BarberosPage } from './pages/BarberosPage';
import { ClientesPage } from './pages/ClientesPage';
import { CitasPage } from './pages/CitasPage';
import { LoginPage } from './pages/LoginPage';

const TABS = [
  { id: 'servicios', label: '✂️ Servicios' },
  { id: 'barberos',  label: '💈 Barberos'  },
  { id: 'clientes',  label: '👤 Clientes'  },
  { id: 'citas',     label: '📅 Citas'     },
];

export const App = () => {
  const [tab, setTab] = useState('servicios');

  const { user, cargando } = useTracker(() => ({
    user: Meteor.user(),
    cargando: Meteor.loggingIn(),
  }));

  if (cargando) return <div className="login-bg"><p style={{ color: '#888' }}>Cargando...</p></div>;
  if (!user) return <LoginPage />;

  const nombre = user.profile?.nombre || user.emails?.[0]?.address || 'Usuario';

  return (
    <div className="page">
      <header className="bms-header">
        <div className="bms-header-inner">
          <h1 className="bms-logo">💈 BarberMS</h1>
          <nav className="bms-tabs">
            {TABS.map(t => (
              <button
                key={t.id}
                className={`bms-tab ${tab === t.id ? 'bms-tab--active' : ''}`}
                onClick={() => setTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </nav>
          <div className="bms-user">
            <span className="bms-user-name">👤 {nombre}</span>
            <button className="btn btn--sm btn--outline" onClick={() => Meteor.logout()}>
              Salir
            </button>
          </div>
        </div>
      </header>

      <main className="bms-main">
        {tab === 'servicios' && <ServiciosPage />}
        {tab === 'barberos'  && <BarberosPage  />}
        {tab === 'clientes'  && <ClientesPage  />}
        {tab === 'citas'     && <CitasPage     />}
      </main>
    </div>
  );
};
