import { Meteor } from 'meteor/meteor';
import { UsuarioService } from './UsuarioService';

Meteor.methods({
  'usuarios.registrar'({ email, password, nombre }) {
    // registrar solo corre en servidor (Accounts.createUser es server-side)
    return UsuarioService.registrar({ email, password, nombre });
  },

  'usuarios.perfil'() {
    if (!this.userId) throw new Meteor.Error('no-autenticado', 'Debes iniciar sesión');
    return UsuarioService.obtenerPerfil(this.userId);
  },
});
