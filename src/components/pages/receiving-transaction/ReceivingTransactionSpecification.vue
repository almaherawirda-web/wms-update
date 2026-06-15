<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <h3 class="mb-7">
        <KTIcon icon-name="archive" icon-class="fs-3 me-1" /> Material
      </h3>

      <template
        v-if="
          typeof payloads.material === 'object' &&
          typeof payloads.incoming_transaction_material === 'object'
        "
      >
        <MaterialInformationTable
          :material="payloads.material"
          :incoming-transaction-material="
            payloads.incoming_transaction_material
          "
          class="mb-10"
        ></MaterialInformationTable>
      </template>

      <h3 class="mb-7">
        <KTIcon icon-name="flask" icon-class="fs-3 me-1" /> QC Check
      </h3>

      <template v-if="receivingTransactionQuality">
        <table class="table table-bordered mb-10">
          <tbody>
            <tr>
              <td style="width: 200px">Approved At</td>
              <td>
                {{
                  $dateFormat(
                    receivingTransactionQuality.approved_at
                      ? receivingTransactionQuality.approved_at
                      : ""
                  )
                }}

                {{
                  $timeFormat(
                    receivingTransactionQuality.approved_at
                      ? receivingTransactionQuality.approved_at
                      : ""
                  )
                }}
              </td>
            </tr>
            <tr>
              <td>Approved By</td>
              <td>
                {{
                  receivingTransactionQuality.approved_by &&
                  typeof receivingTransactionQuality.approved_by === "object" &&
                  typeof receivingTransactionQuality.approved_by
                    .user_information === "object" &&
                  receivingTransactionQuality.approved_by.user_information
                    .full_name
                    ? receivingTransactionQuality.approved_by.user_information
                        .full_name
                    : "-"
                }}
              </td>
            </tr>
          </tbody>
        </table>

        <ReceivingTransactionFileList
          :attachments="receivingTransactionQuality.qc_attachment"
          :signature="receivingTransactionQuality.qc_signature"
          :index="1"
        ></ReceivingTransactionFileList>
      </template>

      <template v-if="qualityForm.length > 0">
        <div class="my-5"></div>
        <ReceivingInputQualityData
          :payloads="payloads"
          :quality-form="qualityForm"
          :receiving-transaction-quality="receivingTransactionQuality"
        ></ReceivingInputQualityData>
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
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watch } from "vue";
import type { ReceivingTransaction } from "@/services/receiving-transaction/type";
import { useReceivingTransactionQualityStore } from "@/services/receiving-transaction-quality/ReceivingTransactionQualityService";
import type {
  QualityForm,
  ReceivingTransactionQuality,
  SampleOption,
} from "@/services/receiving-transaction-quality/type";
import MaterialInformationTable from "@/components/pages/material/MaterialInformationTable.vue";
import ReceivingTransactionFileList from "@/components/pages/receiving-transaction/ReceivingTranscationFileList.vue";
import ReceivingInputQualityData from "@/components/pages/receiving-input/ReceivingInputQualityData.vue";

export default defineComponent({
  name: "receiving-transaction-specification",
  components: {
    ReceivingInputQualityData,
    ReceivingTransactionFileList,
    MaterialInformationTable,
  },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: {
      type: Object as () => ReceivingTransaction,
      required: true,
    },
  },
  setup(props) {
    const receivingTransactionQualityStore =
      useReceivingTransactionQualityStore();
    const receivingTransactionQuality = ref<ReceivingTransactionQuality>({});
    const qualityForm = ref<QualityForm[]>([]);
    const sampleOptions = ref<SampleOption[]>([]);

    const getQuality = () => {
      if (props.payloads.uuid) {
        receivingTransactionQualityStore
          .getQuality(props.payloads.uuid ?? "")
          .then((response) => {
            receivingTransactionQuality.value = response.data.data;

            generateQualityForm();
          });
      }
    };

    const generateQualityForm = () => {
      qualityForm.value = [];

      if (
        receivingTransactionQuality.value &&
        receivingTransactionQuality.value.lots &&
        receivingTransactionQuality.value.lots?.length > 0
      ) {
        qualityForm.value = receivingTransactionQuality.value.lots;

        sampleOptions.value = [];
        for (const lot of receivingTransactionQuality.value.lots) {
          if (lot.samples) {
            for (const sample of lot.samples) {
              sampleOptions.value.push({
                value: String(sample.sample),
                lot: String(lot.lot),
                sample: String(sample.sample),
              });
            }
          }
        }

        return;
      }

      if (
        props.payloads.incoming_transaction_material_lot &&
        props.payloads.incoming_transaction_material_lot.length > 0
      ) {
        for (const lot of props.payloads.incoming_transaction_material_lot) {
          qualityForm.value.push({
            lot: lot.lot ?? "",
            samples: [],
          });
        }
      }
    };

    watch(
      () => props.payloads,
      () => {
        if (props.payloads && props.payloads.uuid) {
          getQuality();
        }
      },
      { immediate: true }
    );

    return {
      receivingTransactionQuality,
      qualityForm,
    };
  },
});
</script>
