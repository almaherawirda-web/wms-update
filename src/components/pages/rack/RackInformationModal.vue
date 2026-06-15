<template>
  <div
    class="modal fade"
    id="rack-information-modal"
    tabindex="-1"
    :class="{ show: show }"
    :style="{ display: show ? 'block' : 'none' }"
  >
    <div class="modal-dialog modal-dialog-centered mw-900px">
      <div class="modal-content">
        <div
          class="modal-header d-flex align-items-center justify-content-between"
        >
          <h2>Rack Information</h2>
          <div
            class="btn btn-sm btn-icon btn-active-color-primary"
            @click="onClose"
          >
            <KTIcon icon-name="cross" icon-class="fs-1" />
          </div>
        </div>

        <div class="modal-body py-lg-10 px-lg-10">
          <template v-if="selectedPalletInformation">
            <div class="card mb-7">
              <div class="card-body">
                <h3 class="d-flex gap-3 align-items-center mb-7">
                  <KTIcon icon-name="information-5" icon-class="fs-4" />
                  Detail
                </h3>

                <table class="table table-row-dashed">
                  <tbody>
                    <tr>
                      <td class="w-25">Rack Location</td>
                      <td>
                        <span class="fw-bold">{{
                          selectedPalletInformation.location ?? "-"
                        }}</span>
                      </td>
                    </tr>
                    <tr>
                      <td class="w-25">Pallet Number</td>
                      <td>
                        <span class="fw-bold">{{
                          selectedPalletInformation.pallet_number ?? "-"
                        }}</span>
                      </td>
                    </tr>
                    <tr>
                      <td class="w-25">Material Number (ID)</td>
                      <td>
                        <span class="fw-bold">{{
                          selectedPalletInformation.material_number ?? "-"
                        }}</span>
                      </td>
                    </tr>
                    <tr>
                      <td class="w-25">Material Name</td>
                      <td>
                        <span class="fw-bold">{{
                          selectedPalletInformation.material ?? "-"
                        }}</span>
                      </td>
                    </tr>
                    <tr>
                      <td class="w-25">Quantity</td>
                      <td>
                        <div class="d-flex align-items-center gap-2">
                          <span class="fw-bold"
                            >{{
                              $numberFormat(
                                Number(
                                  selectedPalletInformation.unit_quantity
                                    ? selectedPalletInformation.unit_quantity
                                    : selectedPalletInformation.bag ?? 0
                                )
                              )
                            }}
                            {{ selectedPalletInformation.uom ?? "-" }}</span
                          >
                          <small class="text-muted"
                            >({{
                              $numberFormat(
                                Number(selectedPalletInformation.quantity ?? 0)
                              )
                            }}
                            kg)</small
                          >
                        </div>
                      </td>
                    </tr>
                    <tr
                      v-if="
                        selectedPalletInformation.expired_date ||
                        selectedPalletInformation.expired_at
                      "
                    >
                      <td class="w-25">Expired Date</td>
                      <td>
                        <span
                          class="fw-bold"
                          :class="{
                            'text-danger':
                              new Date(
                                selectedPalletInformation.expired_date
                                  ? selectedPalletInformation.expired_date
                                  : selectedPalletInformation.expired_at ?? ''
                              ) < new Date(),
                          }"
                        >
                          {{
                            $dateFormat(
                              selectedPalletInformation.expired_date
                                ? selectedPalletInformation.expired_date
                                : selectedPalletInformation.expired_at ?? "-"
                            )
                          }}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <template
              v-if="
                typeof selectedPalletInformation.purchase_order === 'object'
              "
            >
              <div class="card mb-7">
                <div class="card-body">
                  <h3 class="d-flex gap-3 align-items-center mb-7">
                    <KTIcon icon-name="purchase" icon-class="fs-4" />
                    Purchase Order
                  </h3>

                  <table class="table table-row-dashed">
                    <tbody>
                      <tr>
                        <td class="w-25">PO Number</td>
                        <td>
                          <span class="fw-bold">{{
                            selectedPalletInformation.purchase_order.number ??
                            ""
                          }}</span>
                        </td>
                      </tr>
                      <tr>
                        <td class="w-25">PO Created Date</td>
                        <td>
                          <span class="fw-bold">
                            {{
                              $dateFormat(
                                selectedPalletInformation.purchase_order
                                  .po_created_date ?? ""
                              )
                            }}
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td class="w-25">Estimated Arrival Time</td>
                        <td>
                          <span class="fw-bold">
                            {{
                              $dateFormat(
                                selectedPalletInformation.purchase_order
                                  .estimated_arrival_time ?? ""
                              )
                            }}
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td class="w-25">Actual Arrival Time</td>
                        <td>
                          <span class="fw-bold">
                            {{
                              $dateFormat(
                                selectedPalletInformation.purchase_order
                                  .actual_arrival_time ?? ""
                              )
                            }}
                            {{
                              $timeFormat(
                                selectedPalletInformation.purchase_order
                                  .actual_arrival_time ?? ""
                              )
                            }}
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </template>

            <template
              v-if="
                typeof selectedPalletInformation.incoming_transaction ===
                'object'
              "
            >
              <div class="card mb-7">
                <div class="card-body">
                  <h3 class="d-flex gap-3 align-items-center mb-7">
                    <KTIcon icon-name="delivery" icon-class="fs-4" />
                    Incoming Transaction
                  </h3>

                  <table class="table table-row-dashed">
                    <tbody>
                      <tr>
                        <td class="w-25">Shipping Number</td>
                        <td>
                          <span class="fw-bold">
                            {{
                              selectedPalletInformation.incoming_transaction
                                .delivery_number ?? ""
                            }}
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td class="w-25">Truck Number (ID)</td>
                        <td>
                          <span class="fw-bold">
                            {{
                              selectedPalletInformation.incoming_transaction
                                .truck_number ?? ""
                            }}
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td class="w-25">Truck Type</td>
                        <td>
                          <span class="fw-bold">
                            {{
                              selectedPalletInformation.incoming_transaction
                                .truck_type ?? ""
                            }}
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td class="w-25">Shipping Date</td>
                        <td>
                          <span class="fw-bold">
                            {{
                              $dateFormat(
                                selectedPalletInformation.incoming_transaction
                                  .shipping_date ?? ""
                              )
                            }}
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td class="w-25">Estimated Arrival Time</td>
                        <td>
                          <span class="fw-bold">
                            {{
                              $dateFormat(
                                selectedPalletInformation.incoming_transaction
                                  .estimated_arrival_time ?? ""
                              )
                            }}
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td class="w-25">Actual Arrival Time</td>
                        <td>
                          <span class="fw-bold">
                            {{
                              $dateFormat(
                                selectedPalletInformation.incoming_transaction
                                  .actual_arrival_time ?? ""
                              )
                            }}
                            {{
                              $timeFormat(
                                selectedPalletInformation.incoming_transaction
                                  .actual_arrival_time ?? ""
                              )
                            }}
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td class="w-25">Total Qty Request</td>
                        <td>
                          <span class="fw-bold">
                            {{
                              $numberFormat(
                                Number(
                                  selectedPalletInformation.incoming_transaction
                                    .quantity ?? ""
                                )
                              )
                            }}
                            kg
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td class="w-25">Lots</td>
                        <td>
                          <span class="fw-bold">
                            <template
                              v-if="
                                selectedPalletInformation.incoming_transaction
                                  .lots &&
                                selectedPalletInformation.incoming_transaction
                                  .lots.length > 0
                              "
                            >
                              <ul>
                                <li
                                  v-for="(
                                    item, index
                                  ) in selectedPalletInformation
                                    .incoming_transaction.lots"
                                  :key="index"
                                >
                                  {{ item.lot }}
                                  <small class="text-muted">
                                    ({{
                                      $numberFormat(Number(item.quantity ?? ""))
                                    }}
                                    kg)
                                  </small>
                                </li>
                              </ul>
                            </template>
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </template>
          </template>
          <template v-else>
            <span>No information about this block.</span>
          </template>
        </div>
      </div>
    </div>
  </div>
  <div v-if="show" class="modal-backdrop fade show"></div>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import type { SelectedPalletSlot } from "@/services/pallet/type";

export default defineComponent({
  name: "rack-information-modal",
  props: {
    show: {
      type: Boolean,
      required: true,
    },
    selectedPalletInformation: {
      type: Object as () => SelectedPalletSlot,
      required: false,
    },
  },
  emits: ["close-modal"],
  setup(props, { emit }) {
    const onClose = () => {
      emit("close-modal");
    };

    return {
      onClose,
    };
  },
});
</script>
