<template>
  <table class="table table-bordered">
    <thead class="bg-light-primary">
      <tr>
        <th class="w-50px text-center">#</th>
        <th class="w-150px text-center">Specification</th>
        <th class="w-150px text-center">Standard Value</th>
        <th class="w-300px text-center">Actual</th>
        <th class="w-150px text-center">Remarks</th>
      </tr>
    </thead>
    <tbody>
      <template v-if="sample.specs?.length">
        <tr v-for="(spec, index) in filteredSpecs" :key="index">
          <template v-if="mandatory === spec.is_mandatory">
            <td class="text-center align-middle">{{ index + 1 }}</td>
            <td class="align-middle">{{ spec.spec_name }}</td>
            <td class="text-center align-middle">{{ spec.spec_standard }}</td>
            <td>
              <template
                v-if="
                  spec.is_can_input && !receivingTransactionQuality.is_rejected
                "
              >
                <select
                  v-if="spec.operation === 'CASE'"
                  class="form-select"
                  v-model="spec.value"
                >
                  <option value="1">Positive</option>
                  <option value="0">Negative</option>
                </select>
                <input
                  v-else
                  type="number"
                  class="form-control"
                  v-model="spec.value"
                />
              </template>
              <template v-else>
                <span v-if="spec.operation === 'CASE'">{{
                  spec.value === "0"
                    ? "NEGATIVE"
                    : spec.value === "1"
                    ? "POSITIVE"
                    : ""
                }}</span>
                <span v-else>{{ spec.value }}</span>
              </template>
            </td>
            <td class="align-middle">
              <template v-if="spec.status">
                <span v-if="spec.status === '1'">
                  <i class="fas fa-circle fs-10 me-2 mt-2 text-success"></i
                  >Qualified
                </span>
                <span v-else-if="spec.status === '2'">
                  <i class="fas fa-circle fs-10 me-2 mt-2 text-warning"></i>Hold
                </span>
                <span v-else-if="spec.status === '3'">
                  <i class="fas fa-circle fs-10 me-2 mt-2 text-danger"></i
                  >Rejected
                </span>
              </template>
              <span v-else>-</span>
            </td>
          </template>
        </tr>
      </template>
    </tbody>
  </table>
</template>
<script lang="ts">
import { defineComponent, computed } from "vue";
import type {
  QualitySampleForm,
  ReceivingTransactionQuality,
} from "@/services/receiving-transaction-quality/type";

export default defineComponent({
  name: "receiving-input-quality-form",
  props: {
    receivingTransactionQuality: {
      type: Object as () => ReceivingTransactionQuality,
      required: true,
    },
    sample: {
      type: Object as () => QualitySampleForm,
      required: true,
    },
    mandatory: {
      type: Boolean,
      default: false,
    },
  },
  setup(props) {
    const filteredSpecs = computed(() => {
      return (
        props.sample?.specs?.filter(
          (spec) => spec.is_mandatory === props.mandatory
        ) || []
      );
    });

    return {
      filteredSpecs,
    };
  },
});
</script>
