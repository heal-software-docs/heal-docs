---
title: "Version Details for App and Web Components"
description: "Provide and update installation paths so HEAL UI shows app and web component versions."
reading_time: 1
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:23.539Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "cb382ffb-3f54-409d-a61b-1ca4a321d8f3"
---

Provide the path where you install App and Web component. This path is mandatory to show the version of the component in HEAL UI. If you upgrade the component, update the path you earlier provided post installation of the component.

Follow below steps for the same.

**1.** Click on **Setup** tab.

**2.** Select **Monitoring**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p365-01.png" alt="Setup Monitoring screen showing Manage section with 2 Applications and 7 Services tiles" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**3.** Click **Services**. Application displays **Setup Services** screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p366-01.png" alt="Setup Services screen listing services with Name, Application, Type and other columns" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**4.** Click on the name of the service in **Name** column. Application displays **Manage Service** screen.

**5.** Click **Configuration** -&gt; **Instances**.

Application displays the list of component and host instance names.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p366-02.png" alt="Manage Service - PCAPP screen showing Instances list with Component Instance Name and Host details" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**6.** Select an instance. Click **Actions**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p367-01.png" alt="Manage Service screen with Actions menu open showing Edit Component options including Attributes and Metric Details" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**7.** Select **Metric Details** in **Edit Component** section.

Click **Attributes**. Control Center displays following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p367-02.png" alt="Edit Component Attributes dialog for PC_Tomcat_233 with Installation Path and other fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p368-01.png" alt="Edit Component Attributes dialog showing Installation Path field with /opt/nodeJS/apache-tomcat-8.5.55" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Enter the installation path where you installed the component in **Installation Path** box.

**Note:**  
A) Provide the installation path just before ‘bin’ folder.  
Example: If you installed Tomcat in **/opt/apache-tomcat-8.5.71/bin** folder, then enter only **/opt/apache-tomcat-8.5.71** in **Installation Path** box.  
  
B) Provide the installation path just before ‘AppServer’ folder in case of Websphere.  
Example: If you installed Websphere in **/opt/IBM/WebSphere/AppServer/bin** folder, then enter only **/opt/IBM/WebSphere** in **Installation Path** box.
