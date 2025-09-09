import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile
} from 'firebase/auth';
import { auth } from './firebase';

// Función para registrar un nuevo usuario con Firebase
export const register = async (userData) => {
  try {
    const { email, password, name } = userData;
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);

    // Actualizar el perfil del usuario con el nombre
    await updateProfile(userCredential.user, {
      displayName: name
    });

    return {
      user: {
        uid: userCredential.user.uid,
        email: userCredential.user.email,
        name: userCredential.user.displayName
      }
    };
  } catch (error) {
    throw error.message || 'Error al registrar usuario';
  }
};

// Función para iniciar sesión con Firebase
export const login = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return {
      user: {
        uid: userCredential.user.uid,
        email: userCredential.user.email,
        name: userCredential.user.displayName
      }
    };
  } catch (error) {
    throw error.message || 'Error al iniciar sesión';
  }
};

// Función para cerrar sesión con Firebase
export const logout = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    throw error.message || 'Error al cerrar sesión';
  }
};

// Función para escuchar cambios en el estado de autenticación
export const onAuthStateChange = (callback) => {
  return onAuthStateChanged(auth, (user) => {
    if (user) {
      callback({
        user: {
          uid: user.uid,
          email: user.email,
          name: user.displayName
        }
      });
    } else {
      callback(null);
    }
  });
};
