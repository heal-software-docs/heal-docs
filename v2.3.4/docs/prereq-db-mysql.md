---
title: "MySQL / Percona — Prerequisites"
description: "Prerequisites for monitoring MySQL / Percona with HEAL."
reading_time: 1
updated: "Jul 11, 2026"
updated_iso: "2026-07-11T18:16:05.392Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "a72eede5-0fd2-43f5-a799-b37070fb299c"
---

Prerequisites to complete before adding this component in the HEAL Control Center.

To configure a user in MySQL for monitoring purposes with HEAL, follow these steps:

### Prerequisites {#prerequisites}

-   Ensure you have administrative access to the MySQL server.
-   Verify that the MySQL port (default: `3306`) is open to allow JDBC connections from the HEAL Component Agent to the MySQL server.

1.  Connect to your target MySQL database server using a user account with sufficient privileges to create new users.
2.  Execute the following command in the MySQL console:
    
    ```
    CREATE USER 'username'@'IP_ADDRESS' IDENTIFIED BY 'password';
    ```
    
    Replace the following:
    
    -   `username` with the desired username for monitoring.
    -   `IP_ADDRESS` with the IP address of the host where the HEAL Component Agent is deployed.
    -   `password` with a strong password for the new user.
3.  Grant the necessary privileges to the newly created user to enable monitoring:
    
    ```
    GRANT SELECT ON *.* TO 'username'@'IP_ADDRESS' IDENTIFIED BY 'password';
    ```
    
    Ensure you replace `username`, `IP_ADDRESS`, and `password` as per your configuration in Step 2.
    
4.  Update the HEAL configurations to use the newly created MySQL user credentials for database monitoring.

**Notes:** It is essential that the user credentials created are also configured in HEAL to monitor the target MySQL database effectively.

---

**See also:** [MySQL / Percona (what HEAL monitors)](supported-technologies-mysql-percona.md)
