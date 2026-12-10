---
title: "Introduction"
description: "How the AD agent discovers hosts, instances, connections, and services to populate the Topology."
reading_time: 5
updated: "Oct 12, 2026"
updated_iso: "2026-10-12T05:40:16.803Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "7fd39122-efc5-4b27-be57-db7f163e70ef"
---

### Introduction {#introduction}

Purpose of Auto Discovery (AD) is to discover automatically target setup of components such as Hosts, Instances, Connections, Applications, and Services and then to populate the Topology. Discovery of these components happens through AD agent.

AD agent captures following data points from Target hosts –

-   Operating system, Serial Number, Host Name
-   List of running processes (along with their arguments)
-   List of incoming and outgoing connections. IP and port to be captured for both source and destination.
-   Mount points (disk partitions)
-   List of running docker containers
-   Any Errors during discovery
-   Processes using a given port (i.e. a given connection)

### Navigation {#navigation}

**1.** Click on the **Setup** tab and select **Topology**.

**2.** Click **SDM**.

### Applications {#applications}

**1.** Refer Navigation

**2.** Click **Applications**.

This lists names of all the applications, count of the services tagged to these applications, users who modified these applications, and timestamp on which the users modified these applications.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p272-01-r1.png" alt="Service Dependency Map Applications list" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**3.** Click **Add** to add an application.

Application displays following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p273-01.png" alt="Add Application dialog with empty Name field" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**4.** Enter the name of the application you need to create.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p273-02.png" alt="Add Application dialog with application name entered" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**5.** Click **Save.**

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p274-01-r1.png" alt="Application details added successfully notification" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**6.** You can edit name of the application.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p274-02-r1.png" alt="Edit icon tooltip on application row" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**7.** Click *(edit)* icon to **Edit**.

**8.** Enter the new name for the application.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p275-01-r1.png" alt="Application name field in edit mode" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p275-02-r1.png" alt="Applications list with renamed application" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

### Services {#services}

**1.** Refer Navigation

**2.** Click **Services**.

Application displays following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p276-01-r1.png" alt="Service Dependency Map Services list" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**1.** **Name:** This displays names of all the services created for the selected account.

**2.** **Total:** This displays total number of Services available.

**3.** **Application(s):** This displays Application Name(s) to which the Service is tagged.

**4.** **Type:** This displays the type of the service. i.e. the type of the Component on which the Service is created.

**5.** **Outbounds:** This displays the list of services which are outbound for the respective service in **Name** column.

**6.** **Inbounds:** This displays the list of services which are inbound for the respective service in **Name** column.

**7.** **Component Instances:** This displays the total number of component instances present in the respective service in **Name** column.

**8.** **Created By:** Provides the name of the user, who created the Service.

**9.** **Created On:** Provides the date timestamp, when the Service was created.

#### Searching and Sorting Services {#searching-and-sorting-services}

**Search:** Enter partial or full name of the service(s) to search for. Accordingly, application displays the services.

**Sorting:** Sorting option is available on the **Name**, **Type**, **Created By** where the sorting is in Alphabetic order and on the **Created On** where the sorting is based on latest or oldest timestamp.

#### Creating a Service {#creating-a-service}

Only HEAL Admin and Application Owner can create, edit, or delete a service.

**Note:** You cannot create a new service if there is no application mapped to the account you select.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p277-01.png" alt="Setup Services screen with No Services configured" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p277-02.png" alt="Setup Services screen with no application mapped message" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p278-01.png" alt="Service Dependency Map Services list with entries" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**1.** Refer Navigation

**2.** Click **Add**.

Application displays following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p278-02.png" alt="Add Service dialog form" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**3.** Enter name of the service in **Name** box. Application does not allow white space and special characters like #$%^&amp;\*(. Length of the name string should be &lt;= 128 characters.

**4.** Enter unique identifier for a service in **Identifier** box. This is an optional parameter. Application generates the identifier automatically if you do not provide the same.

**5.** Tag the application(s) to the service.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p279-01-r1.png" alt="Add Service dialog with Application(s) dropdown open" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**6.** Select the layer for the service from **Layer** box.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p279-02-r1.png" alt="Add Service dialog with an application selected and Layer dropdown open showing layer options" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p280-01.png" alt="Add Service dialog with Layer dropdown showing heal_service, cache_service, and loadbalancer_service" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

You can see heal\_service, cache\_service, and loadbalancer\_service additional layers too.

**7.** Select the time zone for the service from **Timezone** box.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p280-02-r1.png" alt="Add Service dialog with Timezone dropdown open showing timezone options" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p281-01-r1.png" alt="Add Service dialog with Timezone selected and Mark this Service toggle off" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**8.** You can mark the service as entry point. Turn ON the toggle for the same.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p281-02-r1.png" alt="Add Service dialog with Mark as Entry Point toggle turned ON" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**9.** Click **Save**.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p282-01-r1.png" alt="Services screen showing service marked as entry point with success banner" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

### Tagging a Service as an Entry Point {#tagging-a-service-as-an-entry-point}

A service getting requests directly from external users or external services is an entry point service irrespective of whether it is monitored by HEAL. There can be multiple entry point services per application. One entry point service can be shared across applications.

If you need to mark more than one service as an entry point, you can select those services using the box before service name. Click **Mark Actions** box. Select **Mark as Entry Point**.

All these selected services are marked as entry point. You can see an arrow before each of these services.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p282-02-r1.png" alt="Services screen with services list" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

In **Services** screen, click **Actions** ( ⋮ ) for a service.

Select **Mark as Entry Point** to mark a service as an entry point service. Once a service is marked as an entry point, an arrow mark is displayed before the name of that service.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p283-01-r1.png" alt="Services screen with the Actions menu open for a service, listing Mark as Entry Point" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

You can also unmark a service as entry point. This removes the arrow mark before the service. Click **Unmark as Entry Point** for the same.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.3.4/assets/media/ccag-p283-02-r1.png" alt="Services screen showing Unmark as Entry Point option in Actions menu" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

---

## Example: Creating an Application and Service {#example-creating-an-application-and-service}

An **application** groups related services together (e.g., `Petclinic`). A **service** represents a logical service within the application (e.g., `PetclinicService`). Instances (hosts and components) are mapped to services.

---

## Step-by-Step: Create an Application {#step-by-step-create-an-application}

1.  Open **Control Center**: `https://<HEAL_IP>:9998/heal-controlcenter/`
    
2.  Ensure your **account** is selected in the top-right dropdown
    
3.  Click **Setup** in the top menu bar
    
4.  Click the **Topology** tab
    
5.  Click the **SDM** card
    
6.  Click the **Applications** tab
    
7.  Click **\+ Add**
    
8.  Fill in:
    
    | Field | Value | Example |
    | --- | --- | --- |
    | **Application Name** | Name for your application | `Petclinic` |
    | **Application Tag Name** | Type a tag and select/create it | `Training` |
    
9.  Click **Save**
    

---

## Step-by-Step: Create a Service {#step-by-step-create-a-service}

1.  On the same SDM page, click the **Services** tab
    
2.  Click **\+ Add**
    
3.  Fill in:
    
    | Field | Value | Example |
    | --- | --- | --- |
    | **Name** | Service name | `PetclinicService` |
    | **Application(s)** | Select your application | `Petclinic` |
    | **Layer** | Service layer type | `app_service` |
    | **Timezone** | Your timezone | `(GMT+05:30) Chennai...` |
    | **Mark as Entry Point** | Toggle to **Yes** for the main service | Yes |
    
4.  Click **Save**
    

---

<div class="admonition tip"><p class="admonition-title"><strong>Viewing in HEAL UI</strong></p><p>After creating the application and service, you can verify them in the HEAL UI under **Services**. The Health Summary will be empty until you map hosts/instances. See the <a href="../supported-technologies/">User Guide — Health Summary</a> for details on navigating the UI.</p></div>

---

**Next**: [→ Add a host and map instances](mapping-instances-to-system.md)
