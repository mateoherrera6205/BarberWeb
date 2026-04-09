import { useState } from 'react';
import { useTracker } from 'meteor/react-meteor-data';
import { Meteor } from 'meteor/meteor';
import { ClientesCollection } from '/imports/api/clientes/Cliente';
import { Modal } from '../components/Modal';
import { ErrorMsg } from '../components/ErrorMsg';

const emptyForm = { nombre: '', telefono: '', whatsapp: '' };

export const ClientesPage = () => {
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState('');

  const clientes = useTracker(() => {
    Meteor.subscribe('clientes.todos');
    return ClientesCollection.find({}, { sort: { nombre: 1 } }).fetch();
  });

  const setField = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const openCrear = () => { setForm(emptyForm); setError(''); setModal('crear'); };
  const openEditar = (c) => {
    setForm({ nombre: c.nombre, telefono: c.telefono, whatsapp: c.whatsapp || '' });
    setEditId(c._id);
    setError('');
    setModal('editar');
  };
  const cerrar = () => { setModal(null); setEditId(null); };

  const guardar = () => {
    const method = modal === 'crear' ? 'clientes.crear' : 'clientes.actualizar';
    const args = modal === 'crear' ? form : { id: editId, campos: form };
    Meteor.call(method, args, (err) => {
      if (err) return setError(err.reason || err.message);
      cerrar();
    });
  };

  const eliminar = (id) => {
    if (!confirm('¿Eliminar este cliente?')) return;
    Meteor.call('clientes.eliminar', { id }, (err) => {
      if (err) alert(err.reason || err.message);
    });
  };

  return (
    <div className="crud-page">
      <div className="crud-top">
        <h2 className="crud-title">Clientes <span className="crud-count">{clientes.length}</span></h2>
        <button className="btn btn--primary" onClick={openCrear}>+ Nuevo cliente</button>
      </div>

      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Teléfono</th>
              <th>WhatsApp</th>
              <th>Citas</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {clientes.length === 0 && (
              <tr><td colSpan={5} className="table-empty">Sin clientes aún</td></tr>
            )}
            {clientes.map(c => (
              <tr key={c._id}>
                <td><strong>{c.nombre}</strong></td>
                <td className="td-muted">{c.telefono}</td>
                <td className="td-muted">{c.whatsapp || '—'}</td>
                <td><span className="badge badge--blue">{c.historialCitas?.length || 0}</span></td>
                <td className="td-actions">
                  <button className="btn btn--sm btn--outline" onClick={() => openEditar(c)}>Editar</button>
                  <button className="btn btn--sm btn--danger" onClick={() => eliminar(c._id)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal && (
        <Modal title={modal === 'crear' ? 'Nuevo cliente' : 'Editar cliente'} onClose={cerrar}>
          <div className="form">
            <label className="form-label">Nombre *</label>
            <input className="form-input" value={form.nombre} onChange={e => setField('nombre', e.target.value)} />

            <label className="form-label">Teléfono *</label>
            <input className="form-input" value={form.telefono} onChange={e => setField('telefono', e.target.value)} />

            <label className="form-label">WhatsApp</label>
            <input className="form-input" value={form.whatsapp} onChange={e => setField('whatsapp', e.target.value)} placeholder="Mismo que teléfono si se deja vacío" />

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
