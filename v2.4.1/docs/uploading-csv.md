---
title: "Uploading CSV"
description: "Bulk-create services, applications, and connections by uploading a CSV."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:26.366Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "1cebff22-6d84-42d5-ae2f-5fbf5d9c53c5"
---

**Classic Control Center**

## Uploading CSV {#uploading-csv}

**1.** Log in to the Control Center.

**2.** Select **Setup** menu.

**3.** Navigate to **Setup -&gt; Topology**. Following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p017-01.png" alt="Configuration screenshot"></figure>

**4.** Create a CSV file. Add content to it.

Sample Content:

```bash
services, application, connections
servicedemo12, applicationdemo11,
servicedemo11, applicationdemo11, servicedemo12
```

First line specifies servicedemo12 service and applicationdemo11 application to be created.

Second line specifies connection between servicedemo11 and servicedemo12 services.

**5.** You can create connection on existing services. Say, SampleApp-Web-Service-DR and IIS-Web-Services-DR services exist. If you need connections from either side of the service, add following content in CSV file. Provide service identifiers from Controller table.

```bash
services, application, connections
SampleApp-Web-Service-DR, , IIS-Web-Service-DR
IIS-Web-Service-DR, , SampleApp-Web-Service-DR
```

**6.** Click **Import CSV File**. Following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p018-01.png" alt="Configuration screenshot"></figure>

**7.** Click **Browse**.

**8.** Select CSV file to upload.

Following screen is displayed. You can view the percentage of upload.

<figure style=" text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p018-02.png" alt="Importing file in progress dialog showing 14% progress ring with Cancel button" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**9.** You can view in HEAL UI or in the database for the connections between the services.
