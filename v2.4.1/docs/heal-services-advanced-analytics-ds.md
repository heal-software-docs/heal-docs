---
title: "Advanced Analytics DS"
description: "Configuration reference for the service that fetches configuration data from the MLE and updates the baseline status in Percona."
reading_time: 1
updated: "Oct 15, 2026"
updated_iso: "2026-10-14T18:42:56.396Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "89254709-752a-4ca4-bb29-cb785c33b5e7"
---

## Advanced Analytics DS {#advanced-analytics-ds}

### Introduction {#introduction}

The Advanced Analytics DS plays a crucial role in maintaining the integrity and accuracy of system configurations within an organization's IT infrastructure. It operates by retrieving configuration data from the Machine Learning Engine (MLE) and systematically updating the baseline status within the Percona database. This process ensures that all configuration information remains current and precise.

### Consul Keys {#consul-keys}

The Advanced Analytics DS module utilizes a set of consul keys designed to facilitate its configuration and operation. These keys are essential for the module to function correctly and efficiently.

The consul keys are as follows:

```plaintext
service/advanced-analytics-ds/hostname:advanced-analytics-ds.example
service/advanced-analytics-ds/ip:192.0.2.69
service/advanced-analytics-ds/keystore/path:appnomic-keystore.jks
service/advanced-analytics-ds/port/http:8779
service/advanced-analytics-ds/port/https:8779
service/advanced-analytics-ds/port/jmx:11117
```

To start the Advanced Analytics DS after installation, see Start Advanced Analytics DS (sign-in required). To set up the MLE, see MLE Setup (sign-in required). Both are in Install &amp; Upgrade &gt; HEAL Platform Installation &amp; Configuration.
