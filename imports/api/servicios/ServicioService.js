import { ServicioRepository } from './ServicioRepository';

const validarServicio = ({ nombre, precio, duracionMinutos }) => {
  if (!nombre || typeof nombre !== 'string' || nombre.trim() === '') {
    throw new Meteor.Error('validacion', 'El nombre es obligatorio');
  }
  if (typeof precio !== 'number' || precio < 0) {
    throw new Meteor.Error('validacion', 'El precio debe ser un número positivo');
  }
  if (typeof duracionMinutos !== 'number' || duracionMinutos <= 0) {
    throw new Meteor.Error('validacion', 'La duración debe ser mayor a 0');
  }
};

export const ServicioService = {
  async obtenerTodos() {
    return ServicioRepository.findAll();
  },

  async obtenerActivos() {
    return ServicioRepository.findActivos();
  },

  async obtenerPorId(id) {
    if (!id) throw new Meteor.Error('validacion', 'ID requerido');
    const servicio = await ServicioRepository.findById(id);
    if (!servicio) throw new Meteor.Error('no-encontrado', 'Servicio no encontrado');
    return servicio;
  },

  async crear({ nombre, precio, duracionMinutos, descripcion = '' }) {
    validarServicio({ nombre, precio, duracionMinutos });
    const data = {
      nombre: nombre.trim(),
      precio,
      duracionMinutos,
      descripcion: descripcion.trim(),
      activo: true,
      creadoEn: new Date(),
    };
    const id = await ServicioRepository.create(data);
    return { _id: id, ...data };
  },

  async actualizar(id, campos) {
    if (!id) throw new Meteor.Error('validacion', 'ID requerido');
    await ServicioService.obtenerPorId(id);

    const camposPermitidos = {};
    if (campos.nombre !== undefined) {
      if (typeof campos.nombre !== 'string' || campos.nombre.trim() === '') {
        throw new Meteor.Error('validacion', 'Nombre inválido');
      }
      camposPermitidos.nombre = campos.nombre.trim();
    }
    if (campos.precio !== undefined) {
      if (typeof campos.precio !== 'number' || campos.precio < 0) {
        throw new Meteor.Error('validacion', 'Precio inválido');
      }
      camposPermitidos.precio = campos.precio;
    }
    if (campos.duracionMinutos !== undefined) {
      if (typeof campos.duracionMinutos !== 'number' || campos.duracionMinutos <= 0) {
        throw new Meteor.Error('validacion', 'Duración inválida');
      }
      camposPermitidos.duracionMinutos = campos.duracionMinutos;
    }
    if (campos.descripcion !== undefined) camposPermitidos.descripcion = campos.descripcion.trim();
    if (campos.activo !== undefined) camposPermitidos.activo = Boolean(campos.activo);

    await ServicioRepository.update(id, camposPermitidos);
    return ServicioRepository.findById(id);
  },

  async eliminar(id) {
    if (!id) throw new Meteor.Error('validacion', 'ID requerido');
    await ServicioService.obtenerPorId(id);
    await ServicioRepository.remove(id);
    return { eliminado: true };
  },
};
