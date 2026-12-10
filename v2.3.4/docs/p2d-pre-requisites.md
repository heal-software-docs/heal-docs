---
title: "Podman-to-Docker Migration Prerequisites"
description: "Checks to complete before migrating HEAL from Podman to Docker."
reading_time: 1
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:23.399Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "b3312d4b-b25a-43c4-8280-431ea61f8b07"
---

Ensure the following points are met:

**1.** HEAL is installed with a podman.

**2.** The below config files exist,

**a.** **generalConf.py**

**b.** **extendedConf.py**

**3.** The **nomad** and **consul** have to be up and running.

**4.** Stop all the services by executing the below command:

```bash
stopServices.sh
```

**5.** Follow the below steps to remove the image version from the registry and keep only the image version present in the nomad file for all the modules,

**a.** The below command will list out all the modules present,

```bash
curl -k -X GET https://<HOST_ENTRY>:<registry_listen_port>/v2/_catalog
```

**b.** The below command will provide the list of image versions available in the registry for the specific module,

```bash
curl -k -X GET https://<HOST_ENTRY>:<registry_listen_port>/v2/<module_name>/tags/list
```

**c.** Remove all the older images, if available in the podman registry,

```bash
bash clearRegistry.sh  <HOST_ENTRY>:<registry_listen_port> <module_name> "<module version>"
```

**For Example:**

```bash
bash clearRegistry.sh <HOST_ENTRY>:<registry_listen_port> heal-controlcenter "1.4.0"
```

**6.** Navigate to the below directory,

```plaintext
<a1home>/conf/.Inter_Conf
```

**7.** Verify if the last entry ends with a comma in the below file:

```bash
docker_host_entry.txt
```

**8.** Stop the podman registry running on the primary node, by below steps:

**a.** List all the podman containers running, by executing the below command,

```bash
podman ps
```

**b.** Execute the below command to stop podman,

```bash
podman stop <container-id of podman registry>
```

**9.** The below file should be available on your system before proceeding with the migration process.

```plaintext
Migrate_Docker.tar.gz
```
