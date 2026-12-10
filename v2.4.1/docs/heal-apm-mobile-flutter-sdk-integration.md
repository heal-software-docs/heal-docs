---
title: "Flutter SDK Integration"
description: "Add the HEAL SDK to a Flutter app for automatic HTTP API monitoring and tracing."
reading_time: 2
updated: "Aug 26, 2026"
updated_iso: "2026-08-26T11:10:03.892Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Mahalya R","initials":"MR"}]
heal_id: "fc251bc0-85a7-4008-b162-07f1b7b6ed3a"
---

### Key Features {#key-features}

-   **HTTP API Monitoring** — automatically tracks all HTTP API calls (excluding those in `ignore_urls`)
-   **Method Compatibility** — supports all HTTP methods (GET, POST, PUT, DELETE, etc.)
-   **Trace Context Propagation** — maintains trace context by sending the `traceparent` header

### Flutter Prerequisites {#flutter-prerequisites}

-   Create a `packages` folder inside the root of your Flutter project and add the `heal_sdk` folder into it
-   Add the required Flutter dependencies (see Step 1 below)
-   Network reachability to the HEAL OTEL Collector on TCP port 4318
-   Define an allowlist containing only approved, non-sensitive operational attributes required for tracing

#### Minimum Platform Compatibility {#minimum-platform-compatibility}

| Platform | Minimum Version |
| --- | --- |
| **iOS** | 13.0 |
| **Android** | SDK 34 (compile/target) |

### Step 1: Add Required Dependencies {#step-1-add-required-dependencies}

Add the following to your `pubspec.yaml`:

```yaml
dependencies:
  flutter:
    sdk: flutter
  heal_sdk:
    path: ./packages/heal_sdk
```

Then install the dependencies:

```bash
flutter pub get
```

### Step 2: Keep Optional Permissions Disabled by Default {#step-2-keep-optional-permissions-disabled-by-default}

Tracing outbound network requests does not require background location access. Leave location collection disabled unless an approved use case, the minimum platform permission, a clear user-facing explanation, and any required notice or consent are in place. Do not request background location solely for monitoring.

### Step 3: Initialize HEAL SDK {#step-3-initialize-heal-sdk}

In your `main.dart` file, import the SDK and initialize it:

```dart
import 'package:heal_sdk/heal_sdk.dart';

void main() {
  final Map<String, String> customVariables = {
    "environment": "development",
    "appRelease": "1.0.0"
  };

  final heal = HealSDK();
  heal.initSDK(
    config: {
      "heal_receiver_endpoint": 'https://otel.example.com:4318/v1/traces',  // Replace with actual HEAL OTEL endpoint
      "service_name": 'sample_app',          // Replace with your application name/identifier
      "ignore_urls": ['v1/traces'],          // Optional: exclude specific URLs from tracing
      "custom_variables": customVariables,    // Custom attributes attached to each trace
      "trace_id_key": 'gt-id'               // Optional: override default trace ID key
    },
    enableTracing: true,
    enableAnalytics: false,  // Keep analytics OFF
  );

  runApp(const MyApp());
}
```

### Configuration Parameters {#configuration-parameters}

| Parameter | Required | Description |
| --- | --- | --- |
| **`heal_receiver_endpoint`** | Yes | HEAL OTEL Collector endpoint URL |
| **`service_name`** | Yes | Unique identifier for your Flutter application in HEAL |
| **`ignore_urls`** | No | URL patterns to skip from tracing |
| **`custom_variables`** | No | Key-value metadata attached to each trace |
| **`trace_id_key`** | No | Header name used for trace-ID propagation. The header name is a normal HTTP field name; any trace-ID value it carries must follow the format required by the configured tracing protocol. |

### Validation {#validation}

After successful integration:

1.  Launch your Flutter app
2.  Perform API interactions
3.  Verify trace data in the HEAL dashboard under the configured `service_name`
