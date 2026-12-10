---
title: "Error Codes in Component Agent"
description: "Error codes the Component Agent logs for producer timeouts, connection, and signing failures."
reading_time: 17
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:22.709Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "3bdb9498-b260-4044-8701-eec32db4f42d"
---

The component agent logs the error codes in **/&lt;agent\_installation\_path&gt;/logs/component-agent.log** file when,

**1.** Producers get timed out.

**2.** Producers fail to connect to the target server or component (Host, JDBC, HTTP calls, etc.)

**3.** Signing fails for Shell or SSH producers.

**4.** There are issues in collecting data in case of failures from producers.

This helps in knowing the reasons why KPI data collection does not happen.

***component-error.properties*** file contains all the error codes and is available in the *&lt;install\_path&gt;/ComponentAgent/config* location.

CA collects error codes for application server component instances.

## Error Codes {#error-codes}

Component Agent logs the following error codes:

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
E1223={3}::Error occurred while getting latest statistics snapshot:\"{0}\" for JPPF driver for producer name \"{1}\", instance name \"{2}\".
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
E1235={4}::script can run only as mqm user, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1236={4}::Unable to read file, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1237={4}::Required number of fields not present in file, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1238={4}::Error in processing KPIs from file, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1239={4}::File size is more than 5MB, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1241={4}::awk command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1242={4}::basename command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1243={4}::bc command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.E1244={4}::uptime command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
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
E1255={4}::getconf command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.E1256={4}::grep command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1257={4}::ifconfig command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1258={4}::iostat command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1259={4}::istat command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1260={4}::kcusage command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1261={4}::kill command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.E1262={4}::lparstat command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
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
E1275={4}::netstat command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.E1276={4}::openssl command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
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
E1290={4}::swap command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.E1291={4}::swapinfo command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1292={4}::tail command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1293={4}::telnet command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1294={4}::top command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1295={4}::topasout command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1296={4}::topasrec command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1297={4}::tr command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1298={4}::uname command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.E1299={4}::uniq command not found so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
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
E1310={4}::command_name parameter is empty, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \" {2}\" instance for component \"{3}\" instance.E1311={4}::response_type parameter is empty, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \" {2}\" instance for component \"{3}\" instance.
E1312={4}::pattern is empty or pattern value is empty in producer_env_param paramater,so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1313={4}::pattern parameter is missing or pattern value is not exist in producer_env_param paramater, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1314={4}::producer_env_param parameter is missing, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
E1315={4}::command_name parameter is missing, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \" {2}\" instance for component \"{3}\" instance.
E1316={4}::response_type parameter is missing, so kpi \"{0}\" data collection wont happen for group \"{1}\" for producer \"{2}\" instance for component \"{3}\" instance.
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
E1050=Unable to get attributes for JMX query object {0} for producer name \"{1}\" in instance name \"{2}\". {3}.E1051=Invalid target object name \"{0}\" for producer name \"{1}\", instance name \"{1}\".
E1052=Invalid JMX URL \"{0}\" for producer name \"{1}\", instance name \"{2}\".
E1053=Unable to get JMX server connect for URL \"{0}\" for producer name \"{1}\", instance name \"{2}\".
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
E1069=Unable to get JDBC connection for URL \"{0}\" for producer name \"{1}\", instance name \"{2}\".
E1076=Invalid http json response for URL \"{0}\", producer name \"{1}\", instance name \"{2}\".
E1077=No parameters are configured for URL \"{0}\", producer name \"{1}\", instance name \"{2}\".E1078=Http URL is empty or null for URL \"{0}\", producer name \"{1}\", instance name \"{2}\".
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
E1104=\"{2}\"::Producer is terminated because execution time is more than \"{0}\", producer name \"{1}\", because of this data collection wont happen.
E1105=\"{3}\"::Invalid cron expression \"{0}\" for producer name \"{1}\", instance name \"{2}\", because of this data collection wont happen for all KPIs mapped to this producer.
E1106=\"{4}\"::KPI name \"{0}\" is not collected, for group \"{1}\" for producer name \"{2}\" in instance name \"{3}\". Could not look up \"{5}\" in json.
E1107=\"{3}\"::Page not found for HTTP URL \"{0}\" for producer name \"{1}\", instance name \"{2}\".
```
