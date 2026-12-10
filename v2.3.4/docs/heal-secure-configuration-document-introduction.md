---
title: "Introduction"
description: "Introduction in Secure Configuration Guide."
reading_time: 5
updated: "Jul 14, 2026"
updated_iso: "2026-07-14T14:12:17.057Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "daf3ffa7-af76-4d6e-a37f-afab50984cb9"
---

## Introduction {#introduction}

This Secure Configuration Guide outlines the security policies and configuration settings required to keep a HEAL deployment secure and compliant. It helps administrators harden the platform's software, operating systems, and infrastructure components in line with industry standards and regulatory requirements.

Applying these controls reduces vulnerabilities and the risk of unauthorized access by keeping every configuration aligned with security best practices.

## Database Users &amp; Access Model {#database-users-access-model}

HEAL stores its data in two databases: **OpenSearch** (time-series and monitored data) and **Percona Server for MySQL** (configuration and relational data). Before applying the hardening controls below, it helps to understand the user roles and how credentials are handled for each.

Across both databases, account passwords are held in encrypted form in **Consul** (HEAL's key-value store). When a service starts, it retrieves the database credentials from Consul and uses them to open a secure connection to the database. Passwords must follow the platform standard described in [Password Policy](password-policy.md).

### OpenSearch users {#opensearch-users}

**1.** A single administrative user is provisioned to perform all OpenSearch tasks.

**Username**: HEALADMIN

**Password**: \*\*\*\*\*\*\*\*

**2.** The password is stored in encrypted form in Consul. Once OpenSearch is installed, the HEAL services retrieve the credentials from Consul and use them to establish a secure connection to OpenSearch.

### Percona (MySQL) users {#percona-mysql-users}

**1\. dbadmin**

-   Also referred to as the **root** user.
-   Holds all privileges required to change settings in Percona.
-   **Role**: creates users, updates the database, and performs other administrative tasks.

**2\. appsonedb**

-   **Role**: application account with read/write permission scoped to specific schemas only.
-   The password is stored in encrypted form in Consul. Once Percona is installed, the HEAL services retrieve the credentials from Consul and use them to establish a secure connection to Percona.

**3\. replicator**

-   **Role**: replicates data between the source and replica servers when high-availability mode is enabled for the environment.

## OpenSearch {#opensearch}

Version: OpenSearch 1.3.x, secured by the **OpenSearch Security plugin**.

> **Note:** HEAL uses OpenSearch, not Elasticsearch. Security is provided by the OpenSearch Security plugin, so the settings below use the `plugins.security.*` namespace in `opensearch.yml` (there are no `xpack.security.*` settings and no `elasticsearch.yml`). Restart the node with `systemctl restart opensearch`.

### Keep the OpenSearch Security plugin enabled {#keep-the-opensearch-security-plugin-enabled}

The OpenSearch Security plugin ships with the OpenSearch distribution and provides authentication, authorization, TLS encryption, and audit logging. Ensure it remains enabled on every node in the cluster.

#### Risk/Impact {#risk-impact}

**Risk Rating:** High

If the security plugin is disabled, authentication and authorization are turned off and traffic is accepted without a verified identity, which may lead to malicious access.

#### Verification/Implementation steps {#verification-implementation-steps}

The plugin is enabled by default. In `opensearch.yml`, make sure it is not disabled — if the setting is present at all, it must read `false`:

```yaml
plugins.security.disabled: false
```

Apply the change on each node:

```bash
systemctl restart opensearch
```

### Disable anonymous access {#disable-anonymous-access}

A request is treated as anonymous when no authentication token can be extracted from it. By default the security plugin rejects anonymous requests and returns an authentication error (HTTP 401). Keep anonymous authentication disabled.

#### Risk/Impact {#risk-impact-2}

**Risk Rating:** Medium

Anonymous activity cannot be attributed to a user, so it cannot be audited and can be abused.

#### Verification/Implementation steps {#verification-implementation-steps-2}

**1.** Anonymous access is controlled by the security plugin's configuration (`config.yml` in the security config directory), not by `opensearch.yml`. Ensure it is disabled:

```yaml
config:
  dynamic:
    http:
      anonymous_auth_enabled: false
```

**2.** Load the change into the security index with `securityadmin.sh` (or the Security dashboard) so it takes effect across the cluster.

### Enable GC logging {#enable-gc-logging}

OpenSearch can emit garbage collection (GC) logs. These are configured in `jvm.options` and written to the same default location as the OpenSearch logs. The GC log is an essential tool for revealing potential improvements to the heap and GC configuration or the object allocation pattern of the application.

#### Risk/Impact {#risk-impact-3}

**Risk Rating:** High

Without GC logging, it is harder to detect and diagnose resource-exhaustion conditions that attacks can trigger.

#### Verification/Implementation steps {#verification-implementation-steps-3}

Enable GC logging to a custom location with a variety of options in `jvm.options`:

```bash
-Xlog:gc*,gc+age=trace,safepoint:file=/opt/opensearch/logs/gc.log:utctime,pid,tags:filecount=32,filesize=64m
```

### Enable TLS on the transport and HTTP layers {#enable-tls-on-the-transport-and-http-layers}

Encrypt traffic to and from OpenSearch nodes with **TLS** to reduce the risk of network-based attacks. Transport-layer (node-to-node) TLS is mandatory when the security plugin is enabled; HTTP (REST) TLS protects client connections.

#### Risk/Impact {#risk-impact-4}

**Risk Rating:** Medium

Attacks on an unencrypted network could include sniffing of the data, manipulation of the data, and attempts to gain access to the server and thus the files storing the data.

#### Verification/Implementation steps {#verification-implementation-steps-4}

On each node of the cluster, configure the security plugin's TLS settings in `opensearch.yml`:

```yaml
plugins.security.ssl.transport.pemcert_filepath: node.pem
plugins.security.ssl.transport.pemkey_filepath: node-key.pem
plugins.security.ssl.transport.pemtrustedcas_filepath: root-ca.pem
plugins.security.ssl.transport.enforce_hostname_verification: true
plugins.security.ssl.http.enabled: true
plugins.security.ssl.http.pemcert_filepath: node.pem
plugins.security.ssl.http.pemkey_filepath: node-key.pem
plugins.security.ssl.http.pemtrustedcas_filepath: root-ca.pem
plugins.security.ssl.http.enabled_protocols:
  - "TLSv1.2"
  - "TLSv1.3"
```

Restrict the enabled protocols to TLS v1.2 and above. Restart the service after changing the configuration or certificates:

```bash
systemctl restart opensearch
```

For renewing or replacing these certificates, see Updating Certificates. To rotate the operating-system `admin` account password on the node, see [Steps to Change the Password for the User admin](os-guide-steps-to-change-the-password-for-the-user-admin.md).

### Enable strong cipher suites {#enable-strong-cipher-suites}

The SSL/TLS protocols use a cipher suite that determines the strength of the encryption protecting the data on the nodes.

#### Risk/Impact {#risk-impact-5}

**Risk Rating:** Medium

With weak or no encryption, man-in-the-middle attacks can gain easy access to raw data.

#### Verification/Implementation steps {#verification-implementation-steps-5}

Restrict the enabled ciphers to strong AEAD suites (for example AES-256-GCM) on both the HTTP and transport layers in `opensearch.yml`:

```yaml
plugins.security.ssl.http.enabled_ciphers:
  - "TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384"
plugins.security.ssl.transport.enabled_ciphers:
  - "TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384"
```

### File descriptors limit {#file-descriptors-limit}

Set the file-descriptor limit, as OpenSearch uses a large number of file descriptors (file handles).

#### Risk/Impact {#risk-impact-6}

**Risk Rating:** Medium

Running out of file descriptors can be disastrous and will most likely lead to data loss.

#### Verification/Implementation steps {#verification-implementation-steps-6}

**1.** For the `.zip` and `.tar.gz` packages, set `ulimit -n 65535` as root before starting OpenSearch, or set `nofile` to `65535` in the limits configuration file:

**File name:** limits.conf

```bash
/etc/security/limits.conf
```

**2.** Verify the `max_file_descriptors` value on each node using the nodes stats API:

```bash
GET _nodes/stats/process?filter_path=**.max_file_descriptors
```

### Upgrade OpenSearch {#upgrade-opensearch}

Security patches protect against the latest vulnerabilities. They are released whenever a vulnerability is detected and should be installed promptly.

#### Risk/Impact {#risk-impact-7}

**Risk Rating:** Medium

Servers can be affected by the latest vulnerabilities and may be compromised.

#### Verification/Implementation steps {#verification-implementation-steps-7}

Download and install the latest supported version and security patches (patches should be tested on a test server for dependencies before they are installed on production servers).

> **Note:** If the server is integrated with a patch-management server such as BMC, this control can be marked as not applicable.
