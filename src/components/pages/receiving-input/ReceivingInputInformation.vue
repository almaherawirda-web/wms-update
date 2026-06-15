<template>
  <div class="row">
    <!-- General Information -->
    <div class="col-12 col-md-8 d-md-block d-none">
      <!-- Show on tablet and up -->
      <div class="card">
        <div class="card-body p-9">
          <h1>
            # {{ payloads.material_number }}
            <span class="badge badge-light-primary fs-3 ms-3">{{
              payloads.status_text
            }}</span>
          </h1>
          <table class="table table-bordered mt-5">
            <tbody>
              <tr>
                <td class="fs-4 w-200px">Shipping Number</td>
                <td class="fw-bolder fs-4">
                  {{
                    typeof payloads.incoming_transaction === "object" &&
                    payloads.incoming_transaction.delivery_number
                      ? payloads.incoming_transaction.delivery_number
                      : ""
                  }}
                </td>
              </tr>
              <tr>
                <td class="fs-4">PO Number</td>
                <td class="fw-bolder fs-4">
                  {{
                    typeof payloads.purchase_order === "object" &&
                    payloads.purchase_order.number
                      ? payloads.purchase_order.number
                      : ""
                  }}
                </td>
              </tr>
              <tr>
                <td class="fs-4">Material</td>
                <td class="fw-bolder fs-4">
                  {{
                    typeof payloads.material === "object" &&
                    payloads.material.name
                      ? payloads.material.name
                      : ""
                  }}
                </td>
              </tr>
              <tr>
                <td class="fs-4">Quantity</td>
                <td class="d-block">
                  <span class="fw-bolder fs-4">
                    {{
                      $numberFormat(
                        typeof payloads.incoming_transaction_material ===
                          "object" &&
                          payloads.incoming_transaction_material.quantity
                          ? payloads.incoming_transaction_material.quantity
                          : 0
                      )
                    }}
                    kg
                  </span>
                </td>
              </tr>
              <tr>
                <td class="fs-4">Lot Number</td>
                <td class="fw-bolder fs-4">
                  <template
                    v-if="
                      typeof payloads.material === 'object' &&
                      payloads.material.type &&
                      payloads.material.type.toLowerCase() === 'liquid'
                    "
                  >
                    -
                  </template>
                  <template v-else>
                    <template
                      v-if="
                        typeof payloads.incoming_transaction_material_lot ===
                        'object'
                      "
                    >
                      <ul>
                        <li
                          v-for="(
                            lot, index
                          ) in payloads.incoming_transaction_material_lot"
                          :key="index"
                        >
                          <small class="badge badge-secondary fs-6">
                            {{ lot.lot }}
                          </small>
                          <small class="badge badge-light-primary fs-6 ms-1">
                            {{ $numberFormat(lot.quantity ?? 0) }} kg
                          </small>
                        </li>
                      </ul>
                    </template>
                    <template v-else>
                      <span>No lot found.</span>
                    </template>
                  </template>
                </td>
              </tr>
              <tr>
                <td class="fs-4">Truck ID</td>
                <td class="fw-bolder fs-4">
                  {{
                    typeof payloads.incoming_transaction === "object" &&
                    payloads.incoming_transaction.truck_number
                      ? payloads.incoming_transaction.truck_number
                      : ""
                  }}
                </td>
              </tr>
              <tr>
                <td class="fs-4">Truck Type</td>
                <td class="fw-bolder fs-4">
                  {{
                    typeof payloads.incoming_transaction === "object" &&
                    payloads.incoming_transaction.truck_type
                      ? payloads.incoming_transaction.truck_type
                      : ""
                  }}
                </td>
              </tr>
              <tr>
                <td class="fs-4">Estimated Arrival Time</td>
                <td class="fw-bolder fs-4">
                  {{
                    $dateFormat(
                      typeof payloads.incoming_transaction === "object" &&
                        payloads.incoming_transaction.estimated_arrival_time
                        ? payloads.incoming_transaction.estimated_arrival_time
                        : ""
                    )
                  }}
                </td>
              </tr>
              <tr>
                <td class="fs-4">Actual Arrival Time</td>
                <td class="fw-bolder fs-4">
                  {{
                    $dateFormat(
                      typeof payloads.incoming_transaction === "object" &&
                        payloads.incoming_transaction.actual_arrival_time
                        ? payloads.incoming_transaction.actual_arrival_time
                        : ""
                    )
                  }}

                  {{
                    $timeFormat(
                      typeof payloads.incoming_transaction === "object" &&
                        payloads.incoming_transaction.actual_arrival_time
                        ? payloads.incoming_transaction.actual_arrival_time
                        : ""
                    )
                  }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
    <div class="col-12 col-md-8 d-md-none d-block">
      <!-- Show only for smartphone -->
      <div class="card">
        <div class="card-body p-9">
          <h1>
            <span class="d-block"># {{ payloads.material_number }}</span>
            <span class="badge badge-light-primary fs-3 mt-1">{{
              payloads.status_text
            }}</span>
          </h1>

          <div class="py-3">
            <span class="d-block">Shipping Number</span>
            <span class="fw-bolder fs-4">{{
              typeof payloads.incoming_transaction === "object" &&
              payloads.incoming_transaction.delivery_number
                ? payloads.incoming_transaction.delivery_number
                : ""
            }}</span>
          </div>
          <div class="py-3">
            <span class="d-block">PO Number</span>
            <span class="fw-bolder fs-4">{{
              typeof payloads.purchase_order === "object" &&
              payloads.purchase_order.number
                ? payloads.purchase_order.number
                : ""
            }}</span>
          </div>
          <div class="py-3">
            <span class="d-block">Material</span>
            <span class="fw-bolder fs-4">{{
              typeof payloads.material === "object" && payloads.material.name
                ? payloads.material.name
                : ""
            }}</span>
          </div>
          <div class="py-3">
            <span class="d-block">Quantity</span>
            <span class="fw-bolder fs-4">
              {{
                $numberFormat(
                  typeof payloads.incoming_transaction_material === "object" &&
                    payloads.incoming_transaction_material.quantity
                    ? payloads.incoming_transaction_material.quantity
                    : 0
                )
              }}
              kg
            </span>
          </div>
          <div class="py-3">
            <span class="d-block">Lot Number</span>
            <template
              v-if="
                typeof payloads.material === 'object' &&
                payloads.material.type &&
                payloads.material.type.toLowerCase() === 'liquid'
              "
            >
              -
            </template>
            <template v-else>
              <template
                v-if="
                  typeof payloads.incoming_transaction_material_lot === 'object'
                "
              >
                <ul>
                  <li
                    v-for="(
                      lot, index
                    ) in payloads.incoming_transaction_material_lot"
                    :key="index"
                  >
                    <small class="badge badge-secondary fs-6">
                      {{ lot.lot }}
                    </small>
                    <small class="badge badge-light-primary fs-6 ms-1">
                      {{ $numberFormat(lot.quantity ?? 0) }} kg
                    </small>
                  </li>
                </ul>
              </template>
              <template v-else>
                <span>No lot found.</span>
              </template>
            </template>
          </div>
          <div class="py-3">
            <span class="d-block">Truck ID</span>
            <span class="fw-bolder fs-4">{{
              typeof payloads.incoming_transaction === "object" &&
              payloads.incoming_transaction.truck_number
                ? payloads.incoming_transaction.truck_number
                : ""
            }}</span>
          </div>
          <div class="py-3">
            <span class="d-block">Truck Type</span>
            <span class="fw-bolder fs-4">{{
              typeof payloads.incoming_transaction === "object" &&
              payloads.incoming_transaction.truck_type
                ? payloads.incoming_transaction.truck_type
                : ""
            }}</span>
          </div>
          <div class="py-3">
            <span class="d-block">Estimated Arrival Time</span>
            <span class="fw-bolder fs-4">{{
              $dateFormat(
                typeof payloads.incoming_transaction === "object" &&
                  payloads.incoming_transaction.estimated_arrival_time
                  ? payloads.incoming_transaction.estimated_arrival_time
                  : ""
              )
            }}</span>
          </div>
          <div class="py-3">
            <span class="d-block">Actual Arrival Time</span>
            <span class="fw-bolder fs-4"
              >{{
                $dateFormat(
                  typeof payloads.incoming_transaction === "object" &&
                    payloads.incoming_transaction.actual_arrival_time
                    ? payloads.incoming_transaction.actual_arrival_time
                    : ""
                )
              }}

              {{
                $timeFormat(
                  typeof payloads.incoming_transaction === "object" &&
                    payloads.incoming_transaction.actual_arrival_time
                    ? payloads.incoming_transaction.actual_arrival_time
                    : ""
                )
              }}</span
            >
          </div>
        </div>
      </div>
    </div>

    <div class="col-12 mt-5 mt-md-0 col-md-4">
      <div class="row">
        <div class="col-12 mb-5">
          <div class="card">
            <div class="card-body">
              <div class="d-flex flex-column align-items-center">
                <QrCodeImage
                  :text="String(payloads.material_number)"
                  img-width="w-200px"
                />

                <small>{{ payloads.material_number }}</small>
                <small>{{
                  typeof payloads.material === "object"
                    ? payloads.material.name
                    : ""
                }}</small>

                <template
                  v-if="
                    typeof payloads.utils === 'object' &&
                    payloads.utils.can_print_qrcode
                  "
                >
                  <!-- Button print qrcode -->
                </template>
              </div>
            </div>
          </div>
        </div>
        <div class="col-12">
          <div class="card">
            <div class="card-body row">
              <div class="col-6">
                <span class="text-muted d-block">Operator:</span>
                <span class="text-black fw-bolder">{{
                  typeof payloads.utils === "object" && payloads.utils.user_name
                    ? payloads.utils.user_name
                    : ""
                }}</span>
              </div>
              <div class="col-6">
                <span class="text-muted d-block">Role:</span>
                <span class="text-black fw-bolder">{{
                  typeof payloads.utils === "object" && payloads.utils.role_name
                    ? payloads.utils.role_name
                    : ""
                }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import type { ReceivingTransaction } from "@/services/receiving-transaction/type";
import QrCodeImage from "@/components/widgets/qrcode/Widget1.vue";

export default defineComponent({
  name: "receiving-input-information",
  components: { QrCodeImage },
  props: {
    payloads: {
      type: Object as () => ReceivingTransaction,
      required: true,
    },
  },
  setup() {
    const printQRCode = () => {};

    return {
      printQRCode,
    };
  },
});
</script>
