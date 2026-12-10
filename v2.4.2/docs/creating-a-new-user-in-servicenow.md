---
title: "Creating a New User in ServiceNow"
description: "Create a dedicated integration user with the utp_integration role."
reading_time: 1
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T07:07:06.733Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "6c603cb9-84ea-4336-8314-97ac01601969"
---

Follow these steps to create a dedicated integration user.

1.  Log in to your ServiceNow instance.
2.  In the ServiceNow application navigator, search for **Organization &gt; Users**.
3.  Click **New** to create a new user account for HEAL.
    
    ![ServiceNow Users list opened from Organization > Users, with the New button highlighted](https://docs.healsoftware.ai/v2.4.2/assets/media/id_724bbe9925_9fe426f12613-r1.png)
    
4.  Enter the following details for the user in the corresponding text boxes. You can set any user name and password.
    
    -   **User ID**
    -   **First name**
    -   **Last name**
    -   **Password**
    -   **Email**
    
    ![New user form with User ID, First name, Last name, Password and Email highlighted](https://docs.healsoftware.ai/v2.4.2/assets/media/id_c75302bfb4_67130a423acb.png)
    
5.  On the **Roles** tab, click **Edit**.
    
    ![Saved user record with the Roles tab and its Edit button highlighted](https://docs.healsoftware.ai/v2.4.2/assets/media/id_9ea307fd8a_03443383765d.png)
    
6.  Assign the `x_appsy_heal.utp_integration` role to the user.
7.  Click **Save** to return to the User form.
    
    ![Edit Members page with the x_appsy_heal.utp_integration role in the Roles List and Save highlighted](https://docs.healsoftware.ai/v2.4.2/assets/media/id_b76b56c0d6_3a65ecc956a7.png)
