<template>
  <div class="d-flex">
    <span
      v-if="renderLoading"
      class="position-absolute bg-white p-3 border rounded"
      style="top: 50%; left: 50%"
      >Rendering location ...</span
    >

    <template v-if="location">
      <RackLocationMap
        :size="size"
        :location="location"
        :filled-block="filledBlock"
        @show-info="onShowInformation"
      ></RackLocationMap>
    </template>
  </div>

  <RackInformationModal
    :show="showRackInfoModal"
    :selected-pallet-information="selectedPalletInformation"
    @close-modal="onCloseInformation"
  ></RackInformationModal>
</template>
<script lang="ts">
import { defineComponent, ref, watch } from "vue";
import type {
  RackBlock,
  WarehouseDistributionList,
} from "@/services/warehouse/type";
import RackInformationModal from "@/components/pages/rack/RackInformationModal.vue";
import { push } from "notivue";
import RackLocationMap from "@/components/pages/rack/RackLocationMap.vue";
import { usePalletStore } from "@/services/pallet/PalletService";
import type { SelectedPalletSlot } from "@/services/pallet/type";

export default defineComponent({
  name: "rack-container",
  components: { RackLocationMap, RackInformationModal },
  props: {
    location: {
      type: String,
      required: true,
    },
    distributions: {
      type: Array as () => Array<WarehouseDistributionList>,
      required: false,
      default: () => {},
    },
    size: {
      type: String,
      required: false,
      default: "normal",
    },
  },
  setup(props) {
    const filledBlock = ref<RackBlock[]>([]);
    const renderLoading = ref<boolean>(false);
    const showRackInfoModal = ref<boolean>(false);
    const palletStore = usePalletStore();
    const selectedPalletInformation = ref<SelectedPalletSlot>({});

    const generateFilledBlock = () => {
      if (props.distributions && props.distributions.length > 0) {
        for (const item of props.distributions) {
          if (item.location) {
            const match = item.location.match(
              /loc:(\w);row:(\d+);col:(\d+);stack:(\d+);deep:(\d+)/
            );

            if (match) {
              const [, loc, row, col, stack, deep] = match;
              filledBlock.value.push({
                loc: loc,
                row: Number(row),
                col: Number(col),
                stack: Number(stack),
                deep: Number(deep),
                color: item.pallet_color,
              });
            }
          }
        }

        renderLoading.value = false;
      }

      console.log("filledBlock: ", filledBlock.value);
    };

    watch(
      () => props.distributions,
      () => {
        if (props.distributions && props.distributions.length > 0) {
          renderLoading.value = true;

          setTimeout(() => {
            generateFilledBlock();
          }, 1000);
        }
      },
      { immediate: true }
    );

    const onShowInformation = (location) => {
      showRackInfoModal.value = true;
      getPalletByLocation(location);
    };

    const onCloseInformation = () => {
      showRackInfoModal.value = false;
    };

    const getPalletByLocation = (location) => {
      selectedPalletInformation.value = {};
      palletStore
        .getPalletByLocation(location)
        .then((response) => {
          selectedPalletInformation.value = response.data.data;
        })
        .catch(() => {
          push.error("No pallet and material detected on this block!");
          selectedPalletInformation.value = {};
        });
    };

    return {
      filledBlock,
      renderLoading,
      onShowInformation,
      onCloseInformation,
      showRackInfoModal,
      selectedPalletInformation,
    };
  },
});
</script>
