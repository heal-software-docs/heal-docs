---
title: "OpenTelemetry Collector KPI reference"
description: "KPI names, identifiers, units and descriptions for Otel in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.744Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "45b5d95f-d552-4f2c-aec5-5f9df443e467"
---

Component key: `Otel`. Inventory type: Application Server.

See also: [Tail Sampling Trace Drop Calculation (Unintentional Drops)](tail-sampling-trace-drop-calculation-unintentional-drops.md).

## Exporter {#exporter}

Category identifier: `Otel_Exporter`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Otel exporter enqueue failed log records | `otelcol_exporter_enqueue_failed_log_records` | Count | Otel exporter enqueue failed log records |
| Otel exporter enqueue failed metric points | `otelcol_exporter_enqueue_failed_metric_points` | Count | Otel exporter enqueue failed metric points |
| Otel exporter enqueue failed spans | `otelcol_exporter_enqueue_failed_spans` | Count | Otel exporter enqueue failed spans |
| Otel exporter send failed requests | `otelcol_exporter_send_failed_requests` | Count | Otel exporter send failed requests |
| Otel exporter send failed spans | `otelcol_exporter_send_failed_spans` | Count | Otel exporter send failed spans |
| Otel exporter sent spans | `otelcol_exporter_sent_spans` | Count | Otel exporter sent spans |
| Exporter Queue Size | `otelcol_exporter_queue_size` | Count | Current size of the retry queue (in batches). |

## Others {#others}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Otel process CPU seconds | `otelcol_process_cpu_seconds` | Seconds | Otel process CPU seconds |
| Otel process runtime total allocated bytes | `otelcol_process_runtime_total_alloc_bytes` | Bytes | Otel process runtime total allocated bytes |
| Otel process uptime | `otelcol_process_uptime` | Seconds | Otel process uptime |
| Otel process memory rss | `otelcol_process_memory_rss` | Bytes | Otel process memory rss |
| Otel process runtime heap allocated bytes | `otelcol_process_runtime_heap_alloc_bytes` | Bytes | Otel process runtime heap allocated bytes |
| Otel process runtime total system memory bytes | `otelcol_process_runtime_total_sys_memory_bytes` | Bytes | Otel process runtime total system memory bytes |
| Pattern Count | `PATTERN_COUNT` | Count | Identify the count of pattern in configured log file |

## Processor {#processor}

Category identifier: `Otel_Processor`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Otel processor accepted spans | `otelcol_processor_accepted_spans` | Count | Otel processor accepted spans |
| Otel processor batch timeout trigger send | `otelcol_processor_batch_timeout_trigger_send` | Count | Otel processor batch timeout trigger send |
| Otel processor dropped spans | `otelcol_processor_dropped_spans` | Count | Otel processor dropped spans |
| Otel processor refused spans | `otelcol_processor_refused_spans` | Count | Otel processor refused spans |
| Otel processor batch send size | `otelcol_processor_batch_batch_send_size_bucket` | Count | Otel processor batch send size |
| Otel Processor Batch Send Size Trigger | `otelcol_processor_batch_batch_size_trigger_send` | Count | Number of times the batch was sent due to a size trigger |
| Otel Processor Send Size Per Batch | `otelcol_processor_batch_batch_send_size_count` | Count | Number of units in the batch count |
| Total Otel Processor Batch Send Size | `otelcol_processor_batch_batch_send_size_sum` | Count | Number of units in the batch sum |
| Processor Incoming items | `otelcol_processor_incoming_items` | Count | Number of items passed to the processor.This is how many items (spans/logs/metrics) the processor received from the previous pipeline stage. |
| Processor outgoing items | `otelcol_processor_outgoing_items` | Count | Total number of items (spans, metrics data points, log records) forwarded to the next component. |
| Processor Span Filter | `otelcol_processor_filter_spans_filtered` | Count | Number of spans dropped by the filter processor. |

## Receiver {#receiver}

Category identifier: `Otel_Receiver`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Otel receiver accepted spans | `otelcol_receiver_accepted_spans` | Count | Otel receiver accepted spans |
| Otel receiver refused spans | `otelcol_receiver_refused_spans` | Count | Otel receiver refused spans |
