---
title: "PostgreSQL — Prerequisites"
description: "Prerequisites for monitoring PostgreSQL with HEAL."
reading_time: 1
updated: "Jul 17, 2026"
updated_iso: "2026-07-17T12:12:07.766Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "7e3dbc40-f937-452f-84de-7967c6f5616c"
---

Prerequisites to complete before adding this component in the HEAL Control Center.

This section provides the essential setup steps required for the HEAL component agent. These prerequisites ensure the agent can successfully collect data from a Postgres database.

1.  **Grant Permissions**Execute the following grant commands. These permissions are needed for the component agent to collect the necessary data from the Postgres database:
    
    1.  Grant temporary access to the Postgres database to your Postgres user:
        
        ```
        GRANT TEMP ON DATABASE postgres TO <postgres-User>;
        ```
        
    2.  Grant select permissions on all tables in the public schema to your Postgres user:
        
        ```
        GRANT SELECT ON ALL TABLES IN SCHEMA public TO <postgres-User>;
        ```
        
    3.  Grant execute permissions on all functions in the public schema to your Postgres user:
        
        ```
        GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO <postgres-User>;
        ```
        
    4.  Grant usage permissions on all sequences in the public schema to your Postgres user:
        
        ```
        GRANT USAGE ON ALL SEQUENCES IN SCHEMA public TO <postgres-User>;
        ```
        
    
    **Note:** Replace `<postgres-User>` with your actual Postgres username.
    
2.  **Configure `postgresql.conf` File**Set the value of the `shared_preload_libraries` property to `pg_stat_statements`:
    
    ```
    shared_preload_libraries = 'pg_stat_statements'
    ```
    
3.  **Execute Extensions**Execute the following command in the database that is configured with the component agent:
    
    ```
    CREATE EXTENSION pg_stat_statements;
    ```
    
4.  **Configure Additional Parameters**For the collection of data related to the `blk_read_time` and `blk_write_time` KPIs, the following configuration must be set. Set the value of the `track_io_timing` property to `on`:
    
    ```
    track_io_timing = on
    ```
    

Once these prerequisites have been fulfilled, the HEAL component agent should be able to collect data from the Postgres database successfully.

---

**See also:** [PostgreSQL (what HEAL monitors)](supported-technologies-postgresql.md) · [Setup &amp; configuration guide](supporting-postgre-sql-component.md)
