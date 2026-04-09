import { Meteor } from 'meteor/meteor';
import { CitaRepository } from './CitaRepository';
import { ClienteRepository } from '../clientes/ClienteRepository';
import { BarberoRepository } from '../barberos/BarberoRepository';
import { ServicioRepository } from '../servicios/ServicioRepository';

const ESTADOS_VALIDOS = ['pendiente', 'en_progreso', 'finalizada', 'cancelada'];
const VIA_VALIDA = ['whatsapp', 'dashboard'];

const validarExistencias = async (clienteId, barberoId, servicioId) => {
  const [cliente, barbero, servicio] = await Promise.all([
    ClienteRepository.findById(clienteId),
    BarberoRepository.findById(barberoId),
    ServicioRepository.findById(servicioId),
  ]);
  if (!cliente) throw new Meteor.Error('no-encontrado', 'Cliente no encontrado');
  if (!barbero) throw new Meteor.Error('no-encontrado', 'Barbero no encontrado');
  if (!barbero.activo) throw new Meteor.Error('validacion', 'El barbero no está activo');
  if (!servicio) throw new Meteor.Error('no-encontrado', 'Servicio no encontrado');
  if (!servicio.activo) throw new Meteor.Error('validacion', 'El servicio no está activo');
  return { cliente, barbero, servicio };
};

export const CitaService = {
  async obtenerTodas() {
    return CitaRepository.findAll();
  },

  async obtenerPorId(id) {
    if (!id) throw new Meteor.Error('validacion', 'ID requerido');
    const cita = await CitaRepository.findById(id);
    if (!cita) throw new Meteor.Error('no-encontrado', 'Cita no encontrada');
    return cita;
  },

  async obtenerPorCliente(clienteId) {
    if (!clienteId) throw new Meteor.Error('validacion', 'clienteId requerido');
    return CitaRepository.findByCliente(clienteId);
  },

  async obtenerPorBarbero(barberoId) {
    if (!barberoId) throw new Meteor.Error('validacion', 'barberoId requerido');
    return CitaRepository.findByBarbero(barberoId);
  },

  async obtenerPorFecha(fecha) {
    if (!fecha) throw new Meteor.Error('validacion', 'fecha requerida');
    return CitaRepository.findByFecha(fecha);
  },

  async crear({ clienteId, barberoId, servicioId, fecha, horaInicio, creadaVia = 'dashboard', notas = '' }) {
    if (!clienteId || !barberoId || !servicioId || !fecha || !horaInicio) {
      throw new Meteor.Error('validacion', 'clienteId, barberoId, servicioId, fecha y horaInicio son requeridos');
    }
    if (!VIA_VALIDA.includes(creadaVia)) {
      throw new Meteor.Error('validacion', `creadaVia debe ser: ${VIA_VALIDA.join(' o ')}`);
    }

    const { servicio } = await validarExistencias(clienteId, barberoId, servicioId);

    const fechaObj = new Date(fecha);
    const [horas, minutos] = horaInicio.split(':').map(Number);
    const inicioDate = new Date(fechaObj);
    inicioDate.setHours(horas, minutos, 0, 0);
    const finDate = new Date(inicioDate.getTime() + servicio.duracionMinutos * 60000);
    const horaFin = `${String(finDate.getHours()).padStart(2, '0')}:${String(finDate.getMinutes()).padStart(2, '0')}`;

    const conflicto = await CitaRepository.findConflicto(barberoId, fechaObj, horaInicio, horaFin);
    if (conflicto) throw new Meteor.Error('conflicto', 'El barbero ya tiene una cita en ese horario');

    const data = {
      clienteId,
      barberoId,
      servicioId,
      fecha: fechaObj,
      horaInicio,
      horaFin,
      estado: 'pendiente',
      creadaVia,
      notas,
      creadoEn: new Date(),
    };
    const id = await CitaRepository.create(data);

    // Registrar cita en historial del cliente
    await ClienteRepository.pushCita(clienteId, id);

    return { _id: id, ...data };
  },

  async cambiarEstado(id, estado) {
    if (!id) throw new Meteor.Error('validacion', 'ID requerido');
    if (!ESTADOS_VALIDOS.includes(estado)) {
      throw new Meteor.Error('validacion', `Estado inválido. Válidos: ${ESTADOS_VALIDOS.join(', ')}`);
    }
    await CitaService.obtenerPorId(id);
    await CitaRepository.update(id, { estado });
    return CitaRepository.findById(id);
  },

  async actualizar(id, campos) {
    if (!id) throw new Meteor.Error('validacion', 'ID requerido');
    await CitaService.obtenerPorId(id);

    const camposPermitidos = {};
    if (campos.notas !== undefined) camposPermitidos.notas = campos.notas;
    if (campos.estado !== undefined) {
      if (!ESTADOS_VALIDOS.includes(campos.estado)) throw new Meteor.Error('validacion', 'Estado inválido');
      camposPermitidos.estado = campos.estado;
    }

    await CitaRepository.update(id, camposPermitidos);
    return CitaRepository.findById(id);
  },

  async cancelar(id) {
    return CitaService.cambiarEstado(id, 'cancelada');
  },

  async eliminar(id) {
    if (!id) throw new Meteor.Error('validacion', 'ID requerido');
    await CitaService.obtenerPorId(id);
    await CitaRepository.remove(id);
    return { eliminado: true };
  },
};
