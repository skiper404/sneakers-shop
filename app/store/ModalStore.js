import { defineStore } from "pinia";

export const useModalStore = defineStore("ModalStore", () => {
  const isOpenModal = ref(false);
  const modalData = ref(null);

  const openModal = (item) => {
    modalData.value = item;
    isOpenModal.value = true;
  };
  const closeModal = () => {
    isOpenModal.value = false;
    modalData.value = null;
  };

  return { isOpenModal, modalData, openModal, closeModal };
});
