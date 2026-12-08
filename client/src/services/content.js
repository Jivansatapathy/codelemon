/* Client for the Railway content API (/api/content/:collection). */
import api from '../utils/api';

const path = (name, id) => `/content/${name}${id ? `/${encodeURIComponent(id)}` : ''}`;

export const list = async (name, params) => {
  const { data } = await api.get(path(name), { params });
  if (!Array.isArray(data)) throw new Error('Unexpected response from the API.');
  return data;
};

export const get = async (name, id) => {
  try {
    return (await api.get(path(name, id))).data;
  } catch (err) {
    if (err.response?.status === 404) return null;
    throw err;
  }
};

export const create = async (name, values) => (await api.post(path(name), values)).data.id;
export const update = async (name, id, values) => { await api.patch(path(name, id), values); };
export const remove = async (name, id) => { await api.delete(path(name, id)); };
