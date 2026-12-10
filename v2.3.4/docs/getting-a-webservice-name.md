---
title: "Getting a Webservice Name"
description: "Verify or create the ServiceNow webservice name and credentials for UTP."
reading_time: 1
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T08:04:47.332Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "6b50ca50-5dde-4fe5-a7c1-82f8dd8db0ae"
---

If you install ServiceNow plugin from ServiceNow application store, then the application store creates the webservice name and the credentials automatically. Verify if the application store created webservice and the credentials.

1.  Login to ServiceNow.
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_0cb5a36e79_74850ac507f0-r1.png)
    
2.  Enter ‘**role**‘ in **Filter Navigator**.
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_73610ccbd8_7623f0157e01-r1.png)
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_1547d3fb65_3c991660f1fa-r1.png)
    
3.  Search for ‘**heal**‘.
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_7b56c14044_045ba48767de-r1.png)
    
    **x\_appsy\_heal.utp\_integration** role should be available.
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_bc7477168a_c93a002e8f14-r1.png)
    
4.  Enter **‘transform map’** in **Filter Navigator**.
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_1ae714bafc_a6b55648f9e1-r1.png)
    
    The below page displays,
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_e7afbeadfe_c6115842e14b-r1.png)
    
5.  Search for ‘**utp**‘.
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_05726a0eb6_788754a76f17-r1.png)
    
6.  **UTP\_TICKETS\_WEB\_SERVICE** web service should be available.
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_c475920397_ccc50ee1878a-r1.png)
    
    If you need to create the webservice manually, refer to below link:
    
    https://docs.servicenow.com/bundle/rome-platform-administration/page/administer/import- sets/concept/c\_CreatingANewWebService.html
