---
title: "Setting Up SAP Connector"
description: "Extract the connector build, load the adapter image, and configure the SAP Connector."
reading_time: 2
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:22.826Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "5c88cc5f-f857-41d7-b2e9-d71792f23b0c"
---

Follow the steps below for setting up the SAP Connector:

> **Note:**  
> This Connector can run on any operating system that supports docker.

1\. Untar **tar.gz** file.

```
tar -xvf connector.tar.gz
```

You get a connector folder that contains the following.

-   **conf.tar file**
-   **ext-system-adapter\_&lt;tag&gt;.tar file**
-   **sql.tar file**

2. **ext-****system-****adapter\_&lt;tag&gt;.tar** file is a Docker image you can load directly in

Execute the following command to load the Docker image.

```
docker load -i ext-system-adapter_<tag>.tar
```

3\. Untar the tar file.

```
tar -xvf conf.tar
```

4\. The conf directory contains all the configuration files as follows:

-   adapter-conf.yaml
-   logback.xml

Update the **adapter-****conf.yaml** file as shown below.

<div class="heal-table-scroll"><table style="width: 100%; border-collapse: collapse; table-layout: fixed; word-wrap: break-word; border-style: solid" border="1px solid rgb(221, 221, 221)" cellpadding="8px"><tbody><tr><th style="border: 1px solid #000000; padding: 8px; width: 32.5313%"><span><strong>Parameter</strong></span></th><th style="border: 1px solid #000000; padding: 8px; width: 67.3725%"><span><strong>Value</strong></span></th></tr><tr><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 32.5313%">className</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 67.3725%">“com.appnomic.heal.etladapter.re positories.AdapterConfigMaster”. Do not modify.</td></tr><tr><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 99.9038%" colspan="2"><strong>properties:</strong></td></tr><tr><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 32.5313%">hibernate.connection.username</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 67.3725%">User name of the SAP.</td></tr><tr><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 32.5313%">hibernate.connection.password</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 67.3725%">Password of the SAP.</td></tr><tr><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 32.5313%">hibernate.connection.autoReconnect</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 67.3725%">“true”. Do not modify.</td></tr><tr><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 32.5313%">hibernate.c3p0.min_size</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 67.3725%">“1”. Do not modify.</td></tr><tr><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 32.5313%">hibernate.c3p0.max_size</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 67.3725%">“3”. Do not modify.</td></tr><tr><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 32.5313%">&nbsp; hibernate.connection.url</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 67.3725%">“jdbc:mysql://&lt;ip-address of Percona&gt;:&lt;port number of Percona&gt;/&lt;SAP schema name&gt;? verifyServerCertificate=false&amp;use SSL=true&amp;requireSSL=true&amp;enab ledTLSProtocols=TLSv1.2&amp;useS erverPrepStmts=true&amp;cacheServe rConfiguration=true”</td></tr><tr><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 99.9038%" colspan="2"><strong>adapterProperties:</strong></td></tr><tr><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 32.5313%">hibernate.connection.username</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 67.3725%">User name of the appsone database.</td></tr><tr><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 32.5313%">hibernate.connection.password</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 67.3725%">Password of the appsone database.</td></tr><tr><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 32.5313%">hibernate.connection.autoReconnect</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 67.3725%">“true”. Do not modify.</td></tr><tr><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 32.5313%">hibernate.c3p0.min_size</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 67.3725%">“1”. Do not modify.</td></tr><tr><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 32.5313%">hibernate.c3p0.max_size</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 67.3725%">“3”. Do not modify.</td></tr><tr><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 32.5313%">hibernate.connection.url</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 67.3725%">jdbc:mysql:// ://&lt;ip-address of appsone DB&gt;:&lt;port number of appsone DB&gt;/appsone</td></tr><tr><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 32.5313%">connector.id</td><td style="border: 1px solid #000000; padding: 8px; vertical-align: top; width: 67.3725%">To get the connector ID, refer to the mst_connector_details table.</td></tr></tbody></table></div>

**For example:**

```
className: "com.appnomic.heal.etladapter.repositories.AdapterConfigMaster"
```

**properties:**

```
hibernate.connection.username: "dbadmin"
hibernate.connection.password: "<password>"
hibernate.connection.autoReconnect: "true"
hibernate.c3p0.min_size: "1"
hibernate.c3p0.max_size: "3"
hibernate.connection.url: "jdbc:mysql://192.0.2.78:3307/dataadapter_sap? verifyServerCertificate=false&useSSL=true&requireSSL=true&enabledTLSProto cols=TLSv1.2,TLSv1.3&useServerPrepStmts=true&cacheServerConfiguration=true"
```

**adapterProperties:**

```
hibernate.connection.username: "dbadmin"
hibernate.connection.password: "<password>"
hibernate.connection.autoReconnect: "true"
hibernate.c3p0.min_size: "1"
hibernate.c3p0.max_size: "3"
hibernate.connection.url: "jdbc:mysql://192.0.2.78:3307/appsone"
connector.id: "5"
```

6\. Create a folder named ‘SAP Connector’ inside the **centralized\_logs folder.**

7. Update the same in the Nomad file:

```
volumes = [ 
 "/opt/Installer/Heal/centralized_logs/sap-connector:/opt/heal/ext-system-adapter/logs",
 "<untarred conf directory path>:/opt/heal/ext-system-adapter/conf"
]
```

8\. **Database Tables:** The SQL files to create and populate all tables are in ***ext-system-adapter-&lt;version&gt;/sql/SAP***.

-   **adapter.sql:** creates adapter framework tables (run first).
-   **sap-adapter-create.sql:** creates SAP-specific tables.
-   **adapter\_sap\_insert.sql:** inserts or seeds SAP-related data into the adapter framework tables.
-   **sap-adapter-insert.sql:** seeds all SAP configuration data.
