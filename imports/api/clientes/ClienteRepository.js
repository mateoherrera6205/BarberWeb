import { ClientesCollection } from './Cliente';

export const ClienteRepository = {
  async findAll() {
    return ClientesCollection.find({}).fetchAsync();
  },

  async findById(id) {
    return ClientesCollection.findOneAsync(id);
  },

  async findByTelefono(telefono) {
    return ClientesCollection.findOneAsync({ telefono });
  },

  async findByWhatsapp(whatsapp) {
    return ClientesCollection.findOneAsync({ whatsapp });
  },

  async create(data) {
    return ClientesCollection.insertAsync(data);
  },

  async update(id, data) {
    return ClientesCollection.updateAsync(id, { $set: data });
  },

  async pushCita(clienteId, citaId) {
    return ClientesCollection.updateAsync(clienteId, { $addToSet: { historialCitas: citaId } });
  },

  async remove(id) {
    return ClientesCollection.removeAsync(id);
  },
};
