---
title: "Steps to Load OpenSearch Templates Manually"
description: "Manually loading OpenSearch index templates and verifying template load status."
reading_time: 1
updated: "Sep 9, 2026"
updated_iso: "2026-09-09T16:35:38.638Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "ce2da90f-6e49-4786-8241-562beeffaed2"
---

Loading OpenSearch manually helps because it allows you to define the structure of the index in advance, including the mapping of fields and their data types. This helps ensure that data is indexed correctly and can be searched and queried efficiently.

**1.** Navigate inside the OpenSearch artifact folder by executing the following command:

```text
<installer path>/Appsone-service/OpenSearch-artifact
```

**2.** Check the available templates in the cluster by running:

```bash
curl -k -u 'admin:admin' -XGET "https://<IP address>:<port>/_cat/templates?v"
```

**3.** Check the template status by running this Consul command:

```bash
consul kv get service/opensearch/templateloadStatus
```

> **Note:** The default status is false.

**a)** If the templates are not available or are missing, and the template load status is true, change the status to false:

```bash
consul kv put service/opensearch/templateloadStatus false
```

**b)** Execute the script below to create the templates:

```bash
Opensearch-url.sh
```

**4.** Perform step 2 again to verify that the templates are listed.
