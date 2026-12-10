---
title: "Configure and Validate Event Correlation"
description: "Enable correlation baselines and validate incidents after deploying AIOps components."
reading_time: 4
updated: "Dec 7, 2026"
updated_iso: "2026-12-07T11:24:37.677Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "f5ad1047-023d-4ec5-a176-cc365d46d82f"
---

## Post Installation {#post-installation}

After deploying all AIOps components, follow the steps below to enable and configure the core AIOps features.

### 1\. Verify Core HEAL Services {#1-verify-core-heal-services}

Ensure the following services are running on the HEAL server:

-   correlation-engine
-   minio
-   mlflow
-   event-graph-generator
-   heal-llm-integration-service

Ensure the following services are running on LLM server (GPU):

-   AIOps server
-   Ragpoc-new
-   Nginx

> **Note:**
> 
> Make sure these services are running the latest stable builds.

### 2\. Configure Event Correlation {#2-configure-event-correlation}

#### Step 1: Create the Baseline Model for non-Kubernetes applications. {#step-1-create-the-baseline-model-for-non-kubernetes-applications}

Before creating a model, ensure 10–15 days of anomaly data is available in OpenSearch.

a. Run the API to schedule model creation:

```bash
curl -X 'POST' \
  'http://0.0.0.0:5080/mle/api/v1/correlation_search/baseline/schedule' \
  -H 'accept: application/json' \
  -H 'Content-Type: application/json' \
  -d '{
  "account_identifier": [
    "string"
  ],
  "application_identifiers": [
    "string"
  ],
  "user_tag": "string",
  "from_date": "YYYY-MM-DD HH:MM:00",
  "to_date": "YYYY-MM-DD HH:MM:00",
  "time_zone": "Asia/Kolkata",
  "create_model": false,
  "is_micro_service": false
}'
```

**Field Descriptions:**

-   `<correlation_ip>` – IP of the correlation engine
-   `account_identifier` – Your HEAL account ID
-   `application_identifiers` – List of application IDs (comma-separated)
-   `user_tag` – A label used to track the model in MLflow
-   `from_date, to_date` – The range of anomaly data in OpenSearch
-   `create_model` – Must be set to true.
-   `is_micro_service:` Must be set to false.

For Example:

-   **Application identifier:**
    -   Single identifier: \[“eac9gc8a-gd0a-4c77-a6cb-a3985002dfb2"\]
    -   Multiple identifier: \["eab9fx8a-ed0a-4b77-a6cb-a3985922dfb2","61b9258e-9185-4557-b19d-fb0ceea695c7","209cfcbe-e883-4421-b7ec-ff0c9ed87c3b"\]
-   **User tag:** enter the name of choice
-   **From-date and to-date:** Select the duration of your data availability in OpenSearch anomalies index.

```bash
curl -X 'POST' \
  'http://0.0.0.0:5088/mle/api/v1/correlation_search/baseline/schedule' \
  -H 'accept: application/json' \
  -H 'Content-Type: application/json' \
  -d '{
  "account_identifier": [
    "example"
  ],
  "application_identifiers": ["eac9gc8a-gd0a-4c77-a6cb-a3985002dfb2"],
  "user_tag": "aiops_XYZ",
  "from_date": "2025-10-01 00:00:00",
  "to_date": "2025-10-01 00:00:00",
  "time_zone": "Asia/Kolkata",
  "create_model": true,
  "is_micro_service": false
}'
```

> **Note:**
> 
> For incremental baseline, when a huge duration of anomaly data is available, split the duration as required. But during the process, to ensure the completion of the initial/previous batch data – check in the event correlation centralized logs. Also ensure to keep the same user tag.
> 
> Create model: Ensure the value is True (default value).
> 
> Note: For incremental baseline, ensure the last iteration’s model value should be true.

#### Step 2: Create the Baseline Model for Kubernetes applications. {#step-2-create-the-baseline-model-for-kubernetes-applications}

Before creating a model, ensure 10–15 days of SDG data is available in OpenSearch.

a. Run the API to schedule model creation:

```bash
curl -X 'POST' \
  'http://0.0.0.0:5080/mle/api/v1/correlation_search/baseline/schedule' \
  -H 'accept: application/json' \
  -H 'Content-Type: application/json' \
  -d '{
  "account_identifier": [
    "string"
  ],
  "application_identifiers": [
    "string"
  ],
  "user_tag": "string",
  "from_date": "YYYY-MM-DD HH:MM:00",
  "to_date": "YYYY-MM-DD HH:MM:00",
  "time_zone": "Asia/Kolkata",
  "create_model": false,
  "is_micro_service": true
}'
```

**Field Descriptions:**

-   `<correlation_ip>` – IP of the correlation engine
-   `account_identifier` – Your HEAL account ID
-   `application_identifiers` – Parent application ID.
-   `user_tag` – Provide the same value as in the consul key.
-   `from_date, to_date` – The range of anomalies data in OpenSearch (ensure SDG data is present to support accurate correlation).
-   `create_model` – Must be set to true.
-   `is_micro_service:` Must be set to true.

For Example:

-   **Application identifier:**
    -   Single parent identifier: \[“eac9gc8a-gd0a-4c77-a6cb-a3985002dfb2"\]
    -   Multiple parents’ identifier: \["eab9fx8a-ed0a-4b77-a6cb-a3985922dfb2","61b9258e-9185-4557-b19d-fb0ceea695c7","209cfcbe-e883-4421-b7ec-ff0c9ed87c3b"\]
-   **User tag:** enter the name of choice
-   **From-date and to-date:** Select the duration of your data availability in OpenSearch anomalies index (SDG data is present to support accurate correlation).

```bash
curl -X 'POST' \
  'http://0.0.0.0:5088/mle/api/v1/correlation_search/baseline/schedule' \
  -H 'accept: application/json' \
  -H 'Content-Type: application/json' \
  -d '{
  "account_identifier": [
    "example"
  ],
  "application_identifiers": ["eac9gc8a-gd0a-4c77-a6cb-a3985002dfb2"],
  "user_tag": "aiops_XYZ",
  "from_date": "2025-10-01 00:00:00",
  "to_date": "2025-10-01 00:00:00",
  "time_zone": "Asia/Kolkata",
  "create_model": true,
  "is_micro_service": true
}'
```

> **Note:**
> 
> For incremental baseline, when a huge duration of anomaly data is available, split the duration as required. But during the process, to ensure the completion of the initial/previous batch data – check in the event correlation centralized logs. Also ensure to keep the same user tag.
> 
> Create model: Ensure the value is True (default value).
> 
> Note: For incremental baseline, ensure the last iteration’s model value should be true.

#### Step 3: Promote the Model to Production {#step-3-promote-the-model-to-production}

1\. Open the MLflow UI:

```text
http://<mlflow_ip>:9002
```

2\. On the **Experiments** page, find the experiment for your model by its user\_tag, and click it.

![MLflow Experiments page](https://docs.healsoftware.ai/v2.4.2/assets/media/id_aiops_mlflow3_experiments_marked.png)

3\. On the **Runs** page, click the registered model in the **Models** column.

![Runs page of an experiment, with the registered model in the Models column](https://docs.healsoftware.ai/v2.4.2/assets/media/id_aiops_mlflow3_runs_marked.png)

4\. On the model version page, click the **Stage** value, then click **Transition to → Production**.

> **Note:**
> 
> Ensure the New model registry UI toggle is disabled to view the Stage option.

![Model version page with the Stage menu open](https://docs.healsoftware.ai/v2.4.2/assets/media/id_aiops_mlflow3_stage_menu_marked.png)

5\. In the **Stage transition** dialog, select the **Transition existing Production model version to Archived** check box, then click **OK**.

![Stage transition dialog for Production](https://docs.healsoftware.ai/v2.4.2/assets/media/id_aiops_mlflow3_stage_dialog_marked.png)

6\. The version’s **Stage** changes to **Production**. To see the stage of every version of the model, click the model name in the breadcrumb at the top of the page.

### 3\. Enable Real-Time Correlation {#3-enable-real-time-correlation}

#### Step 1: Route ML signals to correlation engine {#step-1-route-ml-signals-to-correlation-engine}

For the application in which we want to divert the data flow, towards the correlation engine to generate the ML signals, Run the following SQL:

```sql
update application_settings set signal_anomalies_id=411 where application_id in (<'application ids'>);
```

**For example:**

```sql
update application_settings set signal_anomalies_id=411 where application_id in ('6101','6183','6228','6135','6100');
```

#### Step 2: Revert if needed {#step-2-revert-if-needed}

Use the following SQL to disable real-time signals:

```sql
update application_settings set signal_anomalies_id=412 where application_id in (<'application ids'>);
```

**For example:**

```sql
update application_settings set signal_anomalies_id=412 where application_id in ('6101','6183','6228','6135','6100');
```

> **Note:**
> 
> Ensure the following consul key value is same as user\_tag value set during the baseline.

```text
service/correlation/usertag
```

### 4\. Validate Incident Correlation in the HEAL UI {#4-validate-incident-correlation-in-the-heal-ui}

Check the incident page to ensure the event correlation is working as below:

![HEAL UI incident page showing ML-based event correlation](https://docs.healsoftware.ai/v2.4.2/assets/media/id_aiops_incident_validate.png)

**For example:**

Incident number will have ML string in between: `P-ML-4-XXXX-173-0-XXXXXX`

The Incident number without ML string in between is not generated by ML: `P-4-XXXX-173-0-XXXXXX`

This confirms that real-time ML-based correlations are active and operational.
