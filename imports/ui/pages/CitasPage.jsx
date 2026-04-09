import { useState } from 'react';
import { useTracker } from 'meteor/react-meteor-data';
import { Meteor } from 'meteor/meteor';
import { CitasCollection } from '/imports/api/citas/Cita';
import { ClientesCollection } from '/imports/api/clientes/Cliente';
import { BarberosCollection } from '/imports/api/barberos/Barbero';
import { ServiciosCollection } from '/imports/api/servicios/Servicio';
import { Modal } from '../components/Modal';
import { ErrorMsg } from '../components/ErrorMsg';

const ESTADOS = ['pendiente', 'en_progreso', 'finalizada', 'cancelada'];
const ESTADO_COLORS = { pendiente: 'badge--yellow', en_progreso: 'badge--blue', finalizada: 'badge--green', cancelada: 'badge--gray' };

const emptyForm = { clienteId: '', barberoId: '', servicioId: '', fecha: '', horaInicio: '', notas: '', creadaVia: 'dashboard' };

export const CitasPage = () => {
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState('');

  const { citas, clientes, barberos, servicios } = useTracker(() => {
    Meteor.subscribe('citas.todas');
    Meteor.subscribe('clientes.todos');
    Meteor.subscribe('barberos.activos');
    Meteor.subscribe('servicios.activos');
    return {
      citas: CitasCollection.find({}, { sort: { fecha: -1 } }).fetch(),
      clientes: ClientesCollection.find({}).fetch(),
      barberos: BarberosCollection.find({ activo: true }).fetch(),
      servicios: ServiciosCollection.find({ activo: true }).fetch(),
    };
  });

  const nombreCliente = (id) => clientes.find(c => c._id === id)?.nombre || id;
  const nombreBarbero = (id) => barberos.find(b => b._id === id)?.nombre || id;
  const nombreServicio = (id) => servicios.find(s => s._id === id)?.nombre || id;

  const setField = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const openCrear = () => { setForm(emptyForm); setError(''); setModal('crear'); };
  const openEditar = (c) => {
    setForm({ notas: c.notas || '', estado: c.estado });
    setEditId(c._id);
    setError('');
    setModal('editar');
  };
  const cerrar = () => { setModal(null); setEditId(null); };

  const guardar = () => {
    if (modal === 'crear') {
      Meteor.call('citas.crear', form, (err) => {
        if (err) return setError(err.reason || err.message);
        cerrar();
      });
    } else {
      Meteor.call('citas.actualizar', { id: editId, campos: { notas: form.notas, estado: form.estado } }, (err) => {
        if (err) return setError(err.reason || err.message);
        cerrar();
      });
    }
  };

  const cambiarEstado = (id, estado) => {
    Meteor.call('citas.cambiarEstado', { id, estado }, (err) => {
      if (err) alert(err.reason || err.message);
    });
  };

  const eliminar = (id) => {
    if (!confirm('¿Eliminar esta cita?')) return;
    Meteor.call('citas.eliminar', { id }, (err) => {
      if (err) alert(err.reason || err.message);
    });
  };

  const formatFecha = (fecha) => {
    if (!fecha) return '—';
    return new Date(fecha).toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  return (
    <div className="crud-page">
      <div className="crud-top">
        <h2 className="crud-title">Citas <span className="crud-count">{citas.length}</span></h2>
        <button className="btn btn--primary" onClick={openCrear}>+ Nueva cita</button>
      </div>

      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Hora</th>
              <th>Cliente</th>
              <th>Barbero</th>
              <th>Servicio</th>
              <th>Estado</th>
              <th>Vía</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {citas.length === 0 && (
              <tr><td colSpan={8} className="table-empty">Sin citas aún</td></tr>
            )}
            {citas.map(c => (
              <tr key={c._id}>
                <td>{formatFecha(c.fecha)}</td>
                <td>{c.horaInicio} – {c.horaFin}</td>
                <td><strong>{nombreCliente(c.clienteId)}</strong></td>
                <td>{nombreBarbero(c.barberoId)}</td>
                <td className="td-muted">{nombreServicio(c.servicioId)}</td>
                <td>
                  <select
                    className={`badge badge--select ${ESTADO_COLORS[c.estado]}`}
                    value={c.estado}
                    onChange={e => cambiarEstado(c._id, e.target.value)}
                  >
                    {ESTADOS.map(e => <option key={e} value={e}>{e}</option>)}
                  </select>
                </td>
                <td><span className="badge badge--gray">{c.creadaVia}</span></td>
                <td className="td-actions">
                  <button className="btn btn--sm btn--outline" onClick={() => openEditar(c)}>Editar</button>
                  <button className="btn btn--sm btn--danger" onClick={() => eliminar(c._id)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal === 'crear' && (
        <Modal title="Nueva cita" onClose={cerrar}>
          <div className="form">
            <label className="form-label">Cliente *</label>
            <select className="form-input" value={form.clienteId} onChange={e => setField('clienteId', e.target.value)}>
              <option value="">— Seleccionar —</option>
              {clientes.map(c => <option key={c._id} value={c._id}>{c.nombre}</option>)}
            </select>

            <label className="form-label">Barbero *</label>
            <select className="form-input" value={form.barberoId} onChange={e => setField('barberoId', e.target.value)}>
              <option value="">— Seleccionar —</option>
              {barberos.map(b => <option key={b._id} value={b._id}>{b.nombre}</option>)}
            </select>

            <label className="form-label">Servicio *</label>
            <select className="form-input" value={form.servicioId} onChange={e => setField('servicioId', e.target.value)}>
              <option value="">— Seleccionar —</option>
              {servicios.map(s => <option key={s._id} value={s._id}>{s.nombre} ({s.duracionMinutos} min)</option>)}
            </select>

            <label className="form-label">Fecha *</label>
            <input className="form-input" type="date" value={form.fecha} onChange={e => setField('fecha', e.target.value)} />

            <label className="form-label">Hora inicio *</label>
            <input className="form-input" type="time" value={form.horaInicio} onChange={e => setField('horaInicio', e.target.value)} />

            <label className="form-label">Vía</label>
            <select className="form-input" value={form.creadaVia} onChange={e => setField('creadaVia', e.target.value)}>
              <option value="dashboard">Dashboard</option>
              <option value="whatsapp">WhatsApp</option>
            </select>

            <label className="form-label">Notas</label>
            <input className="form-input" value={form.notas} onChange={e => setField('notas', e.target.value)} />

            <ErrorMsg msg={error} />
            <div className="form-actions">
              <button className="btn btn--outline" onClick={cerrar}>Cancelar</button>
              <button className="btn btn--primary" onClick={guardar}>Guardar</button>
            </div>
          </div>
        </Modal>
      )}

      {modal === 'editar' && (
        <Modal title="Editar cita" onClose={cerrar}>
          <div className="form">
            <label className="form-label">Estado</label>
            <select className="form-input" value={form.estado} onChange={e => setField('estado', e.target.value)}>
              {ESTADOS.map(e => <option key={e} value={e}>{e}</option>)}
            </select>

            <label className="form-label">Notas</label>
            <input className="form-input" value={form.notas} onChange={e => setField('notas', e.target.value)} />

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
