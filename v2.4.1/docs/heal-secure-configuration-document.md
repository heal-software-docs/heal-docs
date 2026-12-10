---
title: "Secure Configuration Guide: Overview"
description: "Security hardening recommendations for the OpenSearch, Percona and Redis components of HEAL."
reading_time: 2
updated: "Nov 17, 2026"
updated_iso: "2026-11-17T06:20:08.401Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "ff47ad54-3b43-4ded-a1b5-d3148b5d7362"
---

## Overview {#overview}

HEAL Secure Configuration Document (SCD) guide outlines security policies and configuration settings required to maintain a secure and compliant IT environment. This serves HEAL users to configure software, operating systems, and infrastructure components in accordance with industry standards and regulatory requirements.

Also, it mitigates the security risks by ensuring all the configurations align with security best practices to reduce vulnerabilities and unauthorized access.

## What this guide covers {#what-this-guide-covers}

This guide contains secure configuration recommendations for three components. Each component has its own page:

-   [OpenSearch 2.x (2.18.0 in HEAL 2.3.4, 2.19.4 in HEAL 2.4.1)](heal-secure-configuration-document-opensearch.md)
-   [Percona Server for MySQL 8.x](heal-secure-configuration-document-percona.md)
-   [Redis 7.x](heal-secure-configuration-document-redis.md)

## How each recommendation is organised {#how-each-recommendation-is-organised}

Every recommendation follows the same structure: a short description of the recommended setting or practice, a **Risk/Impact** section that states the **Risk Rating** (High, Medium, or Low) and describes the impact, and a **Verification/Implementation steps** section that explains how to check or apply the recommendation.

## Recommendations at a glance {#recommendations-at-a-glance}

The following table lists every recommendation in this guide, in the order in which it appears on the component pages, with its Risk Rating.

| Component | Recommendation | Risk Rating |
| --- | --- | --- |
| OpenSearch | Enable the Security plugin | High |
| OpenSearch | Disable Anonymous Access Settings | Medium |
| OpenSearch | Enable GC Logging | High |
| OpenSearch | Setting up SSL/TLS on a cluster | Medium |
| OpenSearch | Enabling Cipher suites | Medium |
| OpenSearch | File descriptors limit | Medium |
| OpenSearch | Upgrade OpenSearch | Medium |
| Percona | Configuring the Audit Log | High |
| Percona | Configure NTP | Medium |
| Percona | Latest Security Patches | High |
| Percona | Unwanted services are Disabled | High |
| Percona | Configuring Backups | Medium |
| Percona | TLS 1.2 and above protocol will be Enabled | High |
| Percona | Configure password policy | High |
| Percona | Review Super user/Admin Roles | Medium |
| Percona | Permission and ownership | Medium |
| Percona | Password Hashing Method | Medium |
| Percona | secure\_auth | Medium |
| Percona | NO\_AUTO\_CREATE\_USER | Medium |
| Percona | Passwords will be set for all MySQL Accounts | High |
| Percona | Passwords Policy | High |
| Percona | Prevent Users from having Wildcard Hostnames | Medium |
| Percona | Removed Anonymous Account | Medium |
| Percona | ssl\_type | High |
| Percona | MASTER\_SSL\_VERIFY\_SERVER\_CERT | Medium |
| Percona | User accounts created by default should be disabled or renamed | Low |
| Redis | Setting a Strong Password | High |
| Redis | SSL Encryption | High |
| Redis | Firewall Configuration | High |
| Redis | Enabled Redis Cluster | Medium |

## Contact us {#contact-us}

HEAL Technical Support team provides technical assistance in troubleshooting and resolving technical issues with HEAL products. To request assistance, email [productsupport@healsoftware.ai](mailto:productsupport@healsoftware.ai).
