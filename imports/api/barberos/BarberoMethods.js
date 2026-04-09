import { Meteor } from 'meteor/meteor';
import { BarberoService } from './BarberoService';

const requireAuth = (context) => {
  if (!context.userId) throw new Meteor.Error('no-autenticado', 'Debes iniciar sesión');
};

Meteor.methods({
  async 'barberos.obtenerTodos'() {
    requireAuth(this);
    return BarberoService.obtenerTodos();
  },

  async 'barberos.obtenerActivos'() {
    requireAuth(this);
    return BarberoService.obtenerActivos();
  },

  async 'barberos.obtenerPorId'({ id }) {
    requireAuth(this);
    return BarberoService.obtenerPorId(id);
  },

  async 'barberos.crear'({ nombre, email, telefono, horarios }) {
    requireAuth(this);
    return BarberoService.crear({ nombre, email, telefono, horarios });
  },

  async 'barberos.actualizar'({ id, campos }) {
    requireAuth(this);
    return BarberoService.actualizar(id, campos);
  },

  async 'barberos.eliminar'({ id }) {
    requireAuth(this);
    return BarberoService.eliminar(id);
  },
});
