import axios from 'axios';

// Change BASE_URL si besoin
const BASE_URL = 'http://localhost:8082/api';

export async function getLivraisons(livreurId: number) {
  const response = await axios.get(`${BASE_URL}/livreurs/${livreurId}/livraisons`);
  return response.data;
}

// plus tard tu peux ajouter : createLivraison, deleteLivraison, etc.
