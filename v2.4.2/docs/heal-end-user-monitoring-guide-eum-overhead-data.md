---
title: "EUM Overhead Data"
description: "EUM Overhead Data in EUM Installation & Integration Guide."
reading_time: 7
updated: "Dec 23, 2026"
updated_iso: "2026-12-23T05:31:56.516Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "f9abe363-86f5-4d32-89c8-ae1a3ac34f26"
---

The following benchmark measures the overhead introduced by the EUM script:

-   **Load:** 10 TPS
-   **Duration:** 20 minutes
-   **Application:** Apache HTTPD — PetClinic

### CPU, Memory, and Load Average {#cpu-memory-and-load-average}

| Metric | With EUM Script | Without EUM Script | Overhead |
| --- | --- | --- | --- |
| Total CPU (%) | 13% | 11% | +2% |
| httpd CPU (%) | ~0.5% | ~0.5% | 0% |
| httpd Memory (%) | Stable | Stable | 0% |
| Load Average | 13 | 11 | +2 |

**Observation:** CPU usage and system load increase slightly due to additional script injections and beacon calls, while memory utilization remains constant.

### Network Throughput {#network-throughput}

| Metric | With EUM Script | Without EUM Script | Overhead |
| --- | --- | --- | --- |
| Network In (MBps) | 0.1 | 0.05 | +0.05 |
| Network Out (MBps) | 1.2 | 0.8 | +0.4 |

**Observation:** Outbound network traffic is slightly higher due to EUM beacons sent to the collector, remaining within acceptable operational limits.

<div class="admonition note"><p class="admonition-title"><strong>Note</strong></p><p>Sample application responses are generally small (under 100 KB), whereas the EUM script is approximately 400 KB. As a result, the network bandwidth observed during the performance test is primarily due to transmitting the larger EUM script with each request.</p></div>

### Response Time {#response-time}

| Metric | With EUM Script | Without EUM Script | Difference |
| --- | --- | --- | --- |
| Avg Response Time (ms) | 65.80 | 64.43 | +1.37 |
| Request Volume (avg) | 1110 | 678 | +432 |

**Observation:** Average response time differs by only 2%, within acceptable variance.

<div class="admonition note"><p class="admonition-title"><strong>Note</strong></p><p>Request volume is higher in the "With EUM Script" test due to the additional calls made for <code>/v1/traces</code> and the EUM JavaScript files, which increase outbound network requests.</p></div>

### Summary {#summary}

| Area | Observation | Overhead | Impact |
| --- | --- | --- | --- |
| CPU Usage | Slight increase | Minor | Acceptable |
| Memory Usage | Stable | None | Acceptable |
| Load Average | Slight rise with CPU | Minor | Acceptable |
| Network Bandwidth | Increased due to beacon and JS calls | Expected | Acceptable |
| Response Time | 1.4 ms difference | Negligible | Acceptable |

**Conclusion:** The EUM script introduces negligible overhead on the test application.

-   CPU usage and load average increase minimally and remain stable.
-   Memory usage and response times remain unaffected.
-   Outbound network usage rises slightly due to expected telemetry requests.
-   No degradation observed in memory, response times, or server stability.
-   All observed differences are within acceptable operational thresholds.
-   It is safe to proceed with EUM deployment in production environments.

## Web Application Integration {#web-application-integration}

This section provides step-by-step instructions for integrating HEAL EUM into your web application for advanced monitoring and tracing capabilities. Two injection methods are available; web server injection is recommended.

### Option 1: Web Server Injection (Recommended) {#option-1-web-server-injection-recommended}

Injecting the HEAL EUM SDK JavaScript into your application via the web server is the recommended method, as it does not require manual modifications to web pages.

The following steps are for Apache HTTPD and IBM HTTP Server (IHS). For NGINX, see [Web Server Injection for NGINX](#nginx-setup).

1.  Identify the web server where your application is hosted and locate its configuration path.
2.  Copy the HEAL EUM SDK JavaScript files to the web server's target directory. Standard directories include:
    
    -   For HTTPD: `/var/www/html`
    -   For IHS: `/IBM/HTTPServer/htdocs`
    
    <div class="admonition note"><p class="admonition-title"><strong>Note</strong></p><p>Check the HTTPD configuration file for the exact web directory path.</p></div>
    
3.  Configure the web server by adding the following to its configuration file, adjusting for your specific environment.
    
    For RHEL and CentOS:
    
    ```
    # Updated EUM-Conf for HEALEUM
    AddType application/x-javascript .js
    <Location /applicationURL>
        AddOutputFilterByType SUBSTITUTE text/html
        #SubstituteMaxLineLength 500M
        Substitute "s|</body>|<script src='/scripts/heal-eum-sdk.js'></script></body>|i"
    </Location>
    ```
    
    For Solaris:
    
    ```
    # Updated EUM-Conf for HEALEUM
    AddType application/x-javascript .js
    <Location /applicationURL>
        SetOutputFilter SUBSTITUTE
        AddOutputFilter SUBSTITUTE text/html
        #SubstituteMaxLineLength 500M
        Substitute "s|</body>|<script src='/scripts/heal-eum-sdk.js'></script></body>|i"
    </Location>
    ```
    
4.  Update the configuration for your environment:
    
    -   `applicationURL` — Replace with your application's URL path. Example: setting it to `/myapp` applies the configuration to any URL containing `/myapp`.
    -   Update the script path in the `Substitute` rule to the location of `heal-eum-sdk.js` in your web directory.
    
    <div class="admonition note"><p class="admonition-title"><strong>Note</strong></p><p>If you encounter the following error, uncomment the <code>SubstituteMaxLineLength</code> line and adjust the value as necessary:</p><pre><code>AH01328: Line too long, URI &lt;uri&gt;, referrer: &lt;referrer uri&gt;</code></pre></div>
    
5.  Update the `heal-eum-sdk.js` file as described in the [SDK Configuration Reference](#sdk-configuration-reference) below.

<div class="admonition note"><p class="admonition-title"><strong>Note</strong></p><p>Depending on the OS, ensure modules such as <code>mod_substitute</code>, <code>mod_filter</code>, <code>mod_proxy</code>, and <code>mod_sed</code> are enabled on your web server.</p></div>

### <span id="nginx-setup"></span>Web Server Injection for NGINX {#web-server-injection-for-nginx}

NGINX adds the HEAL EUM SDK script to your web pages with the `sub_filter` directive. You do not have to change the pages.

1.  Check that NGINX has the `http_sub` module:
    
    ```
    nginx -V 2>&1 | grep -o with-http_sub_module
    ```
    
    The command prints `with-http_sub_module`. If it prints nothing, install an NGINX package that has this module.
    
2.  Copy the HEAL EUM SDK JavaScript files (`heal-eum-sdk.js` and `healeum-1.0.0.min.js`) to a directory that NGINX can read, for example `/usr/share/nginx/html/scripts`.
3.  Open the NGINX configuration file of your application. It is usually `/etc/nginx/nginx.conf` or `/etc/nginx/conf.d/default.conf`.
4.  In the `server` block of your application, add the `sub_filter` lines to the `location` block that serves the web pages, and add a new `location` block for the SDK files. Keep your existing lines:
    
    ```
    server {
        # Your existing lines
        location / {
            # Your existing lines
            # HEAL EUM: add the SDK script to the web pages
            sub_filter '</body>'
                '<script src="/scripts/heal-eum-sdk.js"></script></body>';
            sub_filter_once on;
        }
        # HEAL EUM: SDK files in /usr/share/nginx/html/scripts
        location ^~ /scripts/ {
            root /usr/share/nginx/html;
        }
    }
    ```
    
5.  Update the configuration for your environment:
    -   `/scripts/` — If your application already uses this path, use another directory name, such as `/heal-eum/`, for the SDK files and in the configuration.
    -   `mime.types` — Make sure that the `http` block has the line `include /etc/nginx/mime.types;`, so that browsers get the SDK files as JavaScript.
    -   `access_log` — Make sure that the access log is on for your application, because the LogScan agent reads the EUM data from it. Contact HEAL Support for the log format to use with NGINX.
6.  If NGINX forwards the requests to an application server (the `location` block has a `proxy_pass` line), add this line next to your other `proxy_set_header` lines:
    
    ```
    proxy_set_header Accept-Encoding "";
    ```
    
    The application server then sends the pages uncompressed. NGINX cannot add the script to compressed pages.
    
    <div class="admonition note"><p class="admonition-title"><strong>Note</strong></p><p>Keep all <code>proxy_set_header</code> lines in the same block. If the <code>location</code> block has its own <code>proxy_set_header</code> line, NGINX does not use the ones from the <code>server</code> block for that location.</p></div>
    
7.  Update the `heal-eum-sdk.js` file as described in the [SDK Configuration Reference](#sdk-configuration-reference) below. Also check that `window.BOOMR.url` in this file has the path of `healeum-1.0.0.min.js`, for example `/scripts/healeum-1.0.0.min.js`.
8.  Check the configuration and reload NGINX:
    
    ```
    nginx -t
    nginx -s reload
    ```
    
9.  Open a page of your application in a browser and view the page source. The script line must be just before the closing `</body>` tag.

### Option 2: Direct Page Injection {#option-2-direct-page-injection}

For direct web page modifications:

1.  Copy the HEAL EUM SDK JavaScript file to the directory containing your target web pages.
2.  Inject the HEAL EUM SDK script into your web pages (e.g., `.jsp`, `.html`) right before the closing `</body>` tag:
    
    ```
    <script src='./heal-eum-sdk.js'></script>
    ```
    
3.  Update the `heal-eum-sdk.js` file as described in the [SDK Configuration Reference](#sdk-configuration-reference) below.

### <span id="sdk-configuration-reference"></span>SDK Configuration Reference (heal-eum-sdk.js) {#sdk-configuration-reference-heal-eum-sdk-js}

Whichever injection method you use, configure the following parameters in `heal-eum-sdk.js`:

| Parameter | Description |
| --- | --- |
| `heal_receiver_ip` | IP address where the HEAL EUM server is running, to which data will be sent. If redirected via the web server, use the web server IP. |
| `heal_receiver_port` | Port number where the HEAL EUM server is running. If redirected via the web server, use the web server port. |
| `enable_eum` | Set to `true` to enable end-user metric data collection, or `false` to disable. |
| `enable_tracing` | Set to `true` to enable transaction traces, or `false` to disable. |
| `is_https` | Set to `true` if the receiver endpoint is HTTPS, or `false` for HTTP. |
| `trace_config` | Required for enabling transaction tracing; see the keys below. |
| `absoluteBeaconURL` | Optional. Absolute URL where EUM metrics should be sent. |
| `beaconHandler` | Overrides the EUM metrics endpoint. Default is `/boomerang_handler`. |
| `absoluteTraceURL` | Optional. Absolute URL where traces should be sent. |
| `traceHandler` | Overrides the trace endpoint. Default is `/v1/traces`. |
| `beacon_type` | HTTP verb used to send EUM metrics. Default is `AUTO`; `GET` is recommended. |
| `custom_variables` | Map of custom values included with every EUM payload sent to the server. Can be left empty if not needed; see the keys below. |

`trace_config` keys:

| Key | Description |
| --- | --- |
| `application_name` | Application name to add as an attribute in the collected trace. |
| `SERVICE_NAME` | Service name to add as an attribute in the collected trace. |
| `stage` | Release stage, e.g. `dev`, `prod`. Defaults to `prod` if unspecified. |
| `ignore_urls` | Comma-separated URLs or URL patterns, in quotes, to exclude from trace collection. Example: `['\/v1\/traces']` |
| `propagate_urls` | Comma-separated URLs or URL patterns, in quotes, for which trace context from this service is propagated to all other distributed services. Example: `['http*']` |

`custom_variables` keys:

| Key | Description |
| --- | --- |
| `user_id` | Application user ID, used for EUM analytics. |
| `t_name` | Page name. |
| `a_name` | Application name to add as an attribute in EUM metric data. |

### Redirecting Trace Requests through the Web Server {#redirecting-trace-requests-through-the-web-server}

To redirect trace requests from the client application to the OTEL Collector on the HEAL server via the web server, add the following redirection rules to the web server configuration (sample redirection rule from IHS):

```
Listen 443
<VirtualHost *:443>
    ProxyPass /v1/traces http://<app-server-hostname>:<app-server-port>/v1/traces
    ProxyPassReverse /v1/traces http://<app-server-hostname>:<app-server-port>/v1/traces
</VirtualHost>
```

For NGINX, add this block to the `server` block of your application. Then run `nginx -t` and `nginx -s reload` again:

```
location /v1/traces {
    proxy_pass http://<otel-collector-host>:4318;
}
```

Contact your web administrator for the equivalent configuration in other web components.
