import { Meteor } from 'meteor/meteor';
import { ClientesCollection } from './Cliente';

Meteor.publish('clientes.todos', function () {
  return ClientesCollection.find({});
});

Meteor.publish('clientes.uno', function (id) {
  if (!id) return this.ready();
  return ClientesCollection.find({ _id: id });
});

Meteor.publish('clientes.porTelefono', function (telefono) {
  if (!telefono) return this.ready();
  return ClientesCollection.find({ telefono });
});
