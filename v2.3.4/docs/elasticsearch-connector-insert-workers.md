---
title: "1. Insert Workers"
description: "1. Insert Workers in Elasticsearch Connector."
reading_time: 3
updated: "Jul 17, 2026"
updated_iso: "2026-07-17T12:12:03.621Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Mahalya R","initials":"MR"}]
heal_id: "d68dc9b0-2e86-4e17-95d9-3c499ab11e77"
---

#### 1\. Insert Workers {#1-insert-workers}

**a. Extractor:** SQL query for inserting extractor.

```
INSERT INTO adapter_chain_worker
(id, class_path, is_initialized, reload_config)
VALUES
(18,
    'com.appnomic.heal.etladapter.etl.logscan.extractors.LogscanLAKPIExtrac
    tor', 0, 0);
```

**b. Transformer:** SQL query for inserting a transformer.

```
INSERT INTO adapter_chain_worker
(id, class_path, is_initialized, reload_config)
VALUES
(19,
    'com.appnomic.heal.etladapter.etl.heal.transformers.HealKPITransformer'
    , 0, 0);
```

**c. Loader:** If a loader already exists, then don't execute the following query:

```
INSERT INTO adapter_chain_worker
(class_path, is_initialized, reload_config)
VALUES
("com.appnomic.heal.etladapter.etl.heal.loaders.HealKPIHttpLoader", 0,
    0);
```

#### 2\. Insert Chain Configuration {#2-insert-chain-configuration}

```
INSERT INTO adapter_chain_config
(chain_id, sleep_interval, reload_interval_inminutes,
  processor_thread_pool_size, loader_thread_pool_size,
pull_historic_data, historic_start_date, historic_end_date,
  historic_interval, test_start_date, test_end_date,
add_sysout_loader, disable_chain, disable_chain_reload,
  back_pressure_strategy, back_pressure_max_size, delta_inminutes,
extractor_id, pre_processor, chain_thread_pool_size)
VALUES
('LA_Kpi_Extractor', 60, 1, 1, 1, 0, -1, -1, 0, -1, -1, 0, 0, 1,
  'BUFFER', 1024, 1,
(SELECT id FROM adapter_chain_worker WHERE class_path =
  'com.appnomic.heal.etladapter.etl.logscan.extractors.LogscanLAKPIExtrac
  tor'),
'com.appnomic.heal.etladapter.etl.NullPreprocessor', 1);
```

#### 3\. Map Transformer and Loader to Chain {#3-map-transformer-and-loader-to-chain}

**a. Transformer**

```
INSERT INTO worker_chain_mapping (chain_id, worker_id, `order`)
VALUES
((SELECT id FROM adapter_chain_config WHERE chain_id =
  'LA_Kpi_Extractor'), 19, 1);
```

**b. Loader**

```
INSERT INTO worker_chain_mapping (chain_id, worker_id, `order`)
VALUES
((SELECT id FROM adapter_chain_config WHERE chain_id =
  'LA_Kpi_Extractor'),
(SELECT id FROM adapter_chain_worker WHERE class_path =
  'com.appnomic.heal.etladapter.etl.heal.loaders.HealKPIHttpLoader'), 2);
```

#### 4\. Set Worker Parameters {#4-set-worker-parameters}

**a. Extractor Parameters**

Update the value column for name = '**global.filter.field.value**'. 

Give the value of the environment name.

```
INSERT INTO `worker_parameters` (worker_id, name, value) VALUES
  ((select id from adapter_chain_worker where class_path =
  'com.appnomic.heal.etladapter.etl.logscan.extractors.LogscanLAKPIExtra
  ctor'), 'reload-configuration', 'false');
INSERT INTO `worker_parameters` (worker_id, name, value) VALUES
  ((select id from adapter_chain_worker where class_path =
  'com.appnomic.heal.etladapter.etl.logscan.extractors.LogscanLAKPIExtra
  ctor'), "repository", "LogAnalyzerKPIMaster");
INSERT INTO `worker_parameters` (worker_id, name, value) VALUES
  ((select id from adapter_chain_worker where class_path =
  'com.appnomic.heal.etladapter.etl.logscan.extractors.LogscanLAKPIExtra
  ctor'), "logscanEndPointId", "1");
INSERT INTO `worker_parameters` (worker_id, name, value) VALUES
  ((select id from adapter_chain_worker where class_path =
  'com.appnomic.heal.etladapter.etl.logscan.extractors.LogscanLAKPIExtra
  ctor'), "user_name", "healadmin");
INSERT INTO `worker_parameters` (worker_id, name, value) VALUES
  ((select id from adapter_chain_worker where class_path =
  'com.appnomic.heal.etladapter.etl.logscan.extractors.LogscanLAKPIExtra
  ctor'), 'password','<password>');
INSERT INTO `worker_parameters` (worker_id, name, value) VALUES
  ((select id from adapter_chain_worker where class_path =
  'com.appnomic.heal.etladapter.etl.logscan.extractors.LogscanLAKPIExtra
  ctor'), 'ls-scroll-size','500');
INSERT INTO `worker_parameters` (worker_id, name, value) VALUES
  ((select id from adapter_chain_worker where class_path =
  'com.appnomic.heal.etladapter.etl.logscan.extractors.LogscanLAKPIExtra
  ctor'), 'elasticsearch-connfail-retryinterval','60');
INSERT INTO `worker_parameters` (worker_id, name, value) VALUES
  ((select id from adapter_chain_worker where class_path =
  'com.appnomic.heal.etladapter.etl.logscan.extractors.LogscanLAKPIExtra
  ctor'), 'elasticsearch-connfail-maxattempts','-1');
INSERT INTO `worker_parameters` (worker_id, name, value) VALUES
  ((select id from adapter_chain_worker where class_path =
  'com.appnomic.heal.etladapter.etl.logscan.extractors.LogscanLAKPIExtra
  ctor'), "elasticsearch-conn-timeout-in-mills", "10000");
INSERT INTO `worker_parameters` (worker_id, name, value) VALUES
  ((select id from adapter_chain_worker where class_path =
  'com.appnomic.heal.etladapter.etl.logscan.extractors.LogscanLAKPIExtra
  ctor'), "elasticsearch-socket-timeout-in-mills", "900000");
INSERT INTO `worker_parameters` (worker_id, name, value) VALUES
  ((select id from adapter_chain_worker where class_path =
  'com.appnomic.heal.etladapter.etl.logscan.extractors.LogscanLAKPIExtra
  ctor'), 'check.instance.mapper', 'true');
INSERT INTO `worker_parameters` (worker_id, name, value) VALUES
  ((select id from adapter_chain_worker where class_path =
  'com.appnomic.heal.etladapter.etl.logscan.extractors.LogscanLAKPIExtra
  ctor'), 'global.filter.field.name', 'environment');

# TODO: Change value to specific environment name
INSERT INTO `worker_parameters` (worker_id, name, value) VALUES
  ((select id from adapter_chain_worker where class_path =
  'com.appnomic.heal.etladapter.etl.logscan.extractors.LogscanLAKPIExtra
  ctor'), 'global.filter.field.value', 'DEV2');

INSERT INTO `worker_parameters` (worker_id, name, value) VALUES
  ((select id from adapter_chain_worker where class_path =
  'com.appnomic.heal.etladapter.etl.logscan.extractors.LogscanLAKPIExtra
  ctor'), 'multi.search.bucket.size', '100');

INSERT INTO `worker_parameters` (worker_id, name, value) VALUES
  ((select id from adapter_chain_worker where class_path =
  'com.appnomic.heal.etladapter.etl.logscan.extractors.LogscanLAKPIExtra
  ctor'), 'mst.component.names', 'SpringBoot');

# this is to disable the reload configuration from adapte_chain_config
  and load the db details from extract() to avoid the thread race
  condition between intialize() and extract().
INSERT INTO `worker_parameters` (worker_id, name, value) VALUES
  ((select id from adapter_chain_worker where class_path =
  'com.appnomic.heal.etladapter.etl.logscan.extractors.LogscanLAKPIExtra
  ctor'), 'is.execute.initialize', 'true');
```

**b. Transformer Parameters**

```
INSERT INTO `worker_parameters` (worker_id,     name, value) VALUES ('19',
  'repository', 'LogAnalyzerKPIMaster');
INSERT INTO `worker_parameters` (worker_id,     name, value) VALUES ('19',
  'AppsoneRepository', 'AppsoneRepository');
INSERT INTO `worker_parameters` (worker_id,     name, value) VALUES ('19',
  'domain', 'elasticsearch');
INSERT INTO `worker_parameters` (worker_id,     name, value) VALUES ('19',
  'default-instance', 'dummy_instance');
INSERT INTO `worker_parameters` (worker_id,     name, value) VALUES ('19',
  'default-agent', 'dummy_agent');
INSERT INTO `worker_parameters` (worker_id,     name, value) VALUES ('19',
  'reload-configuration', 'true');
INSERT INTO `worker_parameters` (worker_id,     name, value) VALUES ('19',
  'KPI_MAPPING_BY_IDENTIFIER', 'TRUE');
```

**c. Loader Parameters**

If a loader already exists, then don't execute the following query:

```
INSERT INTO `worker_parameters` (`worker_id`, `name`, `value`) VALUES
  ((select id from adapter_chain_worker where class_path =
  'com.appnomic.heal.etladapter.etl.heal.loaders.HealKPIHttpLoader'),
  'reload-configuration', 'true');
INSERT INTO `worker_parameters` (`worker_id`, `name`, `value`) VALUES
  ((select id from adapter_chain_worker where class_path =
  'com.appnomic.heal.etladapter.etl.heal.loaders.HealKPIHttpLoader'),
  'data.receiver.kpi.endpoint', 'https://haproxy-node1.example:9998/raw-
  agents-kpi-data');
```

#### 5\. Define endpoint details: To define Elasticsearch or OpenSearch endpoint details in the a1\_logscan\_endpt, replace &lt;ip&gt;, &lt;port&gt;, and &lt;protocol (HTTP or HTTPS)&gt; with your actual endpoint details. {#5-define-endpoint-details-to-define-elasticsearch-or-opensearch-endpoint-details-in-the-a1-logscan-endpt-replace-ip-port-and-protocol-http-or-https-with-your-actual-endpoint-details}

```
INSERT INTO `a1_logscan_endpt` (`id`, `host`, `port`, `protocol`)
VALUES ('1', '<ip>', '<port>', '<protocol http or https>');
```
