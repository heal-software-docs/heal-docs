---
title: "Installation"
reading_time: 2
updated: "Oct 27, 2026"
updated_iso: "2026-10-27T05:52:43.593Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "a494478e-127a-41ff-bec7-592d48868b97"
---

Ensure the below steps are considered for upgradation process,

<div class="admonition danger"><p class="admonition-title">Note</p><p>Rollback is not supported in this upgrade.</p></div>

1\. To start the upgrade, follow as below:

a. Navigate to below directory:

```text
/HEAL_Upgrade_2.4.1
```

b. Execute the wrapper script available in the directory

```text
bash Wrapper.sh
```

**The script will prompt you for the following information if you are choosing different scenarios:**

### <span id="scenario-1"></span>Scenario 1: Automatic Data Aggregator Deployment {#scenario-1-automatic-data-aggregator-deployment}

The upgrade script prompts you for the following values. At each prompt, enter the value for your environment in place of the text in angle brackets:

```text
This Upgrade contains new module DATA_AGGREGATOR_COLLATOR_PRIMARY. Please provide Ip on which new module will install:<IP address for the primary collator>
This Upgrade contains new module DATA_AGGREGATOR_COLLATOR_SECONDARY. Please provide Ip on which new module will install:<IP address for the secondary collator>
Pleave provide ip address for NGINX_PRIMARY:<IP address for the primary NGINX>
Pleave provide ip address for NGINX_SECONDARY:<IP address for the secondary NGINX>
```

### <span id="scenario-2"></span>Scenario 2: Handling Existing Data Aggregator Deployments During Upgrade {#scenario-2-handling-existing-data-aggregator-deployments-during-upgrade}

The upgrade script prompts you for the following values. At each prompt, enter the value for your environment in place of the text in angle brackets:

```text
This Upgrade contains new module DATA_AGGREGATOR_COLLATOR_PRIMARY. Please provide Ip on which new module will install:<IP address for the primary collator>
This Upgrade contains new module DATA_AGGREGATOR_COLLATOR_SECONDARY. Please provide Ip on which new module will install:<IP address for the secondary collator>
Pleave provide ip address for NGINX_PRIMARY:<IP address for the primary NGINX>
Pleave provide ip address for NGINX_SECONDARY:<IP address for the secondary NGINX>
```

### <span id="scenario-3"></span>Scenario 3: Prerequisites for Deploying Multiple Data Aggregator Instances {#scenario-3-prerequisites-for-deploying-multiple-data-aggregator-instances}

The upgrade script prompts you for the following values. At each prompt, enter the value for your environment in place of the text in angle brackets:

```text
Enter IP address for HEAL_DATA_AGGREGATOR (or type 'done' to finish): <IP address of the Data Aggregator server>
How many instances of HEAL_DATA_AGGREGATOR on <server name> (<IP address>)? [default: 1]: <number of instances>
Add HEAL_DATA_AGGREGATOR to another server? [yes/no]: <yes or no>
This Upgrade contains new module DATA_AGGREGATOR_COLLATOR_PRIMARY. Please provide Ip on which new module will install:<IP address for the primary collator>
This Upgrade contains new module DATA_AGGREGATOR_COLLATOR_SECONDARY. Please provide Ip on which new module will install:<IP address for the secondary collator>
Pleave provide ip address for NGINX_PRIMARY:<IP address for the primary NGINX>
Pleave provide ip address for NGINX_SECONDARY:<IP address for the secondary NGINX>
```
