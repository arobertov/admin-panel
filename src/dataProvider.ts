//import simpleRestProvider from "ra-data-simple-rest";

//export const dataProvider = simpleRestProvider(
//  import.meta.env.VITE_SIMPLE_REST_URL,
//);
// frontend/src/dataProvider.ts
import { fetchUtils, DataProvider } from 'react-admin';

const apiUrl = 'http://localhost:3000';

const httpClient = (url: string, options: any = {}) => {
  if (!options.headers) {
    options.headers = new Headers({ Accept: 'application/json' });
  }

  // Безопасен достъп до localStorage
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token) {
      options.headers.set('Authorization', `Bearer ${token}`);
    }
  }

  return fetchUtils.fetchJson(url, options);
};

export const dataProvider: DataProvider = {
  getList: async (resource) => {
    const { json } = await httpClient(`${apiUrl}/${resource}`);
    return { data: json, total: json.length };
  },

  getOne: async (resource, params) => {
    const { json } = await httpClient(`${apiUrl}/${resource}/${params.id}`);
    return { data: json };
  },

  getMany: async (resource, params) => {
    const queries = params.ids.map((id: any) => `${apiUrl}/${resource}/${id}`);
    const results = await Promise.all(queries.map((url) => httpClient(url)));
    return { data: results.map((r) => r.json) };
  },

  getManyReference: async (resource, params) => {
    const { json } = await httpClient(`${apiUrl}/${resource}`);
    return { data: json, total: json.length };
  },

  create: async (resource, params) => {
    const { json } = await httpClient(`${apiUrl}/${resource}`, {
      method: 'POST',
      body: JSON.stringify(params.data),
    });
    return { data: json };
  },

  update: async (resource, params) => {
    const { json } = await httpClient(`${apiUrl}/${resource}/${params.id}`, {
      method: 'PUT',
      body: JSON.stringify(params.data),
    });
    return { data: json };
  },

  updateMany: async (resource, params) => {
    const responses = await Promise.all(
      params.ids.map((id: any) =>
        httpClient(`${apiUrl}/${resource}/${id}`, {
          method: 'PUT',
          body: JSON.stringify(params.data),
        })
      )
    );
    return { data: responses.map((r) => r.json.id) };
  },

delete: async (resource, params) => {
  await httpClient(`${apiUrl}/${resource}/${params.id}`, {
    method: 'DELETE',
  });
  return { data: params.previousData as any };
},


  deleteMany: async (resource, params) => {
    const responses = await Promise.all(
      params.ids.map((id: any) =>
        httpClient(`${apiUrl}/${resource}/${id}`, { method: 'DELETE' })
      )
    );
    return { data: responses.map((_, i) => params.ids[i]) };
  },
};
