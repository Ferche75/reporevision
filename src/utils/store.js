export function getCurrentStore() {
  const raw = localStorage.getItem('storeData');
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error parseando storeData:', err);
    return null;
  }
}

export function setCurrentStore(storeObj) {
  try {
    localStorage.setItem('storeData', JSON.stringify(storeObj));
  } catch (err) {
    console.error('Error guardando storeData:', err);
  }
}
