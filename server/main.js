import { Meteor } from 'meteor/meteor';

// Autenticación
import '/imports/api/usuarios/UsuarioMethods';

// Importar métodos DDP y publicaciones de cada entidad
import '/imports/api/servicios/ServicioMethods';
import '/imports/api/servicios/ServicioPublications';
import '/imports/api/servicios/ServicioRoutes';

import '/imports/api/barberos/BarberoMethods';
import '/imports/api/barberos/BarberoPublications';
import '/imports/api/barberos/BarberoRoutes';

import '/imports/api/clientes/ClienteMethods';
import '/imports/api/clientes/ClientePublications';
import '/imports/api/clientes/ClienteRoutes';

import '/imports/api/citas/CitaMethods';
import '/imports/api/citas/CitaPublications';
import '/imports/api/citas/CitaRoutes';

Meteor.startup(() => {
  console.log('BarberMS Core iniciado');
});
