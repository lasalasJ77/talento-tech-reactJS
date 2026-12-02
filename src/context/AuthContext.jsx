import { createContext, useContext, useEffect, useState } from "react";

import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase/config";

// Creamos el contexto de autenticación.
const AuthContext = createContext(null);

// Provider de autenticación.
export const AuthProvider = ({ children }) => {
  // Usuario actualmente autenticado.
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  // Indica si Firebase está comprobando la sesión.
  const [loading, setLoading] = useState(true);

  // Escuchar los cambios de autenticación.
useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, async (authenticatedUser) => {
    setUser(authenticatedUser);

    // Si no hay sesión, no hay permisos de administrador.
    if (!authenticatedUser) {
      setIsAdmin(false);
      setLoading(false);
      return;
    }

    try {
      // Buscamos un documento con el UID del usuario.
      const adminRef = doc(db, 'admins', authenticatedUser.uid);
      const adminSnapshot = await getDoc(adminRef);

      // Si existe, el usuario está autorizado.
      setIsAdmin(adminSnapshot.exists());
    } catch (error) {
      console.error('Error verificando administrador:', error);
      setIsAdmin(false);
    } finally {
      setLoading(false);
    }
  });

  return () => unsubscribe();
}, []);

  // Iniciar sesión.
  const login = async (email, password) => {
    return await signInWithEmailAndPassword(auth, email, password);
  };

  // Cerrar sesión.
  const logout = async () => {
    return await signOut(auth);
  };

  // Compartimos los datos y funciones.
  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAdmin,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Hook personalizado para consumir AuthContext.
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth debe utilizarse dentro de AuthProvider.");
  }

  return context;
};
