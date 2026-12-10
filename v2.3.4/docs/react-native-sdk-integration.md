---
title: "React Native SDK Integration"
description: "Add the heal-mam.js monitoring script to a React Native app."
reading_time: 1
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:22.151Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "e44e2fe0-ccf0-43ec-82df-c6a9049b27ee"
---

## Prepare and Integrate the Monitoring Script {#prepare-and-integrate-the-monitoring-script}

1.  Rename `heal-mam.js.txt` to `heal-mam.js`
2.  Copy `heal-mam.js` into your mobile app project directory

### Step 2: Import Dependencies {#step-2-import-dependencies}

In your mobile app's entry file, add the following imports:

```javascript
import Heal from './heal-mam.js'; // Approved versioned artifact supplied for your HEAL release
import { Platform } from 'react-native';  // Optional, for capturing mobile platform details
```

### Step 3: Initialize the HEAL SDK {#step-3-initialize-the-heal-sdk}

Add the initialization code, replacing placeholder values with your actual data:

```javascript
const customVariables = {
  // Allowlist only approved, non-sensitive operational attributes
};

Heal.init({
  urlEndpoint: 'https://heal-otel-collector-endpoint/v1/traces',  // Replace with your actual endpoint
  traceIdKey: '<trace-id-header-key>',   // Optional, default is 'traceparent'
  serviceName: '<service-name>',          // Unique identifier for your service
  ignoreUrls: ['/ignore-this-url'],       // Optional, URLs to exclude from tracing
  platform: Platform.OS,                  // Captures mobile platform details
  customVariables: customVariables        // Never include secrets or direct personal identifiers
});
```

### Configuration Parameters {#configuration-parameters}

| Parameter | Required | Description |
| --- | --- | --- |
| **`urlEndpoint`** | Yes | HEAL OTEL Collector endpoint URL (IP and port where the EUM server is running) |
| **`traceIdKey`** | No | Key used in HTTP headers to propagate trace information (default: `traceparent`) |
| **`serviceName`** | Yes | Unique identifier for your service |
| **`ignoreUrls`** | No | URLs to exclude from tracing |
| **`platform`** | No | Mobile platform details (`Platform.OS`) |
| **`customVariables`** | No | Approved non-sensitive operational attributes. Do not include usernames or other direct identifiers |

### Step 4: Configure Trace Propagation {#step-4-configure-trace-propagation}

Ensure all requests sent from the mobile app include the necessary headers for trace propagation. The SDK automatically adds the `traceparent` header to outgoing requests.
