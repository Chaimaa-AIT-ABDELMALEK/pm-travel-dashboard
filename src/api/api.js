import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:8000'
});

export const getProspects = () => API.get('/prospects');
export const getKpisProspects = () => API.get('/prospects/stats/kpis');
export const updateStatutProspect = (id, statut) => API.put(`/prospects/${id}/statut?statut=${statut}`);
export const deleteProspect = (id) => API.delete(`/prospects/${id}`);
export const lancerScraper = () => API.post('/scraper/lancer');
export const getLogsStatut = () => API.get('/logs');

export default API;