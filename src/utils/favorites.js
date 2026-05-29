export function getFavorites() {
  return JSON.parse(localStorage.getItem("favorites")) || [];
}

export function addFavorite(artwork) {
  const favorites = getFavorites();

  const exists = favorites.find((item) => item.objectID === artwork.objectID);

  if (!exists) {
    localStorage.setItem("favorites", JSON.stringify([...favorites, artwork]));
  }
}

export function removeFavorite(id) {
  const favorites = getFavorites();
  const updated = favorites.filter((item) => item.objectID !== id);
  localStorage.setItem("favorites", JSON.stringify(updated));
}

export function isFavorite(id) {
  return getFavorites().some((item) => item.objectID === id);
}