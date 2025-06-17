import axios from 'axios';

export const api = axios.create({
  baseURL: '', // ← importante: vacío para que funcione el proxy de package.json
});
