<template>
  <div class="row mb-6">
    <label class="col-lg-3 col-form-label required fw-semibold fs-6"
      >Zone Type</label
    >
    <div class="col-lg-9 fv-row">
      <Field name="zone" tabindex="1" v-slot="{ field }">
        <Multiselect
          v-model="zoneList.value"
          :options="zoneList.options"
          :searchable="true"
          :canClear="false"
          placeholder="Select Zone"
          @input="field.onChange"
          @blur="field.onBlur"
        ></Multiselect>
      </Field>
      <div class="fv-plugins-message-container">
        <div class="fv-help-block">
          <ErrorMessage name="zone" />
        </div>
      </div>
    </div>
  </div>
  <div class="row mb-6">
    <label class="col-lg-3 col-form-label fw-semibold fs-6">Use Pallet</label>
    <div class="col-lg-9 fv-row pt-3">
      <div class="form-check form-check-custom form-check-solid">
        <input class="form-check-input" type="checkbox" value="1" />
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref } from "vue";
import { ErrorMessage, Field } from "vee-validate";
import Multiselect from "@vueform/multiselect";

export default defineComponent({
  name: "warehouse-rack-form",
  components: { ErrorMessage, Field, Multiselect },
  setup() {
    const zoneList = ref({
      value: "",
      options: [
        {
          value: 1,
          label: "Rack",
        },
        {
          value: 2,
          label: "Floor",
        },
        {
          value: 3,
          label: "Chiller",
        },
        {
          value: 4,
          label: "Mezzanine",
        },
      ],
    });

    return {
      zoneList,
    };
  },
});
</script>
