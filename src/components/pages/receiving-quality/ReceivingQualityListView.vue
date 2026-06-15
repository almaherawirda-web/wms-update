<template>
  <table class="table table-bordered table-striped">
    <thead>
      <tr class="bg-light-primary">
        <th class="w-200px">Specification</th>
        <th class="w-200px">Standard Value</th>
        <th class="w-300px">Actual</th>
        <th class="w-300px">Remarks</th>
      </tr>
    </thead>
    <tbody>
      <template
        v-if="qualitySampleForm.specs && qualitySampleForm.specs.length > 0"
      >
        <tr>
          <td colspan="4">
            <div class="d-flex my-3">
              <KTIcon icon-name="tablet-text-down" icon-class="fs-2 me-1" />
              <span class="fw-bolder">MANDATORY</span>
            </div>
          </td>
        </tr>
        <tr v-for="(spec, index) in qualitySampleForm.specs" :key="index">
          <template v-if="spec.is_mandatory">
            <td>{{ spec.spec_name }}</td>
            <td>{{ spec.spec_standard }}</td>
            <td>
              <template v-if="spec.operation === 'CASE'">
                <span v-if="spec.value">{{
                  spec.value === "0" ? "NEGATIVE" : "POSITIVE"
                }}</span>
              </template>
              <template v-else>
                {{ spec.value }}
              </template>
            </td>
            <td>
              <template v-if="spec.status">
                <span v-if="spec.status">
                  <i
                    class="fas fa-circle fs-10 me-2 mt-2"
                    :class="`text-${spec.status_label_color}`"
                  ></i
                  >{{ spec.status_label }}
                </span>
              </template>
              <span v-else>-</span>
            </td>
          </template>
        </tr>
        <tr>
          <td colspan="4">
            <div class="d-flex my-3">
              <KTIcon icon-name="tablet-text-down" icon-class="fs-2 me-1" />
              <span class="fw-bolder">MEASUREMENT</span>
            </div>
          </td>
        </tr>
        <tr v-for="(spec, index) in qualitySampleForm.specs" :key="index">
          <template v-if="!spec.is_mandatory">
            <td>{{ spec.spec_name }}</td>
            <td>{{ spec.spec_standard }}</td>
            <td>
              <template v-if="spec.operation === 'CASE'">
                <span v-if="spec.value">{{
                  spec.value === "0" ? "NEGATIVE" : "POSITIVE"
                }}</span>
              </template>
              <template v-else>
                {{ spec.value }}
              </template>
            </td>
            <td>
              <template v-if="spec.status">
                <span v-if="spec.status">
                  <i
                    class="fas fa-circle fs-10 me-2 mt-2"
                    :class="`text-${spec.status_label_color}`"
                  ></i
                  >{{ spec.status_label }}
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
import { defineComponent } from "vue";
import type { QualitySampleForm } from "@/services/receiving-transaction-quality/type";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";

export default defineComponent({
  name: "receiving-quality-list-view",
  components: { KTIcon },
  props: {
    qualitySampleForm: {
      type: Object as () => QualitySampleForm,
      required: true,
    },
  },
});
</script>
