export function getFavorites() {
  return JSON.parse(localStorage.getItem("favorites")) || [];
}

export function addFavorite(artwork) {
  const favorites = getFavorites();

  favorites.push(artwork);

  localStorage.setItem(
    "favorites",
    JSON.stringify(favorites)
  );
}

export function removeFavorite(id) {
  const favorites = getFavorites().filter(
    (item) => item.objectID !== id
  );

  localStorage.setItem(
    "favorites",
    JSON.stringify(favorites)
  );
}

export function isFavorite(id) {
  return getFavorites().some(
    (item) => item.objectID === id
  );
}