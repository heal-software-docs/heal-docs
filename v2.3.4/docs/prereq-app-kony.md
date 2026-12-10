---
title: "Kony Server — Prerequisites"
description: "Prerequisites for monitoring Kony Server with HEAL."
reading_time: 1
updated: "Jul 11, 2026"
updated_iso: "2026-07-11T18:16:05.382Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "d5318b1b-d9d4-4c24-b038-f870e13430d0"
---

Prerequisites to complete before adding this component in the HEAL Control Center.

This section provides instructions on how to configure HEAL’s Mobile Application Monitoring (MAM) solution for monitoring Kony mobile applications.

### Prerequisites {#prerequisites}

The following prerequisites are required to configure the HEAL MAM solution:

1.  **Kony Fabric account:** Create a Kony Fabric account. You can do this by visiting the Kony Fabric website and clicking the **Create Account** button.
2.  **Kony EUM SDK:** The Kony EUM SDK is required to collect data from your Kony application. You can download the SDK from the Kony Fabric website.
3.  **HEAL IP and port:** The HEAL IP and port are required to send data to the HEAL server.

### Steps to configure Kony Server {#steps-to-configure-kony-server}

1.  Login to Kony Fabric and sign up for a Kony EUM account.
2.  Add the Kony EUM SDK to your Kony application:
    -   In Kony Visualizer, open the project properties and navigate to the **Kony Fabric** section.
    -   Enter your Kony Fabric credentials and click on **Download EUM SDK**.
    -   Extract the downloaded SDK and copy the `eum` folder to the root of your Kony project.
3.  Initialize the Kony EUM SDK.

In the `app.js`/entry file of your Kony application, add the following code to initialize the Kony EUM SDK:

**Note:** Replace `<HEAL_IP>` and `<HEAL_PORT>` with your actual HEAL IP address and port number. Replace `<YOUR_APP_ID>` and `<YOUR_TENANT_ID>` with your specific application ID and tenant ID.

```
var config = {
    "eventConfig": {
        "events": ["ALL"]
    },
    "url": "https://<HEAL_IP>:<HEAL_PORT>/external-data"
};

kony.metrics.setConfig(config);
kony.metrics.start("<YOUR_APP_ID>", "<YOUR_TENANT_ID>");
```
