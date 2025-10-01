import { defineStore } from "pinia";
import { useLocalStorage } from "@vueuse/core";

export const useCartStore = defineStore("CartStore", () => {
  const cart = useLocalStorage("cart", []);

  const groupedByQuantityItems = ref([]);

  watch(
    cart,
    () => {
      groupedByQuantityItems.value = Object.values(
        cart.value.reduce((acc, elem) => {
          if (acc[elem.id]) {
            acc[elem.id].quantity += 1;
          } else {
            acc[elem.id] = { ...elem, quantity: 1 };
          }
          return acc;
        }, {}),
      );
    },
    { immediate: true },
  );

  const totalItemsPrice = computed(() =>
    groupedByQuantityItems.value.reduce(
      (acc, elem) => acc + elem.price * elem.quantity,
      0,
    ),
  );

  const changeQuantity = (_item, type) => {
    groupedByQuantityItems.value = groupedByQuantityItems.value.map((item) => {
      if (item.id === _item.id) {
        return {
          ...item,
          quantity: type ? item.quantity + 1 : item.quantity - 1,
        };
      } else {
        return item;
      }
    });
  };

  const addToCart = (item) => {
    cart.value = [...cart.value, item];
  };

  const removeFromCart = (_item) => {
    cart.value = cart.value.filter((item) => item.id !== _item.id);
  };

  const isOrderComplete = ref(false);

  const closeOrder = () => {
    isOrderComplete.value = false;
    console.log("Order:", toRaw(cart.value));
    cart.value = [];
  };

  const createOrder = () => {
    isOrderComplete.value = true;
  };

  return {
    cart,
    groupedByQuantityItems,
    totalItemsPrice,
    isOrderComplete,
    addToCart,
    removeFromCart,
    changeQuantity,
    createOrder,
    closeOrder,
  };
});
