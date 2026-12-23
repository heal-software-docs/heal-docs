---
title: "Oracle Database — Prerequisites"
description: "Prerequisites for monitoring Oracle Database with HEAL."
reading_time: 3
updated: "Dec 22, 2026"
updated_iso: "2026-12-22T09:39:52.308Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "909e026e-75f2-41fe-bd15-faf599c1f267"
---

Prerequisites to complete before adding this component in the HEAL Control Center.

### Oracle 9i, 10g, and 11g {#oracle-9i-10g-and-11g}

Create a JDBC user for HEAL. To create a JDBC user for HEAL and grant it the necessary privileges, follow the steps below:

1.  Log on to the target Oracle database using an account with administrative privileges.
2.  Create a new user for HEAL by executing the following command, replacing `<USERNAME>` and `<MYPASSWORD>` with the desired values:
    
    ```
    CREATE USER <USERNAME> IDENTIFIED BY <MYPASSWORD>;
    ```
    
3.  Grant the **CONNECT** privilege to the HEAL user by executing the following command:
    
    ```
    GRANT CONNECT TO <USERNAME>;
    ```
    
4.  Grant the **SELECT\_CATALOG\_ROLE** privilege to the HEAL user by executing the following command:
    
    ```
    GRANT SELECT_CATALOG_ROLE TO <USERNAME>;
    ```
    

Once you have created the JDBC user and granted the necessary privileges, you can use the same user details to configure the database instance in HEAL for monitoring purposes.

In the above command:

-   `<USERNAME>` is the user to be configured on the Oracle target database for monitoring purposes.
-   `<MYPASSWORD>` is this user’s password to access the Oracle database.

The same user details must be used to configure the database instance in HEAL for monitoring of Oracle 9i, 10g, or 11g instances.

**Note:** If **SELECT\_CATALOG\_ROLE** cannot be granted, request the SELECT privilege on these tables and views instead:

-   `apdmadm.apdm_rep`
-   `dual`
-   `v$sql_bind_capture`
-   `DBA_HIST_SQLBIND`
-   `V$SQL_SHARED_CURSOR`
-   `dba_tab_columns`
-   `v$sqlarea`
-   `v$session`
-   `v$sesstat`
-   `v$open_cursor`
-   `dba_sequences`
-   `v$sql`
-   `gv$lock`
-   `dba_ind_columns`
-   `tbaadm.lgi`
-   `gv$session_longops`
-   `v$sql_plan`
-   `dba_users`
-   `v$active_session_history`
-   `dba_data_files`
-   `dba_free_space`
-   `dba_objects`

For the `v$` and `gv$` views, grant SELECT on the underlying `SYS.V_$` and `SYS.GV_$` views, for example `GRANT SELECT ON SYS.V_$SESSION TO <USERNAME>`. The tables `apdmadm.apdm_rep` and `tbaadm.lgi` belong to applications. Grant access to them only if they exist in your database.

### Oracle 12c, 18c, and 19c {#oracle-12c-18c-and-19c}

Create a common JDBC user with access to all containers (PDBs), and grant the **CONNECT** and **SELECT ANY DICTIONARY** privileges to the user.

**Note:** If **SELECT ANY DICTIONARY** cannot be granted, request the SELECT privilege on these tables and views instead (same list as above):

-   `apdmadm.apdm_rep`
-   `dual`
-   `v$sql_bind_capture`
-   `DBA_HIST_SQLBIND`
-   `V$SQL_SHARED_CURSOR`
-   `dba_tab_columns`
-   `v$sqlarea`
-   `v$session`
-   `v$sesstat`
-   `v$open_cursor`
-   `dba_sequences`
-   `v$sql`, `gv$lock`
-   `dba_ind_columns`
-   `tbaadm.lgi`
-   `gv$session_longops`
-   `v$sql_plan`
-   `dba_users`
-   `v$active_session_history`
-   `dba_data_files`
-   `dba_free_space`
-   `dba_objects`

For the `v$` and `gv$` views, grant SELECT on the underlying `SYS.V_$` and `SYS.GV_$` views, for example `GRANT SELECT ON SYS.V_$SESSION TO c##<USERNAME>`. The tables `apdmadm.apdm_rep` and `tbaadm.lgi` belong to applications. Grant access to them only if they exist in your database.

To create the user, log on to the target Oracle database as a DBA user and execute the following commands:

```
SQL> CREATE USER c##<USERNAME> IDENTIFIED BY <MYPASSWORD> CONTAINER=ALL;
GRANT CONNECT TO c##<USERNAME> CONTAINER=ALL;
GRANT SELECT ANY DICTIONARY TO c##<USERNAME> CONTAINER=ALL;
```

In the above command, `<USERNAME>` is the user to be configured on the Oracle target database for monitoring purposes, and `<MYPASSWORD>` is this user’s password to access the Oracle database. The same user details must be used to configure the database instance in HEAL for monitoring of Oracle 12c, 18c, or 19c instances.

**Note:** The above commands will create a common user with access to all containers or Pluggable Databases (PDB) in the system. If you do not want to create a common user for all PDBs, you may create a specific user for a PDB that you want to monitor.

**Note:** The commands above work only in a container database (CDB). For a non-container database (non-CDB), create a local user without the `c##` prefix and `CONTAINER=ALL`, and grant it the same **CONNECT** and **SELECT ANY DICTIONARY** privileges.

Ensure that the Oracle database port (default `1521`) is opened for the component agent to make a JDBC connection to collect the database server and SQL KPIs.

---

**See also:** [Oracle Database (what HEAL monitors)](supported-technologies-oracle-database.md)
