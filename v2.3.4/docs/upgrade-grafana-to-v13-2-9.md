---
title: "Upgrade Grafana to v13.2.9"
description: "Update the Grafana settings, plugins and image to v13.2.9"
reading_time: 2
updated: "Dec 29, 2026"
updated_iso: "2026-12-29T11:57:45.067Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "1f5f3a6f-3f48-4a6b-accc-b65bf817d924"
---

Use these procedures to upgrade Grafana in HEAL to v13.2.9. You change the Grafana configuration file, update the plugins if you upgrade from Grafana 11, deploy the new image, and check the dashboards. Do the procedures in the order shown.

In a high-availability installation, Grafana runs on two servers, each with its own Nomad file, for example `grafana-primary.nomad` and `grafana-secondary.nomad`. Stop both jobs, change the configuration file and the plugins on both servers, and update and start both jobs. Load, tag and push the image only once, on the primary server.

## Before you begin {#before-you-begin}

Your HEAL version must be v2.3.4 or above. You also need these files from the release. HEAL Support provides them.

| File | What it is |
| --- | --- |
| `grafana_13.2.9.tar` | Grafana v13.2.9 image |
| `grafana-new-plugins.tar.gz` | Grafana plugins, only for an upgrade from Grafana 11 |

## <span id="update-configuration"></span>To update the Grafana configuration {#to-update-the-grafana-configuration}

Do these steps on the primary Grafana server:

1.  Copy `grafana_13.2.9.tar` to the server.
2.  Stop Grafana:
    
    ```bash
    nomad stop grafana
    ```
    
3.  Back up `grafana.ini.tpl`:
    
    ```bash
    cd <a1home>/Appsone_Service/conf-template/grafana
    cp -p grafana.ini.tpl grafana.ini.tpl.bak
    ```
    
4.  Open `grafana.ini.tpl`. In the `[feature_toggles]` section, set `sqlExpressions` to `false`. If the setting is not there, add it:
    
    ```text
    [feature_toggles]
    # enable features, separated by spaces
    ;enable =
    sqlExpressions = false
    ```
    
5.  Make sure that the setting is in the `[feature_toggles]` section and that the file has only one such section.
6.  In the `[auth.anonymous]` section, make sure that `enabled` is not set to `true`. Anonymous access is disabled by default in Grafana 13. Keep it disabled unless you explicitly need it.
7.  Save the file.

## <span id="update-plugins"></span>To update the plugins (only from Grafana 11) {#to-update-the-plugins-only-from-grafana-11}

Do these steps only if you upgrade from Grafana 11 to Grafana 13. For other upgrade paths, skip this procedure. The `image` line in `<a1home>/nomadFile/grafana.nomad` shows your current Grafana version.

1.  Back up the `plugins` folder:
    
    ```bash
    cd <a1home>/Appsone_Service/grafana
    cp -rp plugins plugins_backup
    ```
    
2.  Copy `grafana-new-plugins.tar.gz` to `<a1home>/Appsone_Service/grafana/plugins`, and extract it there:
    
    ```bash
    cd <a1home>/Appsone_Service/grafana/plugins
    tar -xzf grafana-new-plugins.tar.gz
    ```
    
3.  Make sure that the `plugins` folder now contains these four plugin folders:
    
    ```text
    elasticsearch
    grafana-opensearch-datasource
    mysql
    trino-datasource
    ```
    
4.  Make sure that the four folders have the required owner, group and permissions. For example, if HEAL runs as `healuser`, set the owner and the group:
    
    ```bash
    chown -R healuser:healuser <a1home>/Appsone_Service/grafana/plugins
    ```
    

## <span id="load-deploy-image"></span>To load and deploy the Grafana image {#to-load-and-deploy-the-grafana-image}

Do these steps on the primary server:

1.  Go to the directory that contains `grafana_13.2.9.tar`, and load the image:
    
    ```bash
    docker load -i grafana_13.2.9.tar
    ```
    
    The name of the loaded image is `grafana:13.2.9`.

2.  Tag the image with the address of the image registry:
    
    ```bash
    docker tag grafana:13.2.9 <registry>/grafana:13.2.9
    ```
    
    For `<registry>`, use the host name and the port from the `image` line in `grafana.nomad`, for example `<host_name>:8091`.

3.  Push the image to the registry:
    
    ```bash
    docker push <registry>/grafana:13.2.9
    ```
    
4.  Go to `<a1home>/nomadFile`, open `grafana.nomad`, and change the version in the `image` line:
    
    ```text
    image = "<registry>/grafana:13.2.9"
    ```
    
5.  Start Grafana with the new image and configuration:
    
    ```bash
    nomad run grafana.nomad
    ```
    

## <span id="check-dashboards"></span>To check the dashboards {#to-check-the-dashboards}

SQL expressions are now disabled in Grafana. This can affect dashboards that use them.

1.  Make sure that Grafana is running and healthy:
    
    ```bash
    nomad status grafana
    ```
    
2.  Open all your Grafana dashboards, and make sure that they show data.
3.  If a query in a dashboard fails, change the query, and check the dashboard again.
