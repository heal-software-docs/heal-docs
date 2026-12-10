---
title: "Forensic Agent Error Codes"
description: "Exit and error codes returned by the Forensic Agent scripts."
reading_time: 2
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:23.786Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "646436cc-9ec1-44cd-9a60-352ccd60c2b1"
---

Script requirement-specific exit codes:

```bash
EXIT_CODE = E5032: Unsupported platform
EXIT_CODE = E5033: Forensic lib file not found
EXIT_CODE = E5034: PowerShell version is lower than 2
```

Script execution-specific error codes:

```bash
ERROR_CODE = E5001: Invalid number of arguments passed to the script
ERROR_CODE = E5002: Invalid data received at an argument
ERROR_CODE = E5003: Command not found
ERROR_CODE = E5004: Error at library dependency during ldd check (Linux/Unix only)
ERROR_CODE = E5005: Permission denied for command (sar -d $interval $sample) execution
ERROR_CODE = E5006: Unable to create temporary file or directory during script execution
ERROR_CODE = E5007: Failed to delete a temporary file created during script execution
ERROR_CODE = E5008: Installation path of command is not available in env variable PATH
ERROR_CODE = E5009: Data could not be sent. Possible reasons might be unable to login or the query returned invalid data
ERROR_CODE = E5010: Unable to locate query (sql) file for given KPI
ERROR_CODE = E5011: Invalid KPI token received
ERROR_CODE = E5012: Missing config file - forensic_config.sh
ERROR_CODE = E5013: Missing mapper file - forensic_db_mapper.sh
ERROR_CODE = E5014: instantclient path not mentioned in file - forensic_config.sh
ERROR_CODE = E5015: Invalid path for Oracle instantclient
ERROR_CODE = E5016: Failed to fetch data for given KPI
ERROR_CODE = E5017: There is no data for given KPI (mssql - sqlcmd path not mentioned in file - forensic_config.sh)
ERROR_CODE = E5018: Invalid path for sqlcmd of ms-tools
ERROR_CODE = E5019: Error/Failed while setting port
ERROR_CODE = E5020: Netstat version not supported
ERROR_CODE = E5021: Invalid Java home set. Java executable not found
ERROR_CODE = E5022: Unable to fetch data. Time Out Occurred
ERROR_CODE = E5023: Java home path not set in the config file
ERROR_CODE = E5024: Failed to fetch the file from the given path
ERROR_CODE = E5025: Process ID not found
ERROR_CODE = E5026: Disk limit check failed
ERROR_CODE = E5027: Thread dump generation failed
ERROR_CODE = E5028: Heap dump generation failed
ERROR_CODE = E5029: Table_name, owner should be passed as arguments for kpi_category DBTablescans
ERROR_CODE = E5030: sql_id should be passed as arguments for kpi_category DBTablescans_FULL
```
