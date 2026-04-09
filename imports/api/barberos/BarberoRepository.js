import { BarberosCollection } from './Barbero';

export const BarberoRepository = {
  async findAll() {
    return BarberosCollection.find({}).fetchAsync();
  },

  async findActivos() {
    return BarberosCollection.find({ activo: true }).fetchAsync();
  },

  async findById(id) {
    return BarberosCollection.findOneAsync(id);
  },

  async findByEmail(email) {
    return BarberosCollection.findOneAsync({ email });
  },

  async create(data) {
    return BarberosCollection.insertAsync(data);
  },

  async update(id, data) {
    return BarberosCollection.updateAsync(id, { $set: data });
  },

  async remove(id) {
    return BarberosCollection.removeAsync(id);
  },
};
