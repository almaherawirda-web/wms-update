<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <div class="mb-10">
        <h3 class="mb-7">
          <KTIcon icon-name="delivery-3" icon-class="fs-3 me-1" /> Receiving
          Transaction
        </h3>

        <template v-if="receivingTransactionReceiving">
          <table class="table table-bordered">
            <tbody>
              <tr>
                <td class="w-200px bg-light-primary">Warehouse Type</td>
                <td>
                  <span
                    v-if="
                      typeof payloads.material === 'object' &&
                      payloads.material.type === 'Liquid'
                    "
                    >Tank</span
                  >
                  <span
                    v-if="
                      typeof payloads.material === 'object' &&
                      payloads.material.type !== 'Liquid'
                    "
                    >Rack</span
                  >
                </td>
              </tr>
              <tr>
                <td class="bg-light-primary">Start Receiving</td>
                <td>
                  {{
                    $dateFormat(
                      receivingTransactionReceiving.start_receiving_date ?? ""
                    )
                  }}
                  {{
                    $timeFormat(
                      receivingTransactionReceiving.start_receiving_date ?? ""
                    )
                  }}
                </td>
              </tr>
              <tr>
                <td class="bg-light-primary">End Receiving</td>
                <td>
                  {{
                    $dateFormat(
                      receivingTransactionReceiving.end_receiving_date ?? ""
                    )
                  }}
                  {{
                    $timeFormat(
                      receivingTransactionReceiving.end_receiving_date ?? ""
                    )
                  }}
                </td>
              </tr>
              <tr>
                <td class="bg-light-primary">Approved At</td>
                <td>
                  {{
                    $dateFormat(receivingTransactionReceiving.approved_at ?? "")
                  }}
                </td>
              </tr>
              <tr>
                <td class="bg-light-primary">Approved By</td>
                <td>
                  {{
                    receivingTransactionReceiving.approved_by &&
                    typeof receivingTransactionReceiving.approved_by ===
                      "object" &&
                    typeof receivingTransactionReceiving.approved_by
                      .user_information === "object" &&
                    receivingTransactionReceiving.approved_by.user_information
                      .full_name
                      ? receivingTransactionReceiving.approved_by
                          .user_information.full_name
                      : "-"
                  }}
                </td>
              </tr>
            </tbody>
          </table>

          <ReceivingTransactionFileList
            :attachments="receivingTransactionReceiving.receiving_attachment"
            :signature="receivingTransactionReceiving.receiving_signature"
            :index="1"
          ></ReceivingTransactionFileList>
        </template>
        <template v-else>
          <table class="table table-bordered">
            <tbody>
              <tr>
                <td>No data received.</td>
              </tr>
            </tbody>
          </table>
        </template>
      </div>

      <template
        v-if="
          typeof payloads.material === 'object' &&
          payloads.material.type !== 'Liquid'
        "
      >
        <!-- Tab -->
        <div class="mb-5 hover-scroll-x">
          <div class="d-grid">
            <ul class="nav nav-tabs flex-nowrap text-nowrap">
              <li class="nav-item" @click="activeTab = 'tab-1'">
                <a
                  class="nav-link btn btn-active-light btn-color-gray-600 btn-active-color-primary rounded-bottom-0"
                  :class="[activeTab === 'tab-1' ? 'active' : '']"
                  >Pallet List</a
                >
              </li>
              <li class="nav-item" @click="activeTab = 'tab-2'">
                <a
                  class="nav-link btn btn-active-light btn-color-gray-600 btn-active-color-primary rounded-bottom-0"
                  :class="[activeTab === 'tab-2' ? 'active' : '']"
                  >Pallet In (Distribution with forklift)</a
                >
              </li>
              <li class="nav-item" @click="activeTab = 'tab-3'">
                <a
                  class="nav-link btn btn-active-light btn-color-gray-600 btn-active-color-primary rounded-bottom-0"
                  :class="[activeTab === 'tab-3' ? 'active' : '']"
                  >Rack Location</a
                >
              </li>
            </ul>
          </div>
        </div>
        <div class="tab-content">
          <div
            class="tab-pane fade"
            :class="[activeTab === 'tab-1' ? 'show active' : '']"
          >
            <ReceivingTransactionPalletList
              :payloads="payloads"
              :receiving="receivingTransactionReceiving"
            ></ReceivingTransactionPalletList>
          </div>
          <div
            class="tab-pane fade"
            :class="[activeTab === 'tab-2' ? 'show active' : '']"
          >
            <ReceivingTransactionPalletIn
              v-if="activeTab === 'tab-2'"
              :payloads="payloads"
              :receivingTransactionReceiving="receivingTransactionReceiving"
              @update:payloads="updatePayloads"
            ></ReceivingTransactionPalletIn>
          </div>
          <div
            class="tab-pane fade"
            :class="[activeTab === 'tab-3' ? 'show active' : '']"
          >
            <ReceivingTransactionRackLocation
              v-if="activeTab === 'tab-3'"
              :payloads="payloads"
            />
          </div>
        </div>
      </template>
      <template v-else>
        <ReceivingTransactionTankLocation :payloads="payloads" />
      </template>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watch } from "vue";
import type { ReceivingTransaction } from "@/services/receiving-transaction/type";
import { useReceivingTransactionReceivingStore } from "@/services/receiving-transaction-receiving/ReceivingTransactionReceivingService";
import type { ReceivingTransactionReceiving } from "@/services/receiving-transaction-receiving/type";
import ReceivingTransactionPalletList from "@/components/pages/receiving-transaction/ReceivingTransactionPalletList.vue";
import ReceivingTransactionPalletIn from "@/components/pages/receiving-transaction/ReceivingTransactionPalletIn.vue";
import ReceivingTransactionFileList from "@/components/pages/receiving-transaction/ReceivingTranscationFileList.vue";
import ReceivingTransactionRackLocation from "@/components/pages/receiving-transaction/ReceivingTransactionRackLocation.vue";
import ReceivingTransactionTankLocation from "@/components/pages/receiving-transaction/ReceivingTransactionTankLocation.vue";

export default defineComponent({
  name: "receiving-transaction-pallet",
  components: {
    ReceivingTransactionTankLocation,
    ReceivingTransactionRackLocation,
    ReceivingTransactionFileList,
    ReceivingTransactionPalletIn,
    ReceivingTransactionPalletList,
  },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: {
      type: Object as () => ReceivingTransaction,
      required: true,
    },
  },
  setup(props) {
    const receivingTransactionReceivingStore =
      useReceivingTransactionReceivingStore();
    const receivingTransactionReceiving = ref<ReceivingTransactionReceiving>(
      {}
    );
    const activeTab = ref<string>("tab-1");

    const getReceiving = () => {
      if (props.payloads.uuid) {
        receivingTransactionReceivingStore
          .getReceiving(props.payloads.uuid ?? "")
          .then((response) => {
            const data = response.data.data;

            if (data) {
              receivingTransactionReceiving.value = data;
            }
          });
      }
    };

    const updatePayloads = () => {
      getReceiving();
    };

    watch(
      () => props.payloads,
      () => {
        if (props.payloads && props.payloads.uuid) {
          getReceiving();
        }
      },
      { immediate: true }
    );

    return {
      receivingTransactionReceiving,
      updatePayloads,
      activeTab,
    };
  },
});
</script>
