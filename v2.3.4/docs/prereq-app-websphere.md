---
title: "IBM WebSphere — Prerequisites"
description: "Prerequisites for monitoring IBM WebSphere with HEAL."
reading_time: 3
updated: "Jul 17, 2026"
updated_iso: "2026-07-17T12:12:06.423Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "1dd934e1-0990-42dc-97a9-9bc5f127365b"
---

Prerequisites to complete before adding this component in the HEAL Control Center.

Create a non-admin user and add the user to the **Monitors** user group.

Follow the below steps to configure the JMX port:

1.  In the WebSphere admin console, in the left pane of the Welcome Screen, expand **Servers → Server Types** and then click **WebSphere Application servers**.
2.  In the right pane, click the server name (that you want to monitor).
3.  Expand **Java and Process Management** and then select **Process Definition**.
4.  Under the **Additional Properties** section, click **Java Virtual Computer**.
5.  Scroll down and locate the textbox for **Generic JVM arguments** and enter the following text:
    
    ```
    -Djavax.management.builder.initial= -Dcom.sun.management.jmxremote -Dcom.sun.management.jmxremote.authenticate=false -Dcom.sun.management.jmxremote.ssl=false -Dcom.sun.management.jmxremote.port=<Define JMX port>
    ```
    

Determine the SOAP port that will be used as the Monitor Port in HEAL: To do so, follow these steps:

1.  In the Welcome Page, click **Servers → Application Servers → \[Server Name\] → Communications → Ports**.
2.  Make a note of the port number for `SOAP_CONNECTOR_ADDRESS` as you need to add it as Monitor Port in HEAL UI while configuring the WebSphere Application Server.

Ensure that the WebSphere server’s monitor port (default SOAP port `8880`) and JMX port are opened for data collection to collect WebSphere and JVM KPIs.

To enable Performance Monitoring Infrastructure (PMI) and its configurations, follow the below steps:

1.  In the Welcome Page, click **Performance → Performance Monitoring Infrastructure** in the right-side panel.
2.  Locate and enable the checkbox labeled as below:
    -   **Performance Monitoring Infrastructure (PMI)**.
    -   **Current Monitored static set** — select the **All** option (all statistics are enabled — this leads to the collection of Soap Port KPIs).
    -   **Administrative Security**.
3.  Click **Apply** and then click **OK**.
4.  Click **System Administration** (left part of the main screen) **→ Save Changes to Master Repository** and then click **Save** to save the changes.
5.  Restart the application.

It is recommended to disable the Administrative Security:

1.  In the left panel of the Welcome Page, click **Security → Administrative security**.
2.  Locate and deselect the **Administrative Security** check box.
3.  Restart the application.

**Note:** One WebSphere server may host different servers (called different Profiles); in such cases, port numbers vary in increasing order such as:

-   Admin Port: 9060, 9061, 9062, …
-   SOAP Port: 8880, 8881, 8882, …
-   HostPort: 9080, 9081, 9082, …

In such case, for each server (for each profile), there will be different instances of WebSphere. So you need to specify different entries for that.

If Administrative Security is enabled, an SSL certificate is required for use by the Component Agent.

**To create and install the SSL certificate:**

1.  Execute the following command on the Component Agent server:
    
    ```
    /usr/local/java/ibm/bin/java InstallCert <IP Address>:<Port>
    ```
    
    Where:
    
    -   **IP Address** is the IP of the system where WebSphere is running.
    -   **Port** is the SOAP port on which the WebSphere application is actively listening.
    
    The above command will generate a `jssecacerts` file in the same folder.
    
2.  Copy the `jssecacerts` file into the following location:
    
    ```
    /usr/local/java/ibm/lib/security
    ```
    
3.  After copying the certificate, execute the following command to ensure whether the certificate is added successfully:
    
    ```
    /usr/local/java/ibm/bin/keytool --list -keystore jssecacerts
    ```
    

**Note:** Using the same procedure, you can create and install more certificates to monitor additional WebSphere instances using the same component agent.

Enable access log on the APP tier with minimal fields like date, time, response time, and status code.

**Note:** If your application architecture does not include a dedicated web component, you will need to enable access logging directly on the application tier. To do this, modify the JBoss `standalone.xml` configuration file for your application server.

**Note:** Ensure that all nodes of the application have the same access log file format to make it easier to collect and analyze the logs.

---

**See also:** [IBM WebSphere (what HEAL monitors)](supported-technologies-websphere.md) · [Setup &amp; configuration guide](supporting-websphere-component.md)
