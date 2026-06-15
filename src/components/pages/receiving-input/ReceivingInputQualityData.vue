<template>
  <template
    v-if="
      receivingTransactionQuality &&
      receivingTransactionQuality.final_result &&
      receivingTransactionQuality.final_result.length > 0
    "
  >
    <h3 class="mb-3">
      <KTIcon icon-name="graph" icon-class="fs-3 me-1" /> Final Specification
    </h3>

    <table class="table table-bordered">
      <thead>
        <tr class="bg-light-primary">
          <th
            v-if="receivingTransactionQuality.is_need_scan_pallet"
            class="w-50px text-center"
          >
            No.
          </th>
          <th
            v-if="receivingTransactionQuality.is_need_scan_pallet"
            class="w-200px"
          >
            Lot
          </th>
          <th>Specification</th>
        </tr>
      </thead>
      <tbody>
        <template
          v-for="(lot, index) in receivingTransactionQuality.final_result"
          :key="index"
        >
          <tr>
            <td
              v-if="receivingTransactionQuality.is_need_scan_pallet"
              class="text-center"
            >
              {{ index + 1 }}
            </td>
            <td v-if="receivingTransactionQuality.is_need_scan_pallet">
              {{ lot.lot }}
            </td>
            <td>
              <template v-for="(spec, indexSpec) in lot.specs" :key="indexSpec">
                <div>
                  <span>{{ spec.name }}:</span>
                  <template v-if="spec.operation === 'CASE'">
                    <span v-if="spec.value" class="fw-bolder">{{
                      parseInt(spec.value) === 0 ? "NEGATIVE" : "POSITIVE"
                    }}</span>
                  </template>
                  <template v-else>
                    <span class="fw-bolder">{{ spec.value }}</span>
                  </template>
                </div>
              </template>
            </td>
          </tr>
        </template>
      </tbody>
    </table>
  </template>

  <template v-if="qualityForm.length > 0">
    <h3 class="mb-3 mt-5">
      <KTIcon icon-name="flask" icon-class="fs-3 me-1" /> Sample Checking
    </h3>

    <div v-for="(lot, index) in qualityForm" :key="index" class="mb-5">
      <template v-if="lot.samples && lot.samples.length > 0">
        <div class="rounded border-secondary border-dashed px-5 py-1 my-4">
          <div class="d-flex">
            <h3
              v-if="
                typeof payloads.material === 'object' &&
                payloads.material.type &&
                payloads.material.type.toLowerCase() != 'liquid'
              "
              class="pt-3 me-5"
            >
              # Lot: {{ lot.lot }}
            </h3>
          </div>

          <!-- Tab -->
          <ul class="nav nav-tabs flex-nowrap text-nowrap mt-1">
            <li
              v-for="(sample, indexSample) in lot.samples"
              :key="indexSample"
              class="nav-item"
            >
              <a
                class="nav-link btn btn-active-light btn-color-gray-600 btn-active-color-primary rounded-bottom-0"
                :class="[indexSample === 0 ? 'active' : '']"
                data-bs-toggle="tab"
                :href="`#qc_tab_${indexSample + 1}`"
                >#Sample - {{ indexSample + 1 }}</a
              >
            </li>
          </ul>

          <div class="tab-content">
            <template
              v-for="(sample, indexSample) in lot.samples"
              :key="indexSample"
            >
              <div
                class="tab-pane fade"
                :class="[indexSample === 0 ? 'show active' : '']"
                :id="`qc_tab_${indexSample + 1}`"
                role="tabpanel"
              >
                <table
                  v-if="receivingTransactionQuality.is_need_scan_pallet"
                  class="table table-bordered mt-3"
                >
                  <tbody>
                    <tr>
                      <td class="bg-light-primary w-150px">Pallet Number</td>
                      <td>{{ sample.pallet_number }}</td>
                    </tr>
                    <tr>
                      <td class="bg-light-primary w-150px">Pallet ID</td>
                      <td>{{ sample.pallet_id }}</td>
                    </tr>
                    <tr>
                      <td class="bg-light-primary w-150px">Sampling Qty</td>
                      <td>{{ sample.sampling_quantity }} kg</td>
                    </tr>
                  </tbody>
                </table>

                <ReceivingQualityListView
                  :quality-sample-form="sample"
                ></ReceivingQualityListView>
              </div>
            </template>
          </div>
        </div>
      </template>
    </div>
  </template>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import type {
  QualityForm,
  ReceivingTransactionQuality,
} from "@/services/receiving-transaction-quality/type";
import type { ReceivingTransaction } from "@/services/receiving-transaction/type";
import ReceivingQualityListView from "@/components/pages/receiving-quality/ReceivingQualityListView.vue";

export default defineComponent({
  name: "receiving-input-quality-data",
  components: { ReceivingQualityListView },
  props: {
    payloads: {
      type: Object as () => ReceivingTransaction,
      required: true,
    },
    qualityForm: {
      type: Object as () => QualityForm[],
      required: true,
    },
    receivingTransactionQuality: {
      type: Object as () => ReceivingTransactionQuality,
      required: true,
    },
  },
  emits: ["on-save-final-sample"],
  setup() {
    return {};
  },
});
</script>
