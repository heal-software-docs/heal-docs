---
title: "Configuring AppDynamics Connector"
description: "Configure the AppDynamics Connector by running its SQL scripts and adding application entries."
reading_time: 7
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:22.669Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "add14a5d-beaa-4030-9bc2-0fd5b37def47"
---

Follow the below steps to configure AppDynamics Connector:

1.  The AppD folder contains the following files.
    
    File
    
    ```
    adapter_dao_sql.sql
    adapter_appdynamics_insert.sql
    adapter.sql
    adapter_appdynamics_dao_data_insert.sql
    ```
    
2.  Execute the following scripts.
    
    ```
    adapter_dao_sql.sql
    adapter.sql
    adapter_appdynamics_insert.sql
    ```
    
3.  Add a new application entry in the adapter\_appdynamics\_dao\_data\_insert.sql file as follows.
    1.  Application values:
        
        ```
        insert into appdynamics_application values ('<table row
        identifier>', '<application id>', '<application name>',
        '<organization name>', '<password>', '<username>','<application
        instance identifier>',"<node>","<log agent instance name>",' ',
        <value for API KEY ENABLE>,null,'<client secret key value>');
        ```
        
        &lt;node&gt; – If you need to provide all the nodes, put ‘\*’ here otherwise provide a specific node identifier.
        
        &lt;value for API KEY ENABLE&gt; – This can be true or false. If you set the value to true, then provide &lt;client secret key value&gt; in the above insert statement. If you set the value to false, then provide ‘ ‘ for &lt;client secret key value&gt; in the above insert statement.
        
    2.  KPI values
        
        ```
        insert into appdynamics_kpis values (<table row identifier>, "<KPI
        aggregator>","<KPI string>", "<type of aggregation>", "<aggregation
        level>");
        ```
        
        &lt;type of aggregation&gt; – This can be average, sum, min, or max
        
        &lt;aggregation level&gt; – This indicates whether you need to monitor specific metrics at the instance level or application level. Provide “instance” for the instance level, or provide “application” for the application level.
        
        &lt;KPI aggregator&gt; – This is the actual name of the KPI.
        
        &lt;KPI string&gt; – This is the name of the category of the KPI.
        
        For Example: CPU, Memory, etc.
        
    3.  KPI Map values.
        
        ```
        insert into appdynamics_application_kpi_map values (<table row
        identifier>, <application identifier>, <KPI identifier>);
        ```
        
        There are multiple KPIs associated with multiple applications. Provide which KPIs to be monitored for which application.
        
    4.  Map the client instances with HEAL component agent instances.
        
        The creation of instances and component agents is done from the Control Center UI.
        
        ```
        insert into a1_logscan_heal_instance_mapper values ("<client
        instance>","<component agent identifier>","<HEAL component instance
        identifier>");
        ```
        
4.  Execute adapter\_appdynamics\_dao\_data\_insert.sql script.
5.  The following tables are part of the dataadapter\_appdynamics MySQL database.
    1.  appdynamics\_application\_kpi\_map table

| DB Column | Description |
| --- | --- |
| ID | Row identifier |
| application\_id | This is the ID from the appdynamics\_application table. |
| kpi\_id | This is the ID from the appdynamics\_kpis table. |

1.  appdynamics\_kpis table

| DB Column | Description |
| --- | --- |
| ID | Row identifier |
| kpi\_aggregator | This is the actual name of the KPI. |
| kpi\_string | This is the name of the category of the KPI. Example: CPU, Memory etc. |
| kpi\_type | This is the type of the KPI. |
| aggregation\_level | This indicates whether you need to monitor specific metric at instance level or application level. Provide “instance” for instance level, or provide “application” for application level. |

1.  appdynamics\_application table

| DB Column | Description |
| --- | --- |
| ID | Row identifier |
| application\_id | This is the identifier of the application which AppDynamics system monitors. |
| application\_name | This is the name of the application which AppDynamics system monitors. |
| organization | This is the name of the client organization. |
| password | This is the password to access AppDynamics account. |
| username | This is the username to access AppDynamics account. |
| application\_instance | Application can have more than one instances running. Specify the application instance which AppDynamics system monitors. |
| node | Node is an instance of JVM. One instance of JVM is one node. |
| log\_agent | Log agent instance name. |
| api\_key | This is the token which AppDynamics connector generates. |
| api\_key\_enable | If the value for this field is true, then connector generates the token. If it is false, then user logins to AppDynamics system using username and password and token is not applicable. |
| api\_key\_expiry\_date | Default validity period for the token is 1 day and the maximum validity period is 30 days. Connector automatically generates the new token post expiry of the old token. |
| client\_secret\_key | Refer following link to generate the client secret key. https://docs.appdynamics.com/21.3/en/extend- appdynamics/appdynamics-apis/api-clients |

1.  adapter\_chain\_config table
    
    This table contains configurations required for a specific chain. Adapter executes a chain. Adapter can contain multiple chains which execute sequentially.
    

| DB Column | Description |
| --- | --- |
| ID | Row identifier |
| sleep\_interval | This is in seconds. This is specific to the chain and not to the component. This is the frequency at which the Adapter checks for data in the Source system. Elasticsearch is the source for a few chains, but not all. |
| reload\_interval\_inminutes | The frequency at which in-memory data gets refreshed with the Master data of the chain from the DB. This is applicable only when the reload- configuration attribute is set to true. This avoids the adapter restart. |
| processor\_thread\_pool\_size | A combination of these attributes specifies the number of threads executing the chain. |
| loader\_thread\_pool\_size |  |
| test\_start\_date | This needs to be null. |
| test\_end\_date | This needs to be null. |
| add\_sysout\_loader | Do not modify. |
| disable\_chain | Set this to true if you need to disable the chain. In this case, the Adapter does not execute this chain. |
| back\_pressure\_strategy | Do not modify. |
| back\_pressure\_max\_size | Do not modify. |
| delta\_inminutes | This is in minutes. This is the delta for real time data ingestion. This applies to all the chains. It takes time for real-time data to be available in DB. Query for data in DB after (current time – delta) interval. |

| extractor\_id | This is the identifier for the Extractor. worker\_chain\_mapping table uses this value. |
| --- | --- |
| pre\_processor | The adapter preprocesses data before transforming. Do not change this value. The default value is com.appnomic.heal.etladapter.etl.NullPrepro cessor. |
| chain\_id | This is the identifier of the chain. It is a string. For Example: SQL Txns |
| pull\_historic\_data | The Connector can fetch historical or fresh data from the SQL database. It can be either 0 or 1. 1 indicates the connector fetches old data from the SQL database. |
| historic\_start\_date | This is the date from which the connector fetches the historical data. The value should be epoch in milliseconds. |
| historic\_end\_date | This is the date up to which the connector fetches the historical data. The value should be epoch in milliseconds. |
| historic\_interval | This is the interval in minutes for which the connector pulls the historical data. |
| disable\_chain\_reload | This is to enable or disable the chain configuration reload. It can be either 0 or 1. |

1.  adapter\_chain\_worker table
    
    This table is for extracting, transforming, and loading data. This table indicates the workers that the chain uses.
    

| DB Column | Description |
| --- | --- |
| id | Row identifier |
| class\_path | This is the complete path of the class. Do not Modify. |
| is\_initialized | This indicates whether a class needs initialization. Do not modify. Can be true or false. |
| reload\_config | This indicates if the config needs to reload. Do not modify. Can be true or false. |

1.  adapter\_chain\_repository table
    
    This is the repository from which the adapter chain gets relevant chains and workers. The worker can be an extractor, transformer, or a loader. One chain has one extractor, one transformer, and one loader.
    

| DB Column | Description |
| --- | --- |
| id | Row identifier |
| name | Name of the repository. Do not modify. |
| class\_path | Complete path of class. Do not modify. |
| user\_name | Username to connect to MySQL. |
| password | Password to connect to MySQL. |
| auto\_reconnect | Do not modify. |
| cpool\_min\_size | Do not modify. |
| cpool\_max\_size | Do not modify. |
| connection\_url | Specify this as “jdbc:mysql://&lt;SQL Database IP&gt;:&lt;SQL Server port&gt;/” |

1.  adapter\_extended\_config table
    
    This table contains other configurations required for a specific chain. Currently, it contains only the log directory path.
    

| DB Column | Description |
| --- | --- |
| id | Row identifier. |
| csv\_dir | Do not modify. |

1.  worker\_chain\_mapping table
    
    This table contains the mapping of workers to a chain and the sequence of workers within a chain.
    

| DB Column | Description |
| --- | --- |
| id | Row identifier. |
| chain\_id | Row identifier from adapter\_chain\_config table. |
| worker\_id | Row identifier from adapter\_chain\_worker table. |
| order | Sequence number of the mapping between workers and the chain. Adapter uses this sequence during execution. |

1.  worker\_parameters table
    
    This table contains the parameters required to configure a worker. It stores key- value pairs in a row.
    

| DB Column | Description |
| --- | --- |
| id | Row identifier |
| worker\_id | Row identifier from adapter\_chain\_worker table. |
| name | Name of the config field. |
| value | Value of the config field. |

1.  a1\_logscan\_heal\_instance\_mapper table

| DB Column | Description |
| --- | --- |
| logscan\_instance\_name | Instance from which adapter collects data. Format should be &lt;application name of IIB-message flow name of IIB&gt; for IIB 11 version and &lt;Execution Group of IIB- Message Flow name of IIB&gt; for IIB 10 version. |
| heal\_agent\_uid | Unique identifier of HEAL agent |
| heal\_instance\_name | Identifier of the component instance created in HEAL |
