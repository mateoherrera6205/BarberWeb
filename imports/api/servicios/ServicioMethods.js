import { Meteor } from 'meteor/meteor';
import { ServicioService } from './ServicioService';

const requireAuth = (context) => {
  if (!context.userId) throw new Meteor.Error('no-autenticado', 'Debes iniciar sesión');
};

Meteor.methods({
  async 'servicios.obtenerTodos'() {
    requireAuth(this);
    return ServicioService.obtenerTodos();
  },

  async 'servicios.obtenerActivos'() {
    requireAuth(this);
    return ServicioService.obtenerActivos();
  },

  async 'servicios.obtenerPorId'({ id }) {
    requireAuth(this);
    return ServicioService.obtenerPorId(id);
  },

  async 'servicios.crear'({ nombre, precio, duracionMinutos, descripcion }) {
    requireAuth(this);
    return ServicioService.crear({ nombre, precio, duracionMinutos, descripcion });
  },

  async 'servicios.actualizar'({ id, campos }) {
    requireAuth(this);
    return ServicioService.actualizar(id, campos);
  },

  async 'servicios.eliminar'({ id }) {
    requireAuth(this);
    return ServicioService.eliminar(id);
  },
});
