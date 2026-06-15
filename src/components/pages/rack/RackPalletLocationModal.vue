<template>
  <div
    class="modal fade"
    id="rack-information-modal"
    tabindex="-1"
    :class="{ show: show }"
    :style="{ display: show ? 'block' : 'none' }"
  >
    <div class="modal-dialog modal-dialog-centered modal-fullscreen">
      <div class="modal-content">
        <div
          class="modal-header d-flex align-items-center justify-content-between"
        >
          <h2>Pallet Location</h2>
          <div
            class="btn btn-sm btn-icon btn-active-color-primary"
            @click="onClose"
          >
            <KTIcon icon-name="cross" icon-class="fs-1" />
          </div>
        </div>

        <div class="modal-body py-lg-10 px-lg-10">
          <!-- Location -->
          <template
            v-if="
              selectedPalletInformation &&
              selectedPalletInformation.location_map
            "
          >
            <div class="d-flex">
              <RackLocationMap
                mode="show"
                :size="`medium`"
                :location="selectedPalletInformation.location_map"
                :available-pallet="availableBlock"
                :blink="blink"
              ></RackLocationMap>
            </div>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watch } from "vue";
import { usePalletStore } from "@/services/pallet/PalletService";
import type { SelectedPalletSlot } from "@/services/pallet/type";
import RackLocationMap from "@/components/pages/rack/RackLocationMap.vue";
import type { RackBlock } from "@/services/warehouse/type";

export default defineComponent({
  name: "rack-pallet-location-modal",
  components: { RackLocationMap },
  props: {
    show: {
      type: Boolean,
      required: true,
    },
    selectedLocation: {
      type: String,
      required: false,
      default: "",
    },
    blink: {
      type: Boolean,
      required: false,
      default: true,
    },
  },
  emits: ["close-modal"],
  setup(props, { emit }) {
    const palletStore = usePalletStore();
    const selectedPalletInformation = ref<SelectedPalletSlot>({});
    const availableBlock = ref<RackBlock[]>([]);

    const getPalletByLocation = () => {
      palletStore
        .getPalletByLocation(props.selectedLocation ?? "")
        .then((response) => {
          selectedPalletInformation.value = response.data.data;
        })
        .catch(() => {
          selectedPalletInformation.value = {};
        });
    };

    const generateAvailableBlock = () => {
      availableBlock.value = [];

      const match = (props.selectedLocation ?? "").match(
        /loc:(\w);row:(\d+);col:(\d+);stack:(\d+);deep:(\d+)/
      );

      if (match) {
        const [, loc, row, col, stack, deep] = match;
        availableBlock.value.push({
          loc: loc,
          row: Number(row),
          col: Number(col),
          stack: Number(stack),
          deep: Number(deep),
        });
      }
    };

    const onClose = () => {
      emit("close-modal");
    };

    watch(
      () => props.selectedLocation,
      () => {
        if (props.selectedLocation) {
          getPalletByLocation();
          generateAvailableBlock();
        }
      },
      { immediate: true }
    );

    return {
      selectedPalletInformation,
      availableBlock,
      onClose,
    };
  },
});
</script>
