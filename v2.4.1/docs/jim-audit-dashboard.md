---
title: "JIM Audit Dashboard"
description: "Use JIM Audit and ad hoc filters to narrow trace investigations by the available dimensions."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:28.446Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Mahalya R","initials":"MR"}]
heal_id: "8bf379ae-d97c-498a-91b9-987dd58a29af"
---

Open this JIM dashboard in your configured Grafana; requires Grafana access and JIM collection.

The Audit Dashboard allows you to select the filters of your choice, and then you get the results accordingly. You can select the status of the transaction you need to see, any specific service or operation, and any attribute like the mode of the agent.

<figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/jim-p028-02.png" alt="JIM Audit Dashboard" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"></figure>

The Audit Dashboard displays the summary of all traces in the bottom pane. It displays the traces as per your filter, total spans executed in each of these traces, average response time, average CPU time, and average elapsed time of the traces.

<figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/jim-p029-01.png" alt="JIM Audit Dashboard Span Status Breakdown with Trace Summary pane" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"></figure>

<figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/jim-p029-02.png" alt="JIM Audit Dashboard Trace Summary table with Trace Id column" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"></figure>

Click on a value in the `Trace Id` column to view the waterfall representation of traces.

<figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/jim-p030-01.png" alt="JIM Audit Dashboard Trace Summary pod showing operation, service, and instance ID" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"></figure>

<figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/jim-p030-02.png" alt="JIM Audit Dashboard Trace Summary table rows with operation, service, and instance ID" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"></figure>

In the `Trace Summary` pod, the operation name is the transaction URL or transaction name, the service name is the application name, and the instance ID is the JIM agent instance ID.

![JIM Audit Dashboard filter selection options](https://docs.healsoftware.ai/v2.4.1/assets/media/jim-p031-01.png)

You can select the filters as follows.

<figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/jim-p031-02.png" alt="JIM Audit Dashboard filter dropdown over Trace Summary" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"></figure>

<figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/jim-p032-01.png" alt="JIM Audit Dashboard filter selection with status options" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"></figure>

<figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/jim-p033-01.png" alt="JIM Audit Dashboard filter selection list" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"></figure>

<figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/jim-p033-02.png" alt="JIM Audit Dashboard filter applied to Trace Summary" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"></figure>

<figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/jim-p034-01.png" alt="JIM Audit Dashboard with Adhoc filter and Trace Summary" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"></figure>

### Ad hoc filters in JIM Audit Dashboard {#ad-hoc-filters-in-jim-audit-dashboard}

If you cannot see data in the ad hoc box, then follow the below steps.

<figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/jim-p034-02.png" alt="JIM Audit Dashboard Span Status Breakdown and Trace Summary" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"></figure>

Click Dashboard settings.

<figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/jim-p035-01.png" alt="JIM Audit Dashboard with Dashboard settings button" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"></figure>

<figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/jim-p035-02.png" alt="JIM Audit Dashboard Settings General page" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"></figure>

Click 'Variables' in the left pane.

<figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/jim-p036-01.png" alt="JIM Audit Dashboard Settings Variables list" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"></figure>

Click **'Remove** **variable**' to delete the ad hoc variable.

<figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/jim-p036-02.png" alt="Variables list showing Remove variable tooltip on Adhoc" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"></figure>

Click **'New'** to add an ad hoc variable.

<figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/jim-p037-01.png" alt="JIM Audit Dashboard Settings - Variables Edit, Name A" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"></figure>

<figure><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/jim-p037-02.png" alt="JIM Audit Dashboard Settings - Variables Edit, Adhoc, Elasticsearch data source" style="max-width:100%;border:1px solid #e2e8f0;border-radius:8px"></figure>
