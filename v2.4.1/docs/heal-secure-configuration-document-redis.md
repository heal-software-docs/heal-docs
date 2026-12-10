---
title: "Redis Secure Configuration"
description: "Secure configuration recommendations for Redis in HEAL."
reading_time: 2
updated: "Oct 13, 2026"
updated_iso: "2026-10-13T12:52:15.518Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "70c65034-12f8-427d-9605-2a90a80561e3"
---

**Version:** Redis 7.x

## Setting a Strong Password {#setting-a-strong-password}

Always set a strong password for your Redis instance.

### Risk/Impact {#risk-impact}

**Risk Rating:** High

An easy characteristic password can be decoded easily, which poses significant security risks.

### Verification/Implementation steps {#verification-implementation-steps}

Ensure the password is strong by executing the below command:

```bash
consul kv get service/redis/password
```

## SSL Encryption {#ssl-encryption}

Redis supports SSL/TLS out of the box.

Enabling SSL encryption in Redis helps:

1.  Protect Data in Transit
2.  Ensure Secure Client-Server Communication
3.  Comply with Security Standards

### Risk/Impact {#risk-impact-2}

**Risk Rating:** High

SSL encryption is used in Redis to secure data transmitted between HEAL modules and Redis.

### Verification/Implementation steps {#verification-implementation-steps-2}

Ensure the SSL Encryption is as follows:

**1.** Check Redis logs for SSL connection messages:

```bash
nomad logs -f -job redis | grep -i TLS
```

**2.** Use **OpenSSL** to test the connection:

```bash
openssl s_client -connect <redis-host>:<redis-port> -CAfile <A1HOME>/Appsone_Services/data/cert/appnomic-rootca.crt
```

## Firewall Configuration {#firewall-configuration}

Use firewall rules to restrict access to your Redis instances. Allow only trusted IPs to connect to Redis ports.

### Risk/Impact {#risk-impact-3}

**Risk Rating:** High

If firewall rules are not enforced to restrict Redis access to trusted IPs, then the risk of unauthorized access and exploitation of Redis vulnerabilities will increase.

### Verification/Implementation steps {#verification-implementation-steps-3}

Ensure the firewall configuration is secured by the following steps:

-   To allow a trusted IP address to connect to a Redis port (repeat for each trusted IP address, including every HEAL node that connects to Redis, and for each Redis port):

```bash
firewall-cmd --permanent --add-rich-rule='rule family="ipv4" source address="<trusted-ip>" port port="<redis-port>" protocol="tcp" accept'
```

-   If the Redis port is open to all addresses, remove that rule:

```bash
firewall-cmd --permanent --remove-port=<redis-port>/tcp
```

-   To apply the rules and check them:

```bash
firewall-cmd --reload
firewall-cmd --list-rich-rules
```

## Enabled Redis Cluster {#enabled-redis-cluster}

Enabling the Redis cluster is known as high availability (HA).

### Risk/Impact {#risk-impact-4}

**Risk Rating:** Medium

If the Redis cluster is not enabled, then it affects load balancing, effective data durability, fault tolerance, scalability, and data redundancy.

### Verification/Implementation steps {#verification-implementation-steps-4}

Ensure that the Redis cluster is enabled by the following steps:

**1.** Log in to Redis Docker container:

```bash
docker exec -it <redis container ID> bash
```

**2.** Log in to Redis CLI:

```bash
redis-cli -p <redis-port>
```

**3.** To check the Redis cluster status/node info, execute the below command:

```plaintext
cluster info
```

Or

```plaintext
cluster nodes
```
