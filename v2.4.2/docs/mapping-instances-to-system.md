---
title: "Mapping Instances to System"
description: "Map discovered host and component instances into the system so they appear in the service topology."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:25.752Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "ab78ccba-00a6-4fe2-9b21-5f2d153a4b05"
---

## Mapping Instances to System {#mapping-instances-to-system}

You can map hosts and components to the service.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/ccag-p304-01.png" alt="Service Dependency Map - Hosts tab with Actions menu showing Add to System, Map Hosts to Service, Ignore" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/ccag-p304-02.png" alt="Service Dependency Map - Hosts tab with Map Hosts to Service highlighted in Actions menu" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/ccag-p305-01.png" alt="Map Host to Service - CentOS7 panel with Application, Services and Environment (PROD) fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/ccag-p305-02.png" alt="Map Host to Service - CentOS7 panel with Application Test selected and Services dropdown showing Test_Service" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/ccag-p306-01.png" alt="Map Host to Service - CentOS7 panel with Application, Services and Environment (PROD) fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/ccag-p306-02.png" alt="Map Host to Service - CentOS7 panel with Application Test selected and Services dropdown showing Test_Service" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/ccag-p307-01.png" alt="Service Dependency Map - Hosts tab, Map Host to Service - CentOS7 panel with Environment dropdown expanded showing NA, DR, PROD, STAND BY, UAT, DC" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/ccag-p307-02.png" alt="Service Dependency Map - Map Host to Service - CentOS7 panel with Application Test, Services Test_Service, Environment PROD selected" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/ccag-p308-01.png" alt="Service Dependency Map - Hosts tab showing Service Mapped successfully notification with CentOS7 host mapped to Test application and Test_Service" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/ccag-p308-02.png" alt="Service Dependency Map - Component Instances tab listing Apache Tomcat, Apache httpd - Apache and JBoss instances with Map Component Instance to Service / Ignore action menu" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/ccag-p309-01.png" alt="Service Dependency Map - Map Component Instance to Service - Apache Tomcat_203.0.113.7_8085 panel with Select Application and Select Services dropdowns" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/ccag-p309-02.png" alt="Service Dependency Map - Map Component Instance to Service panel with Application Test selected and Services dropdown showing Test_Service" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/ccag-p310-01.png" alt="Service Dependency Map - Map Component Instance to Service panel with Application Test and Services Test_Service selected" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/ccag-p310-02.png" alt="Service Dependency Map - Component Instances tab showing Service Mapped successfully notification with Apache Tomcat mapped to Test_Service" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/ccag-p311-01.png" alt="Service Dependency Map - Hosts tab with Actions menu showing Add to System, Map Hosts to Service and Ignore options for CentOS7 host" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/ccag-p311-02.png" alt="Service Dependency Map - Hosts tab showing Host updated successfully notification with CentOS7 host status Added To System" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

---

## Example: Adding a Host and Mapping Instances {#example-adding-a-host-and-mapping-instances}

After creating an application and service, you need to **add your target server (host)** to the system and **map its component instances** (e.g., Tomcat) to the service.

---

## Step-by-Step: Add a Host to the System {#step-by-step-add-a-host-to-the-system}

1.  Open the **classic Control Center**: `https://<HEAL_IP>:9998/heal-controlcenter/`
2.  Ensure your **account** is selected in the top-right dropdown
3.  Click **Setup** in the top menu bar
4.  Click the **Topology** tab
5.  Click the **SDM** card
6.  Click the **Hosts** tab
7.  Find your target server by **IP address** in the list
8.  Click the **three dots (...)** on the right side of the row
9.  Select **Add to System**
10.  Confirm

The host status changes from **"Discovered Not Added To System"** to **"System"**.

<div class="admonition info"><p class="admonition-title"><strong>How Hosts Appear Here</strong></p><p>Hosts appear in this list through the <strong>Discovery Agent</strong>. Once Supervisor is installed and running on a target server, the Discovery Agent periodically reports the server's details to HEAL. If your host is not in the list, verify that the Supervisor and Discovery Agent are running on the target server.</p></div>

---

## Step-by-Step: Map a Component Instance to a Service {#step-by-step-map-a-component-instance-to-a-service}

1.  On the same SDM page, click the **Component Instances** tab
    
2.  Find the component you want to map (e.g., `Apache Tomcat_<TARGET_IP>_8084`)
    
3.  Click the **three dots (...)** on the right
    
4.  Select **Map Component Instance to Service**
    
5.  Fill in:
    
    | Field | Value | Example |
    | --- | --- | --- |
    | **Application** | Select your application | `Petclinic` |
    | **Service** | Select your service | `PetclinicService` |
    
6.  Click **Save**
    

---

## Step-by-Step: Edit Component Attributes {#step-by-step-edit-component-attributes}

After mapping, you should set the component's attributes:

1.  In the **Component Instances** tab, click the **three dots** for your component
    
2.  Select **Edit Attributes**
    
3.  Set the relevant attributes:
    
    | Field | Value | Example |
    | --- | --- | --- |
    | **JMX Port** | JMX remote port for Java apps | `11001` |
    | **Monitor Port** | Application's HTTP port | `8084` |
    | **Distribution** | Application type | `Apache Tomcat` |
    
4.  Click **Save**
    

<div class="admonition tip"><p class="admonition-title"><strong>Finding the JMX Port</strong></p><pre><code class="language-bash"># On the target server, check if JMX is enabled
ps -ef | grep jmxremote | grep -v grep
# Look for: -Dcom.sun.management.jmxremote.port=11001
</code></pre></div>

---

<div class="admonition tip"><p class="admonition-title"><strong>Viewing in HEAL UI</strong></p><p>After mapping, verify the component-to-service relationship, the collection agent and incoming data. Arrival time depends on the KPI's collection interval and a working collection path; a saved mapping alone does not confirm that data is flowing. Check the intended instance and its last collection time in <a href="../data-collection/">Data Collection</a>. If it remains stale, use <a href="../agent-status/">Agent Status</a>, <a href="../agent-heartbeat/">Agent Heartbeat</a> and <a href="../reference-data-collection-issues-data-collection-issues/">Troubleshooting Missing Data in HEAL</a>. Once readings arrive, see the <a href="../viewing-service-details-what-you-can-do-here/">User Guide — Service Details Overview</a> for the classic HEAL UI instance-metric view.</p></div>

---

**Next**: [→ Configure the agents](configuring-agents.md)
