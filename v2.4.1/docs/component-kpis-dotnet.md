---
title: "Viewing DOTNET KPIs"
description: "The DOTNET KPIs shown in Service Details."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T16:52:26.051Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "178f1988-c0c2-43d9-b6ef-635c17aa0d4f"
---

Requires mapped instances and enabled KPI collection. View readings in [Classic HEAL UI → Service Details](viewing-service-details-what-you-can-do-here.md).

Map DOTNET instances to the DOTNET component in the Control Center to see DOTNET KPIs. The component KPIs are grouped into **NETCLRExceptions**, **NETCLRInterop**, **NETCLRJit**, **NETCLRLoading**, **NETCLRLocksAndThread**, **NETCLRMemory**, and **NETCLRRemoting**, and each category is reported for every instance and for the cluster. They sit beside the VM and host KPIs collected for the same instance, such as **CPU**, **Memory**, **Disk IO**, **Disk Space**, **Process**, and **Uptime**.

**NETCLRMemory** covers managed memory and garbage collection through **Bytes in All Heap**, **Gen0 Heap Size**, **Gen1 Heap Size**, **Allocated Bytes Per/Sec**, **GC Handles**, and **Finalization Survivors**. **NETCLRLoading** tracks how much code the runtime loads, through **Appdomains**, **Assemblies**, **Assemblies Loaded Per/Sec**, **Bytes in Loader Heap**, and **Classes Failed to Load**, and **NETCLRExceptions** reports the exceptions the application handles in code through **Exceptions Thrown**, **Exceptions Thrown Per/Sec**, **Filters Executed Per/Sec**, **Finallys Executed Per/Sec**, and **Throw to Catch Depth Per/Sec**. **NETCLRInterop** measures calls between managed and unmanaged code through **Stubs Created**, **Total CCWS**, and **Total Marshallings**, and **NETCLRRemoting** covers cross-context and cross-process calls through **Channels**, **Contexts**, **Context Proxies**, **Context Bound Classes Loaded**, **Remote Calls Per/Sec**, and **Total Remote Calls**.

![Health summary for a DOTNET service showing VM/host and component KPI categories at cluster and instance level](https://docs.healsoftware.ai/v2.4.1/assets/media/id_d4acd474f4_94a099063d32.png)

![NETCLRInterop KPIs for one DOTNET instance: Stubs Created, Total CCWS, and Total Marshallings](https://docs.healsoftware.ai/v2.4.1/assets/media/id_5c2e2a1214_6e9f79eacf52.png)

![NETCLRLoading KPIs for one DOTNET instance: AppDomain, assembly, and class loading counters](https://docs.healsoftware.ai/v2.4.1/assets/media/id_faf27dbb3a_66ff2298afbb.png)

![NETCLRMemory KPIs for one DOTNET instance: managed heap sizes and garbage collection counters](https://docs.healsoftware.ai/v2.4.1/assets/media/id_969801cbcc_2c067a1d04c9.png)

![NETCLRRemoting KPIs for one DOTNET instance: channel, context, and remote call counters](https://docs.healsoftware.ai/v2.4.1/assets/media/id_dc1cde87df_bb0866c958fe.png)

![NETCLRExceptions KPIs for one DOTNET instance: exceptions thrown, filters, and throw-to-catch depth](https://docs.healsoftware.ai/v2.4.1/assets/media/id_a47b7a454a_f5a584486c6d.png)

**Related.** For the full list of DOTNET KPIs and their descriptions, see [.NET KPIs](supported-technologies-net-applications.md). To set up DOTNET monitoring, see [Supporting .NET Component](supporting-dotnet-component.md) and [.NET (supported technology)](supported-technologies-net-applications.md).
