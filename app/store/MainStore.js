import { defineStore } from "pinia";

export const useMainStore = defineStore("MainStore", () => {
  const sneakers = [
    {
      id: 1,
      title: "Мужские кроссовки Jordan Air Jordan 11",
      category: "men",
      price: 1800,
      img: {
        src: "/sneakers/jordan-air-jordan-11.jpg",
        alt: "Jordan Air Jordan 11",
      },
    },
    {
      id: 2,
      title: "Мужские кроссовки Nike Lebron XVIII Low",
      category: "men",
      price: 5600,
      img: {
        src: "/sneakers/nike-lebron-XVIII-low.jpg",
        alt: "Nike Lebron Xviii Low",
      },
    },
    {
      id: 3,
      title: "Женские кроссовки Puma RS-Z LHT",
      category: "woman",
      price: 5800,
      img: { src: "/sneakers/puma-rs-z-lht.webp", alt: "Puma Rs Z Lht" },
    },
    {
      id: 4,
      title: "Мужские кроссовки Nike Blazer Mid Suede",
      category: "men",
      price: 4800,
      img: {
        src: "/sneakers/nike-blazer-mid-suede.jpg",
        alt: "Nike Blazer Mid Suede",
      },
    },
    {
      id: 5,
      title: "Женские кроссовки Nike Lebron XVIII",
      category: "woman",
      price: 4800,
      img: { src: "/sneakers/nike-lebron-XVIII.jpg", alt: "Nike Lebron Xviii" },
    },
    {
      id: 6,
      title: "Мужские кроссовки Puma X Aka Boku Future Rider",
      category: "men",
      price: 5600,
      img: {
        src: "/sneakers/puma-x-aka-boku-future-rider.webp",
        alt: "Puma X Aka Boku Future Rider",
      },
    },
    {
      id: 7,
      title: "Мужские кроссовки Under Armour Curry 8",
      category: "men",
      price: 3800,
      img: {
        src: "/sneakers/under-armour-curry-8.jpg",
        alt: "Under Armour Curry 8",
      },
    },
    {
      id: 8,
      title: "Мужские кроссовки Nike Air Max 270",
      category: "men",
      price: 4200,
      img: { src: "/sneakers/nike-air-max-270.webp", alt: "Nike Air Max 270" },
    },
    {
      id: 9,
      title: "Женские кроссовки Puma Orkid",
      category: "woman",
      price: 3200,
      img: { src: "/sneakers/puma-orkid.jpg", alt: "Puma Orkid" },
    },
    {
      id: 10,
      title: "Женские кроссовки Puma Mirage Sport Cut Out",
      category: "woman",
      price: 1800,
      img: {
        src: "/sneakers/puma-mirage-sport-cut-out.jpg",
        alt: "Puma Mirage Sport Cut Out",
      },
    },
    {
      id: 11,
      title: "Мужские кроссовки Nike Blazer Mid Suede",
      category: "men",
      price: 2000,
      img: {
        src: "/sneakers/nike-blazer-mid-suede.webp",
        alt: "Nike Blazer Mid Suede",
      },
    },
    {
      id: 12,
      title: "Женские кроссовки Puma Rs Connect Mono",
      category: "woman",
      price: 2200,
      img: {
        src: "/sneakers/puma-rs-connect-mono.webp",
        alt: "Puma Rs Connect Mono",
      },
    },
    {
      id: 13,
      title: "Мужские кроссовки Nike Kyrie 4",
      category: "men",
      price: 5200,
      img: { src: "/sneakers/nike-kyrie-4.jpg", alt: "Nike Kyrie 4" },
    },
    {
      id: 14,
      title: "Мужские кроссовки Nike Kyrie 7",
      category: "men",
      price: 4400,
      img: { src: "/sneakers/nike-kyrie-7.jpg", alt: "Nike Kyrie 7" },
    },
    {
      id: 15,
      title: "Женские кроссовки Puma Trc Blaze D South",
      category: "woman",
      price: 4800,
      img: {
        src: "/sneakers/puma-trc-blaze-d-south.webp",
        alt: "Puma Trc Blaze D South",
      },
    },
  ];

  const searchQuery = ref("");
  const filterQuery = ref("");

  const filtersMap = {
    asc: (list) => [...list].sort((a, b) => a.price - b.price),
    desc: (list) => [...list].sort((a, b) => b.price - a.price),
    men: (list) => list.filter((item) => item.category === "men"),
    woman: (list) => list.filter((item) => item.category === "woman"),
  };

  const filteredSneakers = computed(() => {
    if (!filterQuery.value) {
      return sneakers;
    }
    return filtersMap[filterQuery.value](sneakers);
  });

  const searchedAndFilteredSneakers = computed(() =>
    filteredSneakers.value.filter((item) =>
      item.title.toLowerCase().includes(searchQuery.value.toLowerCase().trim()),
    ),
  );

  return {
    sneakers,
    searchQuery,
    filterQuery,
    searchedAndFilteredSneakers,
  };
});
