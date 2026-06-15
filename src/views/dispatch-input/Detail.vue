<template>
  <div class="g-5 g-xl-10 mb-5 mb-xl-10">
    <template v-if="dispatchOrder && dispatchOrder.uuid">
      <!-- Basic information-->
      <DispatchInputInformation :payloads="dispatchOrder" />

      <!-- Security -->
      <DispatchInputSecurity
        v-if="
          typeof dispatchOrder.utils === 'object' &&
          dispatchOrder.utils.security_form
        "
        :payloads="dispatchOrder"
        @update:payloads="onUpdatePayloads"
      />

      <!-- Weighbridge -->
      <DispatchInputWeighbridge
        v-if="
          typeof dispatchOrder.utils === 'object' &&
          (dispatchOrder.utils.weighbridge_in_form ||
            dispatchOrder.utils.weighbridge_out_form)
        "
        :payloads="dispatchOrder"
        @update:payloads="onUpdatePayloads"
      />

      <!-- Loading -->
      <DispatchInputLoading
        v-if="
          typeof dispatchOrder.utils === 'object' &&
          dispatchOrder.utils.loading_form
        "
        :payloads="dispatchOrder"
        @update:payloads="onUpdatePayloads"
      />

      <!-- Attachment -->
      <template
        v-for="(item, index) in dispatchOrder.utils?.attachment_form"
        :key="index"
      >
        <DispatchInputAttachment
          v-if="item.can_view"
          :payloads="dispatchOrder"
          :config="item"
          @update:payloads="onUpdatePayloads"
        />
      </template>

      <!-- Signature -->
      <template
        v-for="(item, index) in dispatchOrder.utils?.signature_form"
        :key="index"
      >
        <DispatchInputSignature
          v-if="item.can_view"
          :payloads="dispatchOrder"
          :config="item"
          @update:payloads="onUpdatePayloads"
        />
      </template>
    </template>
    <template v-else>
      <div class="card">
        <div class="card-body">
          <template v-if="loading">
            <p class="mb-0">Loading ...</p>
          </template>
          <template v-else>
            <p class="mb-0">
              No <strong>Dispatch Order</strong> detected, please re-check your
              QR-Code
            </p>
          </template>
        </div>
      </div>
    </template>
  </div>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import { useDispatchOrderStore } from "@/services/dispatch-order/DispatchOrderService";
import errorHandler from "@/services/ErrorService";
import type { DispatchOrder } from "@/services/dispatch-order/type";
import DispatchInputInformation from "@/components/pages/dispatch-input/DispatchInputInformation.vue";
import DispatchInputAttachment from "@/components/pages/dispatch-input/DispatchInputAttachment.vue";
import DispatchInputSignature from "@/components/pages/dispatch-input/DispatchInputSignature.vue";
import DispatchInputSecurity from "@/components/pages/dispatch-input/DispatchInputSecurity.vue";
import DispatchInputWeighbridge from "@/components/pages/dispatch-input/DispatchInputWeighbridge.vue";
import DispatchInputLoading from "@/components/pages/dispatch-input/DispatchInputLoading.vue";

export default defineComponent({
  name: "dispatch-input-detail",
  components: {
    DispatchInputLoading,
    DispatchInputWeighbridge,
    DispatchInputSecurity,
    DispatchInputSignature,
    DispatchInputAttachment,
    DispatchInputInformation,
  },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;
    const loading = ref<boolean>(false);
    const dispatchOrderStore = useDispatchOrderStore();
    const dispatchOrder = ref<DispatchOrder>({
      uuid: "",
      dispatch_number: "",
      truck_number: "",
      delivery_date: "",
      status_color: "",
      status_label: "",
      source_factory: "",
      request_type: "",
      destination_location: "",
      total_amount_item: 0,
    });

    const getDispatch = () => {
      loading.value = true;

      dispatchOrderStore
        .getDetailByNumber(id ?? "")
        .then((response) => {
          dispatchOrder.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    const onUpdatePayloads = () => {
      getDispatch();
    };

    onMounted(() => {
      getDispatch();
    });

    return {
      loading,
      dispatchOrder,
      onUpdatePayloads,
    };
  },
});
</script>
