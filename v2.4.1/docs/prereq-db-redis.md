---
title: "Redis — Prerequisites"
description: "Prerequisites for monitoring Redis with HEAL."
reading_time: 1
updated: "Sep 9, 2026"
updated_iso: "2026-09-09T16:35:39.250Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "85ab36a7-7e50-46fc-a8fc-e8d4a2a18afe"
---

Prerequisites to complete before adding this component in the HEAL Control Center.

Find the prerequisites for Redis as follows:

1.  A read-only user account for HEAL.
2.  The user should have access to `redis-cli`:
    1.  If the redis password is available, execute the below command:
        
        ```
        redis-cli -c --tls --cert /etc/redis.crt --key /etc/redis.key --cacert /etc/appnomic-rootca.crt -h <redis-node-IP> -p <redis-node-Port> -a '<redis password>'
        ```
        
    2.  If the redis password is not available, execute the below command:
        
        ```
        redis-cli -c --tls --cert /etc/redis.crt --key /etc/redis.key --cacert /etc/appnomic-rootca.crt -h <redis-node-IP> -p <redis-node-Port>
        ```
        

---

**See also:** [Redis (what HEAL monitors)](supported-technologies-redis.md)
