import { CitasCollection } from './Cita';

export const CitaRepository = {
  async findAll() {
    return CitasCollection.find({}, { sort: { fecha: 1 } }).fetchAsync();
  },

  async findById(id) {
    return CitasCollection.findOneAsync(id);
  },

  async findByCliente(clienteId) {
    return CitasCollection.find({ clienteId }, { sort: { fecha: -1 } }).fetchAsync();
  },

  async findByBarbero(barberoId) {
    return CitasCollection.find({ barberoId }, { sort: { fecha: 1 } }).fetchAsync();
  },

  async findByFecha(fecha) {
    const inicio = new Date(fecha);
    inicio.setHours(0, 0, 0, 0);
    const fin = new Date(fecha);
    fin.setHours(23, 59, 59, 999);
    return CitasCollection.find({
      fecha: { $gte: inicio, $lte: fin },
    }, { sort: { horaInicio: 1 } }).fetchAsync();
  },

  async findConflicto(barberoId, fecha, horaInicio, horaFin, excludeId = null) {
    const query = {
      barberoId,
      fecha,
      estado: { $in: ['pendiente', 'en_progreso'] },
      $or: [
        { horaInicio: { $lt: horaFin, $gte: horaInicio } },
        { horaFin: { $gt: horaInicio, $lte: horaFin } },
      ],
    };
    if (excludeId) query._id = { $ne: excludeId };
    return CitasCollection.findOneAsync(query);
  },

  async create(data) {
    return CitasCollection.insertAsync(data);
  },

  async update(id, data) {
    return CitasCollection.updateAsync(id, { $set: data });
  },

  async remove(id) {
    return CitasCollection.removeAsync(id);
  },
};
