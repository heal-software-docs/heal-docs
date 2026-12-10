---
title: "Getting a Webservice Name"
description: "Verify or create the ServiceNow web service and its credentials."
reading_time: 1
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T07:07:06.777Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "905aea1c-8416-40d8-8d17-4a26b12ff2a2"
---

If you install the ServiceNow plugin from the ServiceNow application store, the application store creates the web service name and the credentials automatically. Verify that the application store created the web service and the credentials.

1.  Log in to ServiceNow.
    
    ![ServiceNow home page after login, showing an example incidents dashboard](https://docs.healsoftware.ai/v2.4.2/assets/media/id_0cb5a36e79_74850ac507f0-r1.png)
    
2.  Enter `role` in the **Filter Navigator**.
    
    ![Filter Navigator with role entered, listing the role-related modules](https://docs.healsoftware.ai/v2.4.2/assets/media/id_73610ccbd8_7623f0157e01-r1.png)
    
    ![Roles list opened from the Filter Navigator results](https://docs.healsoftware.ai/v2.4.2/assets/media/id_1547d3fb65_3c991660f1fa-r1.png)
    
3.  Search for `heal`.
    
    ![Roles list with heal typed in the Search box](https://docs.healsoftware.ai/v2.4.2/assets/media/id_7b56c14044_045ba48767de-r1.png)
    
4.  Check that the `x_appsy_heal.utp_integration` role is available.
    
    ![Roles search results showing the x_appsy_heal.utp_integration role of the HEAL application](https://docs.healsoftware.ai/v2.4.2/assets/media/id_bc7477168a_c93a002e8f14-r1.png)
    
5.  Enter `transform map` in the **Filter Navigator**.
    
    ![Filter Navigator with transform map entered, listing the Transform Maps modules](https://docs.healsoftware.ai/v2.4.2/assets/media/id_1ae714bafc_a6b55648f9e1-r1.png)
    
    The following page is displayed:
    
    ![Table Transform Maps list that includes UTP_TICKETS_WEB_SERVICE](https://docs.healsoftware.ai/v2.4.2/assets/media/id_e7afbeadfe_c6115842e14b-r1.png)
    
6.  Search for `utp`.
    
    ![Table Transform Maps list with utp typed in the Search box](https://docs.healsoftware.ai/v2.4.2/assets/media/id_05726a0eb6_788754a76f17-r1.png)
    
7.  Check that the `UTP_TICKETS_WEB_SERVICE` web service is available.
    
    ![Transform map search result showing UTP_TICKETS_WEB_SERVICE with the Incident target table](https://docs.healsoftware.ai/v2.4.2/assets/media/id_c475920397_ccc50ee1878a-r1.png)
    
    If you need to create the web service manually, see the ServiceNow documentation:
    
    [https://docs.servicenow.com/bundle/rome-platform-administration/page/administer/import-sets/concept/c\_CreatingANewWebService.html](https://docs.servicenow.com/bundle/rome-platform-administration/page/administer/import-sets/concept/c_CreatingANewWebService.html)
