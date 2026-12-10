---
title: "HEAL Companion Mobile App Backend Setup"
description: "Prepare certificates, DNS, and HAProxy routing so the mobile app can reach HEAL."
reading_time: 2
updated: "Oct 15, 2026"
updated_iso: "2026-10-14T18:42:56.198Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "aa234e07-8ade-4257-ac87-21bf38d7da9f"
---

This guide is for administrators. It describes how to prepare the backend so the **HEAL Mobile App** can reach your environment: obtaining a domain certificate, publishing a DNS record in Amazon Route 53, verifying connectivity, and routing traffic through HAProxy.

Complete these steps before end users install and configure the app.

## Prerequisites {#prerequisites}

-   Access to your organization's AWS account with permission to manage **Route 53**.
-   The HEAL UI, mobile backend service, and **Keycloak** single sign-on are up and running.
-   Shell access to the host running **HAProxy**.

## 1\. Prepare the domain certificate {#1-prepare-the-domain-certificate}

1.  Obtain a domain certificate for your HEAL mobile endpoint.
2.  Generate a **PEM** file from the domain certificate. You will reference this PEM file in the HAProxy configuration.

## 2\. Publish a DNS record in Route 53 {#2-publish-a-dns-record-in-route-53}

1.  Sign in to the AWS console and open the **Route 53** service, either from **Recently visited** or by searching for *route 53*.
    
    <figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_mob_p006_01.png" alt="AWS Console Home with Route 53 highlighted under Recently visited" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
    
2.  Under **DNS management**, open **Hosted zones**.
    
    <figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_mob_p007_01.png" alt="Route 53 dashboard showing DNS management and the Hosted zones option" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
    
3.  Tap **Create hosted zone** and complete the wizard for your domain.
    
    <figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_mob_p007_02.png" alt="Hosted zones list with the Create hosted zone button highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
    
4.  In the hosted zone, click **Create record**.
    
    <figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_mob_p008_01.png" alt="Hosted zone records view with the Create record button highlighted" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
    
5.  Enter the record details:
    
    -   **Record name** — the name for your endpoint.
    -   **Record type** — **A** for an IPv4 address, or **AAAA** for an IPv6 address.
    -   **Value** — the IP address of the host where HAProxy is running.
    
    <figure style="text-align:center;margin:16px 0"><img src="https://docs.healsoftware.ai/v2.4.1/assets/media/id_mob_p008_02.png" alt="Quick create record form with Record name, Record type, and Value fields" style="max-width:100%;border:1px solid #ddd;border-radius:8px;margin:10px 0"></figure>
    

## 3\. Verify frontend connectivity {#3-verify-frontend-connectivity}

Confirm that the frontend service is reachable at the IP and port you published. Use `telnet` with the frontend IP and port:

```bash
telnet <frontend-ip> <frontend-port>
```

**Example:**

```bash
[root@build-host ~]# telnet 198.51.100.13 199
```

If the service is running, the connection is established:

```plaintext
Trying 198.51.100.13...
Connected to 198.51.100.13.
Escape character is '^]'.
```

If the service is not running, the connection fails:

```plaintext
Trying 198.51.100.13...
telnet: connect to address 198.51.100.13: No route to host
```

## 4\. Configure HAProxy routing {#4-configure-haproxy-routing}

1.  Update **haproxy.cfg** with the frontend configuration. For a single secured connection:
    
    ```bash
    bind :443 ssl crt /etc/ssl/haproxy.pem alpn h2,http/1.1
    acl url_front_graphiql path_beg -i /graphiql
    acl url_front_graphql path_beg -i /graphql
    acl url_kc_oauth path_beg -i /auth
    use_backend graphql_backend if url_front_graphiql || url_front_graphql
    ```
    
    For two frontends:
    
    ```bash
    bind :443 ssl crt /etc/ssl/haproxy.pem alpn h2,http/1.1
    acl url_front_graphiql path_beg -i /graphiql
    acl url_front_graphql path_beg -i /graphql
    acl url_kc_oauth path_beg -i /auth
    acl port_443 dst_port 443
    use_backend graphql_backend if url_front_graphiql || url_front_graphql
    use_backend oauth_backend if url_kc_oauth port_443
    ```
    
2.  Add the PEM file location to the **HAProxy nomad file**. For a secured connection, add the PEM path under the `volumes` section, for example **/etc/ssl/haproxy.pem**:
    
    ```bash
    volumes = [
      "/opt/appnomic/Appsone_Service/health_chk_script/haproxy.sh:/tmp/haproxy.sh",
      "/opt/appnomic/Appsone_Service/conf/HAPROXY:/usr/local/etc/haproxy",
      "/opt/appnomic/Appsone_Service/data/cert/haproxy.pem:/etc/ssl/haproxy.pem",
      "/opt/appnomic/centeralized_logs/haproxy:/tmp/logs",
      "/etc/localtime:/etc/localtime",
      "/etc/hosts:/etc/hosts"
    ]
    ```
    
3.  Restart HAProxy to apply the changes.

Once the backend is configured, users can point the app at **https://&lt;your-heal-mobile-endpoint&gt;** and sign in.

**Next**

[Using the HEAL Mobile App](heal-mobile-application.md) — [Verify the HEAL Agent Deployment](operations-verification-commands.md) — [Access the HEAL UI](accessing-heal-ui.md)
