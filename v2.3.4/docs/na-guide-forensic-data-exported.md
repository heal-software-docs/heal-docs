---
title: "Forensic Data Exported"
description: "Output format and fields of the per-session forensic records NetAgent exports."
reading_time: 1
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:21.636Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Mahalya R","initials":"MR"}]
heal_id: "5317d735-5ffb-46d5-8b29-e8a38d529fda"
---

## Forensic Data Exported {#forensic-data-exported}

Forensic records are pushed on the forensic named pipe at the same time as data.push.time interval as KPIs.

**Output Format**

-   **Text:** Human-readable multi-line format
-   **JSON:** Structured JSON

### Forensic Record — TCP Session {#forensic-record-tcp-session}

| Field | Description |
| --- | --- |
| serverIp, serverPort | Server identity |
| clientIp, clientPort | Client identity |
| detectedMidway | true if the session was caught after the handshake |
| cliSynTimestamp | Client SYN time (µs) |
| srvSynTimestamp | Server SYN time |
| srvSynAckTimestamp | Server SYN-ACK time |
| cliSynAckTimestamp | Client ACK time |
| startTimestamp | Session start |
| lastActiveTimestamp | Last packet time |
| establishTime | Handshake duration (µs) |
| lifeTime | Total session duration |
| Current state | Active / Closed / Reset / Refused |
| Close direction | By: Server or By: Client |
| minSessionResTime | Min response time |
| maxSessionResTime | Max response time |
| avgSessionResTime | Avg response time |
| txBytes, rxBytes | Bytes exchanged |
| Retransmit/dup counts | Tx and Rx duplicate and retransmit packet counts |
