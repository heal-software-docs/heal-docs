---
title: "AppDynamics Connector — Prerequisites"
description: "What to configure and share before installing the AppDynamics Connector."
reading_time: 1
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:21.615Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "5143b1cf-a140-43e4-8aa5-3c5ec2fe6aeb"
---

Follow the below prerequisites before installation of the connector:

1.  Configure the application you need to monitor in the AppDynamics system.
    
    Refer to the below path:
    
    Path
    
    ```
     https://docs.appdynamics.com/21.5/en/application-
    monitoring/overview-of-application-monitoring
    ```
    
2.  The AppDynamics connector should be able to fetch data from the AppDynamics system.
    
    You should have an account in the AppDynamics system.
    
3.  Email the following values to ProductSupportTeam@healsoftware.ai.

| DB Column | Description |
| --- | --- |
| application\_id | This is the identifier of the application that the AppDynamics system monitors. |
| application\_name | This is the name of the application that the AppDynamics system monitors. |
| organization | This is the name of the client organization. |
| password | This is the password to access the AppDynamics account. |
| username | This is the username to access the AppDynamics account. |
| application\_instance | The application can have more than one instance running. Specify the application instance that which AppDynamics system monitors. |
| node | Node is an instance of JVM. One instance of JVM is one node. |

1.  Identify the KPIs that HEAL needs to monitor. Send the KPI aggregator, KPI string, and KPI type to ProductSupportTeam@healsoftware.ai.
2.  Create an account using the Control Center for a particular client or organization.
    
    Create applications and services for that account using the Control Center.
