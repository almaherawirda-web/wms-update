<template>
  <div
    class="col-sm-12 col-md-5 d-flex align-items-center justify-content-center justify-content-md-start"
  >
    <label for="items-per-page">
      <select
        class="form-select form-select-sm form-select-solid"
        v-if="itemsPerPageDropdownEnabled"
        v-model="itemsCountInTable"
        name="items-per-page"
        id="items-per-page"
      >
        <option :value="10">10</option>
        <option :value="25">25</option>
        <option :value="50">50</option>
      </select>
    </label>
    <span class="ps-3"
      >Showing {{ itemStart }} - {{ itemEnd }} of {{ totalData }} items</span
    >
  </div>
</template>

<script lang="ts">
import {
  computed,
  defineComponent,
  onMounted,
  ref,
  type WritableComputedRef,
} from "vue";

export default defineComponent({
  name: "table-items-per-page-select",
  components: {},
  props: {
    totalData: { type: Number, required: false, default: 0 },
    currentPage: { type: Number, required: false, default: 1 },
    totalPerPage: { type: Number, required: true, default: 0 },
    itemsPerPage: { type: Number, default: 10 },
    itemsPerPageDropdownEnabled: {
      type: Boolean,
      required: false,
      default: true,
    },
  },
  emits: ["update:itemsPerPage"],
  setup(props, { emit }) {
    const inputItemsPerPage = ref(10);

    onMounted(() => {
      inputItemsPerPage.value = props.itemsPerPage;
    });

    const itemsCountInTable: WritableComputedRef<number> = computed({
      get(): number {
        return props.itemsPerPage;
      },
      set(value: number): void {
        emit("update:itemsPerPage", value);
      },
    });

    const itemStart = computed(() => {
      return 1 + (props.currentPage - 1) * props.itemsPerPage;
    });

    const itemEnd = computed(() => {
      return itemStart.value - 1 + props.totalPerPage;
    });

    return {
      itemsCountInTable,
      itemStart,
      itemEnd,
    };
  },
});
</script>
