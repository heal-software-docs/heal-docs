---
title: "Set thresholds for group KPI attributes"
description: "Set a separate threshold for each attribute of a group KPI"
reading_time: 4
updated: "Oct 8, 2026"
updated_iso: "2026-10-08T11:32:24.676Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "2a5376c6-8e32-4c87-a9d9-b6b4a3e62deb"
---

A group KPI reports one reading for each of its attributes. For example, a disk space KPI reports one reading for each mount point. In the **Set Threshold** dialog box of an instance KPI, you can give each attribute its own threshold. Each attribute has its own violations and its own anomalies.

**Caution:** Saving a block closes the open anomaly for that attribute, even if the attribute is still breaching. Removing the service threshold of the KPI closes the open anomalies in the service. A signal whose anomalies all close also closes, and HEAL sends close notifications. A continuing breach opens a new anomaly only after it meets Persistence again.

## <span id="which-threshold"></span>Which threshold an attribute uses {#which-threshold-an-attribute-uses}

For each attribute, HEAL uses the first threshold in the following table that exists.

| Threshold | Applies to |
| --- | --- |
| A block for the attribute | That attribute only. |
| An **ALL** block | Every attribute that has no block of its own. |
| The service threshold of the KPI | Every attribute that has neither its own block nor an **ALL** block. |

**Important:** To monitor only some attributes, the KPI must have no service threshold and no **ALL** block. Add blocks only for the attributes that you want to monitor. Do not assume that removing the **ALL** block, or clearing its levels, stops the other attributes from being evaluated: check the service threshold of the KPI. The service threshold applies to every instance of the service, so remove it only after the instances that must stay monitored have their own blocks.

For example, a host reports disk space for the mount points /data, /backup, and /mnt, and /backup is kept nearly full on purpose. The following table shows how to monitor only /data when the KPI has no **ALL** block and no service threshold.

| Attribute | Block | Result |
| --- | --- | --- |
| /data | Low, Warning, and Critical thresholds | Evaluated at all three levels. |
| /backup | None | Collected, but raises no violations. |
| /mnt | None | Collected, but raises no violations. |

## <span id="set-attribute-threshold"></span>To set a threshold for an attribute {#to-set-a-threshold-for-an-attribute}

1.  Open the Metrics page of the instance, and then find the group KPI. For more information, see [To open the Metrics page for an instance](mltg-set-instance-kpi-threshold.md#open-metrics).
2.  In the row for the KPI, click the three-dot **Actions** button, and then click **Set Threshold**.
3.  Review the blocks that already exist. The dialog box might open with an **Attribute Value ALL** block. To monitor only some attributes, delete the **ALL** block: click the delete icon in its header.
4.  In the attribute list, select the attribute, or select **ALL** for all attributes that have no block of their own, and then click the green **+** button. A block headed **Attribute Value** and the attribute name appears.
5.  In the block, select the check box for each level that you want. For each selected level, complete **Persistence**, **Suppression**, and **Threshold Value**. For more information, see [To set a threshold for an instance KPI](mltg-set-instance-kpi-threshold.md#set-instance-threshold).
6.  Repeat steps 4 and 5 for each attribute that needs its own threshold.
7.  If another block is not needed, click the delete icon in its header.
8.  Click **Save**.
9.  To verify, repeat step 2, and then make sure that only the blocks that you need exist and that their values are correct.

Blocks apply to the selected instance only. Repeat the procedure for each instance that must stay monitored. To keep every attribute of an instance monitored, make sure that the instance has an **ALL** block.

You set the attributes that exist, and whether HEAL collects their data, in **Group Values**, not in the **Set Threshold** dialog box. For more information, see [Editing Group Values](editing-group-values.md).

## <span id="service-threshold"></span>To check or remove the service threshold of a group KPI {#to-check-or-remove-the-service-threshold-of-a-group-kpi}

1.  Open the **Monitoring Thresholds** page for the service. For more information, see [To open the Monitoring Thresholds page](mltg-set-service-thresholds.md#open-monitoring-thresholds).
2.  Click the **Component Based** tab.
3.  In the **Search Metric Name or Category** box, type the name of the KPI.
4.  In the rows of the KPI, look for selected level check boxes. A selected level is a service threshold for the KPI.
5.  If you want to remove the service threshold, first make sure that each instance that must stay monitored has its own blocks. For more information, see [To set a threshold for an attribute](#set-attribute-threshold).
6.  To remove the service threshold, clear the check box of each selected level, and then click **Save**. Instances that have no threshold of their own then raise no violations for this KPI.

## Next step {#next-step}

[Set your signal notification preferences](mltg-set-notification-preferences.md)
