---
title: "Ollama LLM KPI reference"
description: "KPI names, identifiers, units and descriptions for Ollama LLM in the HEAL component inventory."
reading_time: 1
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:58.088Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "db89ed34-0773-4573-b0cf-fa8237170d1d"
---

Component key: `Ollama LLM`. Inventory type: Services.

## CPU {#cpu}

Category identifier: `Ollama_CPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CPU Utilization | `Ollama_CPU_Utilization` | Percentage | CPU utilization percentage reported for the loaded model. |

## GPU {#gpu}

Category identifier: `Ollama_GPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Model VRAM Usage | `Ollama_Model_VRAM_Usage` | Gigabytes | Amount of GPU video memory used by the loaded model. |
| GPU Utilization | `Ollama_GPU_Utilization` | Percentage | GPU utilization percentage reported for the loaded model. |

## Model {#model}

Category identifier: `Ollama_MODEL`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Model Size | `Ollama_Model_Size` | Gigabytes | Size of the installed model on disk. |
| Model Memory Size | `Ollama_Model_Memory_Size` | Gigabytes | Total memory size reported for the loaded model. |
| Model Parameter Size | `Ollama_Model_Parameter_Size` | Gigabytes | Number of model parameters, for example 70.6 billion parameters. |

## Ollama Availability {#ollama-availability}

Category identifier: `Ollama_SERVER_Availability`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Ollama Server Status | `Ollama_Server_Status` | Count | Indicates whether the Ollama API server is running. true = UP, false = DOWN. |
| Ollama Responds Status | `Ollama_Model_Responds_Status` | Count | Indicates whether the Ollama API server is Responds. true = UP, false = DOWN. |
| Model Installed Status | `Ollama_Model_Installed_Status` | Count | Indicates whether the configured LLM model is installed. |
| Model Loaded Status | `Ollama_Model_Loaded_Status` | Count | Indicates whether the configured model is currently loaded in Ollama. |
| Overall Health Status | `Ollama_Overall_Health_Status` | Count | Overall health indicator of the LLM monitoring service. true = healthy; false = unhealthy. |

## Server {#server}

Category identifier: `Ollama_SERVER`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Ollama API Response Time | `Ollama_API_Response_Time` | Milliseconds | Time taken by the Ollama API to respond to the health check. |
| Overall Service Status | `Ollama_Overall_Service_Status` | Count | Overall health service status returned by the health endpoint. Values include UP and DOWN. |
