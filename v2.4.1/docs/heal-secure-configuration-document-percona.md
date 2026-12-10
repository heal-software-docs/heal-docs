---
title: "Percona Secure Configuration"
description: "Secure configuration recommendations for Percona Server for MySQL in HEAL."
reading_time: 12
updated: "Oct 14, 2026"
updated_iso: "2026-10-14T15:52:16.397Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "9950af2f-483c-4504-a420-5bbc7f941915"
---

**Version:** MySQL 8.x

> **Note:** Test each change in a non-production environment before you apply it to production. HEAL services connect to Percona with the dbadmin and appsonedb accounts, and replication (in high-availability deployments) uses the replicator account. After you change accounts, hosts, authentication, or SSL settings, make sure that HEAL can still connect.

## Configuring the Audit Log {#configuring-the-audit-log}

Auditing is the process of recording the activity that occurs on databases or applications. Auditing can help you detect and prioritize security threats and data breaches.

### Risk/Impact {#risk-impact}

**Risk Rating:** High

Auditing system access enhances detection and timely termination of unauthorized access.

It ensures security incidents are identified and provides evidence for analysis. Insufficient auditing leads to a lack of an audit trail for unauthorized access.

### Verification/Implementation steps {#verification-implementation-steps}

Follow the below steps to secure the feature:

**1.** Install the Percona audit log plugin, so that all the activities are logged:

```sql
INSTALL PLUGIN audit_log SONAME 'audit_log.so';
```

**2.** In the \[mysqld\] section of my.cnf, set what is logged, the log format, and size-based log rotation. Adjust the values to the organization's security policy, for example:

```ini
audit_log_policy=ALL
audit_log_format=JSON
audit_log_rotate_on_size=104857600
audit_log_rotations=10
```

Restart Percona for the settings to take effect.

**3.** Backups of logs should be done on a specific interval of time as per the organization's security policy.

**4.** All types of logs such as alert logs, access logs, warning logs, info logs, etc. should be enabled to ensure that all the activities are being audited.

> **Note:** Percona also provides the Audit Log Filter component, the newer replacement for the audit log plugin. Do not install both.

## Configure NTP {#configure-ntp}

Time server (using NTP) is used for synchronizing the system time on all devices and servers across the organization.

### Risk/Impact {#risk-impact-2}

**Risk Rating:** Medium

Mismatch in time details in the logs from different devices can lead to errors in the correlated event information.

### Verification/Implementation steps {#verification-implementation-steps-2}

To synchronize the time of an appliance with the NTP server or across cluster members, use chrony, the default time synchronization service on RHEL 8 and later:

```bash
sudo yum install chrony
sudo systemctl enable --now chronyd
```

Add the organization's NTP servers to /etc/chrony.conf, restart chronyd, and check that the time is synchronized:

```bash
sudo systemctl restart chronyd
chronyc tracking
```

## Latest Security Patches {#latest-security-patches}

Security patches protect against the latest vulnerabilities. They are released whenever a vulnerability is detected and needs to be installed.

### Risk/Impact {#risk-impact-3}

**Risk Rating:** High

Server can get affected by the latest vulnerabilities and may get compromised.

### Verification/Implementation steps {#verification-implementation-steps-3}

Download and install the latest security patches released by OEM (ensure the patches are tested on a test server for dependencies before they are installed on Production servers).

> **Note:** If the Server is integrated with Patch Management Server such as BMC, then the control can be marked as not applicable.

## Unwanted services are Disabled {#unwanted-services-are-disabled}

Many services on the server are not essential; however, these services are a potential point of attack. Therefore, all non-essential services should be disabled.

### Risk/Impact {#risk-impact-4}

**Risk Rating:** High

Vulnerabilities found in unused services can be exploited by malicious users for compromising the server.

### Verification/Implementation steps {#verification-implementation-steps-4}

Ensure the unused services are disabled.

## Configuring Backups {#configuring-backups}

In general, backup is used to restore utility and the services that you installed.

### Risk/Impact {#risk-impact-5}

**Risk Rating:** Medium

It is useful in deployments where backups are stored in a separate location to protect against catastrophic loss.

### Verification/Implementation steps {#verification-implementation-steps-5}

To take a backup of the database, follow the following steps:

**1.** Make sure to provide access to the backup directory for the user.

**2.** Back up the databases with mysqldump (logical backup) or Percona XtraBackup (physical backup). Keep the credentials in an option file that only its owner can read (chmod 600), not on the command line. For example, an option file:

```ini
[client]
user=<backup user>
password=<password>
host=<Percona host>
port=<Percona port>
```

And the backup command:

```bash
mysqldump --defaults-extra-file=<option file> --single-transaction --routines --events --triggers --all-databases > <backup directory>/heal-db-backup.sql
```

**3.** Specify the backup directory by ensuring the below points:

-   Backups should be made at a specific interval of time as per the organization's security policy.
-   Backups should be taken on a different server in a secure manner.
-   The backup process should be followed as per the process defined in the backup and retention policy of the department/organization.

## TLS 1.2 and above protocol will be Enabled {#tls-1-2-and-above-protocol-will-be-enabled}

TLS 1.2 and above protocol will be Enabled.

TLS provides a high level of security for sessions between an Ethernet-connected client application and a server application, which have no prior knowledge of each other and do not exchange encryption keys.

### Risk/Impact {#risk-impact-6}

**Risk Rating:** High

An attacker may try to break the integrity of data and collect the sensitive information.

### Verification/Implementation steps {#verification-implementation-steps-6}

Ensure that only TLS 1.2 and above is enabled. In the \[mysqld\] section of my.cnf, set:

```ini
tls_version=TLSv1.2,TLSv1.3
```

Restart Percona, and then verify the enabled protocols:

```sql
SHOW GLOBAL VARIABLES LIKE 'tls_version';
```

Configure strong cipher suites according to the organization's security policy: ssl\_cipher for TLS 1.2 and tls\_ciphersuites for TLS 1.3.

## Configure password policy {#configure-password-policy}

A strong password policy is required to control user password characteristics, including minimum length. Strong password and account lockout settings need to be configured to help prevent password-based attacks from being successful.

### Risk/Impact {#risk-impact-7}

**Risk Rating:** High

An attacker will be able to guess the password easily, if the users are using the weak passwords.

### Verification/Implementation steps {#verification-implementation-steps-7}

Ensure the steps below are as follows:

**1.** A proper configuration of the password policy.

**2.** Password policy such as password history, maximum password age, minimum password age, minimum password length, and password complexity is configured according to the organization's security policy.

## Review Super user/Admin Roles {#review-super-user-admin-roles}

Security administrators can control access to their databases in a way that mirrors the structure of their organizations (they can create roles in the database that map directly to the job functions in their organizations).

### Risk/Impact {#risk-impact-8}

**Risk Rating:** Medium

The assignment of privileges is simplified.

Instead of assigning the same privileges to each user individually, an administrator can assign them to a role representing a specific job function and then grant that role to all relevant users.

### Verification/Implementation steps {#verification-implementation-steps-8}

Ensure that multiple super user/admin roles are not assigned on the system.

## Permission and ownership {#permission-and-ownership}

Ensure the below files have appropriate permission and ownership.

**1.** log\_bin\_basename

**2.** audit\_log\_file

**3.** general\_log\_file

MySQL utilizes several log files for different operational purposes:

-   Binary Log
-   Error Log
-   Slow Query Log
-   Relay Log
-   General Log

### Risk/Impact {#risk-impact-9}

**Risk Rating:** Medium

These log files are stored on the host operating system. Their accessibility is provided by the operating system's file permissions and ownership settings. Also, non-MySQL users may have access to these log files.

### Verification/Implementation steps {#verification-implementation-steps-9}

Follow the below steps to secure the feature:

**a.** log\_bin\_basename and general\_log\_file

Execute the following commands for each log file location requiring corrected permissions and ownership:

```bash
chmod 660 <log file>
chown mysql:mysql <log file>
```

**b.** audit\_log\_file

Execute the following commands for the **audit\_log\_file** discovered in the audit procedure:

```bash
chmod 660 <audit_log_file>
chown mysql:mysql <audit_log_file>
```

## Password Hashing Method {#password-hashing-method}

Ensure that all the accounts use a strong password hashing method.

In MySQL 8.x, the password hashing method of each account is set by its authentication plugin. The **old\_passwords** variable and the weak **mysql\_old\_password** plugin no longer exist.

Accepted plugins are as follows:

**a.** caching\_sha2\_password (the default in MySQL 8.x)

**b.** sha256\_password

**c.** mysql\_native\_password

### Risk/Impact {#risk-impact-10}

**Risk Rating:** Medium

A weaker password hashing algorithm makes passwords weaker and more vulnerable to attacks.

### Verification/Implementation steps {#verification-implementation-steps-10}

List the authentication plugin of each account:

```sql
SELECT user, host, plugin FROM mysql.user;
```

Ensure that every account uses one of the accepted plugins. Do not add **old\_passwords** to my.cnf: MySQL 8.x does not recognize it, and mysqld does not start.

## secure\_auth {#secure-auth}

In earlier MySQL versions, the `secure_auth` option determined whether the server permits connections from clients using accounts with passwords stored in the **mysql\_old\_password** format.

In MySQL 8.x, the **mysql\_old\_password** format is no longer supported and the `secure_auth` option was removed, so secure authentication is always enforced.

### Risk/Impact {#risk-impact-11}

**Risk Rating:** Medium

Allowing connections from accounts using the **mysql\_old\_password** format weakens authentication security, making the system vulnerable to attacks and unauthorized access.

### Verification/Implementation steps {#verification-implementation-steps-11}

No configuration is required on MySQL 8.x. Do not add `secure_auth` to my.cnf: MySQL 8.x does not recognize the option, and mysqld does not start.

## NO\_AUTO\_CREATE\_USER {#no-auto-create-user}

In earlier MySQL versions, **NO\_AUTO\_CREATE\_USER** was an option for **sql\_mode** that prevents a **GRANT** statement from automatically creating a user when authentication information is not provided.

In MySQL 8.x, this protection is built in: a **GRANT** statement can no longer create a user, and the **NO\_AUTO\_CREATE\_USER** option was removed.

### Risk/Impact {#risk-impact-12}

**Risk Rating:** Medium

If a **GRANT** statement can create user accounts without authentication details, unauthorized or unintended accounts can be created, increasing the risk of security breaches and unauthorized access to the database.

### Verification/Implementation steps {#verification-implementation-steps-12}

No configuration is required on MySQL 8.x. Do not add **NO\_AUTO\_CREATE\_USER** to the sql\_mode setting: MySQL 8.x rejects the value, and mysqld does not start.

Create each account explicitly with **CREATE USER** before you grant privileges to it:

```sql
CREATE USER '<user>'@'<host>' IDENTIFIED BY '<clear password>';
GRANT <privileges> ON <database>.* TO '<user>'@'<host>';
```

## Passwords will be set for all MySQL Accounts {#passwords-will-be-set-for-all-mysql-accounts}

In MySQL, accounts with blank passwords permit users to log in without using any password.

### Risk/Impact {#risk-impact-13}

**Risk Rating:** High

User accounts with blank passwords can easily log in to MySQL; this configuration poses significant security risks.

### Verification/Implementation steps {#verification-implementation-steps-13}

List the accounts that do not have a password:

```sql
SELECT user, host FROM mysql.user WHERE authentication_string = '';
```

For each row returned, set a password for the given user. For example:

```sql
ALTER USER '<user>'@'<host>' IDENTIFIED BY '<clear password>';
```

> **Note:** Replace &lt;user&gt;, &lt;host&gt;, and &lt;clear password&gt; with appropriate values.

## Passwords Policy {#passwords-policy}

Password complexity includes password characteristics such as length, case, and character sets.

### Risk/Impact {#risk-impact-14}

**Risk Rating:** High

An easy characteristic password can be decoded easily, which poses significant security risks.

### Verification/Implementation steps {#verification-implementation-steps-14}

Perform the following actions to remediate this setting:

**a.** Make sure that the \[mysqld\] section of my.cnf loads the validate\_password plugin, and set the policy according to the organization's password policy:

```ini
plugin-load-add=validate_password.so
validate_password_policy=<LOW | MEDIUM | STRONG>
validate_password_length=<minimum password length>
```

Restart Percona for the settings to take effect.

**b.** Set or change passwords with **ALTER USER**, so that they are checked against the policy. For example:

```sql
ALTER USER '<user>'@'<host>' IDENTIFIED BY '<clear password>';
```

> **Note:** Replace &lt;user&gt;, &lt;host&gt;, and &lt;clear password&gt; with appropriate values.

## Prevent Users from having Wildcard Hostnames {#prevent-users-from-having-wildcard-hostnames}

MySQL can make use of host wildcards when granting permission to users on specific databases.

**For Example:** you may grant a given privilege to `'<user>'@'%'`.

### Risk/Impact {#risk-impact-15}

**Risk Rating:** Medium

Allowing users with wildcard hostnames (e.g., `<user>`@`'%'`) can expose the database to unauthorized access from any IP address. This increases the risk of potential security breaches, unauthorized logins, and data compromise, as access is not restricted to specific trusted hosts.

### Verification/Implementation steps {#verification-implementation-steps-15}

Perform the following actions to remediate this setting:

**1.** List the accounts that have a wildcard host:

```sql
SELECT user, host FROM mysql.user WHERE host = '%';
```

**2.** For each account returned, either restrict the account to a specific host or drop the account.

To restrict the account to a specific host:

```sql
RENAME USER '<user>'@'%' TO '<user>'@'<host>';
```

To drop the account:

```sql
DROP USER '<user>'@'%';
```

> **Note:** Before you restrict or drop an account, check which hosts connect with it. HEAL services connect to Percona from several hosts, and an account that is restricted to one host can no longer be used from the others.

## Removed Anonymous Account {#removed-anonymous-account}

Anonymous accounts are users with empty usernames (''). Anonymous accounts have no passwords, so anyone can use them to connect to the MySQL server.

### Risk/Impact {#risk-impact-16}

**Risk Rating:** Medium

Anonymous accounts pose a serious security risk as they allow unauthenticated access to the MySQL server. This can lead to unauthorized data access, and potential exploitation by attackers.

### Verification/Implementation steps {#verification-implementation-steps-16}

Perform the following actions to remediate this setting:

**1.** List the anonymous accounts:

```sql
SELECT user, host FROM mysql.user WHERE user = '';
```

**2.** Drop each anonymous account:

```sql
DROP USER ''@'<host>';
```

> **Note:** As an alternative, you may execute the **mysql\_secure\_installation** utility.

## ssl\_type {#ssl-type}

The **ssl\_type** will be set to **ANY**, **X509**, or **SPECIFIED**.

All network traffic must use **SSL/TLS** when traveling over untrusted networks. **SSL/TLS** should be enforced on a per-user basis for users (remote users) who enter the system through the network.

### Risk/Impact {#risk-impact-17}

**Risk Rating:** High

Failing to enforce SSL/TLS for remote users exposes sensitive data to interception, man-in-the-middle attacks, and unauthorized access.

### Verification/Implementation steps {#verification-implementation-steps-17}

List the remote accounts and their SSL requirement:

```sql
SELECT user, host, ssl_type FROM mysql.user WHERE host NOT IN ('localhost', '127.0.0.1', '::1');
```

Use the **ALTER USER** statement to require the use of SSL for an account. In MySQL 8.x, the **GRANT** statement can no longer set this requirement.

```sql
ALTER USER '<user>'@'<host>' REQUIRE SSL;
```

> **Note:** An account that requires SSL can no longer be used by clients that connect without TLS. Some HEAL components connect to Percona without TLS, so do not require SSL on the accounts that HEAL services use (dbadmin, appsonedb, and replicator).

## MASTER\_SSL\_VERIFY\_SERVER\_CERT {#master-ssl-verify-server-cert}

The **‘MASTER\_SSL\_VERIFY\_SERVER\_CERT’** will be set to ‘**YES**’ or ‘**1**’.

In the MySQL slave context, the setting **MASTER\_SSL\_VERIFY\_SERVER\_CERT** indicates whether the slave should verify the master's certificate. This configuration item may be set to Yes or No, and unless SSL has been enabled on the slave, the value will be ignored.

### Risk/Impact {#risk-impact-18}

**Risk Rating:** Medium

If **MASTER\_SSL\_VERIFY\_SERVER\_CERT** is not set to **YES** or **1**, the MySQL slave may connect to an untrusted or compromised master server, leading to potential data breaches, man-in-the-middle attacks, and unauthorized data replication.

### Verification/Implementation steps {#verification-implementation-steps-18}

To remediate this setting, run the following statements on the replica. In MySQL 8.0.23 and later, the setting is named **SOURCE\_SSL\_VERIFY\_SERVER\_CERT**:

```sql
STOP REPLICA;
CHANGE REPLICATION SOURCE TO SOURCE_SSL=1, SOURCE_SSL_CA='<CA certificate file>', SOURCE_SSL_VERIFY_SERVER_CERT=1;
START REPLICA;
```

> **Note:** With this setting, the replica checks that the source server's certificate is valid and that it matches the host name the replica connects to. Use the CA certificate that signed the source server's certificate, and make sure that the certificate matches the source host name. Otherwise, the replica cannot connect and replication stops.

## User accounts created by default should be disabled or renamed {#user-accounts-created-by-default-should-be-disabled-or-renamed}

Accounts that are not used but are active could be a serious security risk. Accounts that have not been used for a long period should be removed, if not required.

### Risk/Impact {#risk-impact-19}

**Risk Rating:** Low

For an attacker it would be easy to guess the default username to get access to the system and try to perform a brute force attack.

### Verification/Implementation steps {#verification-implementation-steps-19}

List the accounts, and review which of them are still required:

```sql
SELECT user, host, account_locked FROM mysql.user;
```

To disable a default account that is not required, lock it:

```sql
ALTER USER '<user>'@'<host>' ACCOUNT LOCK;
```

To rename it:

```sql
RENAME USER '<user>'@'<host>' TO '<new user>'@'<host>';
```

To remove it:

```sql
DROP USER '<user>'@'<host>';
```

> **Note:** Do not drop or rename the reserved accounts mysql.sys, mysql.session, and mysql.infoschema, which MySQL creates locked and requires, or the accounts that HEAL services use (dbadmin, appsonedb, and replicator).
