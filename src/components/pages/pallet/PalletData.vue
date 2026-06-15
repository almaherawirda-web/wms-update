<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <h3>
        <KTIcon icon-name="delivery-2" icon-class="fs-4 me-1" /> Information
      </h3>
      <table class="table table-bordered mb-5">
        <tbody>
          <tr>
            <td class="w-200px bg-light-primary">Pallet ID</td>
            <td>{{ payloads.name }}</td>
          </tr>
          <tr>
            <td class="w-200px bg-light-primary">Pallet Number</td>
            <td>{{ payloads.pallet_number ?? "-" }}</td>
          </tr>
          <tr>
            <td class="w-200px bg-light-primary">Color</td>
            <td>{{ payloads.color }}</td>
          </tr>
          <tr>
            <td class="w-200px bg-light-primary">Dimension</td>
            <td>{{ payloads.width }} x {{ payloads.length }}</td>
          </tr>
          <tr>
            <td class="w-200px bg-light-primary">Weight</td>
            <td>{{ payloads.weight }} kg</td>
          </tr>
          <tr>
            <td class="w-200px bg-light-primary">Good Condition?</td>
            <td>{{ payloads.is_good_condition ? "Yes" : "No" }}</td>
          </tr>
          <tr>
            <td class="w-200px bg-light-primary">Notes</td>
            <td>{{ payloads.notes ?? "-" }}</td>
          </tr>
        </tbody>
      </table>

      <template
        v-if="typeof payloads.material === 'object' && payloads.material?.name"
      >
        <h3><KTIcon icon-name="dropbox" icon-class="fs-4 me-1" /> Material</h3>
        <table class="table table-bordered mb-5">
          <tbody>
            <tr>
              <td class="w-200px bg-light-info">RM ID</td>
              <td>{{ payloads.raw_material_number }}</td>
            </tr>
            <tr>
              <td class="w-200px bg-light-info">Material</td>
              <td>{{ payloads.material.name }}</td>
            </tr>
            <tr>
              <td class="w-200px bg-light-info">Lot</td>
              <td>{{ payloads.raw_material_lot }}</td>
            </tr>
            <tr>
              <td class="w-200px bg-light-info">Quantity</td>
              <td>
                {{ $numberFormat(payloads.quantity) }}
                {{ payloads.material.one_item_type }}
              </td>
            </tr>
            <tr>
              <td class="w-200px bg-light-info">Unit</td>
              <td>{{ $numberFormat(payloads.unit_quantity) }}</td>
            </tr>
            <tr>
              <td class="w-200px bg-light-info">Expired Date</td>
              <td>{{ $dateFormat(payloads.expired_date) }}</td>
            </tr>
          </tbody>
        </table>
      </template>

      <template
        v-if="
          typeof payloads.warehouse === 'object' && payloads.warehouse?.name
        "
      >
        <h3><KTIcon icon-name="flag" icon-class="fs-4 me-1" /> Location</h3>
        <table class="table table-bordered">
          <tbody>
            <tr>
              <td class="w-200px bg-light-success">Warehouse</td>
              <td>{{ payloads.warehouse.name }}</td>
            </tr>
            <tr>
              <td class="w-200px bg-light-success">Code</td>
              <td>{{ payloads.warehouse.code }}</td>
            </tr>
            <tr>
              <td class="w-200px bg-light-success">Location</td>
              <td>{{ payloads.location }}</td>
            </tr>
          </tbody>
        </table>
      </template>

      <div
        class="notice bg-light-info rounded border-info border border-dashed p-6"
      >
        <small class="text-muted d-block"
          >created_at:
          <strong>{{ formattedDate(payloads.created_at) }}</strong></small
        >
        <small class="text-muted d-block"
          >updated_at:
          <strong>{{ formattedDate(payloads.updated_at) }}</strong></small
        >
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import moment from "moment";

export default defineComponent({
  name: "pallet-data",
  components: {},
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: {
      type: Object,
      required: true,
    },
  },
  setup() {
    function formattedDate(date) {
      return date ? moment(date).format("YYYY-MM-DD HH:mm:ss") : "";
    }

    return {
      formattedDate,
    };
  },
});
</script>
