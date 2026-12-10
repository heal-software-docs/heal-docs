---
title: "AD KPI reference"
description: "KPI names, identifiers, units and descriptions for AD in the HEAL component inventory."
reading_time: 5
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:58.120Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "954a8fb6-990a-49cf-8245-c3959cb576c1"
---

Component key: `AD`. Inventory type: Application Server.

Related guide: [User Access Management: Introduction](user-access-management-introduction.md).

## Accounts {#accounts}

Category identifier: `AD_Accounts`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Accounts Created | `AD_ACC_CREATED` | Count | Counts new user account creation events. This event generates every time a new user object is created in Active Directory or on local machines. Event ID 4720 logs on domain controllers member servers and workstations |
| Accounts Enabled | `AD_ACC_ENABLED` | Count | Counts user account enabled events. This event generates when a previously disabled user account is enabled allowing the user to authenticate and access resources. Event ID 4722 logs on domain controllers and local machines |
| Pwd Change Attempts | `AD_PASS_CHANGE` | Count | Counts user-initiated password change attempts. This event generates when a user attempts to change their own account password whether successful or failed. Event ID 4723 logs on domain controllers for domain accounts |
| Pwd Reset Attempts | `AD_PASS_RESET` | Count | Counts user-initiated password change attempts. This event generates when a user attempts to change their own account password whether successful or failed. Event ID 4723 logs on domain controllers for domain accounts |
| Accounts Disabled | `AD_ACC_DISABLED` | Count | Counts user account disabled events. This event generates when a user or computer account is disabled preventing authentication until re-enabled. Event ID 4725 logs on domain controllers and local machines |
| Accounts Deleted | `AD_ACC_DELETED` | Count | Counts user account deletion events. This event generates when a user object is permanently deleted from Active Directory or local account databases. Event ID 4726 logs on domain controllers and local machines |
| Accounts Modified | `AD_ACC_MODIFIED` | Count | Counts user account modification events. This event generates when user account properties are changed including group memberships account flags or profile information. Event ID 4738 logs on domain controllers |
| Accounts Locked | `AD_ACC_LOCKED` | Count | Counts user account lockout events. This event generates when an Active Directory account is locked due to multiple failed authentication attempts exceeding the lockout threshold. Event ID 4740 logs on domain controllers |
| Accounts Unlocked | `AD_ACC_UNLOCKED` | Count | Counts user account unlock events. This event generates when a locked user account is manually unlocked by an administrator allowing the user to attempt authentication again. Event ID 4767 logs on domain controllers. |

## AD {#ad}

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| AD Address Book Client Sessions | `windows_ad_address_book_client_sessions` | Count | Number of active address book client sessions in AD |
| Approximate Highest Distinguished Name Tag | `windows_ad_approximate_highest_distinguished_name_tag` | Count | Highest distinguished name tag approximation in AD |
| ATQ Average Request Latency | `windows_ad_atq_average_request_latency` | Seconds | Average request latency for Active Thread Queue (ATQ) |
| ATQ Estimated Delay | `windows_ad_atq_estimated_delay_seconds` | Seconds | Estimated delay for Active Thread Queue (ATQ) |
| ATQ Outstanding Requests | `windows_ad_atq_outstanding_requests` | Count | Number of outstanding ATQ requests in AD |
| Change Monitor Updates Pending | `windows_ad_change_monitor_updates_pending` | Count | Pending update operations for AD change monitors |
| Change Monitors Registered | `windows_ad_change_monitors_registered` | Count | Number of registered change monitors in AD |
| LDAP Active Threads | `windows_ad_ldap_active_threads` | Count | Number of active threads processing LDAP requests |
| LDAP Client Sessions | `windows_ad_ldap_client_sessions` | Count | Number of active LDAP client sessions |
| LDAP Closed Connections Total | `windows_ad_ldap_closed_connections_total` | Count | Total number of closed LDAP connections |
| Directory Search Suboperations Total | `windows_ad_directory_search_suboperations_total` | Count | Total number of suboperations in AD directory search |
| Directory Service Threads | `windows_ad_directory_service_threads` | Count | Number of active directory service threads |
| LDAP Searches Total | `windows_ad_ldap_searches_total` | Count | Total number of LDAP search operations |
| LDAP UDP Operations Total | `windows_ad_ldap_udp_operations_total` | Count | Total number of LDAP operations over UDP |
| LDAP Writes Total | `windows_ad_ldap_writes_total` | Count | Total number of LDAP write operations |
| Name Cache Hits Total | `windows_ad_name_cache_hits_total` | Count | Total number of name resolution cache hits in AD |
| Replication Inbound Objects Filtered Total | `windows_ad_replication_inbound_objects_filtered_total` | Count | Total inbound replication objects filtered |
| Replication Inbound Objects Updated Total | `windows_ad_replication_inbound_objects_updated_total` | Count | Total number of inbound replication objects updated |
| Replication Inbound Sync Objects Remaining | `windows_ad_replication_inbound_sync_objects_remaining` | Count | Remaining inbound sync objects in replication |
| Replication Pending Operations | `windows_ad_replication_pending_operations` | Count | Number of pending AD replication operations |
| Replication Pending Synchronizations | `windows_ad_replication_pending_synchronizations` | Count | Number of pending replication synchronizations |
| Replication Sync Requests Schema Mismatch Failure Total | `windows_ad_replication_sync_requests_schema_mismatch_failure_total` | Count | Total replication sync requests failed due to schema mismatch |
| Replication Sync Requests Success Total | `windows_ad_replication_sync_requests_success_total` | Count | Total successful AD replication sync requests |
| Replication Sync Requests Total | `windows_ad_replication_sync_requests_total` | Count | Total number of AD replication sync requests |
| SAM Password Changes Total | `windows_ad_sam_password_changes_total` | Count | Total number of SAM password changes |
| SAM Query Display Requests Total | `windows_ad_sam_query_display_requests_total` | Count | Total number of SAM query display requests |
| SAM User Creation Requests Total | `windows_ad_sam_user_creation_requests_total` | Count | Total number of SAM user creation requests |
| SAM User Creation Successful Requests Total | `windows_ad_sam_user_creation_successful_requests_total` | Count | Total number of successful SAM user creation requests |
| Address Book Operations Total | `windows_ad_address_book_operations_total##operation` | Count | Total number of address book operations categorized by operation type |
| Binds Total | `windows_ad_binds_total##bind_method` | Count | Total number of AD bind operations categorized by bind method |
| Database Operations Total | `windows_ad_database_operations_total` | Count | Total number of database operations performed in AD |
| Address Book Operations Total (Origin) | `windows_ad_address_book_operations_total##operation@@origin` | Count | Total number of address book operations categorized by operation and origin |
| Searches Total | `windows_ad_searches_total##scope` | Count | Total number of AD searches categorized by search scope |
| ATQ Current Threads | `windows_ad_atq_current_threads##service` | Count | Number of currently active threads in Active Thread Queue (ATQ) per service |
| LDAP Opened Connections Total | `windows_ad_ldap_opened_connections_total##type` | Count | Total number of opened LDAP connections categorized by type |
| Replication Data Intersite Bytes Total | `windows_ad_replication_data_intersite_bytes_total##direction` | Bytes | Total number of bytes transferred during intersite replication categorized by direction |
| Name Translations Total | `windows_ad_name_translations_total##target_name` | Count | Total number of name translation operations categorized by target name |

## Kerberos {#kerberos}

Category identifier: `AD_Kerberos`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| TGT Requests | `AD_KRB_TGT_REQ` | Count | Counts Kerberos Ticket Granting Ticket (TGT) requests. This event generates every time the Key Distribution Center issues a TGT during user authentication. Event ID 4768 logs on domain controllers only​. |
| TGS Requests | `AD_KRB_TGS_REQ` | Count | Counts Kerberos Service Ticket requests. This event generates every time the Key Distribution Center gets a Ticket Granting Service (TGS) ticket request for accessing specific network resources. Event ID 4769 logs on domain controllers only ​. |
| Ticket Renewals | `AD_KRB_TKT_RENEW` | Count | Counts Kerberos service ticket renewals. This event generates for every Ticket Granting Service (TGS) ticket renewal when tickets are refreshed before expiration. Event ID 4770 logs on domain controllers only |
| Pre-Auth Failures | `AD_KRB_PREAUTH_FAIL` | Count | Counts Kerberos pre-authentication failures. This event generates every time the Key Distribution Center fails to issue a TGT due to incorrect credentials expired passwords or security policy violations. Event ID 4771 logs on domain controllers  |
| Account Lock Failures | `AD_KRB_ACC_LOCKED` | Count | Counts Kerberos authentication failures due to locked accounts. This event tracks authentication attempts that failed because the user account was locked out during Kerberos authentication. Event ID 4772 logs on domain controllers. |
| Service Ticket Failures | `AD_KRB_TGS_FAIL` | Count | Counts Kerberos service ticket request failures. This event logs when a Kerberos service ticket request fails after successful TGT acquisition typically due to service unavailability or permission issues. Event ID 4773 logs on domain controllers  |

## NTLM {#ntlm}

Category identifier: `AD_NTLM`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Successful Logons | `AD_NTLM_LOGON_SUCCESS` | Count | Counts successful user logons. This event generates when a logon session is created on the destination computer for both Kerberos and NTLM authentication. Event ID 4624 logs on domain controllers member servers and workstations |
| Failed Logons | `AD_NTLM_LOGON_FAIL` | Count | Counts failed logon attempts. This event logs for any logon failure and generates on the computer where the logon attempt was made. Event ID 4625 helps identify authentication issues brute force attacks and account lockouts |
| Explicit Logons | `AD_NTLM_EXPLICIT` | Count | Counts explicit credential usage attempts. This event generates when a process attempts account logon by explicitly specifying credentials commonly occurring in scheduled tasks or when using the RUNAS command. Event ID 4648 logs on the machine where explicit credentials are used |
| Auth Attempts | `AD_NTLM_AUTH_ATTEMPT` | Count | Counts NTLM credential validation attempts. This event logs when a domain controller attempts to validate account credentials using NTLM authentication protocol. Event ID 4776 logs on domain controllers for domain accounts |
