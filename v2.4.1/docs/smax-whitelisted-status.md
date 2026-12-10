---
title: "SMAX — Whitelisted Status"
description: "Query whitelisted applications, services, and KPIs for the SMAX plugin."
reading_time: 1
updated: "Sep 9, 2026"
updated_iso: "2026-09-09T16:35:39.667Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "366764c7-c8fc-4ef6-b782-1416adb6fbdc"
---

The below command (input) provides the status of the whitelisted applications, services, and KPIs.

```
curl -k -H "Authorization:$signature" -X GET
https://<controlcenterip>:<controlcenterport>/heal-
controlcenter/v2.0/api/accounts/<accountidentifier>/whitelist
```

For Example: Input:

```
http://192.0.2.2:8082/appsone-
controlcenter/v2.0/api/accounts/qa-d681ef13-d690-4917-9f3a-6c79b-
1/whitelist
```

Output:

```
{
"message": "SUCCESS",
"responseStatus": "SUCCESS",
"data": {
"whitelistActive": true,
"whiteList": [
{
"applicationName": "OnlineBanking-DR",
"applicationSuppressionInterval": 0,
"serviceWhitelist": [
{
"serviceName": "DB-Service-01-DR",
"kpiWhitelist": [
"CPU Util",
"Memory Util",
"Listen Status",
"Established Status",
"Ping Status"
],
"serviceSuppressionInterval": 0
}
]
},
{
"applicationName": "Dot_Net",
"applicationSuppressionInterval": 0,
"serviceWhitelist": [
{
"serviceName": "DontNet-App-Service",
"kpiWhitelist": [],
"serviceSuppressionInterval": 5
}
]
}
]
}
}
```
