---
title: "September 2026 Release Notes"
description: "HEAL module releases for September 2026."
reading_time: 7
updated: "Oct 1, 2026"
updated_iso: "2026-10-01T14:32:51.446Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "4cc0a562-4143-46da-b654-3f5b77078196"
---

HEAL delivered two module releases in September 2026. This page describes each release — what changed, the issues addressed, and the supported HEAL versions.

### Keycloak v26.5.3 &amp; HEAL Control Center v2.2.13 {#keycloak-v26-5-3-heal-control-center-v2-2-13}

This is a security release. It remediates four observations raised against the HEAL Control Center during a security assessment — a CAPTCHA bypass, manipulation of the HTTP host header, missing security response headers, and a privilege escalation finding. The release delivers a CAPTCHA-protected login form through an updated **Keycloak** build, together with an updated **Control Center** build. Two configuration steps are required after deployment, and are described under *Deployment* below.

| Attribute | Details |
| --- | --- |
| Released | 4 September 2026 |
| Module(s) | `keycloak` v26.5.3, `heal-controlcenter` v2.2.13 |
| OS | RHEL 8.x and 9.x |
| Supported HEAL version | HEAL 2.3.4\_Upgrade and above |
| Known issues | None reported |

#### Resolved Issues {#resolved-issues}

-   **CAPTCHA bypass** — a CAPTCHA bypass vulnerability was reported against Control Center. A CAPTCHA is intended to prevent automated attacks; where the implementation is insecure it can instead enable sensitive data extraction, authentication attacks, and denial of service against users and administrators. This release delivers a CAPTCHA-protected login form: the Keycloak build provides a `Heal Username Password Form (CAPTCHA)` authentication execution, which you enable during deployment.
-   **Host header manipulation** — many web applications rely on the HTTP host header to determine their own location, and because that header is supplied by the client it can be manipulated where it is not properly validated. The observation has been remediated in this release. Control Center now takes the hosts it will accept from a Consul key that you set during deployment.
-   **Missing security headers** — missing security response headers can allow an application to unintentionally disclose configuration details or details of its internal workings, which an attacker could then use to obtain sensitive data or unauthorized access. The observation has been remediated in this release.
-   **Privilege escalation** — a privilege escalation finding was raised against Control Center. Flaws of this kind allow an attacker to reach functionality they are not authorized for, with administrative functions being the usual target. The finding has been remediated in this release.

#### Deployment {#deployment}

Deploy both modules by following [Deploying a Patch for HEAL Module](deploying-a-patch-for-heal-module.md). No database changes are required for this release. Two configuration changes are needed after deployment: a new Consul key for Control Center, and the Keycloak flow change that turns the CAPTCHA on.

**Control Center — trusted hosts.** Add the following Consul key. List every host name and address through which Control Center is reached; a request carrying a host header that is not in this list is not treated as trusted.

```bash
consul kv put service/controlcenter/trusted/hosts "localhost,127.0.0.1,<DNS_NAME If available>,<Include All Heal_server_IP's>"
```

**Keycloak — enable CAPTCHA on the Browser authentication flow.** The `Heal Username Password Form (CAPTCHA)` execution is delivered by the Keycloak build but is not active until the Browser authentication flow is bound to a flow that uses it. You need access to the Keycloak Administration Console with the privileges to modify authentication flows.

1.  Log in to the Keycloak administration console. On this first login the CAPTCHA is not shown, because the default Browser flow is still active.
2.  In the left navigation menu, select **Authentication**, then select **Browser** from the list of flows.
3.  On the Browser flow page, open the **Actions** drop-down at the top right and select **Duplicate**.
4.  In the **Duplicate flow** window, set **Name** to `browser-captcha` and leave **Description** as it is. The flow name can be changed to suit your deployment; `browser-captcha` is used throughout this procedure.
5.  Click **Duplicate**. The details page for the new `browser-captcha` flow opens.
6.  In the sub-flow, locate **Username Password Form** and click **Delete** at the right of that row. Click **Delete** again in the confirmation prompt to remove the existing execution.
7.  On the same page, locate the **browser-captcha forms** row and click **+** at the right of it, then select **Add execution**.
8.  In the search field of the new window, type `Heal` and press Enter. Select **Heal Username Password Form (CAPTCHA)** and click **Add**.
9.  On the **Heal Username Password Form (CAPTCHA)** row, open the requirement drop-down at the right and select **Required**.
10.  Select **Authentication** in the left navigation menu. In the **Flows** list, locate `browser-captcha`, open the three-dots menu on that row and select **Bind flow**.
11.  In the **Bind flow** window, click **Save** to bind `browser-captcha` as the Browser authentication flow.
12.  Sign out of Keycloak and open the login page again. The login page now displays the CAPTCHA, and CAPTCHA validation is enforced.

### HEAL UI Service v2.1.9, HEAL UI v1.0.5, Grafana v12.3.2 &amp; MinIO v1.0.0 {#heal-ui-service-v2-1-9-heal-ui-v1-0-5-grafana-v12-3-2-minio-v1-0-0}

This is a security release. It remediates the observations raised during a Vulnerability Assessment and Penetration Testing (VAPT) exercise across the HEAL user interface, the Grafana dashboards, and the open-source data components used by HEAL. Grafana is upgraded to 12.3.2 as part of the release. All of the observations are addressed through updated **HEAL UI Service**, **HEAL UI**, **Grafana** and **MinIO** builds.

| Attribute | Details |
| --- | --- |
| Released | 2 September 2026 |
| Module(s) | `heal-ui-service` v2.1.9, `heal-ui` v1.0.5, `grafana` v12.3.2, `minio` v1.0.0 |
| OS | RHEL 8.x and 9.x |
| Supported HEAL version | HEAL 2.3.4\_Upgrade and above |
| Known issues | None reported |

#### Resolved Issues {#resolved-issues-2}

-   **Application security observations** — a vulnerable point was reported at which the full range of weaknesses was possible, including injection, broken access control and cross-site scripting (XSS), with an impact ranging from minimal up to complete host takeover and data compromise. The observation has been remediated in this release.
-   **Vulnerable and outdated components** — an outdated-component observation was raised against the HEAL UI 2.x and Grafana. Grafana has been upgraded to 12.3.2, replacing the 11.3.8 version reported in the observation, and updated HEAL UI builds are delivered in the same release.
-   **Grafana dashboard assessment findings** — the findings raised against the Grafana dashboard during the VAPT validation have been addressed in this release, through cookie-security, session-timeout, authentication and logging changes in `grafana.ini.tpl` together with security-header, input-validation and health-endpoint controls in `haproxy.cfg`. These are configuration changes that you apply during deployment — see *Deployment* below.
-   **Open-source data component observations** — a security assessment of the open-source data components used by HEAL raised a set of observations. These have been addressed in this release.

#### Deployment {#deployment-2}

Deploy each module by following [Deploying a Patch for HEAL Module](deploying-a-patch-for-heal-module.md). MinIO and Grafana need the additional configuration changes below. No Consul key changes and no database changes are required for this release.

**MinIO.** Before restarting the module, update the `minio.nomad` file: under the `template` section, change `UID` to `MINIO_UID` and `GID` to `MINIO_GID`.

**Grafana — changes in `grafana.ini.tpl`.** Deploy the Grafana 12.3.2 build, then back up the existing `grafana.ini.tpl` and edit the copy on the server where Grafana is running, at `/<Installation_Path>/Appsone_Service/conf-template/grafana`:

1.  In the `[security]` section, change `cookie_samesite = lax` to `cookie_samesite = strict`, and add the new fields shown below:
    
    ```ini
    cookie_samesite = strict
    cookie_name = grafana_session
    disable_gravatar = true
    csrf_trusted_origins = localhost,127.0.0.1
    cookie_max_age = 86400
    ```
    
2.  In the `[auth]` section, reduce the session timeout by changing `login_maximum_inactive_lifetime_duration = 7h` to:
    
    ```ini
    login_maximum_inactive_lifetime_duration = 30m
    ```
    
3.  In the `[auth]` section, disable OAuth auto-login by changing `oauth_auto_login = true` to:
    
    ```ini
    oauth_auto_login = false
    ```
    
4.  Add the following new application-logging section:
    
    ```ini
    #################### Application Logging ####################
    [log]
    # Main application logging configuration
    mode = file
    level = info
    path = /var/log/grafana/grafana.log
    # Log rotation settings
    max_lines = 1000000
    max_size_shift = 28    # Rotate after 256MB
    daily_rotate = true    # Also rotate daily
    max_days = 30          # Keep 30 days of logs
    ```
    

**Grafana — changes in `haproxy.cfg`.** On the HAProxy server, back up the existing `haproxy.cfg`, then locate the `Strict-Transport-Security` line and add the following after it:

```bash
http-response set-header X-XSS-Protection "1; mode=block"
http-response set-header X-Content-Type-Options "nosniff"
http-response set-header Referrer-Policy "strict-origin-when-cross-origin"
http-response set-header Permissions-Policy "geolocation=(), microphone=(), camera=()"
http-response set-header Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https: wss:; frame-ancestors 'self';"
# ACLs for input validation (CWE-20)
acl has_sql_injection url -m reg -i "(\bunion\b.*\bselect)"
acl has_xss url -m reg -i "(<[^>]*script)"
acl has_cmd_injection url -m reg -i "(;\s*(bash|sh))"
acl has_path_traversal url -m reg -i "(\.\./|\.\.%2f)"
# Health endpoint protection (CWE-200)
acl is_health_endpoint path_beg -i /grafana/api/health
acl is_internal_ip src 127.0.0.1 10.0.0.0/8 172.16.0.0/12
http-request deny deny_status 403 if is_health_endpoint !is_internal_ip
http-request deny deny_status 400 if has_sql_injection
http-request deny deny_status 400 if has_xss
http-request deny deny_status 400 if has_cmd_injection
http-request deny deny_status 400 if has_path_traversal
# Add tracking headers
http-request set-header X-Forwarded-For %[src]
http-request set-header X-Forwarded-Proto https
unique-id-header X-Request-ID
```

To allow an additional internal IP range, append it to the existing `acl is_internal_ip` line, for example `acl is_internal_ip src 127.0.0.1 10.0.0.0/8 172.16.0.0/12 <internal_IP>/16`. Save the changes and restart `haproxy.nomad`. If HAProxy is deployed in HA, make sure the changes are applied on both nodes.
