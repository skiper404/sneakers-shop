import { defineStore } from "pinia";

export const useFavStore = defineStore("FavStore", () => {
  const favs = useLocalStorage("favs", []);

  const addToFavs = (item) => {
    if (!favs.value.includes(item)) {
      favs.value.push(item);
    }
  };

  const removeFromFavs = (_item) => {
    favs.value = favs.value.filter((item) => item.id !== _item.id);
  };

  return { favs, addToFavs, removeFromFavs };
});
