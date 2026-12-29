---
title: "Configure External Dashboards"
description: "Add Control Center, Keycloak and Grafana links to the HEAL UI."
reading_time: 2
updated: "Dec 29, 2026"
updated_iso: "2026-12-29T07:42:36.580Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "f77cd9bc-a9f8-4025-abf1-774cf4625835"
---

HEAL v2.4.2 adds an **External Dashboard** menu to the HEAL UI. It opens other web consoles inside HEAL, such as Control Center, Keycloak and Grafana dashboards. To set it up, add the links to the HEAL database and let Grafana open inside HEAL. This page also shows how to show **Prime Dashboard** in the HEAL UI.

## Before you begin {#before-you-begin}

-   Keycloak, HAProxy and Grafana must run on the same server. We recommend running Keycloak, HAProxy, Grafana, the HEAL UI and Control Center on the same server.
-   You can run SQL statements in the `appsone` schema of the Percona database, and you can edit files in `<a1home>` on the HEAL server.

## Add the links {#add-the-links}

Each entry of the menu is a row in the `appsone.a1_installation_attributes` table. The row name is `externalURL|` followed by the label that the menu shows, and the value is the address that the entry opens.

1.  Find the user ID that the rows of the table use:
    
    ```sql
    SELECT DISTINCT user_details_id FROM appsone.a1_installation_attributes;
    ```
    
2.  Add one row for each entry. Replace `<user_details_id>` with the value from step 1, and `<HEAL host>:<port>` with the address that you open the HEAL UI with. For example, for Control Center, Keycloak and a Grafana dashboard:
    
    ```sql
    INSERT INTO appsone.a1_installation_attributes (name, value, user_details_id, created_time, updated_time) VALUES
    ('externalURL|Control Center', 'https://<HEAL host>:<port>/heal-controlcenter/', '<user_details_id>', NOW(), NOW()),
    ('externalURL|Keycloak', 'https://<HEAL host>:<port>/auth', '<user_details_id>', NOW(), NOW()),
    ('externalURL|Dashboard', 'https://<HEAL host>:<port>/grafana/d/<dashboard UID>/<dashboard name>?orgId=1', '<user_details_id>', NOW(), NOW());
    ```
    
    For a Grafana dashboard, copy its address from the browser while the dashboard is open in Grafana.

The HEAL UI shows the entries after the next cache refresh. Then sign in to the HEAL UI again. To use the menu, see [Opening External Dashboards](opening-external-dashboards.md).

## Show Prime Dashboard {#show-prime-dashboard}

**Prime Dashboard** is a screen in the **Command Center** menu of the HEAL UI. By default, the whole menu is hidden.

To show the menu with all its screens, set the `PrimeDashboard` attribute to `true`:

```sql
UPDATE appsone.a1_installation_attributes SET value = 'true' WHERE name = 'PrimeDashboard';
```

If the result shows `Rows matched: 0`, the attribute does not exist on your system. Contact HEAL Support.

## Let Grafana open inside HEAL {#let-grafana-open-inside-heal}

You do this during the upgrade, before the services start: see [Post Installation](upg241-post-installation.md), step 10. It replaces the Grafana template `grafana.ini.tpl` and adds the HEAL icons.

If you skipped that step, do it now, and then restart Grafana so that it reads the new template and icons. Stop its Nomad job, and then run the job file again:

```bash
nomad job stop <Grafana job name>
nomad job run <a1home>/nomadFile/grafana-primary.nomad
```

`<Grafana job name>` is the name in the `job` line of the job file. If HEAL already uses TLS 1.3, run phase 4 of the migration again for Grafana: see [Migrating HEAL to TLS 1.3](migrating-heal-to-tls-1-3.md).

## Check the menu {#check-the-menu}

Sign in to the HEAL UI and point to the **External Dashboard** icon in the left navigation. The menu lists your entries, and each one opens inside HEAL. Grafana shows the HEAL icon.

<figure class="fd-image-figure my-4"><img src="https://docs.healsoftware.ai/v2.4.2/assets/media/id_mx7jr436_ss0zqns16.png" alt="A Grafana dashboard opened from the External Dashboard menu"><figcaption class="fd-image-caption"><span style="letter-spacing:-0.17px">A Grafana dashboard on the External Dashboard page</span></figcaption></figure>
