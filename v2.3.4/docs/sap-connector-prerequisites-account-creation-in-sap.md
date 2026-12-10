---
title: "Account Creation in SAP"
description: "Account Creation in SAP in SAP Connector Prerequisites."
reading_time: 7
updated: "Jul 17, 2026"
updated_iso: "2026-07-17T12:12:06.435Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "eed4b0a2-8fc4-4a07-8dca-966422d27bcd"
---

## Account Creation in SAP {#account-creation-in-sap}

Follow the steps below to create an account in SAP:

1\. Create an account using the SAP for a particular client or create applications and services for that account using the SAP.

2\. Create a non-interactive user using SAP GUI, following the steps below:

## Procedure {#procedure}

a. Navigate to **SAP Menu** &gt; **Tools &gt; Administration &gt; User Maintenance** &gt; **Users** or directly to transaction **SU01**.![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_474eb46aed_7d38ff94b68d.png)

b. From the initial screen of **SU01**, enter the **SAP User Name** you want to create and select **Create**.

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_5ec4e2dcaf_561a0976caf3.png)

c. Fill with necessary data such as full name and email. After that, select the **Logon** **data**

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_bfcf060b93_24e00149f946.png)

d. Fill in the initial password or use the generated:

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_fad65e52e1_7f70f0fff6de.png)

e. Here you enter the **User** **Type**, **Validity date,** and **Password**.

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_7ed12ace31_b074a398860a.png)

###### Details of User Types: Dialog ‘A’: {#details-of-user-types-dialog-a}

-   A normal dialog user is used by one person only for all types of logon.
-   During a dialog logon, the system checks for expired and initial passwords and provides an option to change the password.
-   Multiple dialog logons are checked and logged if necessary.

###### System ‘B’ {#system-b}

-   You use a user-of-type **System** for communication without dialog within one system (for RFC or CPIC service users) or for background processing within one system.
-   Dialog logon is not possible.
-   A user of this type is excluded from the general settings for password validity. Only the user administrator can change the password using transaction SU01 (Goto &gt; Change Password).

###### Communication ‘C’ {#communication-c}

-   You use a user-type Communication for communication without dialog between systems (for RFC or CPIC service users for various applications, for example, ALE, Workflow, TMS, CUA).
-   Dialog logon is not possible.

###### Service ‘S’ {#service-s}

-   A user of the type **Service** is a dialog user available to an anonymous, larger group of users. Generally, this type of user should only be assigned very restricted authorizations.
-   During logon, the system does not check for expired or initial passwords. Only the user administrator can change the password.
-   Multiple logon are allowed.

###### Reference ‘L’ {#reference-l}

-   Like the service user, a reference user is a general user, not assigned to a particular person. You cannot log on using a reference user. The reference user is only used to assign additional authorization. Reference users are implemented to equip Internet users with identical authorizations.
-   You can specify a reference user on the Roles tab to grant additional rights to dialog users.
-   Generally, the application controls the allocation of reference users. You can assign the reference user’s name using variables. The variables should begin with “$”. You assign variables to reference users in transaction SU\_REFUSERVARIABLE.
-   This assignment applies to all systems in a CUA landscape. The assignment is ignored if the assigned reference user does not exist in one of the CUA child systems.

f. On tab “**Default,**” enter the time

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_b5766ce3b8_9f9c5e8c48d3.png)

g. Enter **SAP Roles**.

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_4a69972736_67e4aedebdb1.png)

h. Save and make sure the user is successfully

### ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_bebf0529cf_19f39d6c11d8.png)

### User Requirement {#user-requirement}

This user does the background processing and communication between HEAL and the SAP system.

The user requirement is as follows.

-   **TAB**: Logon Data
-   **User** **Type:** System
-   **TAB**: Default
-   **Decimal Notation:** 1,234,567.89
-   **Date Format:** DD.MM.YYYY
-   **Time Format:** 24-Hour Format

The user should have the following authorization.

<div class="heal-table-scroll"><table style="border-collapse: collapse; width: 100%; table-layout: fixed; overflow-wrap: break-word; height: 291px"><tbody><tr style="height: 46px"><th style="border: 1px solid #000000; padding: 8px; height: 46px; text-align: center"><span><strong>Object Class</strong></span></th><th style="border: 1px solid #000000; padding: 8px; height: 46px; text-align: center"><span><strong>Authorization</strong> <strong>Object</strong></span></th><th style="border: 1px solid #000000; padding: 8px; height: 46px; text-align: center"><span><strong>Authorization</strong> <strong>fields</strong></span></th><th style="border: 1px solid #000000; padding: 8px; height: 46px; text-align: center"><span><strong>Values</strong></span></th></tr><tr style="height: 49px"><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; height: 245px" rowspan="5">&nbsp; BC_C</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; height: 49px"></td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; height: 49px">ACTVT</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; height: 49px">16, L0</td></tr><tr style="height: 49px"><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; height: 49px">S_DEVELOP</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; height: 49px">DEVCLASS</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; height: 49px">* (All)</td></tr><tr style="height: 49px"><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; height: 49px"></td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; height: 49px">OBJNAME</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; height: 49px">* (All)</td></tr><tr style="height: 49px"><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; height: 49px"></td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; height: 49px">OBJTYPE</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; height: 49px">* (All)</td></tr><tr style="height: 49px"><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; height: 49px"></td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; height: 49px">P_GROUP</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; height: 49px">* (All)</td></tr></tbody></table></div>

| **Object Class** | **Authorization** **Object** | **Authorization** **fields** | **Values** |
| --- | --- | --- | --- |
| BC\_A | S\_TOOLS\_EX | AUTH | \* (All) |

| **Object Class** | **Authorization** **Object** | **Authorization** **fields** | **Values** |
| --- | --- | --- | --- |
| BC\_A | S\_SPO\_DEV | SPODEVICE | \* (All) |

<div class="heal-table-scroll"><table style="width: 100%; border-collapse: collapse; table-layout: fixed; word-wrap: break-word; border-style: solid" border="1px solid rgb(221, 221, 221)" cellpadding="8px"><tbody><tr><th style="border: 1px solid #000000; padding: 8px; text-align: center"><span><strong>Object </strong><strong>Class</strong></span></th><th style="border: 1px solid #000000; padding: 8px; text-align: center"><span><strong>Authorization </strong><strong>Object</strong></span></th><th style="border: 1px solid #000000; padding: 8px; text-align: center"><span><strong>Authorization </strong><strong>fields</strong></span></th><th style="border: 1px solid #000000; padding: 8px; text-align: center"><span><strong>Values</strong></span></th></tr><tr><td style="border: 1px solid #000000; padding: 8px; vertical-align: top" rowspan="3">&nbsp; BC_A</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top"></td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top">ACTVT</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top">33, 34, A6, A7</td></tr><tr><td style="border: 1px solid #000000; padding: 8px; vertical-align: top">S_DATASET</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top">FILENAME</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top">* (All)</td></tr><tr><td style="border: 1px solid #000000; padding: 8px; vertical-align: top"></td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top">PROGRAM</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top">* (All)</td></tr></tbody></table></div>

<div class="heal-table-scroll"><table style="width: 100%; border-collapse: collapse; table-layout: fixed; word-wrap: break-word; border-style: solid" border="1px solid rgb(221, 221, 221)" cellpadding="8px"><tbody><tr><th style="border: 1px solid #000000; padding: 8px; text-align: center"><span><strong>Object </strong><strong>Class</strong></span></th><th style="border: 1px solid #000000; padding: 8px; text-align: center"><span><strong>Authorization </strong><strong>Object</strong></span></th><th style="border: 1px solid #000000; padding: 8px; text-align: center"><span><strong>Authorization </strong><strong>fields</strong></span></th><th style="border: 1px solid #000000; padding: 8px; text-align: center"><span><strong>Values</strong></span></th></tr><tr><td style="border: 1px solid #000000; padding: 8px; vertical-align: top" rowspan="3">&nbsp; AAAB</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top"></td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top">ACTVT</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top">16</td></tr><tr><td style="border: 1px solid #000000; padding: 8px; vertical-align: top">S_RFC</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top">RFC_NAME</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top">* (All)</td></tr><tr><td style="border: 1px solid #000000; padding: 8px; vertical-align: top"></td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top">RFC_TYPE</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top">FUGR, FUNC</td></tr></tbody></table></div>

| **Object Class** | **Authorization** **Object** | **Authorization** **fields** | **Values** |
| --- | --- | --- | --- |
| AAAB | S\_TCODE | TCD | SE37 |

3\. HEAL requires the client’s SAP landscape information to discover the client

Follow the steps below to extract SAP landscape information.

a. Open client SAP Solution Manager.

b. Execute Transaction code.

Select the program name as **AI\_LMDB\_EXEC\_REPORTING**.

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_3bb437ae4e_f753aee6642a.png)

c. Select **Trigger** **all reports; export to selected file path**

Keep the default value for the **Path** **on Application Server**.

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_b2f721377c_86066328c018.png)

d. When the report completes successfully, then send the file created at the OS level to ProductSupportTeam@healsoftware.ai.

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_18d2eb7b27_fe6534c89528.png)

4\. HEAL monitors client data. A few settings in the SAP system may suppress the monitoring of data.

Follow the steps below for a sanity check to make sure data is available for the SAP connector.

a. Select entries in **SAPWLWAMAI** and fill in **AUSGABE** tables to get **Stad** data.

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_b63bd14107_835e4035f6f3.png)

> **Note**: This is a dynamic change. You need not restart the system.

**b. STAD Execution** – Interactive Mode

Execute Transaction code: **STAD**

Select **Show** **All Stats Records, Sorted by Time**

Enter values for

-   **Date** (DD:MM:YYYY format)
-   **Time** (HH:MM:SS format)
-   **Length** (HH:MM:SS format – This is the time duration of data collection)

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_208bdc1ce5_1b2cfe9d8a20.png)

As shown in the following screen, STAD data extraction starts from 19th December 2019 @14:00:00 hrs for 10 minutes duration.

Data extraction from 19th December 2019, “14:00:00 hrs to 14:10:00 hrs”.

c. Select **Sel fields** (1) and select all fields (2).

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_65f3da396c_a7cc0a31b86c.png)

d. Click **Download** and send the file to [ProductSupportTeam@healsoftware.ai.](mailto:ProductSupportTeam@healsoftware.ai)

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_8e5686abea_81ba9a52a8b4.png)

> **Note**: The default retention period for STAT data is 2 days.

**e. Report** **Execution** – Background Mode

Execute Transaction code SE38.

Enter the name of the program in the **Program** box.

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_6209ea457f_0b5c8509c2ab.png)

Enter values for Start Time, RENDTI, Read Time, Display Mode, and Client.

Available Display Mode Options are as follows.

-   Show All Stats Records, Sorted by Time – a
-   Show all records, grouped by business transaction – b Show Business Transaction Tots – c

Execute the above selection in the background (F9).

Report generated successfully as follows.

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_b0d1fa0938_dd8838fa51ba.png)

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_605bf85ca7_0b2d2ec6d505.png)

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_be10957024_bb8edb1eeaa0.png)

The spool will be generated successfully as follows.

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_ee57ffa29e_f94ba0779d2f.png)

f. Send the spool data to [ProductSupportTeam@healsoftware.ai.](mailto:ProductSupportTeam@healsoftware.ai)

g. Create a custom output device. Execute transaction code SPAD.

Click on **‘Output Device’** and select ‘**Create**‘.

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_c368f78b7d_1dcf9778f482.png)

### Device Attributes {#device-attributes}

Select **ASCIIPRI: Some generic ASCII printer** in the **‘Device Type’** box.

Select **‘Standard printer’** in the **Device Class** box.

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_daf59bae0a_c6736528ebd6.png)

### Access Method {#access-method}

1.  Select **L: Print Locally Using LP/LPR** in **Host Spool Access Method** box.
2.  Enter the name of the printer in **Host** **Printer**
3.  Double-click ‘**A**‘ in the **Command Set ID** dialogue box.
4.  Enter the description.
5.  Enter the command in the **Command for Passing Print Data**

**For example:**

**/usr/bin/cp** **&amp;****F** **/data/sapmnt/DE1/global/800SPOOL/** **;** **/data/sapcd/BASIS/spool\_output\_to\_os.sh** **&amp;****F** **&amp;****N** **&amp;****O** **&amp;****T** **&amp;****F** – Default Spool Location Path /data/sapmnt/DE1/global/800SPOOL/ – Copy the Spool Request (&amp;F) and Save at OS level -File Path /data/sapcd/BASIS/spool\_output\_to\_os.sh – Script performs copying of Spool and formatting of data ——-Script : /data/sapcd/BASIS/spool\_output\_to\_os.sh ———— —————————————— J=$1 N=$2 O=$3 T=$4 E=”.done” d=\`date ‘+20%y%m%d%H%M%S’\` FN=\`echo $J | awk -F/ ‘{printf(“%s”,$7)}’\` FN1=${O}-${T}-${N}\_${d}${E mv /data/sapmnt/DE1/global/800SPOOL/${FN} /data/sapmnt/DE1/global/800SPOOL/${FN1}

5\. Enter the command in the **Command for Quering Job Status** box.

**For Example:** echo ok

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_9b75ed8048_8bf821502f26.png)

h. Scheduling the background

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_071cc9d4b3_35f910e95a7f.png)

i. STAD

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_16f5efa6d9_d5d2f9d4b61e.png)

j. Print device

Output Device: **ZPRINTFILE**

Print Time: **Immediately**

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_0a51c0dfef_0346a8982d0f.png)

Click **Immediate**.

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_538cbfe148_04375c63da9f.png)

Go to Transaction: **/nsm37**

Check the Job status.

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_15f09df8dd_0b1f34744460.png)

Successful job completion.

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_9a669a139f_9b531a9919d1.png)

Successful processing of the spool.

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_3140ce2bbf_6cf0ad63cdc0.png)

k. You can see the Spool file created on the OS.

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_3ffe3f283e_674d02d6eade.png)

File name: **BASIS–575204\_20191213160818.done**

Format of File name: **&lt;User&gt;-****–****&lt;Spool Nr&gt;\_YYYYMMDDHHMMSS.done**

**YYYYMMDDHHMMSS** is the timeframe for a job at SAP.

Send the file to [ProductSupportTeam@healsoftware.ai.](mailto:ProductSupportTeam@healsoftware.ai)

6.  Create a **Logon Group** following the below

a. Login to **SAP**

b. Go to the **SMLG** transaction and select **‘Create’.**

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_1a95afe99b_7c7873c0440e.png)

c. In the **Create** **Assignment** window, under the **Assignment** tab, enter the following information.

-   **Logon Group:** PUBLIC

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_e110500e88_8599088e09fa.png)

d. Under the **Attributes** tab, enter the below information and select **Save**.

-   Select the checkbox next to **Ext. RFC-enabled.**
-   And enter the text (**Fav.Typ)** as shown in **below** field.

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_3448d5d08b_c4f16e106670.png)

e. After completing the above steps, capture the screenshot from the SMLG transaction and send the file to [ProductSupportTeam@healsoftware.ai.](mailto:ProductSupportTeam@healsoftware.ai)

7.  Create an SDM for your

Refer to **Control** **Centre** **Administrator** **Guide.pdf** for the same. Contact [ProductSupportTeam@healsoftware.ai](mailto:ProductSupportTeam@healsoftware.ai) should you require any assistance on the same.

8.  To monitor custom metrics (if any) in addition to OOB metrics, create the metrics via the CC UI.

To check the available metrics for HEAL, follow the steps below:

a. Login to Control Center (CC).

b. Navigate to **Setup** **&gt; Topology &gt; Metrics**. The list of all the metrics is

c. To filter SAP-specific metrics, click **Filter,** and on the **Filters** page, enter **SAP Server** in the **Component****.** Then click **Apply**.

The list of SAP metrics is displayed as shown below.

![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_5994811b29_b1a2ab9959b4.png)
