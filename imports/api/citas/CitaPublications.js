import { Meteor } from 'meteor/meteor';
import { CitasCollection } from './Cita';

Meteor.publish('citas.todas', function () {
  return CitasCollection.find({}, { sort: { fecha: 1 } });
});

Meteor.publish('citas.porCliente', function (clienteId) {
  if (!clienteId) return this.ready();
  return CitasCollection.find({ clienteId }, { sort: { fecha: -1 } });
});

Meteor.publish('citas.porBarbero', function (barberoId) {
  if (!barberoId) return this.ready();
  return CitasCollection.find({ barberoId }, { sort: { fecha: 1 } });
});

Meteor.publish('citas.hoy', function () {
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  const manana = new Date(hoy);
  manana.setDate(manana.getDate() + 1);
  return CitasCollection.find({
    fecha: { $gte: hoy, $lt: manana },
  }, { sort: { horaInicio: 1 } });
});

Meteor.publish('citas.una', function (id) {
  if (!id) return this.ready();
  return CitasCollection.find({ _id: id });
});
