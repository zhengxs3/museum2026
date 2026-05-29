const BASE_URL = "https://collectionapi.metmuseum.org/public/collection/v1";

export async function searchArtworks(query, hasImages = true) {
  const cleanQuery = query.trim();

  if (!cleanQuery) {
    return { total: 0, objectIDs: [] };
  }

  const url = `${BASE_URL}/search?title=true&hasImages=${hasImages}&q=${encodeURIComponent(cleanQuery)}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Erreur API MET: ${response.status}`);
  }

  return response.json();
}

export async function getArtworkById(id) {
  const response = await fetch(`${BASE_URL}/objects/${id}`);

  if (!response.ok) {
    throw new Error(`Erreur artwork ${id}: ${response.status}`);
  }

  return response.json();
}

export async function getAllArtworks(limit = 20, page = 0) {
  const response = await fetch(`${BASE_URL}/objects`);

  if (!response.ok) {
    throw new Error("Erreur API MET");
  }

  const data = await response.json();

  const start = page * limit;
  const end = start + limit;

  const ids = data.objectIDs.slice(start, end);

  const artworks = await Promise.all(
    ids.map((id) => getArtworkById(id))
  );

  return artworks;
}

export async function getArtworksWithImages(limit = 20, page = 0) {
  const response = await fetch(
    `${BASE_URL}/search?hasImages=true&q=painting`
  );

  if (!response.ok) {
    throw new Error("Erreur API MET");
  }

  const data = await response.json();

  const start = page * limit;
  const end = start + limit;

  const ids = data.objectIDs.slice(start, end);

  const artworks = await Promise.all(
    ids.map((id) => getArtworkById(id))
  );

  return artworks.filter(
    (artwork) => artwork && artwork.primaryImageSmall
  );
}