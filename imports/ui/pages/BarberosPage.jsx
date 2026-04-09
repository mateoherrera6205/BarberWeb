import { useState } from 'react';
import { useTracker } from 'meteor/react-meteor-data';
import { Meteor } from 'meteor/meteor';
import { BarberosCollection } from '/imports/api/barberos/Barbero';
import { Modal } from '../components/Modal';
import { ErrorMsg } from '../components/ErrorMsg';

const emptyForm = { nombre: '', email: '', telefono: '' };

export const BarberosPage = () => {
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState('');

  const barberos = useTracker(() => {
    Meteor.subscribe('barberos.todos');
    return BarberosCollection.find({}, { sort: { nombre: 1 } }).fetch();
  });

  const setField = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const openCrear = () => { setForm(emptyForm); setError(''); setModal('crear'); };
  const openEditar = (b) => {
    setForm({ nombre: b.nombre, email: b.email, telefono: b.telefono || '' });
    setEditId(b._id);
    setError('');
    setModal('editar');
  };
  const cerrar = () => { setModal(null); setEditId(null); };

  const guardar = () => {
    const method = modal === 'crear' ? 'barberos.crear' : 'barberos.actualizar';
    const args = modal === 'crear' ? form : { id: editId, campos: form };
    Meteor.call(method, args, (err) => {
      if (err) return setError(err.reason || err.message);
      cerrar();
    });
  };

  const eliminar = (id) => {
    if (!confirm('¿Eliminar este barbero?')) return;
    Meteor.call('barberos.eliminar', { id }, (err) => {
      if (err) alert(err.reason || err.message);
    });
  };

  const toggleActivo = (b) => {
    Meteor.call('barberos.actualizar', { id: b._id, campos: { activo: !b.activo } });
  };

  return (
    <div className="crud-page">
      <div className="crud-top">
        <h2 className="crud-title">Barberos <span className="crud-count">{barberos.length}</span></h2>
        <button className="btn btn--primary" onClick={openCrear}>+ Nuevo barbero</button>
      </div>

      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Email</th>
              <th>Teléfono</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {barberos.length === 0 && (
              <tr><td colSpan={5} className="table-empty">Sin barberos aún</td></tr>
            )}
            {barberos.map(b => (
              <tr key={b._id}>
                <td><strong>{b.nombre}</strong></td>
                <td className="td-muted">{b.email}</td>
                <td className="td-muted">{b.telefono || '—'}</td>
                <td>
                  <button className={`badge ${b.activo ? 'badge--green' : 'badge--gray'}`} onClick={() => toggleActivo(b)}>
                    {b.activo ? 'Activo' : 'Inactivo'}
                  </button>
                </td>
                <td className="td-actions">
                  <button className="btn btn--sm btn--outline" onClick={() => openEditar(b)}>Editar</button>
                  <button className="btn btn--sm btn--danger" onClick={() => eliminar(b._id)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal && (
        <Modal title={modal === 'crear' ? 'Nuevo barbero' : 'Editar barbero'} onClose={cerrar}>
          <div className="form">
            <label className="form-label">Nombre *</label>
            <input className="form-input" value={form.nombre} onChange={e => setField('nombre', e.target.value)} />

            <label className="form-label">Email *</label>
            <input className="form-input" type="email" value={form.email} onChange={e => setField('email', e.target.value)} />

            <label className="form-label">Teléfono</label>
            <input className="form-input" value={form.telefono} onChange={e => setField('telefono', e.target.value)} />

            <ErrorMsg msg={error} />
            <div className="form-actions">
              <button className="btn btn--outline" onClick={cerrar}>Cancelar</button>
              <button className="btn btn--primary" onClick={guardar}>Guardar</button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
