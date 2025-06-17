const storage = {
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.error(`Error guardando ${key}:`, err);
    }
  },
  get: (key) => {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : null;
    } catch (err) {
      console.error(`Error leyendo ${key}:`, err);
      return null;
    }
  },
  remove: (key) => {
    try {
      localStorage.removeItem(key);
    } catch (err) {
      console.error(`Error borrando ${key}:`, err);
    }
  },
  clear: () => {
    try {
      localStorage.clear();
    } catch (err) {
      console.error('Error al limpiar storage:', err);
    }
  },

  // ✅ SESSION CONSOLIDADA
  getSession: () => {
    return {
      token: localStorage.getItem('authToken'),
      ownerId: localStorage.getItem('storeOwnerId'),
      storeId: localStorage.getItem('storeId'),
      store: storage.get('store'),
      owner: storage.get('storeOwnerData'),
    };
  },

  // ✅ BORRAR TODO LO DE SESIÓN
  clearSession: () => {
    ['authToken', 'storeOwnerId', 'storeId'].forEach(storage.remove);
    ['store', 'storeOwnerData', 'session'].forEach(storage.remove);
  },

  // ✅ ¿ESTÁ LOGUEADO?
  isAuthenticated: () => {
    return Boolean(localStorage.getItem('authToken') && localStorage.getItem('storeId'));
  }
};

export default storage;
