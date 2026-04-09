import { Meteor } from 'meteor/meteor';
import { CitaService } from './CitaService';

const requireAuth = (context) => {
  if (!context.userId) throw new Meteor.Error('no-autenticado', 'Debes iniciar sesión');
};

Meteor.methods({
  async 'citas.obtenerTodas'() {
    requireAuth(this);
    return CitaService.obtenerTodas();
  },

  async 'citas.obtenerPorId'({ id }) {
    requireAuth(this);
    return CitaService.obtenerPorId(id);
  },

  async 'citas.obtenerPorCliente'({ clienteId }) {
    requireAuth(this);
    return CitaService.obtenerPorCliente(clienteId);
  },

  async 'citas.obtenerPorBarbero'({ barberoId }) {
    requireAuth(this);
    return CitaService.obtenerPorBarbero(barberoId);
  },

  async 'citas.obtenerPorFecha'({ fecha }) {
    requireAuth(this);
    return CitaService.obtenerPorFecha(fecha);
  },

  async 'citas.crear'({ clienteId, barberoId, servicioId, fecha, horaInicio, creadaVia, notas }) {
    requireAuth(this);
    return CitaService.crear({ clienteId, barberoId, servicioId, fecha, horaInicio, creadaVia, notas });
  },

  async 'citas.cambiarEstado'({ id, estado }) {
    requireAuth(this);
    return CitaService.cambiarEstado(id, estado);
  },

  async 'citas.actualizar'({ id, campos }) {
    requireAuth(this);
    return CitaService.actualizar(id, campos);
  },

  async 'citas.cancelar'({ id }) {
    requireAuth(this);
    return CitaService.cancelar(id);
  },

  async 'citas.eliminar'({ id }) {
    requireAuth(this);
    return CitaService.eliminar(id);
  },
});
