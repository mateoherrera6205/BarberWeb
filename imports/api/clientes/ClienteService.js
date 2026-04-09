import { Meteor } from 'meteor/meteor';
import { ClienteRepository } from './ClienteRepository';

export const ClienteService = {
  async obtenerTodos() {
    return ClienteRepository.findAll();
  },

  async obtenerPorId(id) {
    if (!id) throw new Meteor.Error('validacion', 'ID requerido');
    const cliente = await ClienteRepository.findById(id);
    if (!cliente) throw new Meteor.Error('no-encontrado', 'Cliente no encontrado');
    return cliente;
  },

  async obtenerPorTelefono(telefono) {
    if (!telefono) throw new Meteor.Error('validacion', 'Teléfono requerido');
    return ClienteRepository.findByTelefono(telefono);
  },

  async crear({ nombre, telefono, whatsapp }) {
    if (!nombre || typeof nombre !== 'string' || nombre.trim() === '') {
      throw new Meteor.Error('validacion', 'El nombre es obligatorio');
    }
    if (!telefono) throw new Meteor.Error('validacion', 'El teléfono es obligatorio');

    const existente = await ClienteRepository.findByTelefono(telefono);
    if (existente) throw new Meteor.Error('duplicado', 'Ya existe un cliente con ese teléfono');

    const data = {
      nombre: nombre.trim(),
      telefono,
      whatsapp: whatsapp || telefono,
      historialCitas: [],
      creadoEn: new Date(),
    };
    const id = await ClienteRepository.create(data);
    return { _id: id, ...data };
  },

  async actualizar(id, campos) {
    if (!id) throw new Meteor.Error('validacion', 'ID requerido');
    await ClienteService.obtenerPorId(id);

    const camposPermitidos = {};
    if (campos.nombre !== undefined) {
      if (!campos.nombre.trim()) throw new Meteor.Error('validacion', 'Nombre inválido');
      camposPermitidos.nombre = campos.nombre.trim();
    }
    if (campos.telefono !== undefined) {
      const existente = await ClienteRepository.findByTelefono(campos.telefono);
      if (existente && existente._id !== id) throw new Meteor.Error('duplicado', 'Teléfono ya registrado');
      camposPermitidos.telefono = campos.telefono;
    }
    if (campos.whatsapp !== undefined) camposPermitidos.whatsapp = campos.whatsapp;

    await ClienteRepository.update(id, camposPermitidos);
    return ClienteRepository.findById(id);
  },

  async registrarCita(clienteId, citaId) {
    if (!clienteId || !citaId) throw new Meteor.Error('validacion', 'clienteId y citaId son requeridos');
    return ClienteRepository.pushCita(clienteId, citaId);
  },

  async eliminar(id) {
    if (!id) throw new Meteor.Error('validacion', 'ID requerido');
    await ClienteService.obtenerPorId(id);
    await ClienteRepository.remove(id);
    return { eliminado: true };
  },
};
