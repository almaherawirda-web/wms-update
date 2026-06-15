<template>
  <div class="card">
    <div class="card-body">
      <div v-if="payloads.warehouse_tank_number" class="row">
        <div class="col-12 col-md-5">
          <div class="row">
            <div class="col-1">
              <!-- -->
            </div>
            <div class="col-2">
              <div class="progress progress-bar-vertical h-100">
                <div
                  class="progress-bar progress-bar-striped progress-bar-animated"
                  :style="`height: ${tankInformation.filled_percentage}%`"
                >
                  <small>{{ tankInformation.filled_percentage }}%</small>
                </div>
              </div>
            </div>
            <div class="col-6 text-center">
              <img
                class="h-400px"
                :src="getAssetPath('silo-storage.png')"
                alt=""
              />
            </div>
          </div>
        </div>

        <div class="col-12 col-md-7">
          <div class="card mb-5">
            <div class="card-body">
              <h3 class="col-12 mb-7 d-flex align-items-center gap-3">
                <KTIcon icon-name="tablet-text-up" icon-class="fs-3 me-1" />
                Information
              </h3>

              <div class="row">
                <div class="col-12 col-md-6">
                  <div class="row">
                    <span class="col-12 col-md-4 text-muted">Name</span>
                    <span class="col-12 col-md-8 fw-bold">
                      {{ tankInformation.name ?? "-" }}
                    </span>
                    <div class="col-12 separator separator-dashed my-3"></div>
                  </div>

                  <div class="row">
                    <span class="col-12 col-md-4 text-muted">Expired Date</span>
                    <span class="col-12 col-md-8 fw-bold">
                      {{ $dateFormat(tankInformation.expired_date) }}
                      {{ $timeFormat(tankInformation.expired_date) }}
                    </span>
                    <div class="col-12 separator separator-dashed my-3"></div>
                  </div>

                  <div class="row">
                    <span class="col-12 col-md-4 text-muted">Fat</span>
                    <span class="col-12 col-md-8 fw-bold">
                      {{ tankInformation.specs?.fat }}
                    </span>
                    <div class="col-12 separator separator-dashed my-3"></div>
                  </div>

                  <div class="row">
                    <span class="col-12 col-md-4 text-muted">Protein</span>
                    <span class="col-12 col-md-8 fw-bold">
                      {{ tankInformation.specs?.protein }}
                    </span>
                    <div class="col-12 separator separator-dashed my-3"></div>
                  </div>
                </div>
                <div class="col-12 col-md-6">
                  <div class="row">
                    <span class="col-12 col-md-4 text-muted">Capacity</span>
                    <span class="col-12 col-md-8 fw-bold">
                      {{ $numberFormat(tankInformation.capacity ?? 0) }} kg
                    </span>
                    <div class="col-12 separator separator-dashed my-3"></div>
                  </div>

                  <div class="row">
                    <span class="col-12 col-md-4 text-muted">Filled</span>
                    <span class="col-12 col-md-8 fw-bold">
                      {{ $numberFormat(tankInformation.filled ?? 0) }} kg
                    </span>
                    <div class="col-12 separator separator-dashed my-3"></div>
                  </div>

                  <div class="row">
                    <span class="col-12 col-md-4 text-muted">Available</span>
                    <span class="col-12 col-md-8 fw-bold">
                      {{
                        $numberFormat(
                          (tankInformation.capacity ?? 0) -
                            (tankInformation.filled ?? 0) ?? 0
                        )
                      }}
                      kg
                    </span>
                    <div class="col-12 separator separator-dashed my-3"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-body">
              <h3 class="col-12 mb-7 d-flex align-items-center gap-3">
                <KTIcon icon-name="tablet-text-up" icon-class="fs-3 me-1" />
                Incoming List
              </h3>

              <table class="table table-row-dashed">
                <thead>
                  <tr class="fw-bold">
                    <th class="ps-3">RM Number</th>
                    <th class="w-70px text-center">Fat</th>
                    <th class="w-70px text-center">Protein</th>
                    <th class="w-100px text-center">Quantity</th>
                    <th class="w-200px text-center">Receiving Date</th>
                  </tr>
                </thead>
                <tbody>
                  <template
                    v-for="(item, index) in tankInformation.materials"
                    :key="index"
                  >
                    <tr
                      :class="[
                        payloads.material_number === item.raw_material_number
                          ? 'fw-bolder bg-light-primary'
                          : 'text-muted',
                      ]"
                    >
                      <td class="ps-3">
                        {{ item.raw_material_number }}
                      </td>
                      <td class="text-center">
                        {{ $numberFormat(item.fat ?? 0) }}
                      </td>
                      <td class="text-center">
                        {{ $numberFormat(item.protein ?? 0) }}
                      </td>
                      <td class="text-end">
                        {{ $numberFormat(item.quantity ?? 0) }} kg
                      </td>
                      <td class="text-center">
                        {{ $dateFormat(item.receiving_date) }}
                        {{ $timeFormat(item.receiving_date) }}
                      </td>
                    </tr>
                  </template>

                  <tr
                    v-if="
                      tankInformation.materials &&
                      tankInformation.materials.length < 1
                    "
                  >
                    <td colspan="5">No information.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      <div v-else>
        <span>No information.</span>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref } from "vue";
import type { ReceivingTransaction } from "@/services/receiving-transaction/type";
import { useReceivingTransactionStore } from "@/services/receiving-transaction/ReceivingTransactionService";
import type { WarehouseTankInformation } from "@/services/warehouse/type";
import errorHandler from "@/services/ErrorService";
import { getAssetPath } from "@/core/helpers/assets";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";

export default defineComponent({
  name: "receiving-transaction-tank-location",
  components: { KTIcon },
  methods: { getAssetPath },
  props: {
    payloads: {
      type: Object as () => ReceivingTransaction,
      required: true,
    },
  },
  setup(props) {
    const receivingTransactionStore = useReceivingTransactionStore();
    const tankInformation = ref<WarehouseTankInformation>({});

    const getTankInformation = () => {
      if (props.payloads.warehouse_tank_number) {
        receivingTransactionStore
          .getTankLocation(String(props.payloads.uuid ?? ""))
          .then((response) => {
            tankInformation.value = response.data.data;
          })
          .catch((error) => {
            errorHandler(error.response?.data?.message);
          });
      }
    };

    onMounted(() => {
      if (props.payloads.uuid) {
        getTankInformation();
      }
    });

    return {
      tankInformation,
    };
  },
});
</script>
<style>
.progress-bar-vertical {
  width: 40px;
  min-height: 100px;
  display: flex;
  align-items: flex-end;
  float: left;
}

.progress-bar-vertical .progress-bar {
  width: 100%;
  height: 0;
  -webkit-transition: height 0.6s ease;
  -o-transition: height 0.6s ease;
  transition: height 0.6s ease;
}
</style>
