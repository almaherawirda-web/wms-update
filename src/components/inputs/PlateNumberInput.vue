<template>
  <div class="fv-row d-flex align-items-center">
    <input
      v-model="platePart1_1"
      type="text"
      class="form-control"
      maxlength="1"
      style="width: 40px; text-align: center"
    />
    <input
      v-model="platePart1_2"
      type="text"
      class="form-control"
      maxlength="1"
      style="width: 40px; text-align: center"
    />

    <span class="px-3">-</span>

    <input
      v-model="platePart2_1"
      type="text"
      class="form-control"
      maxlength="1"
      style="width: 40px; text-align: center"
    />
    <input
      v-model="platePart2_2"
      type="text"
      class="form-control"
      maxlength="1"
      style="width: 40px; text-align: center"
    />
    <input
      v-model="platePart2_3"
      type="text"
      class="form-control"
      maxlength="1"
      style="width: 40px; text-align: center"
    />
    <input
      v-model="platePart2_4"
      type="text"
      class="form-control"
      maxlength="1"
      style="width: 40px; text-align: center"
    />

    <span class="px-3">-</span>

    <input
      v-model="platePart3_1"
      type="text"
      class="form-control"
      maxlength="1"
      style="width: 40px; text-align: center"
    />
    <input
      v-model="platePart3_2"
      type="text"
      class="form-control"
      maxlength="1"
      style="width: 40px; text-align: center"
    />
    <input
      v-model="platePart3_3"
      type="text"
      class="form-control"
      maxlength="1"
      style="width: 40px; text-align: center"
    />
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watch } from "vue";

export default defineComponent({
  name: "plate-number-input",
  setup(props, { emit }) {
    const platePart1_1 = ref("");
    const platePart1_2 = ref("");
    const platePart2_1 = ref("");
    const platePart2_2 = ref("");
    const platePart2_3 = ref("");
    const platePart2_4 = ref("");
    const platePart3_1 = ref("");
    const platePart3_2 = ref("");
    const platePart3_3 = ref("");

    watch(
      [
        platePart1_1,
        platePart1_2,
        platePart2_1,
        platePart2_2,
        platePart2_3,
        platePart2_4,
        platePart3_1,
        platePart3_2,
        platePart3_3,
      ],
      () => {
        const formattedPlate = `${platePart1_1.value.toUpperCase()}${platePart1_2.value.toUpperCase()}-${
          platePart2_1.value
        }${platePart2_2.value}${platePart2_3.value}${
          platePart2_4.value
        }-${platePart3_1.value.toUpperCase()}${platePart3_2.value.toUpperCase()}${platePart3_3.value.toUpperCase()}`;
        emit("updatePlate", formattedPlate);
      }
    );

    return {
      platePart1_1,
      platePart1_2,
      platePart2_1,
      platePart2_2,
      platePart2_3,
      platePart2_4,
      platePart3_1,
      platePart3_2,
      platePart3_3,
    };
  },
});
</script>
