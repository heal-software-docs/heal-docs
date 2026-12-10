---
title: "Cloudera HUE KPI reference"
description: "KPI names, identifiers, units and descriptions for Cloudera HUE in the HEAL component inventory."
reading_time: 12
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.972Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "acc78bd0-66db-4839-8cfc-3e56beefbd7c"
---

Component key: `Cloudera HUE`. Inventory type: Services.

## HUE - CPU {#hue-cpu}

Category identifier: `HUE_CPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CPU User Rate | `HUE_LOAD_BALANCER_CPU_USER_RATE` | seconds/sec | CPU User Rate of the Hue load balancer role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU System Rate | `HUE_LOAD_BALANCER_CPU_SYSTEM_RATE` | seconds/sec | CPU System Rate of the Hue load balancer role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU User Rate | `HUE_SERVER_CPU_USER_RATE` | seconds/sec | CPU User Rate of the Hue server role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU System Rate | `HUE_SERVER_CPU_SYSTEM_RATE` | seconds/sec | CPU System Rate of the Hue server role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU User Rate | `HUE_KT_RENEWER_CPU_USER_RATE` | seconds/sec | CPU User Rate of the Kt renewer role instance on this host. (KPI group: CPU recommendation: Recommended) |
| CPU System Rate | `HUE_KT_RENEWER_CPU_SYSTEM_RATE` | seconds/sec | CPU System Rate of the Kt renewer role instance on this host. (KPI group: CPU recommendation: Recommended) |

## HUE - Disk I/O {#hue-disk-i-o}

Category identifier: `HUE_DISK_IO`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Read Bytes Rate | `HUE_LOAD_BALANCER_READ_BYTES_RATE` | bytes/sec | Read Bytes Rate of the Hue load balancer role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `HUE_LOAD_BALANCER_WRITE_BYTES_RATE` | bytes/sec | Write Bytes Rate of the Hue load balancer role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Read Bytes Rate | `HUE_SERVER_READ_BYTES_RATE` | bytes/sec | Read Bytes Rate of the Hue server role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `HUE_SERVER_WRITE_BYTES_RATE` | bytes/sec | Write Bytes Rate of the Hue server role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Read Bytes Rate | `HUE_KT_RENEWER_READ_BYTES_RATE` | bytes/sec | Read Bytes Rate of the Kt renewer role instance on this host. (KPI group: Disk I/O recommendation: Optional) |
| Write Bytes Rate | `HUE_KT_RENEWER_WRITE_BYTES_RATE` | bytes/sec | Write Bytes Rate of the Kt renewer role instance on this host. (KPI group: Disk I/O recommendation: Optional) |

## HUE - File Descriptors {#hue-file-descriptors}

Category identifier: `HUE_FILE_DESCRIPTORS`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Open File Descriptors | `HUE_LOAD_BALANCER_FD_OPEN` | fds | Open File Descriptors of the Hue load balancer role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `HUE_LOAD_BALANCER_FD_MAX` | fds | Max File Descriptors of the Hue load balancer role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Open File Descriptors | `HUE_SERVER_FD_OPEN` | fds | Open File Descriptors of the Hue server role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `HUE_SERVER_FD_MAX` | fds | Max File Descriptors of the Hue server role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Open File Descriptors | `HUE_KT_RENEWER_FD_OPEN` | fds | Open File Descriptors of the Kt renewer role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |
| Max File Descriptors | `HUE_KT_RENEWER_FD_MAX` | fds | Max File Descriptors of the Kt renewer role instance on this host. (KPI group: File Descriptors recommendation: Recommended) |

## HUE - Health &amp; Availability {#hue-health-availability}

Category identifier: `HUE_HEALTH_AVAILABILITY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Role State | `HUE_LOAD_BALANCER_ROLE_STATE` | State/Status | Role State of the Hue load balancer role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Unexpected Exits Rate | `HUE_LOAD_BALANCER_UNEXPECTED_EXITS_RATE` | exits/sec | Unexpected Exits Rate of the Hue load balancer role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| OOM Exits Rate | `HUE_LOAD_BALANCER_OOM_EXITS_RATE` | exits/sec | OOM Exits Rate of the Hue load balancer role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `HUE_LOAD_BALANCER_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Hue load balancer role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `HUE_LOAD_BALANCER_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Hue load balancer role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Uptime | `HUE_LOAD_BALANCER_UPTIME` | seconds | Uptime of the Hue load balancer role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Role State | `HUE_SERVER_ROLE_STATE` | State/Status | Role State of the Hue server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Unexpected Exits Rate | `HUE_SERVER_UNEXPECTED_EXITS_RATE` | exits/sec | Unexpected Exits Rate of the Hue server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| OOM Exits Rate | `HUE_SERVER_OOM_EXITS_RATE` | exits/sec | OOM Exits Rate of the Hue server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `HUE_SERVER_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Hue server role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `HUE_SERVER_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Hue server role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Uptime | `HUE_SERVER_UPTIME` | seconds | Uptime of the Hue server role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Role State | `HUE_KT_RENEWER_ROLE_STATE` | State/Status | Role State of the Kt renewer role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Unexpected Exits Rate | `HUE_KT_RENEWER_UNEXPECTED_EXITS_RATE` | exits/sec | Unexpected Exits Rate of the Kt renewer role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| OOM Exits Rate | `HUE_KT_RENEWER_OOM_EXITS_RATE` | exits/sec | OOM Exits Rate of the Kt renewer role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Bad Rate | `HUE_KT_RENEWER_HEALTH_BAD_RATE` | seconds/sec | Health Bad Rate of the Kt renewer role instance on this host. (KPI group: Health &amp; Availability recommendation: Critical) |
| Health Concerning Rate | `HUE_KT_RENEWER_HEALTH_CONCERNING_RATE` | seconds/sec | Health Concerning Rate of the Kt renewer role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Uptime | `HUE_KT_RENEWER_UPTIME` | seconds | Uptime of the Kt renewer role instance on this host. (KPI group: Health &amp; Availability recommendation: Recommended) |
| Service Health Bad Rate | `HUE_SERVICE_SERVICE_HEALTH_BAD_RATE` | seconds/sec | Fraction of monitored time the HUE service spent in BAD health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Critical) |
| Service Health Concerning Rate | `HUE_SERVICE_SERVICE_HEALTH_CONCERNING_RATE` | seconds/sec | Fraction of monitored time the HUE service spent in CONCERNING health (service-level aggregate across all its role instances one series per service, grouped by service entityName). (KPI group: Service Health recommendation: Recommended) |

## HUE - Log Directory Storage {#hue-log-directory-storage}

Category identifier: `HUE_LOG_DIRECTORY_STORAGE`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Log Directory Capacity | `HUE_LOG_DIR_CAPACITY` | Bytes | Log Directory Capacity of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Recommended) |
| Log Directory Used | `HUE_LOG_DIR_USED` | Bytes | Log Directory Used of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Critical) |
| Log Directory Free | `HUE_LOG_DIR_FREE` | Bytes | Log Directory Free of the disk holding the log directory of roles of this service (per host). (KPI group: Log Directory Storage recommendation: Optional) |

## HUE - Memory {#hue-memory}

Category identifier: `HUE_MEMORY`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Memory RSS | `HUE_LOAD_BALANCER_MEM_RSS` | Bytes | Memory RSS of the Hue load balancer role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory Virtual | `HUE_LOAD_BALANCER_MEM_VIRTUAL` | Bytes | Memory Virtual of the Hue load balancer role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory Swap | `HUE_LOAD_BALANCER_MEM_SWAP` | Bytes | Memory Swap of the Hue load balancer role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory RSS | `HUE_SERVER_MEM_RSS` | Bytes | Memory RSS of the Hue server role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory Virtual | `HUE_SERVER_MEM_VIRTUAL` | Bytes | Memory Virtual of the Hue server role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory Swap | `HUE_SERVER_MEM_SWAP` | Bytes | Memory Swap of the Hue server role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory RSS | `HUE_KT_RENEWER_MEM_RSS` | Bytes | Memory RSS of the Kt renewer role instance on this host. (KPI group: Memory recommendation: Recommended) |
| Memory Virtual | `HUE_KT_RENEWER_MEM_VIRTUAL` | Bytes | Memory Virtual of the Kt renewer role instance on this host. (KPI group: Memory recommendation: Optional) |
| Memory Swap | `HUE_KT_RENEWER_MEM_SWAP` | Bytes | Memory Swap of the Kt renewer role instance on this host. (KPI group: Memory recommendation: Recommended) |

## HUE - Service Specific {#hue-service-specific}

Category identifier: `HUE_SERVICE_SPECIFIC`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Hue auth ldap auth time 75 percentile | `HUE_SERVER_HUE_AUTH_LDAP_AUTH_TIME_75_PERCENTILE` | seconds | Hue auth ldap auth time 75 percentile of the Hue server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Hue auth ldap auth time 95 percentile | `HUE_SERVER_HUE_AUTH_LDAP_AUTH_TIME_95_PERCENTILE` | seconds | Hue auth ldap auth time 95 percentile of the Hue server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Hue auth ldap auth time 999 percentile | `HUE_SERVER_HUE_AUTH_LDAP_AUTH_TIME_999_PERCENTILE` | seconds | Hue auth ldap auth time 999 percentile of the Hue server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Hue auth ldap auth time 99 percentile | `HUE_SERVER_HUE_AUTH_LDAP_AUTH_TIME_99_PERCENTILE` | seconds | Hue auth ldap auth time 99 percentile of the Hue server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Hue auth ldap auth time std dev | `HUE_SERVER_HUE_AUTH_LDAP_AUTH_TIME_STD_DEV` | seconds | Hue auth ldap auth time std dev of the Hue server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Hue auth oauth auth time 75 percentile | `HUE_SERVER_HUE_AUTH_OAUTH_AUTH_TIME_75_PERCENTILE` | seconds | Hue auth oauth auth time 75 percentile of the Hue server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Hue auth oauth auth time 95 percentile | `HUE_SERVER_HUE_AUTH_OAUTH_AUTH_TIME_95_PERCENTILE` | seconds | Hue auth oauth auth time 95 percentile of the Hue server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Hue auth oauth auth time 999 percentile | `HUE_SERVER_HUE_AUTH_OAUTH_AUTH_TIME_999_PERCENTILE` | seconds | Hue auth oauth auth time 999 percentile of the Hue server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Hue auth oauth auth time 99 percentile | `HUE_SERVER_HUE_AUTH_OAUTH_AUTH_TIME_99_PERCENTILE` | seconds | Hue auth oauth auth time 99 percentile of the Hue server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Hue auth oauth auth time std dev | `HUE_SERVER_HUE_AUTH_OAUTH_AUTH_TIME_STD_DEV` | seconds | Hue auth oauth auth time std dev of the Hue server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Hue auth pam auth time 75 percentile | `HUE_SERVER_HUE_AUTH_PAM_AUTH_TIME_75_PERCENTILE` | seconds | Hue auth pam auth time 75 percentile of the Hue server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Hue auth pam auth time 95 percentile | `HUE_SERVER_HUE_AUTH_PAM_AUTH_TIME_95_PERCENTILE` | seconds | Hue auth pam auth time 95 percentile of the Hue server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Hue auth pam auth time 999 percentile | `HUE_SERVER_HUE_AUTH_PAM_AUTH_TIME_999_PERCENTILE` | seconds | Hue auth pam auth time 999 percentile of the Hue server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Hue auth pam auth time 99 percentile | `HUE_SERVER_HUE_AUTH_PAM_AUTH_TIME_99_PERCENTILE` | seconds | Hue auth pam auth time 99 percentile of the Hue server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Hue auth pam auth time std dev | `HUE_SERVER_HUE_AUTH_PAM_AUTH_TIME_STD_DEV` | seconds | Hue auth pam auth time std dev of the Hue server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Hue auth saml2 auth time 75 percentile | `HUE_SERVER_HUE_AUTH_SAML2_AUTH_TIME_75_PERCENTILE` | seconds | Hue auth saml2 auth time 75 percentile of the Hue server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Hue auth saml2 auth time 95 percentile | `HUE_SERVER_HUE_AUTH_SAML2_AUTH_TIME_95_PERCENTILE` | seconds | Hue auth saml2 auth time 95 percentile of the Hue server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Hue auth saml2 auth time 999 percentile | `HUE_SERVER_HUE_AUTH_SAML2_AUTH_TIME_999_PERCENTILE` | seconds | Hue auth saml2 auth time 999 percentile of the Hue server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Hue auth saml2 auth time 99 percentile | `HUE_SERVER_HUE_AUTH_SAML2_AUTH_TIME_99_PERCENTILE` | seconds | Hue auth saml2 auth time 99 percentile of the Hue server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Hue auth saml2 auth time std dev | `HUE_SERVER_HUE_AUTH_SAML2_AUTH_TIME_STD_DEV` | seconds | Hue auth saml2 auth time std dev of the Hue server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Hue auth spnego auth time 75 percentile | `HUE_SERVER_HUE_AUTH_SPNEGO_AUTH_TIME_75_PERCENTILE` | seconds | Hue auth spnego auth time 75 percentile of the Hue server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Hue auth spnego auth time 95 percentile | `HUE_SERVER_HUE_AUTH_SPNEGO_AUTH_TIME_95_PERCENTILE` | seconds | Hue auth spnego auth time 95 percentile of the Hue server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Hue auth spnego auth time 999 percentile | `HUE_SERVER_HUE_AUTH_SPNEGO_AUTH_TIME_999_PERCENTILE` | seconds | Hue auth spnego auth time 999 percentile of the Hue server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Hue auth spnego auth time 99 percentile | `HUE_SERVER_HUE_AUTH_SPNEGO_AUTH_TIME_99_PERCENTILE` | seconds | Hue auth spnego auth time 99 percentile of the Hue server role instance on this host. (KPI group: Service Specific recommendation: Optional) |
| Hue auth spnego auth time std dev | `HUE_SERVER_HUE_AUTH_SPNEGO_AUTH_TIME_STD_DEV` | seconds | Hue auth spnego auth time std dev of the Hue server role instance on this host. (KPI group: Service Specific recommendation: Optional) |

## HUE - Workload &amp; Operations {#hue-workload-operations}

Category identifier: `HUE_WORKLOAD_OPERATIONS`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Hue auth ldap auth time 15m rate | `HUE_SERVER_HUE_AUTH_LDAP_AUTH_TIME_15M_RATE` | authentications/sec | Hue auth ldap auth time 15m rate of the Hue server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Hue auth ldap auth time 1m rate | `HUE_SERVER_HUE_AUTH_LDAP_AUTH_TIME_1M_RATE` | authentications/sec | Hue auth ldap auth time 1m rate of the Hue server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Hue auth ldap auth time 5m rate | `HUE_SERVER_HUE_AUTH_LDAP_AUTH_TIME_5M_RATE` | authentications/sec | Hue auth ldap auth time 5m rate of the Hue server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Hue auth ldap auth time rate | `HUE_SERVER_HUE_AUTH_LDAP_AUTH_TIME_RATE` | authentications/sec | Hue auth ldap auth time rate of the Hue server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Hue auth ldap auth time sum rate | `HUE_SERVER_HUE_AUTH_LDAP_AUTH_TIME_SUM_RATE` | authentications/sec | Hue auth ldap auth time sum rate of the Hue server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Hue auth oauth auth time 15m rate | `HUE_SERVER_HUE_AUTH_OAUTH_AUTH_TIME_15M_RATE` | authentications/sec | Hue auth oauth auth time 15m rate of the Hue server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Hue auth oauth auth time 1m rate | `HUE_SERVER_HUE_AUTH_OAUTH_AUTH_TIME_1M_RATE` | authentications/sec | Hue auth oauth auth time 1m rate of the Hue server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Hue auth oauth auth time 5m rate | `HUE_SERVER_HUE_AUTH_OAUTH_AUTH_TIME_5M_RATE` | authentications/sec | Hue auth oauth auth time 5m rate of the Hue server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Hue auth oauth auth time rate | `HUE_SERVER_HUE_AUTH_OAUTH_AUTH_TIME_RATE` | authentications/sec | Hue auth oauth auth time rate of the Hue server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Hue auth oauth auth time sum rate | `HUE_SERVER_HUE_AUTH_OAUTH_AUTH_TIME_SUM_RATE` | authentications/sec | Hue auth oauth auth time sum rate of the Hue server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Hue auth pam auth time 15m rate | `HUE_SERVER_HUE_AUTH_PAM_AUTH_TIME_15M_RATE` | authentications/sec | Hue auth pam auth time 15m rate of the Hue server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Hue auth pam auth time 1m rate | `HUE_SERVER_HUE_AUTH_PAM_AUTH_TIME_1M_RATE` | authentications/sec | Hue auth pam auth time 1m rate of the Hue server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Hue auth pam auth time 5m rate | `HUE_SERVER_HUE_AUTH_PAM_AUTH_TIME_5M_RATE` | authentications/sec | Hue auth pam auth time 5m rate of the Hue server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Hue auth pam auth time rate | `HUE_SERVER_HUE_AUTH_PAM_AUTH_TIME_RATE` | authentications/sec | Hue auth pam auth time rate of the Hue server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Hue auth pam auth time sum rate | `HUE_SERVER_HUE_AUTH_PAM_AUTH_TIME_SUM_RATE` | authentications/sec | Hue auth pam auth time sum rate of the Hue server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Hue auth saml2 auth time 15m rate | `HUE_SERVER_HUE_AUTH_SAML2_AUTH_TIME_15M_RATE` | authentications/sec | Hue auth saml2 auth time 15m rate of the Hue server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Hue auth saml2 auth time 1m rate | `HUE_SERVER_HUE_AUTH_SAML2_AUTH_TIME_1M_RATE` | authentications/sec | Hue auth saml2 auth time 1m rate of the Hue server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Hue auth saml2 auth time 5m rate | `HUE_SERVER_HUE_AUTH_SAML2_AUTH_TIME_5M_RATE` | authentications/sec | Hue auth saml2 auth time 5m rate of the Hue server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Hue auth saml2 auth time rate | `HUE_SERVER_HUE_AUTH_SAML2_AUTH_TIME_RATE` | authentications/sec | Hue auth saml2 auth time rate of the Hue server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Hue auth saml2 auth time sum rate | `HUE_SERVER_HUE_AUTH_SAML2_AUTH_TIME_SUM_RATE` | authentications/sec | Hue auth saml2 auth time sum rate of the Hue server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Hue auth spnego auth time 15m rate | `HUE_SERVER_HUE_AUTH_SPNEGO_AUTH_TIME_15M_RATE` | authentications/sec | Hue auth spnego auth time 15m rate of the Hue server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Hue auth spnego auth time 1m rate | `HUE_SERVER_HUE_AUTH_SPNEGO_AUTH_TIME_1M_RATE` | authentications/sec | Hue auth spnego auth time 1m rate of the Hue server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Hue auth spnego auth time 5m rate | `HUE_SERVER_HUE_AUTH_SPNEGO_AUTH_TIME_5M_RATE` | authentications/sec | Hue auth spnego auth time 5m rate of the Hue server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Hue auth spnego auth time rate | `HUE_SERVER_HUE_AUTH_SPNEGO_AUTH_TIME_RATE` | authentications/sec | Hue auth spnego auth time rate of the Hue server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
| Hue auth spnego auth time sum rate | `HUE_SERVER_HUE_AUTH_SPNEGO_AUTH_TIME_SUM_RATE` | authentications/sec | Hue auth spnego auth time sum rate of the Hue server role instance on this host. (KPI group: Workload &amp; Operations recommendation: Optional) |
