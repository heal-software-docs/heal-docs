---
title: "August 2026 Release Notes"
description: "HEAL module releases for August 2026."
reading_time: 1
updated: "Oct 1, 2026"
updated_iso: "2026-10-01T14:32:51.482Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "03333d48-583c-46dc-b736-33be53f94053"
---

HEAL delivered one module release in August 2026. This page describes the release — what changed, the issues addressed, and the supported HEAL versions.

### Keycloak v26.5.3 &amp; HEAL API Service v1.0.9 {#keycloak-v26-5-3-heal-api-service-v1-0-9}

Three security observations have been remediated in this release. A weak encoding-based scheme (Base64), combined with an insufficient key length, was used where encryption was expected; differences in case sensitivity were not accounted for when the properties of a resource were accessed; and a vulnerability assessment of the LLM chat bot raised further observations. All three are addressed through updated **Keycloak** and **HEAL API Service** builds.

| Attribute | Details |
| --- | --- |
| Released | 28 August 2026 |
| Module(s) | `keycloak` v26.5.3, `heal-api-service` v1.0.9 |
| Supported HEAL version | HEAL 2.3.4\_Upgrade and above |
| Known issues | None reported |

#### Resolved Issues {#resolved-issues}

-   **Weak encryption and insufficient key length** — the application used Base64, an encoding scheme rather than an encryption algorithm, together with an insufficient key length for encryption and decryption. This raised the possibility that the encryption scheme could be broken. The implementation has been remediated in this release.
-   **Improper handling of case sensitivity (CWE-178)** — differences in case were not properly accounted for when accessing or determining the properties of a resource, which could lead to inconsistent results. This has been remediated in this release.
-   **LLM chat bot security observations** — the observations raised against the LLM chat bot during the assessment have been addressed in this release.

To deploy this release, follow [Deploying a Patch for HEAL Module](deploying-a-patch-for-heal-module.md) for each module. In addition, add the following entries under the `template` section of the Keycloak Nomad job file:

```bash
USER_ID="{{ key "service/users/userid" }}"
GROUP_ID="{{ key "service/users/groupid" }}"
```

No Consul key changes and no database changes are required for this release.
