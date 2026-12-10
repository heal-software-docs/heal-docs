---
title: ".NET — Prerequisites"
description: "Prerequisites for monitoring .NET with HEAL."
reading_time: 1
updated: "Jul 17, 2026"
updated_iso: "2026-07-17T12:12:07.526Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "5ecfa09a-5efd-4ed0-8aa6-43ebd30ce129"
---

Prerequisites to complete before adding this component in the HEAL Control Center.

The below steps are valid for Windows 2016 (APP/WEB):

-   The target server must have the IIS component installed and operational.
-   DotNet framework should be active. Execute the below PowerShell command to verify the status of DotNet:
    
    ```
    PS C:\WINDOWS\system32> Get-WmiObject -list | Select-String NETFramework
    ```
    
    ![PowerShell output of Get-WmiObject -list | Select-String NETFramework listing all Win32_PerfFormatted/PerfRawData NETFramework classes](https://docs.healsoftware.ai/v2.3.4/assets/media/id_5d3956c8fe_0e5eebe41c5e.png)
    
    **NOTE:** If the DotNet framework is active, the result will not be null.
    
-   Obtain `ProcessName` parameter values in DotFramework tables and pass it as an argument in the field `ProcessName` in the Control Center.
-   Execute the below command to get the process name and then pass it to the Control Center:
    
    ```
    Get-WmiObject Win32_PerfFormattedData_NETFramework_NETCLRInterop | findstr Name
    ```
    
    ![PowerShell output of Get-WmiObject Win32_PerfFormattedData_NETFramework_NETCLRInterop | findstr Name showing process names like _Global_, powershell, SCNotification, gc-agent-ui, OsmosysSSP, Collectw, python, LAGERClient, Breakglass](https://docs.healsoftware.ai/v2.3.4/assets/media/id_f630684f7b_afc168e1c6d5.jpg)
    
-   The `ProcessName` attribute in the Control Center is obtained from the `name` parameter from the above sample output.

---

**See also:** [.NET (what HEAL monitors)](supported-technologies-net-applications.md) · [Setup &amp; configuration guide](supporting-dotnet-component.md)
