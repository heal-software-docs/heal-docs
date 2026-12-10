---
title: "HEAL UI Service"
description: "Configuration reference for the HEAL UI dashboard service, including Consul keys."
reading_time: 3
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:21.352Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "31425ff0-4a99-40d4-8ef2-69bbef31930b"
---

## HEAL UI Service {#heal-ui-service}

### Introduction {#introduction}

The HEAL user interface (UI) presents a robust dashboard that enables users to observe the real-time status of every monitored application, along with their corresponding events, alteration specifics, Machine Learning (ML) insights, and additional features.

### Consul Keys {#consul-keys}

The HEAL UI Service module utilizes a set of consul keys designed to facilitate its configuration and operation. These keys are essential for the module to function correctly and efficiently.

The consul keys are as follows:

```plaintext
service/uiservice/hostname
service/uiservice/port/https
service/uiservice/jmx/port
service/uiservice/keystore/path
service/uiservice/truststore/path
service/uiservice/frontend/path
service/uiservice/http/handler/threads
service/uiservice/log/mode
service/uiservice/log/maxfiles
service/uiservice/log/maxfilesize
service/uiservice/log/root/mode
service/uiservice/log/root/maxfiles
service/uiservice/log/root/maxfilesize
service/ui/cacheTimeout
service/ui/signal/problem/description
service/ui/signal/warning/description
service/keycloak/hostname
service/keycloak/port/https
service/keycloak/password
service/keycloak/jdbcparams
service/keycloak/cassandranodes
service/keycloak/cassandra_read_timeout
service/keycloak/timezoneoffset
service/pipeline/signalclosewindowtime
service/pipeline/signalclosewindowtime/check/enabled
service/instance/healthintervalminute
service/forensic/lookaheadintervalminute
service/forensic/lookbackintervalminute
service/perconadb/ip
service/perconadb/port
service/perconadb/username
service/perconadb/password_ui
service/elasticsearch/ip
service/elasticsearch/port
service/elasticsearch/protocol
service/uiservice/opensearch/connection/timeout/secs 5
service/uiservice/opensearch/socket/timeout/secs 30
service/uiservice/opensearch/index/extension   _ext
```

### Health Metrics {#health-metrics}

The health metrics of the HEAL UI Service are critical indicators used to monitor and ensure the optimal performance and reliability of the system.

| Metric | Description |
| --- | --- |
| AccessDeniedRequests | This is the number of requests for which the user doesn't have access to resources.<br>The initial value is 0. |
| HttpRequests | This is the total number of HTTP requests that hit the Java application.<br>The initial value is 0. |
| MaxResponseTime | This is the maximum time duration among all the API executions. |
| RequestThreshold | This is the threshold in seconds to identify whether a request is slow or not. |
| SkipValidationRequests | This is the number of requests for which validation is skipped. The initial value is 0. |
| SlowRequestDetails | This lists the names of the APIs along with the response time for those APIs where the response time equals the value for '**MaxResponseTime**' metric. |
| SlowRequests | This is the total number of slow requests.<br>The initial value is 0. |
| StatusCodes | This is the code to identify the response of the transaction (HTTP status code of the request). It also shows the number of occurrences of that particular status code.<br>**For Example:** 200=1 |
| UnauthorizedRequests | This is the total number of requests made without the authorization header.<br>The initial value is 0. |

## Control Center Service {#control-center-service}

### Introduction {#introduction-2}

The Control Center service is a key administrative tool within the HEAL software, enabling backend configuration and essential settings adjustments, such as account setups, host configurations, and service integrations. It streamlines the customization and management of the HEAL backend, facilitating the display and management of real-time metrics or Performance Indicators (PIs) on the HEAL UI dashboard. Additionally, it supports robust account management, allowing administrators to efficiently manage user accounts and permissions.

### Consul Keys {#consul-keys-2}

The Control Center Service module utilizes a set of consul keys designed to facilitate its configuration and operation. These keys are essential for the module to function correctly and efficiently.

The consul keys are as follows:

```plaintext
service/controlcenter/hostname
service/controlcenter/port/https
service/controlcenter/jmx/port
service/controlcenter/keystore/path
service/controlcenter/truststore/path
service/controlcenter/frontend/path
service/controlcenter/http/handler/threads
service/controlcenter/log/mode
service/controlcenter/log/maxfiles
service/controlcenter/log/maxfilesize
service/controlcenter/log/root/mode
service/controlcenter/log/root/maxfiles
service/controlcenter/log/root/maxfilesize
service/keycloak/hostname
service/keycloak/port/https
service/keycloak/password
service/keycloak/jdbcparams
service/keycloak/cassandranodes
service/keycloak/cc/cassandraSslMode
service/keycloak/cc/jvmcpuutil
service/keycloak/cc/jvmmemutil
service/cc/healthinmin
service/cc/keysgenrationfolder
service/cc/cacheTimeout
service/cc/configCacheTimeout
service/cc/userDormantCreationDays
service/cc/userDormantLastLoginDays
service/cc/userForensicNotifAlertSuppressionIntervalMin
service/cc/healthAccountIdentifier
service/cc/agentVersionUpdateIntervalInMin
service/cc/user/access/roles
service/pipeline/forensicbehaviourwindowsizeminute
service/cc/dr/data/send/retry/thread/sleep/interval/millis 2000
service/cc/dr/data/send/retry/count 3
service/cc/connectiontimeout
service/cc/connectionrequesttimeout
service/cc/sockettimeout
service/cc/maxconnection
service/cc/connectionperroute
```

### Health Metrics {#health-metrics-2}

The health metrics of the Control Center Service are critical indicators used to monitor and ensure the optimal performance and reliability of the system.

| Metric | Description |
| --- | --- |
| AccessDeniedRequests | This is the number of requests for which the user doesn't have access to resources.<br>The initial value is 0. |
| HttpRequests | This is the total number of HTTP requests that hit the Java application.<br>The initial value is 0. |
| MaxResponseTime | This is the maximum time duration among all the API executions. |
| RequestThreshold | This is the threshold in seconds to identify whether a request is slow or not. |
| SkipValidationRequests | This is the number of requests for which validation is skipped. The initial value is 0. |
| SlowRequestDetails | This lists the names of the APIs along with the response time for those APIs where the response time equals the value for '**MaxResponseTime**' metric. |
| SlowRequests | This is the total number of slow requests.<br>The initial value is 0. |
| StatusCodes | This is the code to identify the response of the transaction (HTTP status code of the request). It also shows the number of occurrences of that particular status code.<br>**For Example:** 200=1 |
| UnauthorizedRequests | This is the total number of requests made without the authorization header.<br>The initial value is 0. |
