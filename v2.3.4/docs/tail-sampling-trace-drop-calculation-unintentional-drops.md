---
title: "Tail Sampling Trace Drop Calculation (Unintentional Drops)"
description: "Tail Sampling Trace Drop Calculation (Unintentional Drops) in OTel Collector Upgrade Guide."
reading_time: 2
updated: "Jul 17, 2026"
updated_iso: "2026-07-17T12:12:04.639Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "674c7706-d480-43fc-a70d-62bc1cb2b437"
---

## Tail Sampling Trace Drop Calculation (Unintentional Drops) {#tail-sampling-trace-drop-calculation-unintentional-drops}

The following are the tail sampling trace drop calculation:

1\. **Total Spans Received:** Total spans sent by applications to the collector.

```
Total Spans Received = otelcol_receiver_accepted_spans + otelcol_receiver_refused_spans
```

***Meaning:***

```
| Metric                          | Meaning                                    |
| ------------------------------- | ------------------------------------------ |
| otelcol_receiver_accepted_spans | spans accepted into pipeline               |
| otelcol_receiver_refused_spans  | spans rejected at receiver due to overload |
```

2\. **Spans Successfully Delivered:** Spans successfully exported to the tracing backend

For example: **Grafana Tempo** or **Jaeger**.

```
Successful Spans = otelcol_exporter_sent_spans
```

3\. **Unintentional Dropped Spans:** These represent **resource-related** or **system drops**.

Exclude the following:

```
otelcol_processor_dropped_spans
```

Because the tail sampling intentionally drops spans.

a. Include only the following metrics:

**Receiver Drops:**

```
otelcol_receiver_refused_spans
```

**Memory Limiter Drops:**

```
otelcol_processor_refused_spans
```

**Export Failures:**

```
otelcol_exporter_send_failed_spans
```

**Queue Overflow:**

```
otelcol_exporter_enqueue_failed_spans
```

4\. **Unintentional Droppage Formula:** These represent resource crunches and pipeline issues.

```
Unintentional Dropped Spans = otelcol_receiver_refused_spans +
otelcol_processor_refused_spans + otelcol_exporter_send_failed_spans +
otelcol_exporter_enqueue_failed_spans
```

5\. **Droppage Percentage:** Use total spans received as the denominator.

```
Droppage % = Unintentional Dropped Spans/(receiver_accepted_spans +
receiver_refused_spans)* 100
```

**For example: Calculations**

a. Assume metrics:

```
otelcol_receiver_accepted_spans = 100000
otelcol_receiver_refused_spans = 2000
otelcol_processor_dropped_spans = 40000 (tail sampling intentional drop)
otelcol_processor_refused_spans = 500
otelcol_exporter_send_failed_spans = 300
otelcol_exporter_enqueue_failed_spans = 200
```

b. Total Spans Received:

```
100000 + 2000 = 102000
```

c. Unintentional Dropped:

```
2000 + 500 + 300 + 200 = 3000
```

d. Droppage %:

```
3000 / 102000 * 100 = 2.94 %
```

Tail sampling drops **40000 spans intentionally**, so **not included**.

> **Note:** For Tail Sampling Pipelines; Tail sampling causes **large intentional drop rates** because traces are filtered based on rules.

### Typical pipeline behavior: {#typical-pipeline-behavior}

```
Incoming spans
↓
Receiver
↓
Tail Sampling (intentional drop)
↓
Exporter
```

So the **correct monitoring strategy** is to track **three separate numbers**:

```
| Category            | Metric                                                   |
| ------------------- | -------------------------------------------------------- |
| Total Incoming      | receiver_accepted + receiver_refused                     |
| Intentional Drops   | processor_dropped_spans                                  |
| Unintentional Drops | receiver_refused + processor_refused + exporter failures |
```

**Final Formula**

```
Unintentional Droppage % = (receiver_refused_spans + processor_refused_spans +
exporter_send_failed_spans + exporter_enqueue_failed_spans)/(receiver_accepted_spans +
receiver_refused_spans)* 100
```

## Contact Us {#contact-us}

HEAL Technical Support team provides technical assistance in troubleshooting and resolving technical issues with HEAL products. To request assistance, email [productsupport@healsoftware.ai](mailto:productsupport@healsoftware.ai).
