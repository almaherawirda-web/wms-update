<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <!-- Security -->
      <div class="mb-7">
        <h3 class="mb-7">
          <KTIcon icon-name="security-user" icon-class="fs-3 me-1" /> Security
          Check
        </h3>
        <table class="table table-bordered">
          <tbody>
            <tr>
              <td class="w-200px bg-light-primary">Incoming Date</td>
              <td>
                {{
                  $dateFormat(
                    typeof payloads.incoming_transaction === "object" &&
                      payloads.incoming_transaction.actual_arrival_time
                      ? payloads.incoming_transaction.actual_arrival_time
                      : ""
                  )
                }}
              </td>
            </tr>
            <tr>
              <td class="bg-light-primary">Gate Time</td>
              <td>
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
            <tr>
              <td class="bg-light-primary">Approved At</td>
              <td>
                {{
                  $dateFormat(
                    payloads.security_approved_at
                      ? payloads.security_approved_at
                      : ""
                  )
                }}

                {{
                  $timeFormat(
                    payloads.security_approved_at
                      ? payloads.security_approved_at
                      : ""
                  )
                }}
              </td>
            </tr>
            <tr>
              <td class="bg-light-primary">Approved By</td>
              <td>
                {{
                  payloads.security_approved_by &&
                  typeof payloads.security_approved_by === "object" &&
                  typeof payloads.security_approved_by.user_information ===
                    "object" &&
                  payloads.security_approved_by.user_information.full_name
                    ? payloads.security_approved_by.user_information.full_name
                    : "-"
                }}
              </td>
            </tr>
          </tbody>
        </table>

        <template
          v-if="
            (payloads.security_attachment &&
              payloads.security_attachment.length > 0) ||
            payloads.security_signature
          "
        >
          <ReceivingTransactionFileList
            :attachments="payloads.security_attachment"
            :signature="allSecuritySignature"
            :index="1"
          ></ReceivingTransactionFileList>
        </template>
      </div>

      <!-- Weighbridge -->
      <div class="mb-7">
        <h3 class="mb-7">
          <KTIcon icon-name="setting-4" icon-class="fs-3 me-1" /> Weighbridge
        </h3>
        <template
          v-if="
            receivingTransactionWeighbridge &&
            receivingTransactionWeighbridge.uuid
          "
        >
          <table class="table table-bordered">
            <tbody>
              <tr>
                <td class="w-200px bg-light-primary">Weight In</td>
                <td>
                  {{
                    $numberFormat(
                      receivingTransactionWeighbridge.weight_in ?? 0
                    )
                  }}
                  kg
                </td>
                <td class="w-200px bg-light-primary">Weight Out</td>
                <td>
                  {{
                    $numberFormat(
                      receivingTransactionWeighbridge.weight_out ?? 0
                    )
                  }}
                  kg
                </td>
              </tr>
              <tr>
                <td class="bg-light-primary">Submitted At</td>
                <td>
                  {{
                    $dateFormat(
                      receivingTransactionWeighbridge.date_in
                        ? receivingTransactionWeighbridge.date_in
                        : ""
                    )
                  }}

                  {{
                    $timeFormat(
                      receivingTransactionWeighbridge.date_in
                        ? receivingTransactionWeighbridge.date_in
                        : ""
                    )
                  }}
                </td>
                <td class="bg-light-primary">Submitted At</td>
                <td>
                  {{
                    $dateFormat(
                      receivingTransactionWeighbridge.date_out
                        ? receivingTransactionWeighbridge.date_out
                        : ""
                    )
                  }}

                  {{
                    $timeFormat(
                      receivingTransactionWeighbridge.date_out
                        ? receivingTransactionWeighbridge.date_out
                        : ""
                    )
                  }}
                </td>
              </tr>
              <tr>
                <td class="bg-light-primary">Approved At</td>
                <td>
                  {{
                    $dateFormat(
                      receivingTransactionWeighbridge.weight_in_approved_at
                        ? receivingTransactionWeighbridge.weight_in_approved_at
                        : ""
                    )
                  }}

                  {{
                    $timeFormat(
                      receivingTransactionWeighbridge.weight_in_approved_at
                        ? receivingTransactionWeighbridge.weight_in_approved_at
                        : ""
                    )
                  }}
                </td>
                <td class="bg-light-primary">Approved At</td>
                <td>
                  {{
                    $dateFormat(
                      receivingTransactionWeighbridge.weight_out_approved_at
                        ? receivingTransactionWeighbridge.weight_out_approved_at
                        : ""
                    )
                  }}

                  {{
                    $timeFormat(
                      receivingTransactionWeighbridge.weight_out_approved_at
                        ? receivingTransactionWeighbridge.weight_out_approved_at
                        : ""
                    )
                  }}
                </td>
              </tr>
              <tr>
                <td class="bg-light-primary">Approved By</td>
                <td>
                  {{
                    receivingTransactionWeighbridge.weight_in_approved_by &&
                    typeof receivingTransactionWeighbridge.weight_in_approved_by ===
                      "object" &&
                    typeof receivingTransactionWeighbridge.weight_in_approved_by
                      .user_information === "object" &&
                    receivingTransactionWeighbridge.weight_in_approved_by
                      .user_information.full_name
                      ? receivingTransactionWeighbridge.weight_in_approved_by
                          .user_information.full_name
                      : "-"
                  }}
                </td>
                <td class="bg-light-primary">Approved By</td>
                <td>
                  {{
                    receivingTransactionWeighbridge.weight_out_approved_by &&
                    typeof receivingTransactionWeighbridge.weight_out_approved_by ===
                      "object" &&
                    typeof receivingTransactionWeighbridge
                      .weight_out_approved_by.user_information === "object" &&
                    receivingTransactionWeighbridge.weight_out_approved_by
                      .user_information.full_name
                      ? receivingTransactionWeighbridge.weight_out_approved_by
                          .user_information.full_name
                      : "-"
                  }}
                </td>
              </tr>
            </tbody>
          </table>
        </template>
        <template v-else>
          <table class="table table-bordered">
            <tbody>
              <tr>
                <td>No data received.</td>
              </tr>
            </tbody>
          </table>
        </template>

        <template v-if="receivingTransactionWeighbridge">
          <ReceivingTransactionFileList
            :attachments="receivingTransactionWeighbridge.weight_in_attachment"
            :signature="allWeighbridgeSignature"
            :index="2"
          ></ReceivingTransactionFileList>
        </template>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watch } from "vue";
import type { ReceivingTransaction } from "@/services/receiving-transaction/type";
import { useReceivingTransactionWeighbridgeStore } from "@/services/receiving-transaction-weighbridge/ReceivingTransactionWeighbridgeService";
import type { ReceivingTransactionWeighbridge } from "@/services/receiving-transaction-weighbridge/type";
import ReceivingTransactionFileList from "@/components/pages/receiving-transaction/ReceivingTranscationFileList.vue";
import type { ReceivingFile } from "@/services/receiving-file/type";

export default defineComponent({
  name: "receiving-transaction-data",
  components: { ReceivingTransactionFileList },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: {
      type: Object as () => ReceivingTransaction,
      required: true,
    },
  },
  setup(props) {
    const receivingTransactionWeighbridgeStore =
      useReceivingTransactionWeighbridgeStore();
    const receivingTransactionWeighbridge =
      ref<ReceivingTransactionWeighbridge>({});
    const allWeighbridgeSignature = ref<ReceivingFile[]>([]);
    const allSecuritySignature = ref<ReceivingFile[]>([]);

    const getWeighbridge = () => {
      if (props.payloads.uuid) {
        receivingTransactionWeighbridgeStore
          .getWeighbridge(props.payloads.uuid)
          .then((response) => {
            receivingTransactionWeighbridge.value = response.data.data;

            if (receivingTransactionWeighbridge.value.weight_in_signature) {
              allWeighbridgeSignature.value.push(
                receivingTransactionWeighbridge.value.weight_in_signature
              );
            }

            if (receivingTransactionWeighbridge.value.weight_out_signature) {
              allWeighbridgeSignature.value.push(
                receivingTransactionWeighbridge.value.weight_out_signature
              );
            }
          });
      }
    };

    watch(
      () => props.payloads,
      () => {
        if (props.payloads && props.payloads.uuid) {
          getWeighbridge();

          if (props.payloads.security_signature) {
            allSecuritySignature.value.push(props.payloads.security_signature);
          }

          if (props.payloads.security_out_signature) {
            allSecuritySignature.value.push(
              props.payloads.security_out_signature
            );
          }
        }
      },
      { immediate: true }
    );

    return {
      allSecuritySignature,
      receivingTransactionWeighbridge,
      allWeighbridgeSignature,
    };
  },
});
</script>
