---
title: "Troubleshoot JIM Issue"
description: "Troubleshoot JIM Issue in JIM Agent Installation & Configuration Guide."
reading_time: 2
updated: "Jul 17, 2026"
updated_iso: "2026-07-17T12:12:03.408Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Mahalya R","initials":"MR"}]
heal_id: "d7e9c249-7712-4b88-afaf-4243c9457f33"
---

## Troubleshoot JIM Issue {#troubleshoot-jim-issue}

This section will help you troubleshoot issues with the JIM agent and its interaction with Jaeger and OpenSearch.

The basic data flow is as follows:

```plaintext
JIM Agent -> <Jaeger Host>:14250 -> <OpenSearch Host>:9200
```

In summary:

-   The JIM Agent collects span data from the Java application running on the target box.
-   The JIM Agent sends the span data to Jaeger on the Jaeger Host at port 14250.
-   Jaeger processes the span data and sends it to OpenSearch on the OpenSearch host at port 9200.

Please follow the guidelines and commands below to identify and resolve JIM issues.

<div class="heal-table-scroll"><table><thead><tr><th style="width:470.83px">What to check</th><th style="width:115.073px">Where to check</th><th style="width:431.465px">How to check (command)</th></tr></thead><tbody><tr><td style="width:457.83px"><ul><li>What is the JDK version?</li></ul></td><td style="width:122.083px">Target Box</td><td style="width:437.465px"><code>ps -aef | grep java | grep &lt;application keyword&gt;</code></td></tr><tr><td style="width:457.83px"><ul class="pl-6 list-disc"><li>Is OpenSearch running?</li><li>Is OpenSearch accessible from Jaeger?</li></ul></td><td style="width:122.083px">Jaeger Box</td><td style="width:437.465px"><code>curl -ku admin:admin https://&lt;opensearch ip&gt;:&lt;port&gt;</code></td></tr><tr><td style="width:457.83px"><ul class="pl-6 list-disc"><li>Is Jaeger running?</li><li>Is Jaeger accessible from the target box?</li><li>Is telnet to Jaeger's 14250 port happening?</li></ul></td><td style="width:122.083px">Target Box</td><td style="width:437.465px"><code>telnet &lt;jaeger box&gt; &lt;jaeger port&gt;</code></td></tr><tr><td style="width:457.83px"><ul><li>Is the application running?</li><li>Is it being used?</li></ul></td><td style="width:122.083px">Target Box</td><td style="width:437.465px">Confirm with the client if the application is running.</td></tr><tr><td style="width:457.83px"><ul class="pl-6 list-disc"><li>Any OpenSearch-related errors in Jaeger logs?</li><li>Is any error code like "429 too many write requests" or "storage full, read_only_allow_delete" being shown in logs?</li></ul></td><td style="width:122.083px">Jaeger Box</td><td style="width:437.465px"><code>docker/podman logs -f &lt;jaeger container id&gt;</code></td></tr><tr><td style="width:457.83px"><ul class="pl-6 list-disc"><li>Are any field value(s) missing?</li><li>Did wrong value(s) get stored in some field?</li></ul></td><td style="width:122.083px">Target Box</td><td style="width:437.465px"><code>cat agent-cache.properties</code></td></tr><tr><td style="width:457.83px"><ul><li>Was agent-cache.properties copied from a Linux box and pasted in Windows or vice versa?</li></ul></td><td style="width:122.083px">-</td><td style="width:437.465px">-</td></tr></tbody></table></div>

> **Note:** In case the telnet command is not available, try any of these commands:

```bash
curl telnet://<host>:<port>
echo "" >/dev/tcp/<host>/<port>
```

### Dealing with Java Security AccessControlException {#dealing-with-java-security-accesscontrolexception}

There may be scenarios where even granting all permissions is not sufficient and additional permissions may be required. 

**For example:** You might encounter an error like this in the Jim logs:

```plaintext
Caused by: java.security.AccessControlException: Access denied ("java.lang.RuntimePermission" "getClassLoader")
```

In such cases, it's necessary to add the following permission in your security policy file:

```plaintext
permission java.lang.RuntimePermission "getClassLoader";
```

Depending on your application's requirements, you may also need to include additional permissions, such as the following:

```plaintext
permission java.io.FilePermission "*","read,write,execute";
permission javax.management.MBeanServerPermission "findMBeanServer";
```

> **Note:** Follow your organization's security policy when modifying permission settings.
