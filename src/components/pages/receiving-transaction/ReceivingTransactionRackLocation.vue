<template>
  <div v-for="(item, index) in locations" :key="index" class="card">
    <div class="card-body">
      <h3 class="d-flex gap-3 align-items-center mb-7">
        <KTIcon icon-name="home-1" icon-class="fs-2" />
        {{ item.name }}
      </h3>

      <div>
        <RackContainer
          size="small"
          :location="item.location_map"
          :distributions="item.distributions"
        ></RackContainer>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref } from "vue";
import type {
  ReceivingTransaction,
  ReceivingTransactionRackLocation,
} from "@/services/receiving-transaction/type";
import { useReceivingTransactionStore } from "@/services/receiving-transaction/ReceivingTransactionService";
import errorHandler from "@/services/ErrorService";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import RackContainer from "@/components/pages/rack/RackContainer.vue";

export default defineComponent({
  name: "receiving-transaction-rack-location",
  components: { RackContainer, KTIcon },
  props: {
    payloads: {
      type: Object as () => ReceivingTransaction,
      required: true,
    },
  },
  setup(props) {
    const receivingTransactionStore = useReceivingTransactionStore();
    const locations = ref<ReceivingTransactionRackLocation[]>([]);

    const getLocations = () => {
      receivingTransactionStore
        .getRackLocation(String(props.payloads.uuid ?? ""))
        .then((response) => {
          locations.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    onMounted(() => {
      getLocations();
    });

    return {
      locations,
    };
  },
});
</script>
