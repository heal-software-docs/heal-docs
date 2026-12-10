---
title: "Steps to Load OpenSearch Templates Manually"
description: "Manually loading OpenSearch index templates and verifying template load status."
reading_time: 1
updated: "Jul 12, 2026"
updated_iso: "2026-07-11T18:56:35.376Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "ca218ca8-4894-4f33-84b4-b12d626415a6"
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
