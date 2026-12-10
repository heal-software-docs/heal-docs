---
title: "Managing Categories"
description: "View standard and custom monitoring categories with their types, sub-types, and status."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:28.547Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "9d550c97-16de-43c7-a1b4-2ef28f409799"
---

**Classic Control Center**

### Navigating to Categories {#navigating-to-categories}

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p183-01.png" alt="Setup Topology screen showing Manage tiles including Import CSV File, 8 Applications, 78 Services, 682 Metrics, and 106 Categories" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**1.** Click on **Setup** tab.

**2.** Select **Topology** button.

**3.** Click **Categories**. **Categories** screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p184-01.png" alt="Category list screen showing category names, identifiers, types, sub types, and status, and actions" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

You can view the list of names of categories, unique identifiers, types, sub types, and status of these categories.

**Types of Categories**

-   Standard – These are out of box categories.
-   Custom – You can create custom categories.

**Sub-Types of Categories**

-   Workload – These are the transactions related KPI categories.
-   Info – These are the categories related to Info KPIs. Info KPIs are more informational in nature and not directly related to the performance and availability of the infrastructure components.
-   Non-Info – These are the categories related to Non-Info KPIs.

You can activate or deactivate a category.

### Creating a Category {#creating-a-category}

**1.** Refer **Navigating to Categories**.

**2.** Click **Add**. Following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p185-01.png" alt="Add Category dialog with Category Name, Type, Category Description, and Sub Type fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

A) Enter the name of the category in **Category Name** box.

B) Enter the description for the category in **Category Description** box.

C) Select the sub-type of the category in **Sub Type** box.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p185-02.png" alt="Add Category dialog with Category_1 name, New Category description, and Non Info sub type selected" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

D) Click **Save** to create a new category. Click **Cancel** to discard the entries and the operation.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p186-01.png" alt="Category list screen showing Category added successfully message with new Category_2 entry" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

### Editing a Category {#editing-a-category}

**1.** Refer **Navigating to Categories**.

**2.** Click **⋮** in **Actions** for a category. Following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p186-02.png" alt="Category list screen with Actions menu open showing Edit and Delete options" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p187-01.png" alt="Category list screen with Edit button highlighted in the Actions column" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**3.** Click **Edit**. Following screen is displayed.

You can edit custom as well as standard categories.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p187-02.png" alt="Edit Category - NETCLRJit dialog showing Category Name, Type, Category Description, and Sub Type fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

You can update following fields for a category.

Name of the category, description, and type of the category.

**4.** Click **Save** to update the category. Click **Cancel** to discard the updates.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p188-01.png" alt="Category list screen showing Category updated successfully message" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**You can edit a standard as well as a custom category.**

### Deleting a Category {#deleting-a-category}

**1.** Refer **Navigating to Categories**.

**2.** Click **⋮** in **Actions** for a category. Following screen is displayed.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p188-02.png" alt="Category list screen with Actions menu open showing Edit and Delete options for Category_1" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

**3.** Click **Delete**.

**Note:** You cannot delete a category if you map any KPIs to the category. HEAL removes the category from the database when you delete it.

Control Center displays following screen.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p189-01.png" alt="Confirm dialog asking Are you sure you want to delete with No and Yes buttons" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>

Click **Yes** to confirm the deletion. Click **No** to cancel the operation.

Control Center displays following screen after deletion of category.

<figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/ccag-p189-02.png" alt="Category list screen showing Category deleted successfully message" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
