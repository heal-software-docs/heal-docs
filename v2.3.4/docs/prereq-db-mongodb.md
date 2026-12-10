---
title: "MongoDB — Prerequisites"
description: "Prerequisites for monitoring MongoDB with HEAL."
reading_time: 1
updated: "Jul 17, 2026"
updated_iso: "2026-07-17T12:12:07.721Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "57c6b0ab-1172-4bbd-8250-2fa9c2219d84"
---

Prerequisites to complete before adding this component in the HEAL Control Center.

Configure the MongoDB instance by following the below steps:

1.  Create a User for a specific database and IP Address:
    
    ```
    db.createUser({
        user: "<USERNAME>",
        pwd: "<PASSWORD>",
        roles: [{ role: "read", db: "<DATABASE_NAME>" }],
        authenticationRestrictions: [{ clientSource: ["<IP>"] }]
    });
    ```
    
2.  Assign user privileges within the specific database:
    
    ```
    db.grantRolesToUser("<USERNAME>", [
        { role: "read", db: "<DATABASE_NAME>" }
    ]);
    ```
    
3.  Modify the MongoDB configuration File (`mongo.conf`) to include specific IP:
    
    ```
    bindIp: <IP>
    ```
    
4.  Set Up Connection Details for the MongoDB Service in the Control Center:
    
    ```
    Username: <USERNAME>
    Password: <PASSWORD>
    IP Address: <IP>
    Port: 27017
    ```
    

**Note:** Ensure the above settings are implemented when initializing the MongoDB service instance version `6.0.9` through the Control Center.

---

**See also:** [MongoDB (what HEAL monitors)](supported-technologies-mongodb.md) · [Setup &amp; configuration guide](supporting-mongo-db-component.md)
