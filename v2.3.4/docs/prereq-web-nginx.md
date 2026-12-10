---
title: "Nginx — Prerequisites"
description: "Prerequisites for monitoring Nginx with HEAL."
reading_time: 1
updated: "Jul 17, 2026"
updated_iso: "2026-07-17T12:12:07.464Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "78f20076-1295-49f1-b54c-acb805394966"
---

Prerequisites to complete before adding this component in the HEAL Control Center.

1.  Navigate to `/etc/nginx/conf.d` path.**Note:** For Ubuntu and Debian OS, navigate to `/etc/nginx/sites-enabled/default`.
2.  Edit `default.conf` file as follows.
3.  You can see the following section in the file:
    
    ```
    location / {
        root ..............;
        index .............;
    }
    ```
    
4.  Add following section to the file after the above section:
    
    ```
    location /nginx_status {
        stub_status;
        allow all;   # only allow requests from localhost
        deny all;    # deny all other hosts
    }
    ```
    
5.  Execute the following command to confirm if the above changes are updated successfully:
    
    ```
    nginx -t
    ```
    
6.  After successfully executing step 5, execute the following command to reload Nginx to see the changes:
    
    ```
    nginx -s reload
    # or
    systemctl reload nginx
    ```
    

---

**See also:** [Nginx (what HEAL monitors)](supported-technologies-nginx.md) · [Setup &amp; configuration guide](supporting-nginx-component.md)
