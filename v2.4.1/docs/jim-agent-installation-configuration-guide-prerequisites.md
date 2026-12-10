---
title: "Prerequisites"
description: "Prerequisites in JIM Agent Installation & Configuration Guide."
reading_time: 8
updated: "Aug 26, 2026"
updated_iso: "2026-08-26T11:10:02.391Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Mahalya R","initials":"MR"}]
heal_id: "5549c996-2a34-4d58-8112-813101b966fa"
---

## Prerequisites {#prerequisites}

Before configuring the JIM agent, ensure the following prerequisites are met:

> **Note:** The following prerequisite steps do not apply to the Kubernetes environment.

**1.** The installation of HEAL must be successful.

**2.** Ensure the port opening is accessible from the target to HEAL or you cannot apply a prerequisite to telnet from the target to HEAL based on your application data type.

**For example:** Jaeger, OTLP, etc.

**3.** Copy the JIM agent files to the target server.

Copy the **jim-agent-&lt;version&gt;.tar.gz** file to the target server and then extract it using the following commands:

```bash
gunzip jim-agent.tar.gz
tar -xvf jim-agent.tar
```

The folder structure after extracting is as follows:

```plaintext
jim-agent/
├ heal-jim-opentelemetry-javaagent-<version>.jar
└ config/
   └agent-cache.properties
```

The Opentelemetry jar contains the basic instrumentation code and additional functionalities, such as verbose mode, classifying transactions, and stack traces.

**4.** Configure the agent-cache.properties file.

Edit the **agent-cache.properties** file with the required values for each attribute. This file contains multiple sections, each with its own set of attributes:

> **Note:** The values should not contain space or special characters at the start and end of the values.

### Agent Cache Properties Configurations {#agent-cache-properties-configurations}

#### JIM v1.2.4 and below {#jim-v1-2-4-and-below}

<div class="heal-table-scroll"><table><thead><tr><th style="width:40%">Attribute</th><th style="width:60%">Value</th></tr></thead><tbody><tr><td colspan="2" style="font-weight:600;text-align:center">OpenTelemetry Agent Configuration</td></tr><tr><td><code>otel.traces.exporter</code></td><td>The value is based on your data format.<br><b>For example:</b> Jaeger, OTLP, or Zipkin.<br>The default value is OTLP.</td></tr><tr><td><code>otel.exporter.&lt;data format value&gt;.endpoint</code></td><td>Enter the host where the OTEL collector is running, and for the port, enter the Jaeger/OTLP receiver port configured in the OTEL config file.<br><b>Endpoint values:</b> otel.expoter.otlp.endpoint or otel.expoter.jaeger.endpoint.<br>* Ensure the required ports are open at the endpoint.</td></tr><tr><td><code>otel.metrics.exporter</code></td><td>* None.<br>* Prometheus (if the metrics required).</td></tr><tr><td colspan="2"><span style="font-weight:bolder;letter-spacing:-0.17px">Notes:</span><ul style="letter-spacing:-0.17px" class="pl-6 list-disc"><li>Do not change the sequence of fields in resource attributes.</li><li>If you wish to add the <b>otel.resource.attributes</b> to the application server, you must comment out this parameter from the <b>agent-cache.properties </b>file.</li></ul></td></tr><tr><td><code>otel.resource.attributes</code></td><td>Enter the identifiers of the service, agent, and instance.<br>* Ensure each JVM installation's agent ID and instance ID are unique.</td></tr><tr><td><code>otel.instrumentation.ht.enable</code></td><td>false<br>(The default value is false, and enable it only when capturing the request and response body of the traces).</td></tr><tr><td colspan="2" style="font-weight:600;text-align:center">HEAL Configuration</td></tr><tr><td><code>slow.transaction.threshold</code></td><td>The default value is 5000 ms. This attribute identifies if a transaction is slow. This is the threshold against which a JIM agent marks a transaction as slow if its response time exceeds it. The minimum value of this attribute should be 1, and the maximum can be any number.</td></tr><tr><td colspan="2" style="font-weight:600;text-align:center">HEAL Forensics</td></tr><tr><td><code>heal.forensics.file.path</code></td><td>&lt;Heal forensic file directory (where thread dump &amp; heap dump file gets created-ensure read &amp; write permission is provided)&gt;</td></tr><tr><td><code>heal.forensics.keystore.file.path</code></td><td>&lt;Heal forensic keystore file directory&gt; (copy the keystore file from HEAL primary node - &lt;installation dir&gt;/Appsone_Service/data/cert - ensure read permission is provided).</td></tr><tr><td><code>heal.forensics.keystore.password</code></td><td>&lt;Heal forensic keystore password&gt;</td></tr><tr><td><code>heal.forensics.truststore.file.path</code></td><td>&lt;Heal forensic trust store file directory&gt; (copy the trust store file from HEAL primary node - &lt;installation dir&gt;/Appsone_Service/data/cert - ensure read permission is provided).</td></tr><tr><td><code>heal.forensics.truststore.password</code></td><td>&lt;Heal forensic truststore password&gt;</td></tr><tr><td><code>heal.forensics.http.connection.timeout.milliseconds</code></td><td>The default value is 90000</td></tr><tr><td><code>heal.forensics.http.connection.socket.timeout.milliseconds</code></td><td>The default value is 90000</td></tr><tr><td><code>heal.forensics.command.api</code></td><td>https://&lt;Haproxy IP:port&gt;/agent-command</td></tr><tr><td><code>heal.forensics.result.api</code></td><td>https://&lt; Haproxy IP:port&gt;/agent-forensics</td></tr><tr><td><code>heal.forensics.enable</code></td><td>True (False – to disable the feature)</td></tr><tr><td><code>heal.forensics.scheduler.interval.seconds</code></td><td>10</td></tr><tr><td colspan="2"><span style="letter-spacing:-0.17px">Provide multiple protocol names separated by commas.</span></td></tr><tr><td><code>heal.forensics.ssl.supported.protocols</code></td><td>TLSv1.2</td></tr><tr><td><code>heal.forensics.command.api.instance.id.header.name</code></td><td>Instance-ID</td></tr><tr><td><code>heal.forensics.command.api.agent.id.header.name</code></td><td>Agent-ID</td></tr><tr><td colspan="2">Provide application server names (for example: Tomcat, JBoss, WebSphere, or WebLogic).</td></tr><tr><td><code>heal.forensics.application.server.name</code></td><td>&lt;application server&gt;</td></tr><tr><td><code>heal.forensics.buffer.size.kbs</code></td><td>16</td></tr><tr><td colspan="2" style="font-weight:600;text-align:center">JIM Logging</td></tr><tr><td><code>jim.log.file.path</code></td><td>Specify the path to where the JIM logs will be stored.<br>The log files, which will be stored on this path, have a file name of instance.uid provided in the agent-cache.properties file. Ensure the "logs" folder is created before starting.</td></tr><tr><td><code>jim.log.pattern</code></td><td>This parameter contains the log pattern that will be used in JIM logs.<br>The date format can be modified according to the need. =&gt; DO NOT CHANGE THE PROVIDED VALUE.</td></tr><tr><td><code>jim.log.file.max.size</code></td><td>This keeps the maximum size of each log file. If the size of the current log file exceeds this number, a new log file will be rolled out.<br>If this property is used, Logback will roll out new log files when either the size threshold is reached or a new day has begun.</td></tr><tr><td><code>jim.log.file.total.size.cap</code></td><td>Specify the total size cap of JIM logs. If this property is used, Logback will delete the oldest log files to keep the total size from exceeding the specified value.</td></tr><tr><td><code>jim.log.level</code></td><td>Mention the log level for the JIM logs. The available levels are ERROR, WARN, INFO, DEBUG, and TRACE. Log levels can be changed at runtime without restarting the application.<br>The agent-cache file is read every 5 minutes.</td></tr></tbody></table></div>

**For example:**

<div class="heal-table-scroll"><table><thead><tr><th style="width:40%">Attribute</th><th style="width:60%">Value</th></tr></thead><tbody><tr><td colspan="2" style="font-weight:600;text-align:center">OpenTelemetry Agent Configuration</td></tr><tr><td><code>otel.traces.exporter</code></td><td>jaeger</td></tr><tr><td><code>otel.exporter.jaeger.endpoint</code></td><td>http://192.0.2.59:14250</td></tr><tr><td><code>otel.metrics.exporter</code></td><td>None</td></tr><tr><td><code>otel.resource.attributes=service.name</code></td><td>Tomcat_232,agent.uid=JIMAgent_232,instance.uid=Tomcat_comp_Instance</td></tr><tr><td colspan="2" style="font-weight:600;text-align:center">HEAL Configuration</td></tr><tr><td><code>slow.transaction.threshold</code></td><td>5000</td></tr><tr><td colspan="2" style="font-weight:600;text-align:center">HEAL Forensics (for non-Kubernetes environment)</td></tr><tr><td><code>heal.forensics.file.path</code></td><td>/opt/JIM/jim-agent/Thread</td></tr><tr><td><code>heal.forensics.keystore.file.path</code></td><td>/opt/JIM/jim-agent/Thread/appnomic-keystore.jks</td></tr><tr><td><code>heal.forensics.keystore.password</code></td><td>&lt;password&gt;</td></tr><tr><td><code>heal.forensics.truststore.file.path</code></td><td>/opt/JIM/jim-agent/Thread/appnomic-truststore.jks</td></tr><tr><td><code>heal.forensics.truststore.password</code></td><td>&lt;password&gt;</td></tr><tr><td><code>heal.forensics.http.connection.timeout.milliseconds</code></td><td>900000</td></tr><tr><td><code>heal.forensics.http.connection.socket.timeout.milliseconds</code></td><td>900000</td></tr><tr><td><code>heal.forensics.command.api</code></td><td>https://192.0.2.60:9998/agent-command</td></tr><tr><td><code>heal.forensics.result.api</code></td><td>https://192.0.2.60:9998/agent-forensics</td></tr><tr><td><code>heal.forensics.enable</code></td><td>true</td></tr><tr><td><code>heal.forensics.scheduler.interval.seconds</code></td><td>10</td></tr><tr><td colspan="2"><span style="letter-spacing:-0.17px">Provide multiple protocol names separated by commas.</span></td></tr><tr><td><code>heal.forensics.ssl.supported.protocols</code></td><td>TLSv1.2</td></tr><tr><td><code>heal.forensics.command.api.instance.id.header.name</code></td><td>Instance-ID</td></tr><tr><td><code>heal.forensics.command.api.agent.id.header.name</code></td><td>Agent-ID</td></tr><tr><td colspan="2"><span style="letter-spacing:-0.17px">Provide application server names (for example: Tomcat, JBoss, WebSphere, or WebLogic).</span></td></tr><tr><td><code>heal.forensics.application.server.name</code></td><td>websphere</td></tr><tr><td><code>heal.forensics.buffer.size.kbs</code></td><td>16</td></tr><tr><td colspan="2" style="font-weight:600;text-align:center">JIM Logging</td></tr><tr><td><code>jim.log.file.path</code></td><td>/opt/JIM/jim-agent/logs</td></tr><tr><td><code>jim.log.pattern</code></td><td>[%-12date{dd-MM-YYYY ss:mm:HH}] [%logger{35}] [%level] - %msg%n</td></tr><tr><td><code>jim.log.file.max.size</code></td><td>1MB</td></tr><tr><td><code>jim.log.file.total.size.cap</code></td><td>5MB</td></tr><tr><td><code>jim.log.level</code></td><td>INFO, TRACE &amp; DEBUG (provide one of these values)</td></tr></tbody></table></div>

#### JIM v1.3.0 &amp; above {#jim-v1-3-0-above}

<div class="heal-table-scroll"><table><thead><tr><th style="width:40%">Attribute</th><th style="width:60%">Value</th></tr></thead><tbody><tr><td colspan="2" style="font-weight:600;text-align:center">OpenTelemetry Agent Configuration</td></tr><tr><td><code>otel.traces.exporter</code></td><td>The value is based on your data format.<br><b>For example:</b> OTLP. The default value is OTLP.</td></tr><tr><td><code>otel.exporter.otlp.endpoint</code></td><td><b>Endpoint values:</b> otel.expoter.otlp.end point<br>* Ensure the required ports are open at the endpoint.</td></tr><tr><td><code>otel.metrics.exporter</code></td><td>* None.<br></td></tr><tr><td colspan="2"><span style="font-weight:bolder;letter-spacing:-0.17px">Notes:</span><ul style="letter-spacing:-0.17px" class="pl-6 list-disc"><li>Do not change the sequence of fields in resource attributes.</li><li>If you wish to add the otel.resource.attributes to the application server, you must comment out this parameter from the agent-cache.properties file.</li></ul></td></tr><tr><td><code>otel.resource.attributes</code></td><td>Enter the identifiers of the service, agent, and instance.<br>* Ensure each JVM installation's agent ID and instance ID are unique.</td></tr><tr><td><code>otel.logs.exporter</code></td><td>none</td></tr><tr><td><code>otel.java.disabled.resource.providers</code></td><td>io.opentelemetry.instrumentation.resources.HostResourceProvider,<br>io.opentelemetry.instrumentation.resources.OsResourceProvider,<br>io.opentelemetry.instrumentation.resources.ProcessRuntimeResourceProvider,<br>io.opentelemetry.instrumentation.resources.AwsResourceProvider</td></tr><tr><td><code>otel.experimental.resource.disabled.keys</code></td><td>telemetry.auto.version, telemetry.sdk.language, telemetry.sdk.name, telemetry.sdk.version</td></tr><tr><td colspan="2" style="font-weight:600;text-align:center">HEAL Forensics</td></tr><tr><td><code>heal.forensics.file.path</code></td><td>&lt;Heal forensic file directory (where thread dump &amp; heap dump file gets created-ensure read &amp; write permission is provided)&gt;</td></tr><tr><td><code>heal.forensics.keystore.file.path</code></td><td>&lt;Heal forensic keystore file directory&gt; (copy the keystore file from HEAL primary node - &lt;installation dir&gt;/Appsone_Service/data/cert – ensure read permission is provided).</td></tr><tr><td><code>heal.forensics.keystore.password</code></td><td>&lt;Heal forensic keystore password&gt;</td></tr><tr><td><code>heal.forensics.truststore.file.path</code></td><td>&lt;Heal forensic trust store file directory&gt; (copy the trust store file from HEAL primary node - &lt;installation dir&gt;/Appsone_Service/data/cert - ensure read permission is provided).</td></tr><tr><td><code>heal.forensics.truststore.password</code></td><td>&lt;Heal forensic truststore password&gt;</td></tr><tr><td><code>heal.forensics.http.connection.timeout.milliseconds</code></td><td>The default value is 90000</td></tr><tr><td><code>heal.forensics.http.connection.socket.timeout.milliseconds</code></td><td>The default value is 90000</td></tr><tr><td><code>heal.forensics.command.api</code></td><td>https://&lt;Haproxy IP:port&gt;/agent-command</td></tr><tr><td><code>heal.forensics.result.api</code></td><td>https://&lt; Haproxy IP:port&gt;/agent-forensics</td></tr><tr><td><code>heal.forensics.enable</code></td><td>True (False – to disable the feature)</td></tr><tr><td><code>heal.forensics.scheduler.interval.seconds</code></td><td>10</td></tr><tr><td><code>heal.forensics.ssl.supported.protocols</code></td><td>TLSv1.2 (Provide multiple protocol names separated by commas.)</td></tr><tr><td><code>heal.forensics.command.api.instance.id.header.name</code></td><td>Instance-ID</td></tr><tr><td><code>heal.forensics.command.api.agent.id.header.name</code></td><td>Agent-ID</td></tr><tr><td><code>heal.forensics.application.server.name</code></td><td>&lt;application server&gt; [Provide application server names (for example: tomcat, jboss, WebSphere, or WebLogic)].</td></tr><tr><td><code>heal.forensics.buffer.size.kbs</code></td><td>16</td></tr><tr><td colspan="2" style="font-weight:600;text-align:center">System Attribute</td></tr><tr><td><code>Dheal.forensics.file.path</code></td><td>&lt;Heal forensic file directory (where thread dump &amp; heap dump file gets created-ensure read &amp; write permission is provided)&gt;</td></tr><tr><td><code>Dheal.forensics.keystore.file.path</code></td><td>&lt;Heal forensic keystore file directory&gt; (copy the keystore file from HEAL primary node - &lt;installation dir&gt;/Appsone_Service/data/cert - ensure read permission is provided).</td></tr><tr><td><code>Dheal.forensics.keystore.password</code></td><td>&lt;Heal forensic keystore password&gt;</td></tr><tr><td><code>Dheal.forensics.truststore.file.path</code></td><td>&lt;Heal forensic trust store file directory&gt; (copy the trust store file from HEAL primary node - &lt;installation dir&gt;/Appsone_Service/data/cert - ensure read permission is provided).</td></tr><tr><td><code>Dheal.forensics.truststore.password</code></td><td>&lt;Heal forensic truststore password&gt;</td></tr><tr><td><code>Dheal.forensics.http.connection.timeout.milliseconds</code></td><td>The default value is 60000</td></tr><tr><td><code>Dheal.forensics.http.connection.socket.timeout.milliseconds</code></td><td>The default value is 60000</td></tr><tr><td><code>Dheal.forensics.command.api</code></td><td>https://&lt;Haproxy IP:port&gt;/agent-command</td></tr><tr><td><code>Dheal.forensics.result.api</code></td><td>https://&lt; Haproxy IP:port&gt;/agent-forensics</td></tr><tr><td><code>Dheal.forensics.enable</code></td><td>True (False – to disable the feature)</td></tr><tr><td><code>Dheal.forensics.scheduler.interval.seconds</code></td><td>10</td></tr><tr><td><code>Dheal.forensics.ssl.supported.protocols</code><br><span style="font-size:0.85em">(# Give multiple protocols names separated by commas)</span></td><td>TLSv1.2, TLSv1.3</td></tr><tr><td><code>Dheal.forensics.command.api.instance.id.header.name</code></td><td>Instance-ID</td></tr><tr><td><code>Dheal.forensics.command.api.agent.id.header.name</code></td><td>Agent-ID</td></tr><tr><td><code>Dheal.forensics.application.server.name</code></td><td>&lt;application server&gt;</td></tr><tr><td><code>Dheal.forensics.buffer.size.kbs</code></td><td>16</td></tr><tr><td colspan="2" style="font-weight:600;text-align:center">Environment Variable</td></tr><tr><td><code>HEAL_FORENSICS_FILE_PATH</code></td><td>&lt;Heal forensic file directory (where thread dump &amp; heap dump file gets created-ensure read &amp; write permission is provided)&gt;</td></tr><tr><td><code>HEAL_FORENSICS_KEYSTORE_FILE_PATH</code></td><td>&lt;Heal forensic keystore file directory&gt; (copy the keystore file from HEAL primary node - &lt;installation dir&gt;/Appsone_Service/data/cert - ensure read permission is provided).</td></tr><tr><td><code>HEAL_FORENSICS_KEYSTORE_PASSWORD</code></td><td>&lt;Heal forensic keystore password&gt;</td></tr><tr><td><code>HEAL_FORENSICS_TRUSTSTORE_FILE_PATH</code></td><td>&lt;Heal forensic trust store file directory&gt; (copy the truststore file from HEAL primary node - &lt;installation dir&gt;/Appsone_Service/data/cert - ensure read permission is provided).</td></tr><tr><td><code>HEAL_FORENSICS_TRUSTSTORE_PASSWORD</code></td><td>&lt;Heal forensic truststore password&gt;</td></tr><tr><td><code>HEAL_FORENSICS_HTTP_CONNECTION_TIMEOUT_MILLISECONDS</code></td><td>The default value is 60000</td></tr><tr><td><code>HEAL_FORENSICS_HTTP_CONNECTION_SOCKET_TIMEOUT_MILLISECONDS</code></td><td>The default value is 60000</td></tr><tr><td><code>HEAL_FORENSICS_COMMAND_API</code></td><td>https://&lt;Haproxy IP:port&gt;/agent-command</td></tr><tr><td><code>HEAL_FORENSICS_RESULT_API</code></td><td>https://&lt; Haproxy IP:port&gt;/agent-forensics</td></tr><tr><td><code>HEAL_FORENSICS_ENABLE</code></td><td>True (False – to disable the feature)</td></tr><tr><td><code>HEAL_FORENSICS_SCHEDULER_INTERVAL_SECONDS</code></td><td>10</td></tr><tr><td><code>HEAL_FORENSICS_SSL_SUPPORTED_PROTOCOLS</code></td><td>TLSv1.2, TLSv1.3</td></tr><tr><td><code>HEAL_FORENSICS_COMMAND_API_INSTANCE_ID_HEADER_NAME</code></td><td>Instance-ID</td></tr><tr><td><code>HEAL_FORENSICS_COMMAND_API_AGENT_ID_HEADER_NAME</code></td><td>Agent-ID</td></tr><tr><td><code>HEAL_FORENSICS_APPLICATION_SERVER_NAME</code></td><td>&lt;application server&gt;</td></tr><tr><td><code>HEAL_FORENSICS_BUFFER_SIZE_KBS</code></td><td>16</td></tr></tbody></table></div>

**5.** Check for SSL certificates.

Consult with the application or client team to determine if the application uses any SSL certificates.

**6.** Ensure the ingest pipeline is present in OpenSearch; if not, follow the below steps:

Execute the following command to create an ingest pipeline and apply it to indexes in OpenSearch for data visualization in Grafana (ensure the jim\_pipeline.sh has the latest file):

```bash
sh jim_pipeline.sh <opensearch_userid:password> <opensearch_host:port> <data_retention_days_count>
```

**7.** Update the Grafana IP address, port number, and Jaeger data source name in the JIM Audit Dashboard.json, JIM Summary Dashboard.json, and JIM Deep Dive.json files.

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

**8.** Update the value for the "script" attribute in the following block in the JIM Summary Dashboard.json file.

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

d) &lt;x&gt; = (1 / (Frequency in MHz \* 1000000))

**9.** Enable the Jaeger port (default 14250) from the target server to the Jaeger server.

**10.** Enable the OpenSearch port (default 9200) in the firewall in HEAL servers.

**11.** Open the Keycloak port from the target server.

### Static Configuration {#static-configuration}

> **Note:** The following configuration cannot be modified after the JVM has started.

<div class="heal-table-scroll"><table><thead><tr><th style="width:40%">Attribute</th><th style="width:60%">Value</th></tr></thead><tbody><tr><td colspan="2" style="font-weight:600;text-align:center">OpenTelemetry Agent Configuration</td></tr><tr><td><code>otel.traces.exporter</code></td><td>jaeger</td></tr><tr><td><code>otel.exporter.jaeger.endpoint</code></td><td>http://@@@JAEGER_HOST@@@:@@@JAEGER_PORT@@@</td></tr><tr><td><code>otel.metrics.exporter</code></td><td>none</td></tr><tr><td><code>otel.instrumentation.ht.enabled</code></td><td>false</td></tr><tr><td colspan="2"><code><span style="font-weight:bolder;font-family:-apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Inter, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif;font-size:15px;letter-spacing:-0.17px">Notes:</span><ul style="font-family:-apple-system, BlinkMacSystemFont, &quot;Segoe UI&quot;, Inter, Roboto, &quot;Helvetica Neue&quot;, Arial, sans-serif;font-size:15px;letter-spacing:-0.17px" class="pl-6 list-disc"><li>DO NOT CHANGE THE SEQUENCE OF FIELDS IN RESOURCE ATTRIBUTES</li></ul>otel.resource.attributes=service.name=@@@SERVICE_NAME@@@,agent.uid=@@@AGENT_UID@@@,instance.uid=@@@INSTANCE_UID@@@</code><br></td></tr><tr><td colspan="2" style="font-weight:600;text-align:center">JIM Logging</td></tr><tr><td><code>jim.log.file.path</code></td><td>@@@PATH_TO_STORE_JIM_AGENT_LOGS@@@</td></tr><tr><td><code>jim.log.pattern</code></td><td>[%-12date{YYYY-MM-dd HH:mm:ss.SSS}] [%logger{35}] [%level] - %msg%n</td></tr><tr><td><code>jim.log.file.max.size</code></td><td>5MB</td></tr><tr><td><code>jim.log.file.total.size.cap</code></td><td>50MB</td></tr><tr><td colspan="2" style="font-weight:600;text-align:center">Heal forensics configuration</td></tr><tr><td><code>heal.forensics.enable</code></td><td>false</td></tr><tr><td><code>heal.forensics.keystore.file.path</code></td><td>&lt;Path of keystore .jks file path&gt;</td></tr><tr><td><code>heal.forensics.keystore.password</code></td><td>&lt;Password of keystore file&gt;</td></tr><tr><td><code>heal.forensics.truststore.file.path</code></td><td>&lt;Path of truststore .jks file path&gt;s</td></tr><tr><td><code>heal.forensics.truststore.password</code></td><td>&lt;Password of truststore file&gt;</td></tr><tr><td colspan="2"><span style="letter-spacing:-0.17px">Give multiple protocols names separated by commas.</span></td></tr><tr><td><code>heal.forensics.ssl.supported.protocols</code></td><td>TLSv1.2, TLSv1.3</td></tr></tbody></table></div>

### Dynamic Configuration {#dynamic-configuration}

> **Note:** The following configuration can be modified after the JVM has started.

<div class="heal-table-scroll"><table><thead><tr><th style="width:50%">Attribute</th><th style="width:50%">Value</th></tr></thead><tbody><tr><td colspan="2" style="font-weight:600;text-align:center">Heal dynamic reload configuration</td></tr><tr><td><code>slow.transaction.threshold</code></td><td>5000</td></tr><tr><td><code>jim.log.level</code></td><td>INFO</td></tr><tr><td colspan="2" style="font-weight:600;text-align:center">Heal forensics configuration</td></tr><tr><td><code>heal.forensics.file.path</code></td><td>&lt;Path of parent Dir where you want to store thread dump and heap dump&gt;</td></tr><tr><td><code>heal.forensics.http.connection.timeout.milliseconds</code></td><td>900000</td></tr><tr><td><code>heal.forensics.http.connection.socket.timeout.milliseconds</code></td><td>900000</td></tr><tr><td><code>heal.forensics.command.api</code></td><td>https://&lt;Haproxy IP:Port&gt;/agent-command</td></tr><tr><td><code>heal.forensics.result.api</code></td><td>https://&lt; Haproxy IP:Port&gt;/agent-forensics</td></tr><tr><td><code>heal.forensics.scheduler.interval.seconds</code></td><td>10</td></tr><tr><td><code>heal.forensics.command.api.instance.id.header.name</code></td><td>Instance-ID</td></tr><tr><td><code>heal.forensics.command.api.agent.id.header.name</code></td><td>Agent-ID</td></tr></tbody></table></div>
