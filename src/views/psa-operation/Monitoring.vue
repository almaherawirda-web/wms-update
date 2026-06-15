<template>
  <div class="g-5 g-xl-10 mb-5 mb-xl-10">
    <div class="card">
      <div class="card-body">
        <h3 class="mb-5">
          <KTIcon icon-name="tablet-text-down" icon-class="fs-3 me-1" />
          Material Stock in PSA
        </h3>

        <table class="table table-bordered">
          <thead>
            <tr>
              <th rowspan="2" class="text-center">Material</th>
              <th colspan="2" class="text-center">Balance 1</th>
              <th colspan="2" class="text-center">In (Delivery Order)</th>
              <th colspan="2" class="text-center">Out to Kitchen</th>
              <th colspan="2" class="text-center">Reject</th>
              <th colspan="2" class="text-center">Send Back to RM WH</th>
              <th colspan="2" class="text-center">Balance 2</th>
            </tr>
            <tr>
              <th class="text-center">Pallet</th>
              <th class="text-center">Qty</th>
              <th class="text-center">Pallet</th>
              <th class="text-center">Qty</th>
              <th class="text-center">Pallet</th>
              <th class="text-center">Qty</th>
              <th class="text-center">Pallet</th>
              <th class="text-center">Qty</th>
              <th class="text-center">Pallet</th>
              <th class="text-center">Qty</th>
              <th class="text-center">Pallet</th>
              <th class="text-center">Qty</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Refine Sugar (RM-241104-001)</td>
              <td class="text-center">1</td>
              <td class="text-start">
                <div class="d-flex flex-column">
                  <span>Bag: 2</span>
                  <small class="text-muted">100.00 kg</small>
                </div>
              </td>
              <td class="text-center">0</td>
              <td class="text-center">
                <div class="d-flex flex-column">
                  <span>Bag: 0</span>
                  <small class="text-muted">0 kg</small>
                </div>
              </td>
              <td class="text-center">0</td>
              <td class="text-center">
                <div class="d-flex flex-column">
                  <span>Bag: 0</span>
                  <small class="text-muted">0 kg</small>
                </div>
              </td>
              <td class="text-center">0</td>
              <td class="text-center">
                <div class="d-flex flex-column">
                  <span>Bag: 0</span>
                  <small class="text-muted">0 kg</small>
                </div>
              </td>
              <td class="text-center">0</td>
              <td class="text-center">
                <div class="d-flex flex-column">
                  <span>Bag: 0</span>
                  <small class="text-muted">0 kg</small>
                </div>
              </td>
              <td class="text-center">0</td>
              <td class="text-center">
                <div class="d-flex flex-column">
                  <span>Bag: 0</span>
                  <small class="text-muted">0 kg</small>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "psa-operation-monitoring",
  components: {},
  setup() {
    return {};
  },
});
</script>
