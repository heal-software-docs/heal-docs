---
title: "Error Codes in Component Agent"
description: "Error codes the Component Agent logs for producer timeouts, connection, and signing failures."
reading_time: 33
updated: "Sep 7, 2026"
updated_iso: "2026-09-07T06:14:42.343Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "dd809555-ecc8-48d9-afb3-e52948c63eec"
---

The component agent logs the error codes in **/&lt;agent\_installation\_path&gt;/logs/component-agent.log** file when,

**1.** Producers get timed out.

**2.** Producers fail to connect to the target server or component (Host, JDBC, HTTP calls, etc.)

**3.** Signing fails for Shell or SSH producers.

**4.** There are issues in collecting data in case of failures from producers.

This helps in knowing the reasons why KPI data collection does not happen.

***component-error.properties*** file contains all the error codes and is available in the *&lt;install\_path&gt;/ComponentAgent/config* location.

CA collects error codes for application server component instances.

The codes are grouped below in the bands used by *component-error.properties* itself. Within each band they are listed in ascending order; the properties file is not ordered.

## Reading a Message {#reading-a-message}

The messages hold numbered placeholders that the agent fills in when it writes the line to the log. Knowing which is which lets you read a logged error without consulting this page:

| Placeholder | Replaced with |
| --- | --- |
| `{0}` | The KPI name that failed to collect. In the agent-level codes this is often the URL, file name or object name instead. |
| `{1}` | The KPI group. |
| `{2}` | The producer instance. |
| `{3}` | The component instance. |
| `{4}` | The error code itself, printed ahead of the message and separated by `::`. |

Not every message uses all five. The agent-level codes in the first band take fewer, and their order differs — read the message text rather than assuming the position.

## E1021 to E1107 — Agent, producer and connection failures {#e1021-to-e1107-agent-producer-and-connection-failures}

Raised by the agent itself rather than by a collection script: the target server or channel could not be reached, a producer timed out or was terminated, a JMX, HTTP, JDBC or WebSphere connection failed, or a KPI value could not be parsed. These are the codes to look at when a whole producer stops returning data rather than a single KPI.

```
E1021=Unable to connect the target server for component instance \"{0}\"and producer \"{1}\".
E1024=Error occurred while parsing the collected data into KPI data object, \"{0}\"
E1025=Unable to connect the server \"{0}:{1}\" with user \"{2}\".
E1026=Unable to open channel for server \"{0}:{1}\" with user \"{2}\".
E1029=Error occurred in collect method for producer name:\"{0}\", instance name:\"{1}\". \"{2}\".
E1030=No results found for producer name:{0}, instance name:{1}, script name:{2}.
E1031=File not exists or Error reading file content, file name \"{0}\".
E1044=File:{0} not found to run producer instance:{1}, component instance:{2}.
E1045=Unknown error code \"{0}\", kpi \"{4}\" data not collected for group \"{1}\" for producer name \"{2}\" in instance name \"{3}\".
E1046={4}:: KPI name \"{0}\" is not collected, for group \"{1}\" for producer name \"{2}\" in instance name \"{3}\". See the agent logs for more details.
E1047=\"{0}\"::Error occurred for script \"{1}\", producer name \"{2}\", instance name \"{3}\".
E1048=Maximum channels limit {3} reached, Unable to get the channel for executing command for producer name \"{0}\", instance name \"{1}\", script name \"{2}\".
E1050=Unable to get attributes for JMX query object {0} for producer name \"{1}\" in instance name \"{2}\". {3}.
E1051=Invalid target object name \"{0}\" for producer name \"{1}\", instance name \"{2}\".
E1052=Invalid JMX URL \"{0}\" for producer name \"{1}\", instance name \"{2}\".
E1053=Unable to get JMX server connect for URL  \"{0}\" for producer name \"{1}\", instance name \"{2}\".
E1054=Invalid Http URL \"{0}\" for producer name \"{1}\", instance name \"{2}\".
E1055=Error occurred in trust https certificate for URL \"{0}\", producer name \"{1}\", instance name \"{2}\".
E1056=Unable to open http connection for URL \"{0}\", producer name \"{1}\", instance name \"{2}\".
E1057=\"{0}\" algorithm does not exists for URL \"{1}\", producer name \"{2}\", instance name \"{3}\".
E1058=Failed to read bytes from URL \"{0}\", producer name \"{1}\", instance name \"{2}\".
E1059=Empty output from URL \"{0}\", producer name \"{1}\", instance name \"{2}\".
E1060=Invalid Http URL content type \"{0}\" for kpi name \"{1}\", producer name \"{2}\", instance name \"{3}\".
E1061=KPI name \"{0}\" is not collected for target object \"{1}\", module \"{2}\", producer name \"{3}\", instance name \"{4}\".
E1062=Invalid target object name \"{0}\" for producer name \"{1}\", instance name \"{2}\".
E1063=Failed to initialize the websphere connection for host \"{0}\":\"{1}\" for target object name \"{2}\", producer name \"{3}\", instance name \"{4}\".
E1064=Target object \"{0}\" not found for producer name \"{1}\", instance name \"{2}\".
E1065=Error occurred in collect method for target object name \"{0}\", producer name \"{1}\", instance name \"{2}\".
E1069=Unable to get JDBC connection for URL  \"{0}\" for producer name \"{1}\", instance name \"{2}\".
E1076=Invalid http json response for URL \"{0}\", producer name \"{1}\", instance name \"{2}\".
E1077=No parameters are configured for URL \"{0}\", producer name \"{1}\", instance name \"{2}\".
E1078=Http URL is empty or null for URL \"{0}\", producer name \"{1}\", instance name \"{2}\".
E1079=KpiGroupName is null/empty, kpi name \"{0}\", producer name \"{1}\", instance name \"{2}\".
E1080=KpiAttributeValue is null/empty, kpi name \"{0}\", producer name \"{1}\", instance name \"{2}\".
E1082=Data center returned null value for AgentBean.
E1083=Data center returned null checksum.
E1084=Error occurred while scheduling offline deactivator.
E1099=File name can not be null/empty, producerName \"{0}\", instanceName \"{1}\".
E1100=SSH port is missing for producer name \"{0}\", instance name \"{1}\", because of this data collection wont happen.
E1101=\"{3}\"::Invalid value type \"{0}\" for \"{1}\" KPI , instance name \"{2}\". Taking default value type \"{4}\".
E1102=\"{3}\"::Invalid data type \"{0}\" for \"{1}\" KPI , instance name \"{2}\". Taking default data type \"{4}\".
E1103=\"{2}\"::Invalid \"{0}\" KPI value instance name \"{1}\", because of this data collection wont happen.
E1104=\"{2}\"::Producer is terminated because execution time is more than \"{0}\" seconds, producer name \"{1}\", because of this data collection wont happen.
E1105=\"{3}\"::Invalid cron expression \"{0}\" for producer name \"{1}\", instance name \"{2}\", because of this data collection wont happen for all KPIs mapped to this producer.
E1106=\"{0}\"::Producer, instance \"{1}\" because component agent is running in lite mode.
E1107=\"{3}\"::Page not found for HTTP URL \"{0}\" for producer name \"{1}\", instance name \"{2}\".
```

## E1200 to E1387 — KPI data collection failures {#e1200-to-e1387-kpi-data-collection-failures}

The largest band, logged when a script runs but cannot return a value. It covers SSH and shell script failures, a long list of missing operating-system commands, WMI class and property lookups, SNMP parameters, and application servers that are installed but not running. The message always names the KPI, group, producer and component instance affected, so the failure can be traced to one collection rather than the whole agent.

```
E1200={4}::Command not found, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1201={4}::Arguments missing in SSH script, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1202={4}::Permission denied in SSH script, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1203={4}::File/Dir not found in SSH script, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1204={4}::Unknown error in script, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1205={4}::Permission denied in SHELL script, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1206={4}::WMI Class not found for SHELL script, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1207={4}::Property not found for SHELL script, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1208={4}::Host not reachable for SHELL script, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1209={4}::Invalid host for SHELL script, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1210={4}::Disk not found for SHELL script, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1211={4}::Exe not found for SHELL script, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1212={4}::Service not found for SHELL script, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1213={4}::WMI client not installed, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1214={4}::Mount point not found, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1215={4}::NIC Card not found, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1216={4}::Process not found, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1217={4}::Invalid Port, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1218={4}::Disk not found, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1219={4}::telnet/nc/bash not found, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1220={4}::Connection time out, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1221={4}::Un-supported file type, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1222={4}::Invalid collection interval, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1223={3}::Error occurred while getting latest statistics snapshot:\"{0}\" for JPPF driver for producer name \"{1}\", instance name  \"{2}\".
E1224={2}::Error occurred while collecting JPPF \"{3}\" kpi data for producer:\"{0}\", instance:\"{1}\".
E1225={2}::Error occurred while collecting JPPF jvm kpi data for producer:\"{0}\", instance:\"{1}\".
E1226={2}::Error occurred while closing the JPPF connection for producer:\"{0}\", instance:\"{1}\".
E1227={4}::Unable to get the JPPF \"{0}\" kpi \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1228={4}::Connection timeout for WMI query, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1229={4}::Collection interval parameter is not number, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1230={4}::DB instance name not found in html file or no file matching in the collection interval, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1231={4}::Invalid function name parameter, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1232={4}::Port is not listening, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1233={4}::netstat version not supported, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1234={4}::queue manager is not running, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1235={4}::tmadmin command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1236={4}::Unable to read file, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1237={4}::Required number of fields not present in file, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1238={4}::Error in processing KPIs from file, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1239={4}::File size is more than 5MB, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1241={4}::awk command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1242={4}::basename command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1243={4}::bc command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1244={4}::uptime command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1245={4}::bdf command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1246={4}::cat command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1247={4}::curl command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1248={4}::cut command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1249={4}::df command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1250={4}::dspmq command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1251={4}::errpt command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1252={4}::expr command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1253={4}::find command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1254={4}::free command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1255={4}::getconf command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1256={4}::grep command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1257={4}::ifconfig command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1258={4}::iostat command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1259={4}::istat command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1260={4}::kcusage command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1261={4}::kill command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1262={4}::lparstat command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1263={4}::lsattr command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1264={4}::lsblk command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1265={4}::lscfg command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1266={4}::lsof command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1267={4}::lsps command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1268={4}::lspv command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1269={4}::lssrc command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1270={4}::machinfo command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1271={4}::mount command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1272={4}::mpstat command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1273={4}::nawk command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1274={4}::nc command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1275={4}::netstat command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1276={4}::openssl command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1277={4}::pagesize command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1278={4}::perl command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1279={4}::ping command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1280={4}::prtconf command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1281={4}::prtdiag command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1282={4}::ps command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1283={4}::sar command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1284={4}::sed command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1285={4}::sh command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1286={4}::sleep command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1287={4}::sort command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1288={4}::stat command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1289={4}::svmon command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1290={4}::swap command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1291={4}::swapinfo command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1292={4}::tail command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1293={4}::telnet command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1294={4}::top command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1295={4}::topasout command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1296={4}::topasrec command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1297={4}::tr command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1298={4}::uname command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1299={4}::uniq command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1300={4}::cksum command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1301={4}::md5sum command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1302={4}::vmstat command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1303={4}::wget command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1304={4}::wmic command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1305={4}::xargs command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1306={4}::zpool command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1307={4}::uptime command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1308={4}::response_type argument should be header/content/response, so KPI \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1309={4}::command_name argument should be either curl/wget, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1310={4}::command_name parameter is empty, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1311={4}::response_type parameter is empty, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1312={4}::pattern is empty or pattern value is  empty in producer_env_param paramater,so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1313={4}::pattern parameter is missing or pattern value is not exist in producer_env_param paramater, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1314={4}::producer_env_param parameter is missing, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1315={4}::command_name parameter is missing, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1316={4}::response_type parameter is missing, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1317={4}::SNMP Host details missing, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1318={4}::SNMP Port details missing, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1319={4}::SNMP Community string missing, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1320={4}::SNMP server timeout, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1321={4}::SNMP Invalid object identifier, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1322={4}::SNMP Unknown object identifier, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1323={4}::SNMP Invalid version, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1324={4}::SNMP username missing, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1325={4}::SNMP password missing, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1326={4}::WMI Class Win32_PerfFormattedData_PerfOS_System not found, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1327={4}::WMI Class Win32_LogicalDisk not found, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1328={4}::WMI Class Win32_DiskDrive not found, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1329={4}::WMI Class Win32_Processor not found, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1330={4}::WMI Class Win32_ComputerSystem not found, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1331={4}::WMI Class Win32_OperatingSystem not found, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1332={4}::WMI Class Win32_PerfrawData_TCPIP_NetworkInterface not found, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1333={4}::WMI Class Win32_PerfRawData_PerfOS_PagingFile not found, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1334={4}::WMI Class Win32_Process not found, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1335={4}::WMI Class Win32_PerfFormattedData_PerfOS_Memory not found, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1336={4}::WMI Class Win32_PerfRawData_W3SVC_WebService not found, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1337={4}::WMI Class Win32_PerfFormattedData_NETFramework_NETCLRExceptions not found, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1338={4}::WMI Class Win32_PerfFormattedData_NETFramework_NETCLRLoading not found, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1339={4}::WMI Class Win32_PerfRawData_NETFramework_NETCLRJit not found, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1340={4}::WMI Class Win32_PerfFormattedData_NETFramework_NETCLRInterop not found, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1341={4}::WMI Class Win32_PerfRawData_NETFramework_NETCLRLocksAndThreads not found, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1342={4}::WMI Class Win32_PerfRawData_NETFramework_NETCLRRemoting not found, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1343={4}::WMI Class Win32_PerfFormattedData_NETCLRNetworking4000_NETCLRNetworking4000 not found, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1344={4}::WMI Class Win32_PerfFormattedData_NETFramework_NETCLRMemory not found, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1345={4}::WMI Class Win32_PerfRawData_PerfDisk_PhysicalDisk1 not found, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1346={4}::WMI Class Win32_PerfFormattedData_PerfOS_Memory not found, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1347={4}::WMI Class Win32_PerfRawData_PerfOS_Processor not found, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1348={4}::snmpbulkwalk command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1349={4}::java command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1350={4}::httpd command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1351={4}::jboss not running so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1352={4}::INSTALLATION_PATH parameter is empty, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1353={4}::tomcat not running so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1354={4}::websphere  not running so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1355={4}::TOMCAT not installed in windows, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1356={4}::APACHE_HTTPD  not installed in windows, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1357={4}::IIS  not installed in windows, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1358={4}::Redis not running, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1359={4}::Redis not connected:connected refused , so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1360={4}::docker command not found ,so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1361={4}::sshpass command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1362={4}::mongo or mongosh command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1363={4}::MONGODB_IP or MONGODB_USERNAME or MONGODB_PASSWORD parameter is empty, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1364={4}::mongodb not connecting with given MONGODB_IP/MONGODB_USERNAME/MONGODB_PASSWORD so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1365={4}:: Agent do not support the mib which you are requesting using snmpwalk command so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1366={4}::SNMP kpi_details is missing, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1367={4}::jq command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1368={4}::WMI Class Win32_PerfRawData_NETFramework_NETCLRSecurity not found, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1369={4}::No data found in WMI class, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1370={4}::REDIS_IP parameter is missing, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1371={4}::REDIS_PORT parameter is missing, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1372={4}::RUN_MODE parameter is missing, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1373={4}::SSL_MODE parameter is missing, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1374={4}::REDIS_CERT/REDIS_KEY/CACERTS parameter is missing, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1375={4}::Invalid SSL_MODE values. Possible values are SSL/NON_SSL, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1376={4}::Invalid RUN_MODE values. Possible values are HOST/CONTAINER, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1377={4}::Redis Cluster Authentication Failed/Required , so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1378={4}::Redis Cluster no values for keyspace , so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1379={4}::WMI Class Win32_PerfRawData_W3SVCW3WPCounterProvider_W3SVCW3WP not found, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1380={4}::WMI Class Win32_PerfRawData_APPPOOLCountersProvider_APPPOOLWAS not found, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1381={4}::IBM MQ Channel Status not found , so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1382={4}::Unsupported OS, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1383={4}::Invalid Interface, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1384=Error initializing SSLContext. The specified algorithm is not available in the security provider. Details: Instance \"{0}\", Kpi Attribute \"{1}\".
E1385=Error configuring SSL context. The key management operation failed due to an invalid or misconfigured key. Details: Instance \"{0}\", Kpi Attribute \"{1}\".
E1386=Failed to create SSL socket connection to IP \"{0}\" on Port \"{1}\". Verify if the target host is reachable and supports SSL. Details: Instance \"{2}\", Kpi Attribute \"{3}\".
E1387=SSL peer could not be verified for IP \"{0}\" on Port \"{1}\". The server's certificate might be missing or untrusted. Details: Instance \"{2}\", Kpi Attribute \"{3}\".
```

## E1401 to E1417 — IIB, SAN storage, ElasticSearch and LogStash {#e1401-to-e1417-iib-san-storage-elasticsearch-and-logstash}

Integration-specific collection failures. Most are missing connection parameters — IP, port, user name or password — or an SSH connection that could not be established to the target system.

```
E1401={4}::Invalid IIB Node name, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1402={4}::mqsilist command failed to execute/invalid iib node name, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1403={4}::IIB Node is not running, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1404={4}::SAN Storage IP missing, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1405={4}::SAN Storage Port missing, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1406={4}::SAN Storage User name missing, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1407={4}::SAN Storage ssh connection failed, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1408={4}::ElasticSearch IP missing, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1409={4}::ElasticSearch PORT missing, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1410={4}::ElasticSearch User name missing, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1411={4}::ElasticSearch Password missing, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1412={4}::ElasticSearch ssh connection failed, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1413={4}::LogStash IP missing, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1414={4}::LogStash PORT missing, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1415={4}::LogStash User name missing, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1416={4}::LogStash Password missing, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1417={4}::LogStash ssh connection failed, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
```

## E1501 to E1518 — Ports, TLS, SAP, containers and lookups {#e1501-to-e1518-ports-tls-sap-containers-and-lookups}

Configuration and environment problems: port exclusion ranges the script cannot use, an unsupported TLS version, PowerShell too old, SAP or container runtimes missing, and lookups for a policy, container, index or service name that does not exist. Several of these point at an input parameter that needs correcting rather than at a broken target.

```
E1501={4}::Excluded Start Port is higher than End Port.Check Exclusion Port List, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1502={4}::Not an acceptable version of TLS by the script, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1503={4}::No LUNs Found in FS1 Storage System, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1504={4}::Powershell version check failed lower version detected, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1505={4}::Cannot delete the file at cleanup func, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1506={4}:: No Such Enclosure Found, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1507={4}::SNMP ooid missing, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1508={4}::SNMP authentication protocol missing, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1509={4}::SNMP privacy protocol missing, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1510={4}::SNMP value is non zero or string , so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1511={4}::No SAP System Number is found , so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1512={4}::sapcontrol command not found, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1513={4}::Neither docker nor podman found, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1514={4}::There are no running containers for monitoring, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1515={4}::No such policy id exists, review policy pattern input param, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1516={4}::No such container name exists, review input parameter, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1517={4}::No such index name exists, review index pattern input parameter, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1518={4}::No such service exists, review servicename input attribute, If this specific service is not required remove it from the attribute, hence kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
```

## E1601 to E1606 — JBoss CLI, Nomad and Redis {#e1601-to-e1606-jboss-cli-nomad-and-redis}

Raised when a management command could not be executed: the JBoss CLI rejected the supplied credentials, the Nomad service is not running, or the redis-cli or container runtime binary was not found.

```
E1601={4}:: FAILED to execute JBOSS CLI Invoked without username and password, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1602={4}:: FAILED to execute JBOSS CLI invoked with username, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1603={4}:: FAILED to execute JBOSS CLI invoked with username and password, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1604={4}:: Nomad Service is not ruinning, producerName \"{0}\", instanceName \"{1}\".
E1605={4}:: redis-cli command not found, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1606={4}:: Neither podman nor docker is found, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
```

## E1701 to E1716 — Consul, MySQL and replication {#e1701-to-e1716-consul-mysql-and-replication}

Cluster and replication collection failures, including missing DC or DR connection parameters, an invalid transport or node-name value, and errors querying a Consul agent, a MySQL slave or Nomad metrics.

```
E1701={4}::consul command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1702={4}::mysql command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1703={4}::Error while querying consul agent, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1704={4}::Error occured while connecting with mysql or mysql not running with slave status, so kpi "{0}" data collection wont happen for group "{1}" for producer "{2}" instance for component "{3}" instance.
E1705={4}::sestatus command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1706={4}::DC_IP/DC_PORT/DC_USER/DC_PASS for replication is missing, so kpi \"{0}\" data collection won't happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1707={4}::DR_IP/DR_PORT/DR_USER/DR_PASS for replication is missing, so kpi \"{0}\" data collection won't happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1708={4}::Error occurred while connecting to Replication SLAVE_NODE  for producer:\"{0}\", instance:\"{1}\".
E1709={4}::Error occurred while connecting to ElasticSearch Collect Indices Information for producer:\"{0}\", instance:\"{1}\".
E1710={4}::NOMAD_PORT/NOMAD_IP is missing,so kpi \"{0}\" data collection won't happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1711={4}::Error occurred while collecting Nomad Metrics for producer:\"{0}\", instance:\"{1}\".
E1712={4}::Possible value of DC_TRANS are http/https,so kpi \"{0}\" data collection won't happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1713={4}::Possible value of DR_TRANS are http/https,so kpi \"{0}\" data collection won't happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1714={4}::REPLICATION_NODE_NAME is null/empty,so kpi \"{0}\" data collection won't happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1715={4}::STATUS_CHECK values is null/empty.Possible values are  Synced/Unsynced/Both,so kpi \"{0}\" data collection won't happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1716={4}::Possible value of REPLICATION_NODE_NAME are DC-DR/DR-DC,so kpi \"{0}\" data collection won't happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
```
