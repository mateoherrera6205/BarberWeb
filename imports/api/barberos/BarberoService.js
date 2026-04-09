import { Meteor } from 'meteor/meteor';
import { BarberoRepository } from './BarberoRepository';

const validarHorarios = (horarios) => {
  if (!Array.isArray(horarios)) throw new Meteor.Error('validacion', 'Horarios debe ser un arreglo');
  const diasValidos = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo'];
  for (const h of horarios) {
    if (!diasValidos.includes(h.dia)) throw new Meteor.Error('validacion', `Día inválido: ${h.dia}`);
    if (!h.inicio || !h.fin) throw new Meteor.Error('validacion', 'Cada horario necesita inicio y fin');
  }
};

export const BarberoService = {
  async obtenerTodos() {
    return BarberoRepository.findAll();
  },

  async obtenerActivos() {
    return BarberoRepository.findActivos();
  },

  async obtenerPorId(id) {
    if (!id) throw new Meteor.Error('validacion', 'ID requerido');
    const barbero = await BarberoRepository.findById(id);
    if (!barbero) throw new Meteor.Error('no-encontrado', 'Barbero no encontrado');
    return barbero;
  },

  async crear({ nombre, email, telefono, horarios = [] }) {
    if (!nombre || typeof nombre !== 'string' || nombre.trim() === '') {
      throw new Meteor.Error('validacion', 'El nombre es obligatorio');
    }
    if (!email || typeof email !== 'string') {
      throw new Meteor.Error('validacion', 'El email es obligatorio');
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new Meteor.Error('validacion', 'Email inválido');
    }
    const existente = await BarberoRepository.findByEmail(email);
    if (existente) throw new Meteor.Error('duplicado', 'Ya existe un barbero con ese email');

    if (horarios.length > 0) validarHorarios(horarios);

    const data = {
      nombre: nombre.trim(),
      email: email.toLowerCase().trim(),
      telefono: telefono || '',
      horarios,
      activo: true,
      creadoEn: new Date(),
    };
    const id = await BarberoRepository.create(data);
    return { _id: id, ...data };
  },

  async actualizar(id, campos) {
    if (!id) throw new Meteor.Error('validacion', 'ID requerido');
    await BarberoService.obtenerPorId(id);

    const camposPermitidos = {};
    if (campos.nombre !== undefined) {
      if (!campos.nombre.trim()) throw new Meteor.Error('validacion', 'Nombre inválido');
      camposPermitidos.nombre = campos.nombre.trim();
    }
    if (campos.email !== undefined) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(campos.email)) throw new Meteor.Error('validacion', 'Email inválido');
      const existente = await BarberoRepository.findByEmail(campos.email);
      if (existente && existente._id !== id) throw new Meteor.Error('duplicado', 'Email ya en uso');
      camposPermitidos.email = campos.email.toLowerCase().trim();
    }
    if (campos.telefono !== undefined) camposPermitidos.telefono = campos.telefono;
    if (campos.horarios !== undefined) {
      validarHorarios(campos.horarios);
      camposPermitidos.horarios = campos.horarios;
    }
    if (campos.activo !== undefined) camposPermitidos.activo = Boolean(campos.activo);

    await BarberoRepository.update(id, camposPermitidos);
    return BarberoRepository.findById(id);
  },

  async eliminar(id) {
    if (!id) throw new Meteor.Error('validacion', 'ID requerido');
    await BarberoService.obtenerPorId(id);
    await BarberoRepository.remove(id);
    return { eliminado: true };
  },
};
