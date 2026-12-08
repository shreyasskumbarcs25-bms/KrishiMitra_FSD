const clientIdKey = 'krishimitra.historyClientId';

export const getClientId = () => {
  let clientId = window.localStorage.getItem(clientIdKey);
  if (!clientId) {
    clientId = window.crypto?.randomUUID?.();
    if (!clientId) {
      clientId = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (character) => {
        const random = Math.floor(Math.random() * 16);
        return (character === 'x' ? random : (random & 0x3) | 0x8).toString(16);
      });
    }
    window.localStorage.setItem(clientIdKey, clientId);
  }
  return clientId;
};
