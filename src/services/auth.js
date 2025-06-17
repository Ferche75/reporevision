// src/services/auth.js
import { api } from './api';

export const login = async ({ storeId, email, password }) => {
  const { data } = await api.post('/sessions/user', {
    StoreId: storeId,
    Email: email,
    Password: password,
  });

  // guarda el token para las siguientes peticiones
  api.defaults.headers.common.Authorization = `Bearer ${data.Token}`;
  return data;
};
