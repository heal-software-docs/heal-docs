---
title: "Forensic Data Exported"
description: "Output format and fields of the per-session forensic records NetAgent exports."
reading_time: 1
updated: "Sep 9, 2026"
updated_iso: "2026-09-09T16:35:38.596Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Mahalya R","initials":"MR"}]
heal_id: "4b57d7ce-211b-44d1-9a83-cf6f019cbb4d"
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
