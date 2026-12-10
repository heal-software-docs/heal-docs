---
title: "Transaction Response Time in Percentiles"
description: "Historical reference: how response-time percentiles were set per application in the classic Control Center."
reading_time: 1
updated: "Oct 12, 2026"
updated_iso: "2026-10-12T05:46:42.575Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "fa5865c3-4c86-4881-9cf5-a828a21be440"
---

**Classic Control Center**

<div class="admonition warning"><p><strong>Note:</strong> If the classic Applications screen is disabled, this setting cannot be changed from Setup &gt; Monitoring &gt; Applications. Contact HEAL support before changing response-time percentiles.</p><p><strong>Historical reference.</strong> The classic Applications screen may be disabled, and this guide does not yet cover a New HEAL UI route for this setting. The procedure and screenshots below describe the earlier workflow.</p></div>

### Introduction {#introduction}

HEAL displays transaction response time in percentile format. The historical Control Center workflow allowed an administrator or Application Owner to configure up to five percentiles at application level.

### <span id="navigation"></span>Historical navigation {#historical-navigation}

**1.** Click on **Setup** tab.

**2.** Select **Monitoring** option.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p190-01.png" alt="Setup Monitoring screen showing Manage section with 8 Applications and 78 Services tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**3.** Click Applications. Setup Applications screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p191-01-r1.png" alt="Setup Applications screen listing applications with Tagged Services, Last Modified By and Last Modified On columns" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**4.** Hover on the number of tagged services for an application to view all the service names belonging to the respective application.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p191-02-r1.png" alt="Setup Applications screen showing tooltip of tagged service names on hover" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**5.** Click **Edit Response Time Percentile** for an application for which you need to configure the percentiles.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p192-01-r1.png" alt="Setup Applications screen with Edit Response Time Percentile option highlighted for an application" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

### Viewing Percentiles {#viewing-percentiles}

**1.** Refer [*Navigation*](#navigation).

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p192-02-r1.png" alt="Edit Response Time Percentile dialog for an application showing percentile 99, 95, 90, 75 and 50 values" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Default percentile values are – 50, 75, 90, 95, 99.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p193-01.png" alt="Edit Response Time Percentile - SampleApp-DR dialog with Save, Set to default and Cancel buttons" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Click **Set to default** to set the percentiles to default values.

### Adding a Percentile {#adding-a-percentile}

**1.** Refer [*Navigation*](#navigation).

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p193-02.png" alt="Edit Response Time Percentile dialog for an application with a new value 18 entered in an empty percentile box below Percentile 55 and Percentile 98" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Enter a number between 1 and 99 in an empty box.

**3.** Click **Save**. New percentile gets added. Application assigns a name to the new percentile as per the value you specify.

### Editing a Percentile {#editing-a-percentile}

**1.** Refer [*Navigation*](#navigation).

**2.** Edit the percentile number which you need to update.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p194-01.png" alt="Edit Response Time Percentile dialog with Application percentiles updated successfully message after editing a value" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**3.** Click **Save**.

### Deleting a Percentile {#deleting-a-percentile}

**1.** Refer [*Navigation*](#navigation).

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p194-02.png" alt="Edit Response Time Percentile dialog with Application percentiles updated successfully message for deleting a percentile" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**2.** Remove the percentile value which you need to delete.

**3.** Click **Save**.

If you remove all percentile values, following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p195-01.png" alt="Edit Response Time Percentile dialog showing Please provide atleast one valid percentile value error" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Minimum one percentile value must be available for an application.
