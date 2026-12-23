---
title: "Apache Tomcat — Prerequisites"
description: "Prerequisites for monitoring Apache Tomcat with HEAL."
reading_time: 2
updated: "Dec 23, 2026"
updated_iso: "2026-12-23T07:42:54.595Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "fa2d30b0-a5af-4b84-8976-cd07d022fa22"
---

Prerequisites to complete before adding this component in the HEAL Control Center.

Java Options in the startup file must be modified to enable JMX port. To do so, follow these steps:

1.  Open the `<tomcat_home>/bin/setenv.sh` on Linux or `setenv.bat` in case of Windows systems and add the following directive. **NOTE:** If the `setenv.*` file is not available in the Tomcat’s bin folder, you may create it and then add the following lines.
    
    **Linux/Unix:**
    
    ```
    export CATALINA_OPTS="$CATALINA_OPTS \
    -Djava.rmi.server.hostname=<IP address of Tomcat Computer> \
    -Dcom.sun.management.jmxremote=true \
    -Dcom.sun.management.jmxremote.port=<JMX port number> \
    -Dcom.sun.management.jmxremote.ssl=false \
    -Dcom.sun.management.jmxremote.authenticate=true \
    -Dcom.sun.management.jmxremote.password.file=<path-to-password-file> \
    -Dcom.sun.management.jmxremote.access.file=<path-to-access-file>"
    ```
    
    **Windows:**
    
    ```
    set CATALINA_OPTS=%CATALINA_OPTS% -Djava.rmi.server.hostname=<IP address of Tomcat Computer>
    set CATALINA_OPTS=%CATALINA_OPTS% -Dcom.sun.management.jmxremote=true
    set CATALINA_OPTS=%CATALINA_OPTS% -Dcom.sun.management.jmxremote.port=<JMX port number>
    set CATALINA_OPTS=%CATALINA_OPTS% -Dcom.sun.management.jmxremote.ssl=false
    set CATALINA_OPTS=%CATALINA_OPTS% -Dcom.sun.management.jmxremote.authenticate=true
    set CATALINA_OPTS=%CATALINA_OPTS% -Dcom.sun.management.jmxremote.password.file=<path-to-password-file>
    set CATALINA_OPTS=%CATALINA_OPTS% -Dcom.sun.management.jmxremote.access.file=<path-to-access-file>
    ```
    
    **Note:** We are using CATALINA\_OPTS instead of JAVA\_OPTS to set Tomcat-specific options.
    
    **Note:** In the password file, enter the user name and password for HEAL: `<HEAL user> <password>`. In the access file, enter the same user name and its access level: `<HEAL user> readonly` or `<HEAL user> readwrite`. Only the user who runs Tomcat may read the password file. HEAL needs the same user name and password to collect the JVM KPIs. See [Collecting JVM KPIs](ca-guide-collecting-jvm-kpis.md).
    
    **Note:** When the Tomcat application server is installed as a Service, follow these steps to enable the JMX port:
    
    1.  Log on to the Windows Server on which the Tomcat is installed as Service.
    2.  Navigate to **Start → Program Menu → Apache Tomcat** folder and click **Configure Tomcat**. The *Apache Tomcat &lt;Version&gt; &lt;Service Name&gt; Properties* screen is displayed.
    3.  Select the **Java** tab and enter the details in the **Java Options** section:
        
        ```
        -Djava.rmi.server.hostname=<IP address of Tomcat Computer>
        -Dcom.sun.management.jmxremote=true
        -Dcom.sun.management.jmxremote.port=<JMX port number>
        -Dcom.sun.management.jmxremote.ssl=false
        -Dcom.sun.management.jmxremote.authenticate=true
        -Dcom.sun.management.jmxremote.password.file=<path-to-password-file>
        -Dcom.sun.management.jmxremote.access.file=<path-to-access-file>
        ```
        
    4.  Click **Ok**.
    5.  Restart the Tomcat Service.
    
    You should now see the configured port listening for JMX connections.
    
2.  Restart the Tomcat normally. You should now see the configured port listening for JMX connections.

To determine the Tomcat server’s port number (monitor port):

1.  Open the `server.xml` file located at `<tomcat_home>/conf` directory.
2.  Search for the word **HTTP Connector Port** in the Tomcat’s `server.xml` file. Tomcat’s default HTTP port is `8080`.

Ensure that Tomcat server’s monitor port (default `8080`) and JMX port are opened for data collection to collect Tomcat and JVM KPIs.

---

**See also:** [Apache Tomcat (what HEAL monitors)](supported-technologies-apache-tomcat.md)
