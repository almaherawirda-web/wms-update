<template>
  <div class="d-flex mt-5 gap-3">
    <div
      class="bg-secondary border border-dark d-flex justify-content-center align-content-center flex-wrap"
      style="width: 250px; height: 100px"
      @click="onAreaClick('floor')"
    >
      <h2 class="fs-2x">Floor</h2>
    </div>
    <div
      class="bg-secondary border border-dark d-flex justify-content-center align-content-center flex-wrap"
      style="width: 250px; height: 100px"
      @click="onAreaClick('formula-room')"
    >
      <h2 class="fs-2x">Formula Room</h2>
    </div>
    <div
      class="bg-secondary border border-dark d-flex justify-content-center align-content-center flex-wrap"
      style="width: 200px; height: 100px"
      @click="onAreaClick('chiller')"
    >
      <h2 class="fs-2x">Chiller</h2>
    </div>
    <div
      class="bg-secondary border border-dark d-flex justify-content-center align-content-center flex-wrap"
      style="width: 200px; height: 100px"
      @click="onAreaClick('freezer')"
    >
      <h2 class="fs-2x">Freezer</h2>
    </div>
    <div
      class="bg-secondary border border-dark d-flex justify-content-center align-content-center flex-wrap"
      style="width: 200px; height: 100px"
      @click="onAreaClick('other')"
    >
      <h2 class="fs-2x">Other</h2>
    </div>
  </div>

  <PalletLocationInfoModal
    :show="showPalletLocationInfoModal"
    :location="selectedLocation"
    @close-modal="onCloseModal"
  ></PalletLocationInfoModal>
</template>
<script lang="ts">
import { defineComponent, ref } from "vue";
import PalletLocationInfoModal from "@/components/pages/pallet/PalletLocationInfoModal.vue";

export default defineComponent({
  name: "warehouse-area",
  components: { PalletLocationInfoModal },
  props: {
    mode: {
      type: String,
      required: false,
      default: "select",
    },
  },
  emits: ["area-click"],
  setup(props, { emit }) {
    const showPalletLocationInfoModal = ref<boolean>(false);
    const selectedLocation = ref<string>("");

    const onAreaClick = (area) => {
      if (props.mode === "select") {
        if (area === "floor") {
          emit("area-click", area);
        }
      }

      if (props.mode === "info") {
        selectedLocation.value = area;
        showPalletLocationInfoModal.value = true;
      }
    };

    const onCloseModal = () => {
      showPalletLocationInfoModal.value = false;
    };

    return {
      showPalletLocationInfoModal,
      selectedLocation,
      onAreaClick,
      onCloseModal,
    };
  },
});
</script>
