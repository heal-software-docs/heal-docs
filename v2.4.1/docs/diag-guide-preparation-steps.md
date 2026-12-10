---
title: "Preparation Steps"
description: "Extract the Diagnostic build and verify required services before running the script."
reading_time: 1
updated: "Sep 9, 2026"
updated_iso: "2026-09-09T16:35:39.373Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "6fa8bf4b-20be-4d29-9edd-1de08092f0f1"
---

## Preparation Steps {#preparation-steps}

**1.** Extract the Diagnostic Build.

Untar the build file **HealDiagnostic\_1.0.10.tar.gz**.

```
tar -xvf HealDiagnostic_1.0.10.tar.gz
```

This will create a directory named **HealDiagnostic** containing the following:

-   Conf
-   Input
-   Diagnostic\_Script.sh
-   Wrapper.sh
-   logs
-   nohup.out
-   README

**2.** Make sure all essential services are running on every box in your system. These services are needed to obtain data: Consul, Docker, and Nomad. If any other services are inactive, you will not receive the relevant data.
