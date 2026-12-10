---
title: "Configuring AWS Connector"
description: "Import HEAL SSL certificates into the connector container's Java keystore."
reading_time: 6
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:21.435Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "1b6b2f95-47d7-4fdc-8be2-fd8f97216c0a"
---

Follow the bellow steps to configure the AWS Connector:

1.  Execute the following command to run a new command in a running container.
    
    ```
    docker exec -it <containerid> bash
    ```
    
2.  Import HEAL certificate to the Keystore.
    1.  Generate the SSL certificate from the server using the following command.
        
        ```
        echo -n | openssl s_client -connect '<SERVERIP>:<PORT>' | sed -ne
        '/-BEGIN CERTIFICATE-/,/-END CERTIFICATE-/p' >
        /tmp/<servicename>.crt
        ```
        
        &lt;SERVERIP&gt;:&lt;PORT&gt; – Provide the IP address and port number of GRPC or HAPROXY.
        
    2.  Import the certificate into the Java cacerts Keystore using the following command,
        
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
        
        Note: This is needed to push KPIs to HEAL over SSL.
        
3.  Import AWS certificate to Keystore.
    1.  To ensure connectivity between the AWS system and the connector, add the certificate using the steps below:
        1.  Navigate to below directory:
            
            ```
            https://www.amazontrust.com/repository/
            ```
            
        2.  Navigate to the Root CAs table.
        3.  Under the Self-Signed Certificate, download the PEM certificate.
        4.  Copy the certificate to the cert-file-name.cert file.
        5.  Use the file listed above to import into the Keystore. To add the certificates to cacerts, execute the following command:
            
            ```
            keytool -import -trustcacerts -keystore cacerts -storepass changeit
            -noprompt -alias <alias-name> -file <cert-file-name.cert>
            ```
            
    2.  Copy the cacerts file to the config directory, execute the below command:
        
        ```
        cp <JAVA_HOME>/jre/lib/security/cacerts <Connector Build
        path>/config/
        ```
        
        This is needed to push KPIs to HEAL over SSL.
        
4.  Validate the consul keys listed below before uploading the UI template to verify the CC port, GRPC hostname, and GRPC port, and ensure that SSL is enabled.
    
    Keys:
    
    connector/cc/port
    
    connector/grpc/address
    
    connector/grpc/port
    
    connector/heal/ssl/enabled
    

## Control Center (CC) Configuration {#control-center-cc-configuration}

Follow the below steps to configure the HEAL AWS Connector using Control Center.

1.  Log in to the CC application by entering the Username and Password you received in your email.
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_10ae92f855_6474082c0a18.png)
    
2.  After successful login, the below dashboard appears.
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_40d40049e2_02c5419a6b83.png)
    
3.  Choose the Account ID from the drop-down menu and then navigate to Setup &gt; Connectors.
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_1ce53e3d88_76249c8c991e.png)
    
4.  The Manage Connector page displays the detailed information on the connectors, such as Connector Name, Features Supported, and the Status of the connector, which indicates whether the connector is Configured or Not Configured.
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_747f73a579_b1641de91384.png)
    
5.  To configure the connector, click the kebab menu ( ) in the Actions column of the respective connector, then click Download Template to download the UI template.
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_6fd3cbe406_4244dc9213d1.png)
    
    The AWS-Connector.xlsx file is downloaded and saved in your computer folder.
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_124a2b1359_4358b321e3bb.png)
    
6.  Open the AWS-Connector.xlsx file, and update the following details in the Connector Settings tab.
    
    The following tables are part of the UI template (AWS-Connector.xlsx).
    
    a) AWS Credential Details
    

| DB Column | Description |
| --- | --- |
| id | Row identifier. |
| access\_key\_id | Authentication consists of two parts: Access Key ID and Secret Access Key. This combination identifies a user uniquely. |
| secret\_access \_key |  |
| aws\_region | AWS Region, which the instance is part of. |

b) AWS EC2 Instance Details

| DB Column | Description |
| --- | --- |
| id | Row identifier. |
| instance\_id | Unique identifier of an AWS instance. |
| detailed\_monitorin g\_enabled | If this attribute is true, you can fetch values for paid metrics and standard metrics. |

c) AWS Log Metric Details

| DB Column | Description |
| --- | --- |
| id | Row identifier. |
| log\_group\_name | Name of the log group. |
| log\_stream\_nam e | Name of the log stream. |
| Filter\_pattern | Regex pattern for a log. |
| Credential ID | The ID of AWS Credential Details should be the same as the Credential ID. Refer to the id of AWS Credential Details. |

d) AWS Metric Details (Mapped to Heal)

| DB Column | Description |
| --- | --- |
| id | Row identifier. |
| metric\_name | Name of the metric. |
| metric\_name space | Namespace in which metric is present. |
| metric\_stat | Statistics on which AWS plugin queries the metric (Example: Average, Min, Max, Sum, etc.) Example: Average CPU utilization. |
| metric\_unit | Unit of metric. Example: Percent, Bytes, Count, etc. |
| is\_detailed\_ metric | If the value of this parameter is true, the AWS plugin queries for metric data every minute. Otherwise, plugin queries for metric data every five minutes. |
| HEAL KPI Id | Unique identifier of a row. |
| HEAL KPI Identifier | Unique identifier of a KPI. |
| HEAL KPI Name | Name of a KPI. |
| Is Group Metric | This indicates whether a KPI belongs to a group KPI. |
| Group Name | If a KPI belongs to a group, this indicates the name of the group KPI otherwise, it is an empty string. |

Note: To monitor custom metrics (if any) and OOB metrics, create the metrics via the CC UI. Refer to Control Center Guide.

e) Dimensions Details

| DB Column | Description |
| --- | --- |
| id | Row identifier. |
| dimension\_key | Name of the dimension. |
| dimension\_val ue | Value of the dimension. |
| Instance Ids | Unique identifier of an AWS instance. Refer to the id of AWS Credential Details |

Note: You can get the dimensions from AWS for any KPIs that need to be retrieved.

For example: Instance, EBS, etc. f) Mapping Between Heal Instance and AWS Instance

| DB Column | Description |
| --- | --- |
| Aws Instance Identifier | Unique identifier of an AWS instance. |
| Heal Instance Identifier | Unique identifier of HEAL instance. |
| Heal Agent Identifier | Unique identifier of HEAL Agent. |

1.  If you want to make advance changes to the default settings, update the following details In the Advance Settings tab.
    
    a) Optional Parameters
    

| DB Column | Description |
| --- | --- |
| Heal-Retry- Interval | If the connection to AWS cannot be established, the retry interval (in seconds) for establishing the connection should be increased. |
| Heal-Max- Retry- Attempts | The maximum number of attempts that should be made to connect to AWS. |
| Reload- Configuration | If you need to reload the configuration from the database. |
| KPI\_MAPPIN G\_BY\_IDENT IFIER | Always keep it TRUE. (Do not modify.) |

b) Chain Parameters

| DB Column | Description |
| --- | --- |
| Sleep Interval | The sleep interval (in seconds) for each chain to function. |
| Pull Historical Data | Set the value as per your requirement. (0 = True, and 1 = False) |
| Historical Start Date | The start date from which you want to extract the historical data. |
| Historical End Date | The end date for which you want to extract the historical data. |
| Historical Interval | The Interval at which you want the data to be retrieved during the specified time frame (In Minutes). |

1.  Once the template is filled, click the kebab menu ( ) in the Actions column of the respective connector, then select Upload Configuration to upload the UI template.
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_481483c334_ce8318e67f7f.png)
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_44d2ad6504_91d10753d516.png)
    
2.  On the Upload Aws Connector Configuration page, you can either Drag and Drop the template file or click Browse and then navigate to the local folder where you saved the template file. Then, after selecting the file, click Open to upload it.
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_92a84effc2_ef5152de7b4e.png)
    
3.  Once the template is successfully uploaded, the message File uploaded successfully appears, and the Status of Connector changes to Configured, as shown on the screen below.
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_0b16117c0f_7dad4a2b7cad.png)
    
4.  You can select Download Configuration Details to review your uploaded configurations.
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_b1b04348c1_810b96a0dac4.png)
    
5.  The data collection process for the AWS connector has now started. You can observe the collected KPIs in the HEAL interface.
