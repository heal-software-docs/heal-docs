---
title: "Solace"
description: "Solace queue support across all versions, with KPI references."
reading_time: 3
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:15.243Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "d38606ca-351f-40ed-b9eb-d091c76cbab8"
---

## Supported Components and Versions {#supported-components-and-versions}

| LAYER | COMPONENT | VERSION |
| --- | --- | --- |
| Queue | Solace | All |

## KPIs collected {#kpis-collected}

| Component Name | kpi\_name | kpi\_identifier | KpiDescription | Units |
| --- | --- | --- | --- | --- |
| Solace | Already Bound Bind Failure Count | alreadyBoundBindFailureCount | refers to the number of times an attempt to bind a resource has failed because it has already been bound. | Count |
| Solace | Average Rx Byte Rate | averageRxByteRate | The average rate of incoming data in bytes per second. | Count |
| Solace | Average Rx Msg Rate | averageRxMsgRate | The average rate of incoming messages per second. | Count |
| Solace | Average Tx Byte Rate | averageTxByteRate | Refers to the average rate of bytes transmitted over the network. | Count |
| Solace | Average Tx Msg Rate | averageTxMsgRate | Refers to the average rate of messages transmitted over the network. | Count |
| Solace | Bind Request Count | bindRequestCount | the number of times a client has requested to bind to a particular LDAP server | Count |
| Solace | Bind Success Count | bindSuccessCount | the number of successful LDAP binds to the server. | Count |
| Solace | Client Profile Denied Discarded Msg Count | clientProfileDeniedDiscardedMsgCount | number of messages denied and discarded by client profiles. | Count |
| Solace | Deleted Msg Count | deletedMsgCount | The number of deleted messages. | Count |
| Solace | Destination Group Error Discarded Msg Count | destinationGroupErrorDiscardedMsgCount | The number of error messages discarded by the destination group in the application. | Count |
| Solace | Disabled Bind Failure Count | disabledBindFailureCount | The number of times a message failed to bind because the destination was disabled. | Count |
| Solace | Disabled Discarded Msg Count | disabledDiscardedMsgCount | The number of messages discarded because the destination was disabled. | Count |
| Solace | Highest Acked Msg Id | highestAckedMsgId | The highest message ID acknowledged. | Count |
| Solace | In Progress Ack Msg Count | inProgressAckMsgCount | Number of acknowledgment messages currently in progress. | Count |
| Solace | Invalid Selector Bind Failure Count | invalidSelectorBindFailureCount | the number of times a selector binding failed due to invalid values. | Count |
| Solace | Last Spooled Msgid | lastSpooledMsgId | The most recent message ID spooled to disk for the queue manager. | Count |
| Solace | Low Priority Msg Congestion Discarded Msg Count | lowPriorityMsgCongestionDiscardedMsgCount | Number of low priority messages that were not delivered due to congestion. | Count |
| Solace | Lowest Acked Msg Id | lowestAckedMsgId | The lowest acknowledged message ID in the queue manager. | Count |
| Solace | Msg Spool Peak Usage | msgSpoolPeakUsage | The maximum amount of storage used by the message spool system in the application. | Count |
| Solace | Msg Spool Usage | msgSpoolUsage | The current amount of storage used by the message spool system in the application. | Count |
| Solace | No Local Delivery Discarded Msg Count | noLocalDeliveryDiscardedMsgCount | Number of messages that were not delivered because there was no local destination for them. | Count |
| Solace | Other Bind Failure Count | otherBindFailureCount | Total number of times a bind failed due to an error other than invalid data or an index error. | Count |
| Solace | Re Delivered Msg Count | redeliveredMsgCount | The number of messages that were redelivered. | Count |
| Solace | Reject Low Priority Msg Limit | rejectLowPriorityMsgLimit | The number of low priority messages rejected. | Count |
| Solace | Replay Failure Count | replayFailureCount | The number of replay failures. | Count |
| Solace | Replay Start Count | replayStartCount | The number of replay starts. | Count |
| Solace | Replay Success Count | replaySuccessCount | The number of successful replays. | Count |
| Solace | Replayed Acked Msg Count | replayedAckedMsgCount | The number of replayed messages that were acknowledged. | Count |
| Solace | Replayed Tx Msg Count | replayedTxMsgCount | The number of replayed transactional messages. | Count |
| Solace | Replication Active Ack Prop Tx Msg Count | replicationActiveAckPropTxMsgCount | Measures the number of replication messages transmitted by the active node in the cluster. | Count |
| Solace | Replication Stand By Ack Prop Rx Msg Count | replicationStandbyAckPropRxMsgCount | Measures the number of replication messages received by the standby node in the cluster. | Count |
| Solace | Replication Stand By Ack Ed By Ack Prop Msg Count | replicationStandbyAckedByAckPropMsgCount | Measures the number of replication messages acknowledged by the standby node in the cluster. | Count |
| Solace | Replication Stand By Rx Msg Count | replicationStandbyRxMsgCount | Measures the number of replication messages received by the standby node in the cluster. | Count |
| Solace | Rx Byte Rate | rxByteRate | The rate at which bytes are received. | Count |
| Solace | Rx Msg Rate | rxMsgRate | The rate at which messages are received. | Count |
| Solace | Spooled Byte Count | spooledByteCount | the total number of bytes spooled in the system. | Count |
| Solace | Spooled Msg Count | spooledMsgCount | the total number of messages spooled in the system. | Count |
| Solace | Transport Retransmit Msg Count | transportRetransmitMsgCount | Number of times a message was retransmitted by the transport layer. | Count |
| Solace | Tx Byte Rate | txByteRate | the rate at which bytes are transmitted. | Count |
| Solace | Tx Msg Rate | txMsgRate | the rate at which messages are transmitted. | Count |
| Solace | Tx Unacked Msg Count | txUnackedMsgCount | the total number of unacknowledged messages transmitted. | Count |

## Related documentation {#related-documentation}

-   [Supported technology](supported-technologies-solace.md)
