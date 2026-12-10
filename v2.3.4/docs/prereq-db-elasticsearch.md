---
title: "Elasticsearch — Prerequisites"
description: "Prerequisites for monitoring Elasticsearch with HEAL."
reading_time: 1
updated: "Aug 5, 2026"
updated_iso: "2026-08-05T09:42:27.689Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "97bc99cb-2139-41fb-aee4-9bd6c977bba0"
---

Prerequisites to complete before adding this component in the HEAL Control Center.

### Elasticsearch Cluster Availability {#elasticsearch-cluster-availability}

The prerequisites for Elasticsearch include:

-   A running Elasticsearch cluster must be available.
-   Cluster status should be **Green** or at least **Yellow**.
-   HEAL must be able to access the cluster endpoint:
    -   `http://<host>:9200`
    -   or `https://<host>:9200`
-   Required ports must be open from HEAL to Elasticsearch.

**Minimum validation:**

```
GET /_cluster/health
GET /_cluster/stats
GET /_nodes/stats
```

These APIs must return a valid JSON response.

### API Credentials and Access Control {#api-credentials-and-access-control}

HEAL requires dedicated credentials to access Elasticsearch APIs.

#### Minimum Required Permissions {#minimum-required-permissions}

The user must have permissions to:

**Cluster Level (Mandatory)**

-   Read cluster health
-   Read cluster stats
-   Read node stats

**Index Level (If index monitoring enabled)**

-   Read index metadata
-   Read index stats

---

**See also:** [Elasticsearch (what HEAL monitors)](supported-technologies-elasticsearch.md) · [Setup &amp; configuration guide](supporting-elasticsearch-component.md)
