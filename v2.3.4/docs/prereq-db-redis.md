---
title: "Redis — Prerequisites"
description: "Prerequisites for monitoring Redis with HEAL."
reading_time: 1
updated: "Jul 11, 2026"
updated_iso: "2026-07-11T18:16:05.242Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "0c806251-caa9-4c76-9319-889f0bffb3f0"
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
