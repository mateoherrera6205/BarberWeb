import { useState } from 'react';
import { useTracker } from 'meteor/react-meteor-data';
import { Meteor } from 'meteor/meteor';
import { ServiciosCollection } from '/imports/api/servicios/Servicio';
import { Modal } from '../components/Modal';
import { ErrorMsg } from '../components/ErrorMsg';

const emptyForm = { nombre: '', precio: '', duracionMinutos: '', descripcion: '' };

export const ServiciosPage = () => {
  const [modal, setModal] = useState(null); // null | 'crear' | 'editar'
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState('');

  const servicios = useTracker(() => {
    Meteor.subscribe('servicios.todos');
    return ServiciosCollection.find({}, { sort: { nombre: 1 } }).fetch();
  });

  const setField = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const openCrear = () => { setForm(emptyForm); setError(''); setModal('crear'); };
  const openEditar = (s) => {
    setForm({ nombre: s.nombre, precio: String(s.precio), duracionMinutos: String(s.duracionMinutos), descripcion: s.descripcion || '' });
    setEditId(s._id);
    setError('');
    setModal('editar');
  };
  const cerrar = () => { setModal(null); setEditId(null); };

  const guardar = () => {
    const data = { nombre: form.nombre, precio: Number(form.precio), duracionMinutos: Number(form.duracionMinutos), descripcion: form.descripcion };
    const method = modal === 'crear' ? 'servicios.crear' : 'servicios.actualizar';
    const args = modal === 'crear' ? data : { id: editId, campos: data };
    Meteor.call(method, args, (err) => {
      if (err) return setError(err.reason || err.message);
      cerrar();
    });
  };

  const eliminar = (id) => {
    if (!confirm('¿Eliminar este servicio?')) return;
    Meteor.call('servicios.eliminar', { id }, (err) => {
      if (err) alert(err.reason || err.message);
    });
  };

  const toggleActivo = (s) => {
    Meteor.call('servicios.actualizar', { id: s._id, campos: { activo: !s.activo } });
  };

  return (
    <div className="crud-page">
      <div className="crud-top">
        <h2 className="crud-title">Servicios <span className="crud-count">{servicios.length}</span></h2>
        <button className="btn btn--primary" onClick={openCrear}>+ Nuevo servicio</button>
      </div>

      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Precio</th>
              <th>Duración</th>
              <th>Descripción</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {servicios.length === 0 && (
              <tr><td colSpan={6} className="table-empty">Sin servicios aún</td></tr>
            )}
            {servicios.map(s => (
              <tr key={s._id}>
                <td><strong>{s.nombre}</strong></td>
                <td>${s.precio}</td>
                <td>{s.duracionMinutos} min</td>
                <td className="td-muted">{s.descripcion || '—'}</td>
                <td>
                  <button className={`badge ${s.activo ? 'badge--green' : 'badge--gray'}`} onClick={() => toggleActivo(s)}>
                    {s.activo ? 'Activo' : 'Inactivo'}
                  </button>
                </td>
                <td className="td-actions">
                  <button className="btn btn--sm btn--outline" onClick={() => openEditar(s)}>Editar</button>
                  <button className="btn btn--sm btn--danger" onClick={() => eliminar(s._id)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal && (
        <Modal title={modal === 'crear' ? 'Nuevo servicio' : 'Editar servicio'} onClose={cerrar}>
          <div className="form">
            <label className="form-label">Nombre *</label>
            <input className="form-input" value={form.nombre} onChange={e => setField('nombre', e.target.value)} />

            <label className="form-label">Precio ($) *</label>
            <input className="form-input" type="number" value={form.precio} onChange={e => setField('precio', e.target.value)} />

            <label className="form-label">Duración (minutos) *</label>
            <input className="form-input" type="number" value={form.duracionMinutos} onChange={e => setField('duracionMinutos', e.target.value)} />

            <label className="form-label">Descripción</label>
            <input className="form-input" value={form.descripcion} onChange={e => setField('descripcion', e.target.value)} />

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
