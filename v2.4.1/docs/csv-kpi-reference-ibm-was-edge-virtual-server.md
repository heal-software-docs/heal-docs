---
title: "IBM WAS Edge Virtual Server KPI reference"
description: "KPI names, identifiers, units and descriptions for IBM WAS Edge Virtual Server in the HEAL component inventory."
reading_time: 3
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.722Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "41bd9ff8-19d0-4157-bc15-a08d77775a0f"
---

Component key: `IBM WAS Edge Virtual Server`. Inventory type: LoadBalancer.

## Health {#health}

Category identifier: `IBM_WAS_EDGE_LBVS_Health`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Apdex Score | `IBM_WAS_EDGE_LBVS_APDEX_CLI_RESP_TIME` | Count | Vserver APDEX index based on client response times. |
| Inactive Services bound | `IBM_WAS_EDGE_LBVS_INACTIVE_SVS_BOUND` | Count | Number of INACTIVE services bound to a vserver |
| Up Services bound(%) | `IBM_WAS_EDGE_LBVS_UP_SVSS_BOUND` | Percentage | Health of the vserver. This gives percentage of UP services bound to this vserver. |
| Active Services bound | `IBM_WAS_EDGE_LBVS_ACTIVE_SVS_BOUND` | Count | Number of ACTIVE services bound to a vserver |
| CPU Usage(per mile) | `IBM_WAS_EDGE_LBVS_CPU_USAGE_PER_MILE` | Count | Vserver CPU usage in per-mille(parts per thousand) |
| Total Spill Overs | `IBM_WAS_EDGE_LBVS_TOTAL_SPILL_OVERS` | Count | Number of times vserver experienced spill over. |
| vServer Down Backup Hits | `IBM_WAS_EDGE_LBVS_DOWN_BACKUP_HITS` | Count | Number of times traffic was diverted to backup vserver since primary vserver was DOWN. |
| Total Server Busy Errors | `IBM_WAS_EDGE_LBVS_TOT_CONN_REASSEMBLY_QUEUE_FLUSH` | Count | Total no of server busy error |

## Network {#network}

Category identifier: `IBM_WAS_EDGE_LBVS_Network`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Established Client Connections | `IBM_WAS_EDGE_LBVS_ESTABLISHED_CLI_CONNS` | Count | Number of client connections in ESTABLISHED state. |
| Total Packets Received | `IBM_WAS_EDGE_LBVS_TOTAL_PACKETS_RECEIVED` | Count | Total number of packets received by this service or virtual server. |
| Packets Received Rate | `IBM_WAS_EDGE_LBVS_PACKETS_RECEIVED_RATE` | Count | Rate (/s) counter for total packets received |
| Total Packets Sent | `IBM_WAS_EDGE_LBVS_TOTAL_PACKETS_SENT` | Count | Total number of packets sent. |
| Packets Sent Rate | `IBM_WAS_EDGE_LBVS_PACKETS_SENT_RATE` | Count | Rate (/s) counter for total packets sent |
| Current Client Connections | `IBM_WAS_EDGE_LBVS_CURR_CLIENT_CONNS` | Count | Number of current client connections. |
| Current Server Connections | `IBM_WAS_EDGE_LBVS_CURR_SERVER_CONNS` | Count | Number of current server connections. |
| Current Persistence Sessions | `IBM_WAS_EDGE_LBVS_CURR_PERSISTEANCE_SESSIONS` | Count | Current vserver owned persistence sessions |
| Current Backup Persistence Sessions | `IBM_WAS_EDGE_LBVS_CURR_BACKUP_PERSISTEANCE_SESSIONS` | Count | Current vserver owned backup persistence sessions |
| Current Multipath TCP Sessions | `IBM_WAS_EDGE_LBVS_MULTI_TCP_SESSIONS` | Count | Current Multipath TCP sessions |
| Current Multipath TCP Subflows | `IBM_WAS_EDGE_LBVS_MULTI_TCP_SUBFLOWS` | Count | Current Multipath TCP subflows |
| Total Connection Reassembly Queue (75%) | `IBM_WAS_EDGE_LBVS_TOT_CONN_REASSEMBLY_QUEUE75` | Count | Total no of connections with 75% TCP reassembly queue |
| Total Connection Reassembly Queue Flush | `IBM_WAS_EDGE_LBVS_TOT_SVR_BUSY_ERROR` | Count | Total no of connections incurred TCP reassembly queue flush |

## Transactions {#transactions}

Category identifier: `IBM_WAS_EDGE_LBVS_Transactions`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Requests Waiting | `IBM_WAS_EDGE_LBVS_REQUESTING_WAITING` | Count | Number of requests waiting on this vserver. |
| Total vServer Hits | `IBM_WAS_EDGE_LBVS_TOTAL_VSERVER_HITS` | Count | Total vserver hits |
| Total Requests | `IBM_WAS_EDGE_LBVS_TOTAL_REQUESTS` | Count | Total number of requests received on this service or virtual server. (This applies to HTTP/SSL services and servers.) |
| Requests Rate | `IBM_WAS_EDGE_LBVS_REQUESTS_RATE` | Count | Rate (/s) counter for totalrequests |
| Total Responses | `IBM_WAS_EDGE_LBVS_TOTAL_RESPONSES` | Count | Number of responses received on this service or virtual server. (This applies to HTTP/SSL services and servers.) |
| Responses Rate | `IBM_WAS_EDGE_LBVS_RESPONSES_RATE` | Count | Rate (/s) counter for totalresponses |
| Total Request Bytes | `IBM_WAS_EDGE_LBVS_TOTAL_REQ_BYTES` | Bytes | Total number of request bytes received on this service or virtual server. |
| Request Bytes Rate | `IBM_WAS_EDGE_LBVS_REQ_BYTES_RATE` | Count | Rate (/s) counter for totalrequestbytes |
| Total Response Bytes | `IBM_WAS_EDGE_LBVS_TOTAL_RES_BYTES` | Bytes | Total number of response bytes received on this service or virtual server. |
| Response Bytes Rate | `IBM_WAS_EDGE_LBVS_RES_BYTES_RATE` | Count | Rate (/s) counter for totalresponsebytes |
| Total HTTP2 Requests | `IBM_WAS_EDGE_LBVS_TOTAL_H2_REQUESTS` | Count | Total number of Http2 requests received on this service or virtual server. (This applies to HTTP/SSL services and servers.) |
| HTTP2 Requests Rate | `IBM_WAS_EDGE_LBVS_H2_REQUESTS_RATE` | Count | Rate (/s) counter for totalh2requests |
| Total HTTP2 Responses | `IBM_WAS_EDGE_LBVS_TOTAL_H2_RESPONSES` | Count | Number of Http2 responses received on this service or virtual server. (This applies to HTTP/SSL services and servers.) |
| HTTP2 Responses Rate | `IBM_WAS_EDGE_LBVS_H2_RESPONSES_RATE` | Count | Rate (/s) counter for totalh2responses |
| Requests In Surge Queue | `IBM_WAS_EDGE_LBVS_SURGE_QUEUE` | Count | Number of requests in the surge queue. |
| Requests In Surge Queue(All Services) | `IBM_WAS_EDGE_LBVS_SURGE_QUEUE_SVCS` | Count | Total number of requests in the surge queues of all the services bound to this LB-vserver. |
| Deferred Request | `IBM_WAS_EDGE_LBVS_DEFERRED_REQ` | Count | Number of deferred request on this vserver |
| Deferred Request Rate | `IBM_WAS_EDGE_LBVS_DEFERRED_REQ_RATE` | Count | Rate (/s) counter for deferredreq |
| Invalid Request/Response | `IBM_WAS_EDGE_LBVS_INVALID_REQ_RES` | Count | Number invalid requests/responses on this vserver |
| Invalid Request/Response Dropped | `IBM_WAS_EDGE_LBVS_INVALID_REQ_RES_DROPPED` | Count | Number invalid requests/responses dropped on this vserver |
| Request Retry Count | `IBM_WAS_EDGE_LBVS_REQ_RETRY_COUNT` | Count | Number of times request has been retried due to server failure. |
| Request Retry Count Exceeded | `IBM_WAS_EDGE_LBVS_REQ_RETRY_COUNT_EXCEEDED` | Count | Number of times Maximum retry count threshold is exceeded and error returned to client. |
| HTTP Max Headers Packet Failures | `IBM_WAS_EDGE_LBVS_HTTP_MAX_HDRS_PARSING_FAILURE` | Count | Number of http max header size packet parsing failures |
| Http Requests Exceeded Max Headers | `IBM_WAS_EDGE_LBVS_HTTP_REQS_MAX_HDRS_FIELD_LEN` | Count | Number of HTTP requests exceeding max header field length |

## TTLB {#ttlb}

Category identifier: `IBM_WAS_EDGE_LBVS_TTLB`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Average TTLB | `IBM_WAS_EDGE_LBVS_AVG_TTLB` | Count | Average TTLB between the client and the server. TTLB is the time interval between sending the request packet to a service and receiving the ACK for response from client. |
| Total Client TTLB Transactions | `IBM_WAS_EDGE_LBVS_TTL_CLIENT_TTLB_TXNS` | Count | Total transactions where client TTLB is calculated. |
| Tolerating TTLB Transactions | `IBM_WAS_EDGE_LBVS_TOLERATING_TTLB_TNXS` | Count | Tolerable transactions based on APDEX threshold (&gt;T ;; &lt;4T). |
| Tolerating TTLB Transactions Rate | `IBM_WAS_EDGE_LBVS_TOLERATING_TTLB_TNXS_RATE` | Count | Tolerable transactions based on APDEX threshold (&gt;T ;; &lt;4T) rate. |
| Frustrating TTLB Transactions | `IBM_WAS_EDGE_LBVS_FRUSTRATING_TTLB_TNXS` | Count | Frustrating transactions based on APDEX threshold (&gt;4T). |
| Frustrating TTLB Transactions Rate | `IBM_WAS_EDGE_LBVS_FRUSTRATING_TTLB_TNXS_RATE` | Count | Frustrating transactions based on APDEX threshold (&gt;4T) rate. |
