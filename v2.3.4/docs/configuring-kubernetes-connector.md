---
title: "Configuring Kubernetes Connector"
description: "Import HEAL SSL certificates into the keystore to configure the Kubernetes Connector."
reading_time: 5
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:21.864Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "8fd32e4a-ab5f-43c2-bb4f-e599557a32b2"
---

Follow the below steps to configure the Kubernetes connector:

1.  Import HEAL certificate to the Keystore for GRPC/HAPROXY and Control Center.
    
    Procedure:
    
    Generate the SSL certificate from the server using the following command.
    
    ```
    echo -n | openssl s_client -connect '<SERVERIP>:<PORT>' | sed -ne
    '/-BEGIN CERTIFICATE-/,/-END CERTIFICATE-/p' >
    /tmp/<servicename>.crt
    ```
    
    Please replace the following:
    
    &lt;SERVERIP&gt;:&lt;PORT&gt;: The IP and PORT of GRPC/HAPROXY and Control Center.
    
    Import the certificate into the Java cacerts keystore using the following command.
    
    ```
    keytool -import -trustcacerts -keystore
    <JAVA_HOME>/jre/lib/security/cacerts -storepass changeit -noprompt -
    alias <servicename> -file /tmp/<servicename>.crt
    ```
    
    Make a copy of your cacerts file to config directory.
    
    ```
    cp <JAVA_HOME>/jre/lib/security/cacerts <Connector Build
    path>/config/
    ```
    
    This is needed to push KPIs to HEAL over SSL.
    
2.  Update values of fields from insert statements in adapter\_kubernetes\_dao\_data\_insert.sql file for below tables.
    
    ```
    heal_instance_creation_payload
    kubernetes_config
    prometheus_application
    Heal_access_token
    prometheus_kpi_response_path
    prometheus_query_filters
    prometheus_kpis
    prometheus_application_kpi_map
    heal_kpis
    domain_to_heal_kpi_mappings
    a1_logscan_endpt
    ```
    
    Following tables are part of data adapter MySQL database.
    
    1.  heal\_instance\_creation\_payload table:

| DB Column | Description |
| --- | --- |
| id | Unique identifier of a row in the table. |
| image | The name of the image to be monitored in Kubernetes. |
| namespace | Enter the NameSpace to monitor in Kubernetes. |
| host\_ins\_component\_na me | Component name for the creation of host instance in Heal server. |
| host\_ins\_component\_ve rsion | Component version for the creation of host instance in Heal server. |
| host\_ins\_service\_identif ier | Service identifier for the creation of host instance in Heal server. |
| component\_ins\_compon ent\_name | Component name for creation of component instance in Heal server. |
| component\_ins\_compon ent\_version | Component version for the creation of component instance in Heal server. |
| component\_ins\_service \_identifier | Service identifier for the creation of component instance in Heal server. |

Note: Based on the above configurations, Kubernetes creates the component and host pods in the Heal and then sends the data to the pods.

1.  kubernetes\_config table:

| DB Column | Description |
| --- | --- |
| id | Unique identifier of a row in the table. |
| file\_name | File names for the Kubernetes connection. Config file, client.crt, client.key (Do not modify the file names) Refer to Prerequisites. |
| kube\_config | The file content of the above files. And Config file content has to be encoded in Base64. Refer to Prerequisites. |

1.  prometheus\_application table:

| DB Column | Description |
| --- | --- |
| id | Unique identifier of a row in the table. |
| application\_id | Enter the application\_id. |
| host\_port | Host and port number of Prometheus. |
| username | User name of Prometheus. |
| password | Password of Prometheus. |

1.  Heal\_access\_token table:

| DB Column | Description |
| --- | --- |
| id | Unique identifier of a row in the table. |
| application\_id | For application\_id refer to table B. |
| host\_port | Ip and port number of Heal . |
| client\_id | Client Id of Heal. |
| user\_name | User name of Heal. |
| password | Password of Heal. |
| grant\_type | Grant type of Heal. |

1.  prometheus\_kpi\_response\_path table:

| DB Column | Description |
| --- | --- |
| id | Unique identifier of a row in the table. |
| host\_or\_comp | Enter the host and component. Refer to Prerequisites. |
| uid | Enter the uid of the host and compoenent. Refer to Prerequisites. |
| service\_name | Enter the service\_name parameter in the response. Refer to Prerequisites to take the service\_name. |
| kpi\_name | Enter the kpi\_name parameter in the response. Refer to Prerequisites. |
| pod\_name | Enter the pod\_name parameter in the response. Refer to Prerequisites. |
| pod\_namespace | Enter the pod\_namespace parameter in the response. Refer to Prerequisites. |

1.  prometheus\_query\_filters table:

| DB Column | Description |
| --- | --- |
| id | Unique identifier of a row in the table. |
| host\_or\_comp | Enter the host and component. Refer to table E. |
| query | Add the query key of the Prometheus. |
| query\_value | Add the query value of the Prometheus. |

1.  prometheus\_kpis table:

| DB Column | Description |
| --- | --- |
| id | Unique identifier of a row in the table. |
| metric | Metric names of Prometheus. |
| host\_or\_comp | Enter the host and component. If the above metrices belongs to host, specify the host. If the the above metrices belongs to component, specify the comp. |

1.  prometheus\_application\_kpi\_map table:

| DB Column | Description |
| --- | --- |
| id | Unique identifier of a row in the table. |
| application\_id | Application id from Prometheus\_application table. Refer to table C. |
| kpi\_id | Enter the Id from Prometheus\_kpis table. Refer to table G. |

1.  heal\_kpis table:

| DB Column | Description |
| --- | --- |
| id | Unique identifier of a row in the table. |
| kpi\_id | Heal KPI IDs. |
| kpi\_name | Heal KPI names. |
| kpi\_identifier | Heal KPI identifier. |
| is\_group | By default the value is ‘0’. |
| group\_name | By default the value is ’empty’. |

1.  domain\_to\_heal\_kpi\_mappings table:

| DB Column | Description |
| --- | --- |
| id | Unique identifier of a row in the table. |
| domain | This indicates domain of Prometheus KPI. |
| heal\_kpi\_id | This contains value from kpi\_id column from heal\_kpis table. Refer to table I. |
| src\_kpi\_id | This contains value from id column from metrix table. Refer to id of table G. |

1.  a1\_logscan\_endpt table:

| DB Column | Description |
| --- | --- |
| id | Unique identifier of a row in the table. |
| host | Enter elastic host address. |
| port | Enter the elastic port. |
| protocol | http or https By default http. |

1.  Update values of fields from insert statements in adapter\_kubernetes\_insert.sql file for below tables.
    
    ```
    adapter_chain_repository
    worker_parameters
    ```
    
    1.  adapter\_chain\_repository table:

| DB Column | Description |
| --- | --- |
| id | Unique identifier of a row in the table. |
| name | Name of the Kubernetes repository. Do not modify. |
| class\_path | Class name of Kubernetes repository. Do not modify. |
| user\_name | User name to connect to SQL server. |
| password | Password to connect to SQL server. |
| auto\_reconnect | It can be true or false. Default value is true. Do not modify. If value of this attribute is true, Java module connects to SQL server. |
| cpool\_min\_size | This is the minimum number of retries. This indicates the minimum number of times Java module tries to connect to SQL server till the connection succeeds. |
| cpool\_max\_size | This is the maximum number of retries. This indicates the maximum number of times Java module tries to connect to SQL server till the connection succeeds. |
| connection\_url | Java module connects to SQL server through JDBC connection. Specify the URL as follows: jdbc:mysql://&lt;mysql server ip address&gt;:&lt;mysql server port&gt;/&lt;DT DB name&gt; Example – jdbc:mysql://127.0.0.1:3306/dataadapter |

1.  worker\_parameters table, update the below queries:
    
    ```
    update worker_parameters set value="{ token_url}" where id = 4;
    update worker_parameters set value="{ delete_url }" where id = 5;
    update worker_parameters set value="{ create_url }" where id= 6;
    update worker_parameters set value="{ log_forwarder_agent}" where id
    = 8;
    update worker_parameters set value="{ PrometheusBaseURL}" where id =
    54;
    update worker_parameters set value="{ index-pattern}" where id=101;
    update worker_parameters set value="{elastic_query}" where id=113;
    update worker_parameters set value="{ user_name}" where id=114;
    update worker_parameters set value="{password}" where id=115;
    update worker_parameters set value="{date and time}" where id=118;
    ```
