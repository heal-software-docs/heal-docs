---
title: "Creating a New User in ServiceNow"
description: "Create a dedicated integration user with the utp_integration role."
reading_time: 1
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T08:04:47.107Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "9e7f0aa2-e6b4-47f8-ada7-722c999110cf"
---

Follow the steps below to create a dedicated integration user.

1.  Log in to your ServiceNow instance.
    
    In the ServiceNow application navigator, search **Organization-&gt;Users** and click **New** (to create a new user account for HEAL application use).
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_724bbe9925_9fe426f12613-r1.png)
    
2.  Enter values for the below fields:
    -   User ID,
        
    -   First name,
        
    -   Last name,
        
    -   Password, and
        
    -   Email in the corresponding text boxes for the user (set any desired username and password).
        
        ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_c75302bfb4_67130a423acb.png)
        
3.  In the **Roles** tab, Click **Edit**.
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_9ea307fd8a_03443383765d.png)
    
4.  Assign **x\_appsy\_heal.utp\_integration** role to the user.
    
    Click **Save** to return to the User form.
    
    ![](https://docs.healsoftware.ai/v2.3.4/assets/media/id_b76b56c0d6_3a65ecc956a7.png)
