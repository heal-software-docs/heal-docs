---
title: "SMAX — Whitelisted Status"
description: "Check which applications, services, and KPIs are whitelisted."
reading_time: 1
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T07:07:07.206Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "e2e9e59f-ae33-4b23-b04a-6f439ddf2811"
---

Run the following command to get the status of the whitelisted applications, services, and KPIs:

```bash
curl -k -H "Authorization:$signature" -X GET \
  https://<controlcenterip>:<controlcenterport>/heal-controlcenter/v2.0/api/accounts/<accountidentifier>/whitelist
```

Example input (request URL):

```text
http://192.0.2.2:8082/heal-controlcenter/v2.0/api/accounts/qa-d681ef13-d690-4917-9f3a-6c79b-1/whitelist
```

Example output (response):

```json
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
