---
title: "Riverbed Integration"
description: "How HEAL monitors Riverbed NetProfiler and AppResponse."
reading_time: 5
updated: "Dec 22, 2026"
updated_iso: "2026-12-22T09:39:51.654Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "370b3e8f-ce52-479a-acda-fc9ffe7f9b9a"
---

HEAL reads network data from two Riverbed products:

-   **Riverbed NetProfiler:** the traffic on your branch links, from NetFlow data. HEAL shows the utilization, bytes per second and packets per second of each host, so that you can see whether a branch is slow because its link is busy.
-   **Riverbed AppResponse:** the TCP performance of your applications. HEAL shows the round-trip time, connection setup time, server response time and retransmission delay, so that you can see whether the network or the server is slowing a transaction.

Each product is set up separately. You can use one or both.

## Supported versions {#supported-versions}

| Riverbed product | API that HEAL uses | Riverbed releases with this API |
| --- | --- | --- |
| NetProfiler | Profiler REST API 1.17 | NetProfiler 10.26 and 10.27 |
| AppResponse | Reports REST API (`npm.reports`) 1.0 | AppResponse 11.5 to 11.24 |

If you use another release, check with your HEAL team before the setup.

## How HEAL collects the data {#how-heal-collects-the-data}

HEAL uses a different method for each product:

| Riverbed product | Collected by | Source of the data | Where the KPIs appear in HEAL |
| --- | --- | --- | --- |
| NetProfiler | Riverbed Connector (a HEAL connector) | Reporting REST API of NetProfiler | On the host instance of each monitored host |
| AppResponse | Collection script run by the Component Agent | Reports REST API of AppResponse | On the Riverbed component instance of each application |

The Riverbed Connector runs as a container on a HEAL connector host. At every polling interval, it asks NetProfiler for a report on each branch interface in scope. The report lists the hosts that use the interface. The connector converts the values of each host to HEAL KPIs and adds them to the matching host instance. Nothing is installed on NetProfiler.

For AppResponse, the Component Agent runs the collection script on a HEAL server. The script asks AppResponse for the four TCP KPIs of each application in scope.

## Prerequisites {#prerequisites}

### Riverbed NetProfiler {#riverbed-netprofiler}

-   NetProfiler, receiving NetFlow data from every branch that HEAL will monitor.
-   The address of NetProfiler and the port of its REST API, for example `https://netprofiler.example.com:443`.
-   A NetProfiler account for HEAL that can run reports through the REST API.
-   For each branch in scope: its name, the IP address of the router that sends the NetFlow data, and the index of the interface that connects the branch.
-   The IP address of each host to monitor. Each one needs a host instance in HEAL.
-   A network path from the HEAL connector host to NetProfiler: 443/TCP for HTTPS, or the port that the REST API uses.
-   If NetProfiler uses a certificate from a private certificate authority, the CA certificate, so that HEAL can trust it.
-   The [global prerequisites for HEAL connectors](heal-connectors-sop-types-of-heal-connectors.md).

To check the account and the network path, run this request from the HEAL connector host and enter the password when asked. It returns the 10 hosts with the most traffic on one branch interface. The connector sends the same kind of request.

```bash
curl -u <user name> -H 'Content-Type: application/json' \
  https://<server>:<port>/api/profiler/1.17/reporting/reports/synchronous \
  -d '{
    "template_id": 184,
    "criteria": {
      "time_frame": { "start": <start>, "end": <end>, "resolution": "1min" },
      "queries": [{
        "realm": "traffic_summary",
        "traffic_expression": "interface <router IP>:<index>",
        "group_by": "hos",
        "columns": [6, 57, 33, 34],
        "sort_column": 33,
        "limit": 10
      }]
    }
  }'
```

| Value | What to enter |
| --- | --- |
| `<start>`, `<end>` | The period of the report, in epoch seconds. The command `date +%s` prints the current time in this format. |
| `<router IP>:<index>` | The branch link: the IP address of the router and the index of its interface. |
| `columns` | Leave as shown: host, average utilization, average bytes per second and average packets per second. |

The response is an XML report. Each `<row>` is one host, with the values in the order of the columns.

### Riverbed AppResponse {#riverbed-appresponse}

-   The address of AppResponse and the port of its REST API, for example `https://appresponse.example.com:443`.
-   An AppResponse account for HEAL that can run reports through the REST API. AppResponse access tokens expire after 15 minutes, so HEAL needs the account, not a token.
-   The ID of each application and host group to monitor, as defined in AppResponse.
-   A network path from the HEAL server that runs the Component Agent to AppResponse: 443/TCP for HTTPS, or the port that the REST API uses.
-   If AppResponse uses a certificate from a private certificate authority, the CA certificate, so that HEAL can trust it.
-   The [Component Agent prerequisites](ca-guide-prerequisites.md).

## Setup {#setup}

### Set up NetProfiler {#set-up-netprofiler}

1.  Create the NetProfiler account for HEAL, open the network path and run the check above.
2.  In HEAL Control Center, create a host instance for each host to monitor.
3.  Give the HEAL team that installs the connector the NetProfiler address, the account, and the list of branches and hosts. They install the connector and map each host address to its host instance, as described in [Setting Up Riverbed Connector](setting-up-riverbed-connector.md).
4.  Check that the KPIs of each host appear in HEAL, then set thresholds, for example for utilization.

**Note:** The connector reports only the hosts that have a host instance in HEAL. When you add a branch or a host, create its host instance and tell your HEAL team, so that they can add it to the connector.

### Set up AppResponse {#set-up-appresponse}

1.  Create the AppResponse account for HEAL and open the network path.
2.  In HEAL Control Center, create a component instance (Riverbed) for each application.
3.  Create a Component Agent in Control Center and map it to these instances. See [Configuring Agents](configuring-agents.md) and [Mapping Agents to Instances](mapping-agents-to-instances.md).
4.  Install the agent on the HEAL server and start it. See [Installation of Component Agent](ca-guide-installation-of-component-agent.md) and [Remote Data Collection from Component Agent](ca-guide-remote-data-collection-from-component-agent.md).
5.  Give your HEAL team the AppResponse address, the account, and the application and host group IDs. They configure the collection script on the agent.
6.  Check that the KPIs of each application appear in HEAL, then set thresholds, for example for round-trip time and retransmission delay.

## KPIs collected {#kpis-collected}

### NetProfiler KPIs {#netprofiler-kpis}

The Riverbed Connector reports these KPIs for each host:

| KPI | Unit | Description |
| --- | --- | --- |
| Avg % Util | Percentage | Average share of the interface capacity that the host uses. |
| Avg Bytes/s | Bytes per second | Average traffic of the host on the interface. |
| Avg Packets/s | Packets per second | Average number of packets of the host on the interface. |

### AppResponse KPIs {#appresponse-kpis}

The collection script reports these KPIs for each application:

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| TCP Round Trip Time | `Riverbed_TCP_Round_Trip_Time` | Milliseconds | Average TCP round-trip time between the application and its communication endpoint. |
| TCP Connection Setup Time | `Riverbed_TCP_Connection_Setup_Time` | Milliseconds | Average time required to establish a TCP connection. |
| TCP Server Response Time | `Riverbed_TCP_Server_Response_Time` | Milliseconds | Average time taken by the server to respond to TCP requests. |
| TCP Retransmission Delay | `Riverbed_TCP_Retransmission_Delay` | Milliseconds | Average delay associated with TCP packet retransmissions. |

## Related documentation {#related-documentation}

-   [Setting Up Riverbed Connector](setting-up-riverbed-connector.md)
-   [Riverbed KPI reference](csv-kpi-reference-riverbed.md)
-   [Types of HEAL Connectors](heal-connectors-sop-types-of-heal-connectors.md)
-   [Installation of Component Agent](ca-guide-installation-of-component-agent.md)
