---
title: "Comparing Configuration Changes"
description: "Compare configuration values across instances and across the timeline to spot drift."
reading_time: 2
updated: "Jul 17, 2026"
updated_iso: "2026-07-17T07:52:00.247Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "c8f6cb19-fd56-4b61-b649-726aff334503"
---

## Compare config changes {#compare-config-changes}

Click **Compare** to compare configurations.

![Compare configurations](https://docs.healsoftware.ai/v2.3.4/assets/media/id_d3c269dbed_808a76a5ac2b.png)

Click the **Operation** box to see the available comparison modes.

![Operation options](https://docs.healsoftware.ai/v2.3.4/assets/media/id_11446439f0_f78290f7a482.png)

### Compare across instances {#compare-across-instances}

Compare a host or component instance with up to three other instances of the same or different applications. HEAL compares the base instance with the others.

Pick **Across Instances** from **Operation**.

![Across Instances](https://docs.healsoftware.ai/v2.3.4/assets/media/id_834dab0bba_88b21c3dbdd4.png)

You can pick up to three instances.

![Pick instances](https://docs.healsoftware.ai/v2.3.4/assets/media/id_50e3446a6e_35caa9635b9f.png)

![Pick instances detail](https://docs.healsoftware.ai/v2.3.4/assets/media/id_ec82e7199d_25af5c3fb4ce.png)

Pick the **Application**, then the **Instances** to compare against the base instance.

![Pick application](https://docs.healsoftware.ai/v2.3.4/assets/media/id_f0a4392389_ca06f251c988.png)

Pick a date and time zone, then click **Apply**. If the base instance has no data for the selected date, you see this view.

![No data for base instance](https://docs.healsoftware.ai/v2.3.4/assets/media/id_c30749dce8_71f48d50cebd.png)

If the base instance has data, the comparison results appear.

![Comparison results](https://docs.healsoftware.ai/v2.3.4/assets/media/id_c594ce71d4_acd2aba235a5.png)

Use the expand or collapse icons to expand or collapse all configuration properties. Hover any value for the timestamp the agent last collected the KPI.

![Comparison hover](https://docs.healsoftware.ai/v2.3.4/assets/media/id_d4a1a3b75b_a7982e9e76e1.png)

**Default frequency.** Config Watch KPIs collect every six hours by default. The frequency is configurable.

Config Watch KPIs are listed in the **Configuration** column. The comparison result for each KPI is one of:

-   **Similar.** Base instance KPI value matches the selected instance.
-   **Dissimilar.** Values do not match.
-   **No Values.** KPI is configured but has no value.

![Comparison results detail](https://docs.healsoftware.ai/v2.3.4/assets/media/id_d8d1dfac9e_4a9739a5541f.png)

Comparisons run on common KPIs. If the base instance has 50 Config Watch KPIs and the others have 25, you see all 50 of the base, but only the 25 in common are compared. The remaining 25 show as Deleted or Not Collected.

Config Watch detects events for KPIs as:

-   **Added.** A new KPI was added.
-   **Deleted / Not Collected.** The KPI (file or property) was deleted, or the agent could not collect a value.

![Compare events](https://docs.healsoftware.ai/v2.3.4/assets/media/id_926e3967d1_ceb18ba1c2b7.png)

Hover a column name for a comma-separated list of services that the instance is part of. The cell background marks an event. The base instance is highlighted in blue. Deleted or Not Collected KPIs show **No Values** as the comparison result.

When there are no changes across the selected instances, you see this view.

![No changes view](https://docs.healsoftware.ai/v2.3.4/assets/media/id_b3d35f10de_fdc56d61a7ee.png)

### Compare across timeline {#compare-across-timeline}

Pick **Across Timeline** from **Operation**. Pick up to three dates to compare against the base date for the same host or component instance.

Click **Apply**. If the base instance has no data for the selected date, you see this view.

![Across Timeline no data](https://docs.healsoftware.ai/v2.3.4/assets/media/id_6b5efd5128_79ed043a71d0.png)

Pick up to three dates for comparison.

![Pick dates](https://docs.healsoftware.ai/v2.3.4/assets/media/id_77162edbe0_ce0bb32dadd0.png)

Click the **Date** box to add or remove dates. The base instance date is added automatically and cannot be removed.

![Date picker](https://docs.healsoftware.ai/v2.3.4/assets/media/id_f96942ec24_29d7bcf7d784.png)

If the base instance has data, the timeline comparison appears.

![Timeline comparison](https://docs.healsoftware.ai/v2.3.4/assets/media/id_7dc2f4ac7e_0be17b9c2549.png)

Next

-   [Viewing Application Health](viewing-application-health.md) — the application-level dashboard.
-   [Signal Notifications](signal-notifications.md) — configure alerts.
-   [Transactions Audit Data and Reports](request-dashboard/index.md) — inspect transaction headers.
