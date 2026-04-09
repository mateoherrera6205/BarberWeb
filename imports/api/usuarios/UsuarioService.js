import { Meteor } from 'meteor/meteor';
import { Accounts } from 'meteor/accounts-base';

export const UsuarioService = {
  registrar({ email, password, nombre }) {
    if (!email || !password || !nombre) {
      throw new Meteor.Error('validacion', 'Email, contraseña y nombre son requeridos');
    }
    if (password.length < 6) {
      throw new Meteor.Error('validacion', 'La contraseña debe tener al menos 6 caracteres');
    }

    const id = Accounts.createUser({
      email,
      password,
      profile: { nombre },
    });

    return { _id: id };
  },

  obtenerPerfil(userId) {
    if (!userId) throw new Meteor.Error('no-autenticado', 'No autenticado');
    const user = Meteor.users.findOne(userId, {
      fields: { 'profile.nombre': 1, emails: 1, createdAt: 1 },
    });
    if (!user) throw new Meteor.Error('no-encontrado', 'Usuario no encontrado');
    return user;
  },
};
