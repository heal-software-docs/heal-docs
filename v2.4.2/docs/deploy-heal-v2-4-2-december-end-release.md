---
title: "Deploy the HEAL v2.4.2 December End Release"
description: "Deploy the December End Release on HEAL v2.4.2"
reading_time: 7
updated: "Dec 29, 2026"
updated_iso: "2026-12-29T10:34:41.694Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "bb42eb40-e39f-44e1-a447-f9db1b4e02aa"
---

Use these procedures to deploy the HEAL v2.4.2 December End Release. You deploy it manually as a hotfix. Do the procedures in the order shown.

For what the release contains, see [December 2026 Release Notes](release-notes-december-2026.md).

## Before you begin {#before-you-begin}

Make sure that the following conditions are met:

-   HEAL is upgraded to v2.4.2; see [Upgrading to HEAL v2.4.2](upgrading-to-heal-v2-4-2-guide/index.md). The release is supported only on this version.
-   You have a backup of the `appsone` database in Percona and a snapshot of OpenSearch.
-   You have the user names and passwords for Percona and OpenSearch.

You need these files from the release. HEAL Support provides them.

| File | What it is |
| --- | --- |
| `PerconaSqlFiles.tar` | SQL files for the database migration |
| `consulkeydec2026.tar` | Consul keys |
| `heal-job-executor_1.4.2.tar`<br>`heal-signal-detector_2.3.2.tar`<br>`heal-data-aggregator_1.1.2.tar`<br>`heal-api-service_1.2.0.tar`<br>`heal-ui_1.2.0.tar` | Images of the five modules |
| `PentahoPrpts.tar` | Report files |
| `OStemplates.tar` | OpenSearch index templates |
| `reindexscript.tar` | Scripts that rebuild the existing OpenSearch indexes |

## <span id="migrate-database"></span>To migrate the database {#to-migrate-the-database}

Do these steps on the primary server:

1.  Extract the SQL files:
    
    ```bash
    tar -xf PerconaSqlFiles.tar
    ```
    
2.  Copy these four files to `<a1home>/Appsone_Service/migrate-db/appsone`:
    
    ```text
    20261216044043-add-mst-graphql-queries-data.up.sql
    20261216044043-add-mst-graphql-queries-data.down.sql
    20261217064512-update-app-settings-data.up.sql
    20261217064512-update-app-settings-data.down.sql
    ```
    
3.  Go to the `migrate-db` directory, and run the migration:
    
    ```bash
    cd <a1home>/Appsone_Service/migrate-db
    env 'MIGRATION-DIR=./appsone' \
      SUBNAME=//<percona_ip>:3307/appsone \
      username=<username> password='<password>' \
      java -jar migrate-db.jar --migrate
    ```
    
    The name of the `.jar` file can contain its version, for example `migrate-db-0.1.1.jar`. Use the name that you see in the directory.

4.  After the migration finishes without errors, restart `heal-redis-microservice` and `heal-api-service`:
    
    ```bash
    cd <a1home>/nomadFile
    nomad stop heal-redis-microservice
    nomad run heal-redis-microservice.nomad
    nomad stop heal-api-service
    nomad run heal-api-service.nomad
    ```
    
    In a high-availability installation, do this for the primary and for the secondary job. Their files have names such as `heal-api-service-primary.nomad` and `heal-api-service-secondary.nomad`.

## <span id="update-consul-keys"></span>To update the Consul keys {#to-update-the-consul-keys}

1.  Extract the Consul keys:
    
    ```bash
    tar -xf consulkeydec2026.tar
    ```
    
2.  Update all the keys that are listed in the extracted file.

## <span id="deploy-modules"></span>To deploy the modules {#to-deploy-the-modules}

Deploy these five modules, one after the other:

| Module | Version | Image file |
| --- | --- | --- |
| `heal-job-executor` | 1.4.2 | `heal-job-executor_1.4.2.tar` |
| `heal-signal-detector` | 2.3.2 | `heal-signal-detector_2.3.2.tar` |
| `heal-data-aggregator` | 1.1.2 | `heal-data-aggregator_1.1.2.tar` |
| `heal-api-service` | 1.2.0 | `heal-api-service_1.2.0.tar` |
| `heal-ui` | 1.2.0 | `heal-ui_1.2.0.tar` |

Do these steps for each module on the primary server. The commands show `heal-job-executor` as the example, and they are for Docker. If the server uses Podman, type `podman` instead of `docker`.

1.  Go to the directory that contains the image file, and load the image:
    
    ```bash
    docker load -i heal-job-executor_1.4.2.tar
    ```
    
    The output shows the name of the loaded image.

2.  Tag the image with the address of the image registry:
    
    ```bash
    docker tag <loaded_image> <registry>/heal-job-executor:1.4.2
    ```
    
    For `<loaded_image>`, use the name from step 1. For `<registry>`, use the host name and the port from the `image` line in the Nomad file of the module, for example `<host_name>:8091`.

3.  Push the image to the registry:
    
    ```bash
    docker push <registry>/heal-job-executor:1.4.2
    ```
    
4.  Go to `<a1home>/nomadFile`, open the Nomad file of the module, and change the version in the `image` line:
    
    ```text
    image = "<registry>/heal-job-executor:1.4.2"
    ```
    
5.  Stop the Nomad job, and run it again with the changed file:
    
    ```bash
    nomad stop <job_name>
    nomad run <nomad_file>
    ```
    
    For `<job_name>`, use the name in the `job` line of the Nomad file.

In a high-availability installation, do steps 4 and 5 for the primary and for the secondary Nomad file of each module. For `heal-ui`, the file can be named `ui2x-primary.nomad`.

## <span id="update-reports"></span>To update the report files {#to-update-the-report-files}

Do these steps on the server where the reporting service (`reporting-ds`) runs:

1.  Back up the files in `<a1home>/Appsone_Service/Report_Files/PentahoPrpts`.
2.  Extract the report files:
    
    ```bash
    tar -xf PentahoPrpts.tar
    ```
    
3.  Copy the extracted `.prpt` files to `<a1home>/Appsone_Service/Report_Files/PentahoPrpts`.
4.  Restart the reporting service.

## <span id="update-templates"></span>To update the OpenSearch templates {#to-update-the-opensearch-templates}

1.  Extract the templates, and go to the directory with the extracted files:
    
    ```bash
    tar -xf OStemplates.tar
    ```
    
2.  Update the three templates:
    
    ```bash
    curl -sku '<os_username>:<password>' -X PUT \
      "https://<opensearch_ip>:<port>/_template/heal_anomalies_template" \
      -H 'Content-Type: application/json' \
      --data-binary @heal_anomalies_template.json
    curl -sku '<os_username>:<password>' -X PUT \
      "https://<opensearch_ip>:<port>/_template/heal_signals_template" \
      -H 'Content-Type: application/json' \
      --data-binary @heal_signals_template.json
    curl -sku '<os_username>:<password>' -X PUT \
      "https://<opensearch_ip>:<port>/_template/heal_events_template" \
      -H 'Content-Type: application/json' \
      --data-binary @heal_events_template.json
    ```
    
3.  Make sure that these templates do not also exist as index templates (`_index_template`):
    
    ```bash
    curl -ku '<os_username>:<password>' -X GET \
      "https://<opensearch_ip>:<port>/_index_template/heal_anomalies_template?pretty"
    curl -ku '<os_username>:<password>' -X GET \
      "https://<opensearch_ip>:<port>/_index_template/heal_events_template?pretty"
    curl -ku '<os_username>:<password>' -X GET \
      "https://<opensearch_ip>:<port>/_index_template/heal_signals_template?pretty"
    ```
    
    Each command must return the status 404 with this message, which names the template:
    
    ```text
    "type" : "resource_not_found_exception",
    "reason" : "index template matching [heal_signals_template] not found"
    ...
    "status" : 404
    ```
    
4.  If a command returns a template instead, delete that index template. For example:
    
    ```bash
    curl -ku '<os_username>:<password>' -X DELETE \
      "https://<opensearch_ip>:<port>/_index_template/heal_anomalies_template"
    ```
    

## <span id="reindex"></span>To reindex the existing data {#to-reindex-the-existing-data}

The new templates apply only to indexes that are created later. The incident search with a part of the ID needs them, so rebuild the existing indexes too.

> **Important:** Before you start, make sure that OpenSearch is healthy.

1.  Extract the scripts, and go to the directory with the extracted files:
    
    ```bash
    tar -xf reindexscript.tar
    ```
    
2.  Optional: To see which indexes a script will rebuild, run it with `-n`. This changes nothing. For example:
    
    ```bash
    bash reindex-heal-anomalies.sh -H https://<opensearch_ip>:<port> \
      -u <username> -p '<password>' -k -n
    ```
    
3.  Run the three scripts, one after the other:
    
    ```bash
    bash reindex-heal-anomalies.sh -H https://<opensearch_ip>:<port> \
      -u <username> -p '<password>' -k
    bash reindex-heal-events.sh -H https://<opensearch_ip>:<port> \
      -u <username> -p '<password>' -k
    bash reindex-heal-signals.sh -H https://<opensearch_ip>:<port> \
      -u <username> -p '<password>' -k
    ```
    
    Each script ends with `all done`. If a script stops before that, run it again. It continues with the indexes that are not finished. The option `-k` accepts self-signed certificates.

4.  In the following week, run the same three scripts again. The scripts skip the index of the current week, because HEAL is still writing live data to it.

## <span id="check-deployment"></span>To check the deployment {#to-check-the-deployment}

1.  Check the status of each module that you deployed or restarted:
    
    ```bash
    nomad status <job_name>
    ```
    
2.  In the HEAL UI, open the **Incidents** page. The list has the new **No of Anomalies** column; see [View the Anomaly Life Cycle](view-anomaly-life-cycle.md).
3.  In the search box, type at least five characters from any part of an incident ID. A list of matching IDs opens.

## <span id="audit-report"></span>To generate the HEAL audit report {#to-generate-the-heal-audit-report}

The audit report compares what is configured in HEAL for an account with the data that HEAL received in the last 24 hours. You generate it with the API of the HEAL API Service. To read the report and to correct the problems that it shows, see [HEAL Audit Report](heal-audit-report.md).

1.  On the server where `heal-api-service` runs, get an access token from Keycloak. Use the user name and the password of a HEAL administrator:
    
    ```bash
    KEYCLOAK=https://<keycloak_ip>:<port>/auth/realms/master
    TOKEN=$(curl -sk -X POST \
      -d 'client_id=admin-cli' -d 'grant_type=password' \
      -d 'username=<username>' --data-urlencode 'password=<password>' \
      "$KEYCLOAK/protocol/openid-connect/token" | jq -r .access_token)
    ```
    
    When the token expires, run the command again.

2.  In the same session, set the address and the account:
    
    ```bash
    HEAL_API=https://<heal-api-service_ip>:8087/heal-api-service/v1.0/api
    REPORT=$HEAL_API/accounts/<account_identifier>/audit-report
    ```
    
3.  Generate the report in the format that you need.
    
    XLSX (default):
    
    ```bash
    curl -k --location "$REPORT" \
      --header "Authorization: $TOKEN" --output report.xlsx
    ```
    
    CSV:
    
    ```bash
    curl -k --location "$REPORT?format=csv" \
      --header "Authorization: $TOKEN" --output report.csv
    ```
    
    JSON:
    
    ```bash
    curl -k --location "$REPORT?format=json" \
      --header "Authorization: $TOKEN" --output report.json
    ```
    
4.  Optional: To limit the report to one application, one service or both, add a filter.
    
    One application:
    
    ```bash
    curl -k --location \
      "$REPORT?applicationIdentifier=<application_identifier>" \
      --header "Authorization: $TOKEN" --output report.xlsx
    ```
    
    One service:
    
    ```bash
    curl -k --location \
      "$REPORT?serviceIdentifier=<service_identifier>" \
      --header "Authorization: $TOKEN" --output report.xlsx
    ```
    
    Both:
    
    ```bash
    APP=<application_identifier>
    SERVICE=<service_identifier>
    curl -k --location \
      "$REPORT?applicationIdentifier=$APP&serviceIdentifier=$SERVICE" \
      --header "Authorization: $TOKEN" --output report.xlsx
    ```
    

The report has three parts. In the XLSX file, each part is a sheet. The filters apply only to the first one.

-   **Audit Report:** agent heartbeat, KPI collection and transaction collection for each component instance.
-   **JIM Coverage:** the Java-based component instances, whether a JIM agent covers them, and whether HEAL collects their transactions.
-   **Unconfigured Jaeger Sources:** agents and services that send traces but are not fully configured in HEAL.

These are the main columns of the Audit Report part:

| Column | Description |
| --- | --- |
| Application, Service, HostName, ComponentInstance | The component instance that the row is about, and where it belongs. |
| AgentType, AgentName | The agent of the instance: `ComponentAgent`, `ForensicAgent`, `JIMAgent` or `LogForwarder`. `None` means that the instance has no agent. |
| AgentHeartbeatStatus, AgentLastHeartbeatTime | `Up`, `Down` or `No Data`, and the time of the last heartbeat. `Down` means that the last heartbeat is older than 60 minutes. |
| KpiDataCollection, KpiLastDataTime | `Yes`, `Partial`, `No` or `N-A`, and the time of the last KPI data. `No` means that the last KPI data is older than 60 minutes. |
| TransactionCollection, TxnLastDataTime | `Yes`, `No` or `N-A`, and the time of the last transaction data. |
| KpiCollectionDelay, TxnCollectionDelay | The age of the last data, for example `7 min`. |

To change the limits, update these Consul keys under `service/healapiservice/audit/`:

| Consul key | Default | Use |
| --- | --- | --- |
| `report/lookback/hours` | 24 | The number of hours that the report covers. |
| `heartbeat/freshness/minutes` | 60 | An agent is `Down` when its last heartbeat is older than this. |
| `kpi/freshness/minutes` | 60 | KPI collection is `No` when the last data is older than this. |
