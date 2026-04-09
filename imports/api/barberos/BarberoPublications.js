import { Meteor } from 'meteor/meteor';
import { BarberosCollection } from './Barbero';

Meteor.publish('barberos.todos', function () {
  return BarberosCollection.find({});
});

Meteor.publish('barberos.activos', function () {
  return BarberosCollection.find({ activo: true });
});

Meteor.publish('barberos.uno', function (id) {
  if (!id) return this.ready();
  return BarberosCollection.find({ _id: id });
});
