---
title: ".NET Intrusive Monitoring Agent Guide"
description: "Instrument IIS-hosted .NET apps at runtime with the OpenTelemetry tracing agent."
reading_time: 7
updated: "Sep 30, 2026"
updated_iso: "2026-09-30T17:13:34.253Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Mahalya R","initials":"MR"}]
heal_id: "87639550-68ce-430c-8892-ad3e70ccd1a9"
---

## Introduction {#introduction}

The .NET tracing agent is an OpenTelemetry agent that instruments .NET applications at runtime, enabling centralised tracing without requiring code change for IIS-hosted applications. It attaches a native profiler to the IIS (Internet Information Services) worker process (w3wp.exe) to collect trace data and send it to an OpenTelemetry Collector (otel-collector) using the OTLP/gRPC protocol. It captures application performance telemetry—such as request traces, dependencies, and service metrics—without requiring code changes or SDKs.

Each instrumented server communicates with the OTel collector to provide visibility into request latency, error rates, and the overall health of the .NET applications.

## Architecture {#architecture}

<figure style="margin:16px 0;text-align:center"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ainim_621b0f9b.png" alt=".NET Intrusive Monitoring Agent architecture" style="max-width:100%;height:auto;border:1px solid #ddd;margin:10px 0"><figcaption style="font-size:0.9em;margin-top:4px">.NET Intrusive Monitoring Agent architecture</figcaption></figure>

## Prerequisites {#prerequisites}

Ensure the following prerequisites are met:

> **Note:** Supported OS – Windows server only.

-   Windows Server 2016 or later (recommended: 2019, 2022, or 2025).
-   IIS v10.0.
-   .NET v5, v6, v7, or v8.
-   PowerShell v5.1.
-   Admin privileges (for installation, configuration, and uninstallation).
-   HEAL (OTel Collector) IP &amp; Port.

## Installation of the .NET Tracing Agent {#installation-of-the-net-tracing-agent}

Follow the steps below to install the **.NET tracing agent:**

> **Note:**  
> \* Ensure the user has the admin privileges.  
> \* Avoid the C: drive and install the .NET agent in any other drive.

1.  Place the latest .NET agent build in the specific folder.
    
    **For example:**
    
    <figure style="margin:16px 0;text-align:center"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ainim_57a045ab.png" alt="Latest .NET agent build placed in the folder" style="max-width:100%;height:auto;border:1px solid rgb(221, 221, 221);margin:10px 0px"><figcaption style="font-size:0.9em;margin-top:4px">.NET agent build folder</figcaption></figure>
    

  

1.  In Windows PowerShell, navigate to the directory where the .NET agent build is present.
    
    ```
    cd <path>\healagent directory
    ```
    
    **For example:**
    
    <figure class="fd-image-figure my-4"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_mq6mf7le_088zwkoes.png" alt=""><figcaption class="fd-image-caption">2a.png</figcaption></figure>
    
    <figure style="margin:16px 0;text-align:center"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ainim_9b5f0c96.png" alt="Navigating to the healagent directory in PowerShell" style="max-width:100%;height:50px;border:1px solid rgb(221, 221, 221);margin:10px 0px;width:auto" height="50"></figure>
    
    **Expected output:**
    
    <figure style="margin:16px 0;text-align:center"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ainim_0879d8f3.png" alt="Expected output of the cd command" style="max-width:100%;height:auto;border:1px solid rgb(221, 221, 221);margin:10px 0px;width:176px" width="176"></figure>
    
2.  Ensure the build files are present in the directory:
    
    ```
    ls
    ```
    
    **For example:**
    
    <figure style="margin:16px 0;text-align:center"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ainim_c1ee1f42.png" alt="Listing the build files with ls" style="max-width:100%;height:auto;border:1px solid #ddd;margin:10px 0"></figure>
    
3.  Execute the command below to install the .NET tracing agent:
    
    ```
    .\install.sh
    ```
    
    **For example:**
    
    <figure style="margin:16px 0;text-align:center"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ainim_f1715bd3.png" alt="Running .\install.sh" style="max-width:100%;height:auto;border:1px solid #ddd;margin:10px 0"></figure>
    
    **Expected output:**
    
    \* **Processing**:
    
    <figure style="margin:16px 0;text-align:center"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ainim_edce1005.png" alt="Installation processing output" style="max-width:100%;height:auto;border:1px solid #ddd;margin:10px 0"></figure>
    
    \* **End message:**
    
    <figure style="margin:16px 0;text-align:center"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ainim_8e250071.png" alt="Installation end message" style="max-width:100%;height:auto;border:1px solid #ddd;margin:10px 0"></figure>
    

## Configuration of the .NET Tracing Agent {#configuration-of-the-net-tracing-agent}

Follow the steps to configure the agent:

> **Note:** Ensure the user has the admin privileges.

1\. The .NET tracing agent uses system-level environment variables, so IIS worker processes automatically load the profiler.

**For example:** Set the environment variables in Windows as follows:

```
OTEL_TRACES_EXPORTER=otlp
OTEL_EXPORTER_OTLP_ENDPOINT=http://192.0.2.70:4317
OTEL_EXPORTER_OTLP_PROTOCOL=grpc
OTEL_SERVICE_NAME=WebTestApp
AGENT_UID=1
INSTANCE_UID=2
Optional logging vars:
OTEL_LOG_LEVEL=info|debug
OTEL_DOTNET_AUTO_LOG_DIRECTORY=C:\Logs\OpenTelemetry
```

Variable values:

-   OTEL\_EXPORTER\_OTLP\_ENDPOINT: Replace with your collector.
-   OTEL\_EXPORTER\_OTLP\_PROTOCOL: grpc or http/protobuf, depending on your collector.
-   OTEL\_SERVICE\_NAME: Service name visible in traces.
-   OTEL\_LOG\_LEVEL: info/debug (use debug for troubleshooting).

2\. After setting variables, restart IIS or the affected application pools to apply changes.

> **Warning:** **Notify the application team to perform the restart once the downtime is approved.**

**For example:**

<figure style="font-size:1.0625rem;letter-spacing:-0.01em;margin:16px 0px;text-align:center"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ainim_5e02a831.png" alt="Restarting IIS / application pools" style="border-width:1px;border-image:initial;margin:10px 0px"></figure>

**Expected output:**

<figure style="font-size:1.0625rem;letter-spacing:-0.01em;margin:16px 0px;text-align:center"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ainim_ab74198e.png" alt="Expected output after restart" style="border-width:1px;border-image:initial;margin:10px 0px"></figure>

## Deployment Validation {#deployment-validation}

Follow the steps below to validate the deployment:

1\. Verify whether the agent is installed correctly or not:

```
Test-Path "C:\Program Files\OpenTelemetry .NET AutoInstrumentation"
```

**Expected output:**

<figure style="font-size:1.0625rem;letter-spacing:-0.01em;margin:16px 0px;text-align:center"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ainim_6067dc64.png" alt="Test-Path expected output" style="border-width:1px;border-image:initial;margin:10px 0px"></figure>

The output should be **True**.

2\. **Generate traffic**: Access the application and confirm that log data is sent.

**For example**: http://IP:Port.

3**. Validate data**:

-   Confirm that traces appear in Jaeger or your selected backend.
    
    **For example:** Jaeger data
    
    <figure style="margin:16px 0;text-align:center"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ainim_514d5aa4.png" alt="Jaeger data" style="border-width:1px;border-image:initial;margin:10px 0px"><figcaption style="font-size:0.9em;margin-top:4px">Jaeger data</figcaption></figure>
    
-   Review logs in the following path:
    
    **For example:**
    
    ```
    C:\Logs\OpenTelemetry
    ```
    
    **Expected output:**
    
    **OTel data**
    
    <figure style="margin:16px 0;text-align:center"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ainim_75125e5d.png" alt="OTel data" style="border-width:1px;border-image:initial;margin:10px 0px"><figcaption style="font-size:0.9em;margin-top:4px">OTel data</figcaption></figure>
    

## .NET v8 OOB Support {#net-v8-oob-support}

This section provides the details to support the .NET v8 module via the HEAL Component agent.

### Pre-requisites {#pre-requisites}

Ensure the following requirement is met on the target system:

1\. The **dotnet-counters** tool must be installed on the target Windows machine before deployment begins.  

### DB Changes {#db-changes}

Follow the steps below to perform the DB changes:

1\. On the primary server, navigate to the migration directory as follows:

```
/<a1home_path>/Appsone_Service/migrate-db/appsone
```

a. Copy the SQLs in this migration directory:

```
20260324132032-add-dotnet-8-version.down.sql
20260324132032-add-dotnet-8-version.up.sql
```

2\. Navigate to the migrate-db folder and execute the following migration command:

```
env 'MIGRATION-DIR=./appsone' SUBNAME=//<mysql_IP>:3307/appsone username=dbadmin password='<password>' java -
jar migrate-db-0.1.1.jar --migrate
```

> **Note:** Verify that the migration completes without errors before proceeding to next Step.

3\. Once the migration is successful, create a new component instance in the HEAL Control Center specifying the **.NET version 8**.

i. Log in to HEAL Control Center.

<figure style="font-size:1.0625rem;letter-spacing:-0.01em;margin:16px 0px;text-align:center"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ainim_5036dd25.png" alt="CC Login page" style="text-align:center;font-size:1.0625rem;letter-spacing:-0.01em;border-width:1px;border-image:initial;margin:10px 0px"><figcaption style="text-align:center;letter-spacing:-0.01em;font-size:0.9em;margin-top:4px">CC Login page</figcaption></figure>

ii. Navigate as follows:

Select the required **Account (1) &gt; Setup (2) &gt; Topology (3) &gt; SDM (4).**

<figure style="font-size:1.0625rem;letter-spacing:-0.01em;margin:16px 0px;text-align:center"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ainim_777d41d4.png" alt="CC — Account &gt; Setup &gt; Topology &gt; SDM" style="border-width:1px;border-image:initial;margin:10px 0px"><figcaption style="font-size:0.9em;margin-top:4px">CC main page</figcaption></figure>

iii. In the SDM page, click on **Component Instances (5) &gt; Add (6)**.

<figure style="margin:16px 0;text-align:center"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ainim_4d948535.png" alt="Component Type and Component Version fields" style="border-width:1px;border-image:initial;margin:10px 0px"><figcaption style="font-size:0.9em;margin-top:4px">Component Type and Component Version fields</figcaption></figure>

iv. While creating the component\_instance, pass the following mandatory attributes:

a. Component Type: DOTNET APPLICATION.  
b. Component Version: 8.x.

<figure style="margin:16px 0;text-align:center"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ainim_ec477f5c.png" alt="Process Name field" style="border-width:1px;border-image:initial;margin:10px 0px"><figcaption style="font-size:0.9em;margin-top:4px">Process Name field</figcaption></figure>

c. Process Name: Name of the application process running under .NET 8.

<figure style="font-size:1.0625rem;letter-spacing:-0.01em;margin:16px 0px;text-align:center"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ainim_21fa538e.png" alt="Dotnet Counter Path in Control Center" style="border-width:1px;border-image:initial;margin:10px 0px"><figcaption style="font-size:0.9em;margin-top:4px">Dotnet Counter Path in Control Center</figcaption></figure>

d. **Dotnet Counter Path:** The full absolute path to the dotnet-counters executable.

To obtain the **dotnet-counters path**, log in to the Windows command prompt and execute the following command.

```
where dotnet-counters
```

**Expected output:**

```
C:\Users\abc\.dotnet\tools\dotnet-counters.exe
```

**For example:**

<figure style="margin:16px 0px;font-size:1.0625rem;letter-spacing:-0.01em;text-align:center"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ainim_94d269b0.png" alt="where dotnet-counters expected output" style="border-width:1px;border-image:initial;margin:10px 0px;outline:rgb(20, 184, 166) solid 2px;outline-offset:2px"><figcaption style="font-size:0.9em;margin-top:4px">where dotnet-counters expected output</figcaption></figure>

Copy the complete path and add it to the DotNet Counter Path in Control Center.

e. Click **Save**.  
4\. Deploy and configure ComponentAgent in the target Windows machine.  
5\. Unzip the “**ca\_dotnet\_scripts.zip**” file.  
6\. Navigate to the component-agent producers folder.  
7\. Copy all the scripts and replace them with the existing scripts.  
8\. Start the agent for data collection.  

### HEAL UI {#heal-ui}

To view the .NET v8 KPI details in HEAL UI, navigate as below:

i. Log in to the HEAL UI.  

<figure style="font-size:1.0625rem;letter-spacing:-0.01em;margin:16px 0px;text-align:center"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ainim_35bbfced.png" alt="HEAL UI Login page" style="border-width:1px;border-image:initial;margin:10px 0px"><figcaption style="font-size:0.9em;margin-top:4px">HEAL UI Login page</figcaption></figure>

ii. Select the required **Account (1) &gt; Services (2) &gt; Applications (3) &gt; Click on DotNetCounter8 (4)**.

<figure style="font-size:1.0625rem;letter-spacing:-0.01em;margin:16px 0px;text-align:center"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ainim_1318b88e.png" alt="HEAL UI — Services &gt; Applications &gt; DotNetCounter8" style="border-width:1px;border-image:initial;margin:10px 0px"><figcaption style="font-size:0.9em;margin-top:4px">Heal UI Dashboard</figcaption></figure>

(5) Click on **dotnet\_counter\_srv** as below:

<figure style="font-size:1.0625rem;letter-spacing:-0.01em;margin:16px 0px;text-align:center"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ainim_e85c3142.png" alt="Service Details — Behaviour – Component section" style="border-width:1px;border-image:initial;margin:10px 0px"><figcaption style="font-size:0.9em;margin-top:4px">Service Details — Behaviour – Component section</figcaption></figure>

iii. In the service details page, the .NET categories are displayed under the Behaviour – Component section.

<figure style="font-size:1.0625rem;letter-spacing:-0.01em;margin:16px 0px;text-align:center"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ainim_6704ea23.png" alt="Categories list" style="border-width:1px;border-image:initial;margin:10px 0px"><figcaption style="font-size:0.9em;margin-top:4px">Categories list</figcaption></figure>

iv. Click on the required category to view the respective KPIs as below:

a. **Category**: NETCLRExceptions

<figure style="font-size:1.0625rem;letter-spacing:-0.01em;margin:16px 0px;text-align:center"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ainim_c761ba01.png" alt="NETCLRExceptions category" style="border-width:1px;border-image:initial;margin:10px 0px"></figure>

| KPI Name | Description |
| --- | --- |
| Exceptions Thrown | This counter displays the total number of exceptions thrown since the start of the application |
| Exceptions Thrown Per Sec | This counter displays the number of exceptions thrown per second. These include both .NET exceptions and unmanaged exceptions that get converted into .NET exceptions |

b. Category: NETCLRJit

![NETCLRExceptions KPIs](https://docs.healsoftware.ai/v2.3.4/assets/media/id_ainim_57d957d8.png)

  

| KPI Name | Description |
| --- | --- |
| IL Bytes Jitted Per Sec | Displays the number of Microsoft intermediate language (MSIL) bytes that are just-in-time (JIT) compiled per second. |
| IL Bytes Jitted | Displays the total number of Microsoft intermediate language (MSIL) bytes compiled by the just-in-time (JIT) compiler since the application started. |
| Methods Jitted | Displays the total number of methods just-in-time (JIT) compiled since the application started. |
| Percent Time in JIT | Displays the percentage of elapsed time spent in just-in-time (JIT) compilation since the last just-in-time (JIT) compilation phase. |
| Time spent in JIT | Total time spent by the Just-In-Time compiler converting IL code to native machine code. |

c. **Category**: NETCLRLoading

![NETCLRLocksAndThread category](https://docs.healsoftware.ai/v2.3.4/assets/media/id_ainim_295a91e7.png)

| KPI Name | Description |
| --- | --- |
| Assemblies | Displays the current number of assemblies loaded across all application domains in the currently running application. |

d. **Category**: NETCLRLocksAndThread

<figure style="font-size:1.0625rem;letter-spacing:-0.01em;margin:16px 0px;text-align:center"><figcaption style="font-size:0.9em;margin-top:4px"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ainim_d11a3654.png" alt="NETCLRLocksAndThread KPIs" style="font-size:1.0625rem;letter-spacing:-0.01em;border-width:1px;border-image:initial;margin:10px 0px"></figcaption></figure>

| KPI Name | Description |
| --- | --- |
| Contentions Per Sec | The rate at which threads in the runtime attempt to acquire a managed lock unsuccessfully |
| Current Queue Length | This counter displays the total number of threads currently waiting to acquire some managed lock in the application |
| Queue Length Per Sec | This counter displays the number of threads per second waiting to acquire some lock in the application |
| ThreadPool Completed Work Item | Total number of work items that have been processed and completed by the .NET thread pool since the application started. |
| ThreadPool Queue Length | Number of work items currently waiting in the thread pool queue to be processed. |
| ThreadPool Thread | Total number of threads currently active and managed by the .NET thread pool. |
| Total Contentions | This counter displays the total number of times threads in the CLR have attempted to acquire a managed lock unsuccessfully |

e. **Category**: NETCLRMemory

<figure style="font-size:1.0625rem;letter-spacing:-0.01em;margin:16px 0px;text-align:center"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ainim_6216356f.png" alt="NETCLRMemory KPIs" style="border-width:1px;border-image:initial;margin:10px 0px"></figure>

| KPI Name | Description |
| --- | --- |
| Allocated Bytes Per Sec | This counter displays the rate of bytes per second allocated on the GC heap. |
| Bytes in All Heap | Displays the sum of the Gen 1 Heap Size, Gen 2 Heap Size, and Large Object Heap Size counters. |
| Gen0 GC (Byte) | This counter displays the number of times the generation 0 objects are garbage collected since the start of the application |
| Gen0 Heap Size | This counter displays the maximum bytes that can be allocated in generation 0 (Gen 0) |
| Gen1 Collections | This counter displays the number of times the generation 1 objects are garbage collected since the start of the application |
| Gen1 Heap Size | Displays the current number of bytes in generation 1. |
| Gen2 Collections | This counter displays the number of times the generation 2 objects are garbage collected since the start of the application |
| Gen2 Heap Size | Displays the current number of bytes in generation 2. |
| Large Object Heap Size | This counter displays the current size of the Large Object Heap in bytes |
| Percent Time in GC | Displays the percentage of elapsed time that was spent performing a garbage collection since the last garbage collection cycle. |
| Time paused by GC | The total time the application’s execution was paused due to garbage collection. |
| Total Committed Bytes | This counter displays the amount of virtual memory currently committed by the Garbage Collector |
| Working Set | Amount of physical memory currently used by the application process. |

![Network category](https://docs.healsoftware.ai/v2.3.4/assets/media/id_ainim_46f03dd9.png)

6\. **Category**: Network

<figure style="margin:16px 0;text-align:center"><figcaption style="font-size:0.9em;margin-top:4px"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ainim_71af0a7d.png" alt="Network KPIs" style="font-size:1.0625rem;letter-spacing:-0.01em;border-width:1px;border-image:initial;margin:10px 0px"></figcaption></figure>

| KPI Name | Description |
| --- | --- |
| Bytes Received | The cumulative total number of bytes received by all Socket objects within the AppDomain since the process started. |
| Bytes Sent | The cumulative number of bytes sent by all Socket objects within the AppDomain since the process started |
| Connections Established | The cumulative total number of Socket objects for stream sockets that were ever connected within the AppDomain since the process started |

## Troubleshooting {#troubleshooting}

If telemetry is not visible:

-   Verify that profiler DLLs exist in the installation directory.
-   Confirm that environment variables are set at the machine scope.
-   Ensure that Register-OpenTelemetry for IIS was executed after setting variables.
-   Restart IIS or the affected application pools.
-   Check for other profilers (only one CLR profiler is allowed).
-   Validate connectivity to the otel-collector by executing the below command:
    
    ```
    Test-NetConnection -ComputerName 192.xyz.xy.xyz -Port 4317
    ```
    
    <figure style="margin:16px 0;text-align:center"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ainim_a44b1d5c.png" alt="Test-NetConnection output" style="max-width:100%;height:auto;border:1px solid #ddd;margin:10px 0"></figure>
    
    The **TcpTestSucceeded** value should be **True**.
    

## Uninstallation of the .NET Tracing Agent {#uninstallation-of-the-net-tracing-agent}

Follow the steps below to uninstall the **.NET tracing agent**:

> **Note:** Ensure the user has the admin privileges.

1\. Navigate to the directory where the **.NET agent folder** is present.

```
cd <path>\healagent directory
```

**For example:**

![Expected output of the cd command](https://docs.healsoftware.ai/v2.3.4/assets/media/id_ainim_0879d8f3.png)

**Expected output:**

![Navigating to the healagent directory in PowerShell](https://docs.healsoftware.ai/v2.3.4/assets/media/id_ainim_9b5f0c96.png)

2\. Execute the command below to uninstall the .NET tracing agent:

```
.\uninstall.sh
```

![Confirm uninstallation by entering Y](https://docs.healsoftware.ai/v2.3.4/assets/media/id_ainim_dd9712d9.png)

a. Confirm by entering Y.

![Uninstallation processing output](https://docs.healsoftware.ai/v2.3.4/assets/media/id_ainim_f6fabd21.png)

b. Processing:

![Uninstallation end message](https://docs.healsoftware.ai/v2.3.4/assets/media/id_ainim_ad383096.png)

c. End message:

<figure style="font-size:1.0625rem;letter-spacing:-0.01em;margin:16px 0px;text-align:center"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/id_ainim_b83e9850.png" alt="Uninstallation completed" style="border-width:1px;border-image:initial;margin:10px 0px;height:auto;width:689px;outline:rgb(20, 184, 166) solid 2px;outline-offset:2px" width="689"><figcaption style="font-size:0.9em;margin-top:4px"><br></figcaption></figure>
