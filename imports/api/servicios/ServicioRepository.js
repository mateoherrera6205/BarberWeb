import { ServiciosCollection } from './Servicio';

export const ServicioRepository = {
  async findAll() {
    return ServiciosCollection.find({}).fetchAsync();
  },

  async findActivos() {
    return ServiciosCollection.find({ activo: true }).fetchAsync();
  },

  async findById(id) {
    return ServiciosCollection.findOneAsync(id);
  },

  async create(data) {
    return ServiciosCollection.insertAsync(data);
  },

  async update(id, data) {
    return ServiciosCollection.updateAsync(id, { $set: data });
  },

  async remove(id) {
    return ServiciosCollection.removeAsync(id);
  },
};
