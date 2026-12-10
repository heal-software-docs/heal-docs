---
title: "JIM Summary Dashboard"
description: "Use the JIM Summary dashboard to review high-level transaction, service, and trace indicators."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:28.527Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Mahalya R","initials":"MR"}]
heal_id: "9cd83e67-1c05-4c76-a772-96128b710420"
---

Open this JIM dashboard in your configured Grafana; requires Grafana access and JIM collection.

The JIM Summary dashboard displays the total number of Ok, Slow, and Error spans for the time interval you select. It displays the average response time for all the spans executed, the average database query time execution considering all the queries executed, and the total number of database queries executed in the time interval you selected.

<figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/jim-p021-01.png" alt="JIM Summary Dashboard" style="max-width:100%;border:1px solid rgb(226, 232, 240);border-radius:8px;outline:rgb(20, 184, 166) solid 2px;outline-offset:2px"></figure>

The Span Status Breakdown graph displays the count of successful, slow, and failed transactions corresponding to the time interval you select.

<figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/jim-p022-02.png" alt="Span Status Breakdown graph" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"></figure>

<figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/jim-p023-01.png" alt="Span Status Breakdown" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"></figure>

<figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/jim-p023-02.png" alt="Exception type Breakdown graph" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"></figure>

The exception type breakdown graph displays various types of exceptions occurring in the execution of transactions and the count of occurrences of these exceptions.

<figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/jim-p024-01.png" alt="Exception type Breakdown" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"></figure>

<figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/jim-p024-02.png" alt="Top 10 Traces and Top 10 Operations pods" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"></figure>

<figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/jim-p025-01.png" alt="Top 10 Traces and Top 10 Operations pods" style="max-width:100%;border:1px solid rgb(226, 232, 240);border-radius:8px;outline:rgb(20, 184, 166) solid 2px;outline-offset:2px"></figure>

The top 10 Traces pod displays ten traces having the highest number of spans. Click on a value in the Trace Id column to view the waterfall representation of traces. The top 10 operations pod displays ten methods that executed the maximum number of times.

<figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/jim-p025-02.png" alt="Top 10 Traces and Top 10 Operations pods" style="max-width:100%;border:1px solid rgb(226, 232, 240);border-radius:8px;outline:rgb(20, 184, 166) solid 2px;outline-offset:2px"></figure>

<figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/jim-p026-02.png" alt="DB operation Breakdown pod" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"></figure>

The DB operation breakdown pod displays the various database operations executed like `SELECT`, `INSERT`, etc., and the occurrences of these operations.

<figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/jim-p027-01.png" alt="Exception Breakdown and DB statement Breakdown pods" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"></figure>

<figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/jim-p027-02.png" alt="Exception Breakdown and DB statement Breakdown pods" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"></figure>

The Exception Breakdown pod displays various types of exceptions that occurred and the total count of occurrences of these exceptions for the time period you select. The DB statement breakdown pod displays the database queries executed and the total number of times these queries executed along with the average time of execution for each of these queries for the time period you select.

<figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/jim-p028-01.png" alt="Instance Summary Details pod" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"></figure>

Instance Summary Details pod displays details about the JIM agent instances, like the total number of transactions that occurred at those instances, the number of exceptions that occurred, etc.
