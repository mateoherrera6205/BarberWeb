import { Meteor } from 'meteor/meteor';
import { ClienteService } from './ClienteService';

const requireAuth = (context) => {
  if (!context.userId) throw new Meteor.Error('no-autenticado', 'Debes iniciar sesión');
};

Meteor.methods({
  async 'clientes.obtenerTodos'() {
    requireAuth(this);
    return ClienteService.obtenerTodos();
  },

  async 'clientes.obtenerPorId'({ id }) {
    requireAuth(this);
    return ClienteService.obtenerPorId(id);
  },

  async 'clientes.obtenerPorTelefono'({ telefono }) {
    requireAuth(this);
    return ClienteService.obtenerPorTelefono(telefono);
  },

  async 'clientes.crear'({ nombre, telefono, whatsapp }) {
    requireAuth(this);
    return ClienteService.crear({ nombre, telefono, whatsapp });
  },

  async 'clientes.actualizar'({ id, campos }) {
    requireAuth(this);
    return ClienteService.actualizar(id, campos);
  },

  async 'clientes.eliminar'({ id }) {
    requireAuth(this);
    return ClienteService.eliminar(id);
  },
});
