---
title: "DNS Server KPI reference"
description: "KPI names, identifiers, units and descriptions for DNS Server in the HEAL component inventory."
reading_time: 2
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:58.000Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "b1d12597-a5f3-4768-96fc-8dfb0a8a1543"
---

Component key: `DNS Server`. Inventory type: Application Server.

Related guide: [Apache HTTP &amp; IBM IHS — Prerequisites](prereq-web-apache-ihs.md).

## Dynamic Updates {#dynamic-updates}

Category identifier: `DNS_Dynamic_Updates`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Total Dynamic Updates Failures | `windows_dns_dynamic_updates_failures_total##reason` | Count | Number of dynamic updates rejected by the DNS server. |
| Total Dynamic Updates Queued | `windows_dns_dynamic_updates_queued` | Count | Number of dynamic updates queued by the DNS server. |
| Total Dynamic Updates Received | `windows_dns_dynamic_updates_received_total##operation` | Count | Number of secure update requests received by the DNS server (noop). |

## Memory Usage {#memory-usage}

Category identifier: `DNS_Memory_Usage`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Total Used Memory | `windows_dns_memory_used_bytes##area` | Count | Current memory used by DNS server for caching. |

## Notifies {#notifies}

Category identifier: `DNS_Notifies`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Total Notify Received | `windows_dns_notify_received_total` | Count | Number of notifies received by the secondary DNS server. |
| Total Notify Sent | `windows_dns_notify_sent_total` | Count | Number of notifies sent by the master DNS server. |

## Queries {#queries}

Category identifier: `DNS_Queries`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Total Recursive Queries | `windows_dns_recursive_queries_total` | Count | Total number of recursive DNS queries handled by the DNS server. |
| Total Recursive Query Failures | `windows_dns_recursive_query_failures_total` | Count | Total number of recursive queries that failed (e.g. unreachable upstream DNS). |
| Total Recursive Query Send Timeouts | `windows_dns_recursive_query_send_timeouts_total` | Count | Total number of recursive queries that timed out while sending to an upstream resolver. |
| Total DNS Queries | `windows_dns_queries_total##protocol` | Count | Total number of DNS queries received grouped by protocol (UDP TCP). |

## Responses {#responses}

Category identifier: `DNS_Responses`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Total DNS Responses | `windows_dns_responses_total##protocol` | Count | Total number of DNS responses sent grouped by protocol (UDP TCP). |

## Secure Updates {#secure-updates}

Category identifier: `DNS_Secure_Updates`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Total Secure Update Failures | `windows_dns_secure_update_failures_total` | Count | Total number of secure dynamic DNS update attempts that failed. |
| Total Secure Update Received | `windows_dns_secure_update_received_total` | Count | Total number of secure DNS update requests received by the server. |
| Total Unmatched Responses | `windows_dns_unmatched_responses_total` | Count | Number of DNS responses received that did not match any outstanding request (may indicate spoofed or delayed replies). |

## Wins Queries {#wins-queries}

Category identifier: `DNS_Wins_Queries`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Total Wins Queries | `windows_dns_wins_queries_total##direction` | Count | Total number of WINS (Windows Internet Name Service) queries grouped by direction (sent received). |
| Total Wins Responses | `windows_dns_wins_responses_total##direction` | Count | Total number of WINS responses grouped by direction (sent received). |

## Zone Transfer {#zone-transfer}

Category identifier: `DNS_Zone_Transfer`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Total Zone Transfer Failures | `windows_dns_zone_transfer_failures_total` | Count | Total number of failed zone transfer attempts with other DNS servers. |
| Total Zone Transfer Requests Received | `windows_dns_zone_transfer_requests_received_total##qtype` | Count | Total number of zone transfer requests received (AXFR for full IXFR for incremental) grouped by query type. |
| Total Zone Transfer Requests Sent | `windows_dns_zone_transfer_requests_sent_total##qtype` | Count | Total number of zone transfer requests sent to peers grouped by query type. |
| Total Zone Transfer Responses Received | `windows_dns_zone_transfer_response_received_total##qtype` | Count | Total number of zone transfer responses received from other DNS servers grouped by query type. |
| Total Zone Transfer Success Received | `windows_dns_zone_transfer_success_received_total##protocol@@qtype` | Count | Successful zone transfers received grouped by protocol (TCP/UDP) and query type. |
| Total Zone Transfer Success Sent | `windows_dns_zone_transfer_success_sent_total##qtype` | Count | Total number of successful zone transfers sent to peers grouped by query type. |
