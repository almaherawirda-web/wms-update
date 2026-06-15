<template>
  <div class="card card-bordered">
    <div class="card-body">
      <template v-if="payloads.location_map && stockInformation">
        <RackContainer
          size="small"
          :location="payloads.location_map"
          :distributions="payloads.distributions"
        ></RackContainer>

        <WarehouseStatusLegend />

        <div class="row mt-7">
          <!-- Rack Information -->
          <div class="col-12 col-md-6">
            <WarehouseRackInformationList
              :stock-information="stockInformation"
            />
          </div>

          <!-- Material Information -->
          <div class="col-12 col-md-6">
            <WarehouseMaterialInformationList
              :stock-information="stockInformation"
            />
          </div>
        </div>

        <!-- Other Area -->
        <div class="row mt-7">
          <div class="col-12">
            <WarehouseArea mode="info"></WarehouseArea>
          </div>

          <div class="col-12 col-md-6 mt-3">
            <WarehouseOtherAreaInformationList
              :stock-information="stockInformation"
            />
          </div>
        </div>
      </template>
      <template v-else>
        <span>No racking map found.</span>
      </template>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watch } from "vue";
import type {
  WarehouseSimpleList,
  WarehouseStockInformation,
} from "@/services/warehouse/type";
import RackContainer from "@/components/pages/rack/RackContainer.vue";
import WarehouseStatusLegend from "@/components/pages/warehouse/WarehouseStatusLegend.vue";
import WarehouseRackInformationList from "@/components/pages/warehouse/WarehouseRackInformationList.vue";
import errorHandler from "@/services/ErrorService";
import { useWarehouseStore } from "@/services/warehouse/WarehouseService";
import WarehouseMaterialInformationList from "@/components/pages/warehouse/WarehouseMaterialInformationList.vue";
import WarehouseArea from "@/components/pages/warehouse/WarehouseArea.vue";
import WarehouseOtherAreaInformationList from "@/components/pages/warehouse/WarehouseOtherAreaInformationList.vue";

export default defineComponent({
  name: "warehouse-location-rack",
  components: {
    WarehouseOtherAreaInformationList,
    WarehouseArea,
    WarehouseMaterialInformationList,
    WarehouseRackInformationList,
    WarehouseStatusLegend,
    RackContainer,
  },
  props: {
    payloads: {
      type: Object as () => WarehouseSimpleList,
      required: true,
    },
  },
  setup(props) {
    const warehouseStore = useWarehouseStore();
    const stockInformation = ref<WarehouseStockInformation>({});

    const getStockInformation = (warehouse) => {
      warehouseStore
        .stockInformation(warehouse.uuid)
        .then((response) => {
          stockInformation.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    watch(
      () => props.payloads,
      () => {
        getStockInformation(props.payloads);
      },
      { immediate: true }
    );

    return {
      stockInformation,
    };
  },
});
</script>
