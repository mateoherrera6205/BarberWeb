import { Meteor } from 'meteor/meteor';
import { ServiciosCollection } from './Servicio';

Meteor.publish('servicios.todos', function () {
  return ServiciosCollection.find({});
});

Meteor.publish('servicios.activos', function () {
  return ServiciosCollection.find({ activo: true });
});

Meteor.publish('servicios.uno', function (id) {
  if (!id) return this.ready();
  return ServiciosCollection.find({ _id: id });
});
