---
title: "Setting Up AppDynamics Connector"
description: "Extract the connector package, load its Docker image, and configure it."
reading_time: 2
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:22.206Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "c1cad554-fe0c-44c2-929a-54727d7582f7"
---

Follow the below steps to set up AppDynamics connector:

Note: This connector can run on any operating system that supports docker.

1.  Untar connector.tar.gz file.
    
    ```
    tar -xvf connector.tar.gz
    ```
    
    You get the connector folder which contains the following files:
    
    ```
    conf.tar file
    sql.tar file
    ext-system-adapter_<tag>.tar file
    ext-system-adapter_<tag>.tar file is a docker image which you can
    load directly in docker.
    ```
    
2.  Execute the following command to load the docker image.
    
    ```
    docker load -i ext-system-adapter_<tag>.tar
    ```
    
3.  Untar conf.tar and sql.tar files.
    
    ```
    tar -xvf conf.tar
    tar -xvf sql.tar
    ```
    
4.  conf folder contains all the configuration files of the connector. conf folder contains adapter-conf.yaml, importCert.sh, and logback.xml files.
    
    sql folder contains folder AppD folder.
    
5.  Create a folder named logs inside the connector folder.
6.  Update the adapter-conf.yaml file as shown below.

|  |  |  |
| --- | --- | --- |
|  | Parameter | Value |
|  | className | “com.appnomic.heal.etladapter.reposit ories.AdapterConfigMaster”. Do not modify. |
|  | properties: |  |
|  | hibernate.connection.username | User name of the Database. |
|  | hibernate.connection.password | Password of the Database. |
|  | hibernate.connection.autoReconnect | “true”. Do not modify. |
|  | hibernate.c3p0.min\_size | “1”. Do not modify. |
|  | hibernate.c3p0.max\_size | “3”. Do not modify. |
|  | hibernate.connection.url | “jdbc:mysql://&lt;ip-address of Percona&gt;: &lt;port number of Percona&gt;/&lt;AppD schema name&gt;? verifyServerCertificate=false&amp;useSSL =true&amp;requireSSL=true&amp;enabledTLSP rotocols=TLSv1.2&amp;useServerPrepStm ts=true&amp;cacheServerConfiguration=tru e” |
|  | adapterProperties: |  |
|  | hibernate.connection.username | User name of the appsone database. |
|  | hibernate.connection.password | Password of the appsone database. |
|  | hibernate.connection.autoReconnect | “true”. Do not modify. |
|  | hibernate.c3p0.min\_size | “1”. Do not modify. |
|  | hibernate.c3p0.max\_size | “3”. Do not modify. |
|  | hibernate.connection.url | jdbc:mysql:// ://&lt;ip-address of appsone DB&gt;:&lt;port number of appsone DB&gt;/appsone |
|  | connector.id | To get the connector id, run this query: select \* from mst\_connector\_details where name=’Appdynamics’;. |
|  |  |

For Example: className: “com.appnomic.heal.etladapter.repositories.AdapterConfigMaster” properties: hibernate.connection.username: “dbadmin” hibernate.connection.password: “&lt;password&gt;” hibernate.connection.autoReconnect: “true” hibernate.c3p0.min\_size: “1” hibernate.c3p0.max\_size: “3” hibernate.connection.url: “jdbc:mysql://192.0.2.78:3307/dataadapter\_sap? verifyServerCertificate=false&amp;useSSL=true&amp;requireSSL=true&amp;enabledTLSProto cols=TLSv1.2,TLSv1.3&amp;useServerPrepStmts=true&amp;cacheServerConfiguration=t rue” adapterProperties: hibernate.connection.username: “dbadmin” hibernate.connection.password: “&lt;password&gt;” hibernate.connection.autoReconnect: “true” hibernate.c3p0.min\_size: “1” hibernate.c3p0.max\_size: “3” hibernate.connection.url: “jdbc:mysql://192.0.2.78:3307/appsone” connector.id: “3”

1.  Import the HEAL certificate to Keystore.
    1.  Generate the SSL certificate from the server using the following command.
        
        ```
        echo -n | openssl s_client -connect '<SERVERIP>:<PORT>' | sed -ne
        '/-BEGIN CERTIFICATE-/,/-END CERTIFICATE-/p' >
        /tmp/<servicename>.crt
        ```
        
        &lt;SERVERIP&gt;:&lt;PORT&gt; – Provide IP address and port number of GRPC or HAPROXY.
        
    2.  Import the certificate into the Java cacerts keystore using the following command.
        
        ```
        keytool -import -trustcacerts -keystore
        <JAVA_HOME>/jre/lib/security/cacerts -storepass changeit -noprompt -
        alias <servicename> -file /tmp/<servicename>.crt
        ```
        
    3.  Copy cacerts file to the config directory.
        
        ```
        cp <JAVA_HOME>/jre/lib/security/cacerts <Connector Build
        path>/config/
        ```
        
        This is needed to push KPIs to HEAL over SSL.
        
2.  Execute the following command to run the container.
    
    ```
    sudo docker run -d -t --name="<container-name>" --add-
    host=haproxy.example:<ip address> -v <path>/connector/conf/:
    <path>/ext-system-adapter/conf/:rw -v <path>/connector/logs/:
    <path>/ext-system-adapter/logs/:rw ext-system-adapter:<tag>
    ```
    
3.  Execute the following command to start the adapter.
    
    ```
    docker start <container name>
    ```
    
4.  Execute the following command to stop the adapter.
    
    ```
    docker stop <container name>
    ```
