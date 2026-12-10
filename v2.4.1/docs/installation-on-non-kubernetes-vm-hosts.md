---
title: "Installation on Non-Kubernetes (VM) Hosts"
description: "Installation on Non-Kubernetes (VM) Hosts in JIM Agent Installation & Configuration Guide."
reading_time: 4
updated: "Aug 26, 2026"
updated_iso: "2026-08-26T11:10:03.594Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Mahalya R","initials":"MR"}]
heal_id: "08c937c8-3d8d-423e-8052-9568c8e88baa"
---

## Installation on Non-Kubernetes (VM) Hosts {#installation-on-non-kubernetes-vm-hosts}

### Prerequisites {#prerequisites}

-   Agent binary – opentelemetry-javaagent-1.33.6.jar (Java 21).
-   Network – Ensure outbound TCP 4317 from the host to the HEAL OTLP collector.
-   Permissions – Confirm that the service account can read/execute the JAR file and restart the JVM process.
-   The installation of HEAL must be successful.
-   JIM agent must be installed on the target server.

### Configuration {#configuration}

**1.** Configure the agent-cache.properties file located under the JIM agent directory.

Edit the agent-cache.properties file with the required values for each attribute. This file contains multiple sections, each with its own set of attributes:

> **Note:** The values should not contain space or special characters at the start and end of the values.

<div class="heal-table-scroll"><table><thead><tr><th style="width:40%">Attribute</th><th style="width:60%">Value</th></tr></thead><tbody><tr><td colspan="2" style="font-weight:600;text-align:center;width:1017.36px">OpenTelemetry Agent Configuration</td></tr><tr><td style="width:359.944px"><code>otel.traces.exporter</code></td><td style="width:657.417px">The value is based on your data format.<br><b>For example:</b> OTLP.<br></td></tr><tr><td style="width:406.944px"><code>otel.exporter.&lt;data format value&gt;.endpoint</code></td><td style="width:610.417px"><span style="letter-spacing:-0.17px">http://localhost:4317</span><br>Enter the host where the OTEL collector is running, and for the port, enter the Jaeger/OTLP receiver port configured in the OTEL config file.<br>Endpoint values: otel.expoter.otlp.end point or otel.expoter.jaeger.end point.<br>* Ensure the required ports are open at the endpoint.</td></tr><tr><td style="width:406.944px"><code>otel.metrics.exporter</code></td><td style="width:610.417px">* None</td></tr><tr><td style="width:406.944px"><code>otel.resource.attributes</code></td><td style="width:610.417px">service.name=&lt;service-name&gt;,agent.uid=&lt;jim-agent&gt;,instance.uid=&lt;jim-instance&gt;</td></tr></tbody></table></div>

For example:

<div class="heal-table-scroll"><table><thead><tr><th style="width:40%">Attribute</th><th style="width:60%">Value</th></tr></thead><tbody><tr><td colspan="2" style="font-weight:600;text-align:center">OpenTelemetry Agent Configuration</td></tr><tr><td><code>otel.traces.exporter</code></td><td>jaeger</td></tr><tr><td><code>otel.exporter.jaeger.endpoint</code></td><td>http://192.0.2.59:14250</td></tr><tr><td><code>otel.metrics.exporter</code></td><td>None</td></tr><tr><td><code>otel.resource.attributes=service.name</code></td><td>Tomcat_232,agent.uid=JIMAgent_232,instance.uid=Tomcat_comp_Instance</td></tr></tbody></table></div>

**2.** Check for SSL certificates.

Consult with the application or client team to determine if the application uses any SSL certificates.

**3.** Ensure the ingest pipeline is present in OpenSearch; if not, follow the below steps:

Execute the following command to create an ingest pipeline and apply it to indexes in OpenSearch for data visualization in Grafana (ensure the jim\_pipeline.sh has the latest file):

```bash
sh jim_pipeline.sh <opensearch_userid:password> <opensearch_host:port> <data_retention_days_count>
```

**4.** Update the Grafana IP address, port number, and Jaeger data source name in JIM Audit **Dashboard.json, JIM Summary Dashboard.json,** and **JIM Deep Dive.json** files.

```json
"links": [
  {
    "targetBlank": false,
    "title": "Open Trace",
    "url": "http://<Grafana IP>:<Grafana Port>/explore?orgId=1&left=[\"${ from}\",\"now\",
     \"<Jaeger DS>\",{\"query\":\"${ data.fields[\"Trace ID\"]}\"}]"
  }
],
```

**5.** Update the value for the "**script**" attribute in the following block in the JIM Summary Dashboard.json file.

```json
"metrics": [
{
"field": "thread_cpu_time",
"id": "1",
"settings": {
"script": "_value*<x>"
},
"type": "avg"
}
],
```

&lt;x&gt;: Get the value as follows.

a) Login to the target server where the JIM agent is running.

b) Execute the following command.

```bash
ls cpu
```

c) The output of the above command contains the frequency of the CPU in the MHz attribute.

d) **&lt;x&gt; = (1 / (Frequency in MHz \* 1000000))**

**6.** Enable the Jaeger port (default 14250) from the target server to the Jaeger server.

**7.** Enable the OpenSearch port (default 9200) in the firewall in HEAL servers.

**8.** Open the Keycloak port from the target server.

## Thread and Heap Dump Execution {#thread-and-heap-dump-execution}

> **Note:** Before execution of thread and heap dump, follow the above forensic configurations for non-Kubernetes and Kubernetes environment respectively.

This section provides details on querying command arguments and executing forensic actions using the HEAL Control Center API.

It includes SQL queries to retrieve command arguments from the database and corresponding API calls to trigger specific commands on the JIM Agent. These commands enable forensic analysis, such as fetching heap dumps and thread dumps, by passing the necessary parameters.

For thread dumps, below are the command arguments:

-   isLockEnabled
-   isSynchronisedEnabled

For heap dump, below are the command args:

-   isLiveEnabled

For Example: Command Arguments Query

-   ID: 29

**Query**: Retrieve Command Arguments for command\_id=29

```sql
SELECT * FROM command_arguments WHERE command_id=29;
```

Based on your env update, add the command ID to your curl command

**Expected Output:**

<figure style="margin:1.5em 0;text-align:center"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_jim_x5143.png" alt="Expected Output — command_arguments for command_id=29" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"><figcaption style="font-size:0.9em;margin-top:0.5em">Expected Output — command_arguments for command_id=29</figcaption></figure>

\* ID: 30

**Query**: Retrieve Command Arguments for command\_id=30

```sql
SELECT * FROM command_arguments WHERE command_id=30;
```

**Expected Output:**

<figure style="margin:1.5em 0;text-align:center"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_jim_x5144.png" alt="Expected Output — command_arguments for command_id=30" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"><figcaption style="font-size:0.9em;margin-top:0.5em">Expected Output — command_arguments for command_id=30</figcaption></figure>

\* ID: 31

**Query**: Retrieve Command Arguments for command\_id=31

```sql
SELECT * FROM command_arguments WHERE command_id=31;
```

**Expected Output:**

<figure style="margin:1.5em 0;text-align:center"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_jim_x5193.png" alt="Expected Output — command_arguments for command_id=31" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"><figcaption style="font-size:0.9em;margin-top:0.5em">Expected Output — command_arguments for command_id=31</figcaption></figure>

### API Calls for Command Execution {#api-calls-for-command-execution}

**API Call**: Execute Forensic Action for **command\_id=30**

```bash
curl -k --location 'https://192.0.2.62:9998/heal-controlcenter/v2.0/api/accounts/example/forensic-actions/bulk-trigger' \
--header 'Content-Type: application/json' \
--header 'Authorization: <TOKEN>' \
--data '{
   "agentType": "JIMAgent",
   "commandId": 30,
   "serviceIdentifiers": ["Sample_App_Service"],
   "commandIdentifier": "fetch_thread_dump",
   "commandArguments": [
      {
         "key": "isLockEnabled",
         "value": "true",
         "isPlaceHolder": false,
         "defaultValue": "true"
      },
      {
         "key": "isSynchronisedEnabled",
         "value": "true",
         "isPlaceHolder": false,
         "defaultValue": "true"
      }
   ],
   "argumentsMap": null
}'
```

**API Call:** Execute Forensic Action for **command\_id=31**

```bash
curl -k --location 'https://192.0.2.62:9998/heal-controlcenter/v2.0/api/accounts/example/forensic-actions/bulk-trigger' \
--header 'Content-Type: application/json' \
--header 'Authorization: <TOKEN>' \
--data '{
   "agentType": "JIMAgent",
   "commandId": 31,
   "serviceIdentifiers": ["Sample_App_Service"],
   "commandIdentifier": "fetch_heap_dump",
   "commandArguments": [
      {
        "key": "isLiveEnabled",
        "value": "true",
        "isPlaceHolder": false,
        "defaultValue": "true"
      }
   ],
   "argumentsMap": null
}'
```

> **Note:** Replace &lt;TOKEN&gt; with the appropriate authentication token before executing the API calls.
