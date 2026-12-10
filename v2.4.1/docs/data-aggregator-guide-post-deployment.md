---
title: "Post Deployment"
description: "Post Deployment in Data Aggregator Guide."
reading_time: 8
updated: "Aug 26, 2026"
updated_iso: "2026-08-26T11:10:03.538Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Mahalya R","initials":"MR"}]
heal_id: "47030a41-e8d9-417b-8609-44d346d2c3c2"
---

## Post Deployment {#post-deployment}

Follow the post-deployment steps:

### Percona {#percona}

1\. Navigate to the migration DB folder. 

***&lt;a1home&gt;/Appsone\_Service/migrate-db*** 

2\. Access the **appsone** folder to take a **backup** of existing files, and delete the files. 

3\. Untar the file below and copy the extracted files inside the appsone folder. 

***sqlfiles.tar.gz*** 

4\. Migrate the DB by executing the following command:

```
env 'MIGRATION-DIR=./appsone' SUBNAME=//<db ip>:<port>/appsone username=<dbusername> password=<db password&gt; java -jar migrate-db-0.1.1.jar --migrate
```

 

### Redis-cli {#redis-cli}

1\. Untar the file below and copy the extracted files inside the appsone folder. 

 redis-client.zip 

2\. Execute the command below for a utility component designed to synchronize data from Percona to Redis for caching and high-speed access.

a. Compile the JAVA by executing the following command:

```
javac -cp ./lib/*:. RedisClient.java
```

b. Synchronize using the below command:

```
java -cp lib/*:. RedisClient <Redis IP>:7001 '' <password> true add-journey-urls '' 192.0.2.79 3307 dbadmin <password>
```

> **Note**: If any **PKIX** error appears, then import the Redis certificate into **JAVA's cacert**.

 

### Rabbit MQ {#rabbit-mq}

Once a new RabbitMQ is installed, follow the steps below: 

1\. To create the RabbitMQ stream, execute the following command:

```
curl -k -u'guest:guest' -X PUT 'https://192.0.2.47:15673/api/queues/%2F/otlp_spans_137' -H 'content-type: application/json' --data-raw '{"vhost":"/","name":"otlp_spans_137","arguments":{"x-stream-max-segment-size-bytes":100000000,"x-max-age":"5m","x-queue-type":"stream"},"durable":true,"auto_delete":false}'
```

2\. To create the RabbitMQ Policy, execute the following command:

```
curl -X PUT -k --user guest:guest -H 'content-type: application/json' --data '{"vhost":"/","name":"otlp_spans_policy_137","pattern":"otlp_spans*","apply-to":"streams","priority":1,"definition":{"max-age":"5m"}}' "https://192.0.2.47:15673/api/policies/%2f/otlp_spans_policy_137"
```

## Consul Keys {#consul-keys}

Modify the consul keys as follows:

### Data Aggregator v1.0.3 {#data-aggregator-v1-0-3}

1\. Ensure the following Consul Keys are present:

```
consul kv put service/rabbitmq/stream/ssl/verifyHostname 'false'
consul kv put service/rabbitmq/stream/ssl/trustStore ''
consul kv put service/rabbitmq/ha/mode/enabled 'true'
consul kv put service/rabbitmq/collatedTxnIngestionMessagesQueue 'collated-txn-ingestion-messages'
consul kv put service/rabbitmq/transaction/stream/name 'collated-transactions'
consul kv put service/rabbitmq/transactionmessages/maxsizeGB '1'
consul kv put service/rabbitmq/transactionmessages/expirationindays '1'
consul kv put service/rabbitmq/kpi/stream/name 'collated-kpis'
consul kv put service/rabbitmq/kpimessages/maxsizeGB '1'
consul kv put service/rabbitmq/kpimessages/expirationindays '1'
consul kv put service/rabbitmq/watcher/kpi/stream/name 'watcher-kpis'
consul kv put service/rabbitmq/watcherkpimessages/maxsizeGB '1'
consul kv put service/rabbitmq/watcherkpimessages/expirationindays '1'
consul kv put service/rabbitmq/jim/collator/queue/name 'otlp_spans'
consul kv put service/dataaggregator/accounts/configurationcache/expire/interval/minutes '10'
consul kv put service/dataaggregator/accounts/configurationcache/max/size '1000'
consul kv put service/dataaggregator/agent/configurationcache/expire/interval/minutes '5'
consul kv put service/dataaggregator/agent/configurationcache/max/size '1000'
consul kv put service/dataaggregator/agent/opensearch/transaction/scheduler/interval/secs '*/3 * * * * *'
consul kv put service/dataaggregator/aggregation/map/max/size/per/key '10000'
consul kv put service/dataaggregator/applications/configurationcache/expire/interval/minutes '60'
consul kv put service/dataaggregator/applications/configurationcache/max/size '5000'
consul kv put service/dataaggregator/auditlogs/maxfilesize '15MB'
consul kv put service/dataaggregator/auditlogs/maxhistory '3'
consul kv put service/dataaggregator/auditlogs/totalsizecap '50MB'
consul kv put service/dataaggregator/buffer/collated/agent/txn/index 'heal_collated_agent_txn_'
consul kv put service/dataaggregator/buffer/collated/txn/index 'heal_collated_txn_'
consul kv put service/dataaggregator/buffer/collation/enabled 'true'
consul kv put service/dataaggregator/cache/mode '0'
consul kv put service/dataaggregator/cache/recordstats 'true'
consul kv put service/dataaggregator/clear/trace/to/span/type/map/delay/in/minutes '2'
consul kv put service/dataaggregator/component/kpis/configurationcache/expire/interval/minutes '5'
consul kv put service/dataaggregator/component/kpis/configurationcache/max/size '1000'
consul kv put service/dataaggregator/computed/kpi/calculation/enabled 'false'
consul kv put service/dataaggregator/computed/kpi/generation/enabled 'false'
consul kv put service/dataaggregator/computed/kpi/min/ooo/duration '2'
consul kv put service/dataaggregator/computed/kpi/producer/name 'computed-kpi-producer'
consul kv put service/dataaggregator/computed/kpi/wait/interval/milliseconds '10000'
consul kv put service/dataaggregator/core/logs/maxfilesize '15MB'
consul kv put service/dataaggregator/core/logs/maxhistory '3'
consul kv put service/dataaggregator/core/logs/totalsizecap '50MB'
consul kv put service/dataaggregator/delay/queue/max/size '80000'
consul kv put service/dataaggregator/health/metrics/loginterval/milliseconds '10000'
consul kv put service/dataaggregator/health/metrics/updateinterval/milliseconds '10000'
consul kv put service/dataaggregator/html/encoder/enable '0'
consul kv put service/dataaggregator/http/retry/backoff/delay/ms '1000'
consul kv put service/dataaggregator/http/retry/max/attempts '2'
consul kv put service/dataaggregator/http/status/bd/max '399'
consul kv put service/dataaggregator/http/status/bd/min '0'
consul kv put service/dataaggregator/http/status/error/min '400'
consul kv put service/dataaggregator/http/status/success/max '399'
consul kv put service/dataaggregator/http/status/success/min '0'
consul kv put service/dataaggregator/http/status/td/max '599'
consul kv put service/dataaggregator/http/status/td/min '400'
consul kv put service/dataaggregator/http2enabled 'false'
consul kv put service/dataaggregator/installation/attributes/configurationcache/expire/interval/minutes '15'
consul kv put service/dataaggregator/installation/attributes/configurationcache/max/size '200'
consul kv put service/dataaggregator/instance/configurationcache/expire/interval/minutes '5'
consul kv put service/dataaggregator/instance/configurationcache/max/size '1000'
consul kv put service/dataaggregator/instance/services/configurationcache/expire/interval/minutes '5'
consul kv put service/dataaggregator/instance/services/configurationcache/max/size '1000'
consul kv put service/dataaggregator/jim/enabled 'true'
consul kv put service/dataaggregator/jmx/enabled 'true'
consul kv put service/dataaggregator/keystore '/opt/heal-data-aggregator/config/appnomic-keystore.jks'
consul kv put service/dataaggregator/keystorepassword '<password>'
consul kv put service/dataaggregator/kpi/1440min/enabled 'true'
consul kv put service/dataaggregator/kpi/1440min/ooo/durationinmin '2'
consul kv put service/dataaggregator/kpi/15min/enabled 'true'
consul kv put service/dataaggregator/kpi/15min/ooo/durationinmin '2'
consul kv put service/dataaggregator/kpi/1min/enabled 'true'
consul kv put service/dataaggregator/kpi/1min/ooo/durationinmin '2'
consul kv put service/dataaggregator/kpi/30min/enabled 'true'
consul kv put service/dataaggregator/kpi/30min/ooo/durationinmin '2'
consul kv put service/dataaggregator/kpi/60min/enabled 'true'
consul kv put service/dataaggregator/kpi/60min/ooo/durationinmin '2'
consul kv put service/dataaggregator/kpi/errorcode 'E5678'
consul kv put service/dataaggregator/kpis/rmq/enabled 'false'
consul kv put service/dataaggregator/kpis/waterfall/enabled 'false'
consul kv put service/dataaggregator/loglevel 'ERROR'
consul kv put service/dataaggregator/logs/maxfilesize '15MB'
consul kv put service/dataaggregator/logs/maxhistory '3'
consul kv put service/dataaggregator/logs/totalsizecap '50MB'
consul kv put service/dataaggregator/management/endpoints/health/enabled 'true'
consul kv put service/dataaggregator/management/endpoints/jmx/exposure/include '*'
consul kv put service/dataaggregator/management/endpoints/web/exposure/include '*'
consul kv put service/dataaggregator/management/server/port '7685'
consul kv put service/dataaggregator/only/process/trace/data 'true'
consul kv put service/dataaggregator/opensearch/batch/queue/max/size '10000'
consul kv put service/dataaggregator/opensearch/batch/size '3000'
consul kv put service/dataaggregator/opensearch/computed/error/kpi/scheduler/interval/secs '0 * * * * *'
consul kv put service/dataaggregator/opensearch/connection/io/reactor/size '2'
consul kv put service/dataaggregator/opensearch/connection/max/redirects '5'
consul kv put service/dataaggregator/opensearch/connections/socket/timeout/secs '5'
consul kv put service/dataaggregator/opensearch/connections/timeout/secs '5'
consul kv put service/dataaggregator/opensearch/index/search/retry '3'
consul kv put service/dataaggregator/opensearch/kpi/scheduler/interval/secs '0 * * * * *'
consul kv put service/dataaggregator/opensearch/maxconnections '50'
consul kv put service/dataaggregator/opensearch/perrouteconnections '50'
consul kv put service/dataaggregator/opensearch/transaction/scheduler/interval/secs '*/5 * * * * *'
consul kv put service/dataaggregator/opensearch/txn/index/prefix ''
consul kv put service/dataaggregator/opensearch/txn/index/suffix ''
consul kv put service/dataaggregator/pending/transactions/configurationcache/expire/interval/minutes '5'
consul kv put service/dataaggregator/pending/transactions/configurationcache/max/size '10000'
consul kv put service/dataaggregator/percentile/decimal/precision '2'
consul kv put service/dataaggregator/percentile/kpis/identifier/suffix '_P'
consul kv put service/dataaggregator/persisted/data/file/path '/opt/heal-data-aggregator/config/persistedFiles'
consul kv put service/dataaggregator/port '9443'
consul kv put service/dataaggregator/push/buffer/collated/agent/txn/data/to/opensearch 'false'
consul kv put service/dataaggregator/push/buffer/collated/txn/data/to/opensearch 'false'
consul kv put service/dataaggregator/rabbitmq/kpi/1440min/consumer 'daily-kpi-aggregator'
consul kv put service/dataaggregator/rabbitmq/kpi/1440min/offset/type 'offset'
consul kv put service/dataaggregator/rabbitmq/kpi/1440min/offset/value '-1'
consul kv put service/dataaggregator/rabbitmq/kpi/1440min/timestamp/value '0'
consul kv put service/dataaggregator/rabbitmq/kpi/15min/consumer 'quarter-hourly-kpi-aggregator'
consul kv put service/dataaggregator/rabbitmq/kpi/15min/offset/type 'offset'
consul kv put service/dataaggregator/rabbitmq/kpi/15min/offset/value '-1'
consul kv put service/dataaggregator/rabbitmq/kpi/15min/timestamp/value '0'
consul kv put service/dataaggregator/rabbitmq/kpi/1min/consumer 'minutely-kpi-aggregator'
consul kv put service/dataaggregator/rabbitmq/kpi/1min/offset/type 'offset'
consul kv put service/dataaggregator/rabbitmq/kpi/1min/offset/value '-1'
consul kv put service/dataaggregator/rabbitmq/kpi/1min/timestamp/value '0'
consul kv put service/dataaggregator/rabbitmq/kpi/30min/consumer 'half-hourly-kpi-aggregator'
consul kv put service/dataaggregator/rabbitmq/kpi/30min/offset/type 'offset'
consul kv put service/dataaggregator/rabbitmq/kpi/30min/offset/value '-1'
consul kv put service/dataaggregator/rabbitmq/kpi/30min/timestamp/value '0'
consul kv put service/dataaggregator/rabbitmq/kpi/60min/consumer 'hourly-kpi-aggregator'
consul kv put service/dataaggregator/rabbitmq/kpi/60min/offset/type 'offset'
consul kv put service/dataaggregator/rabbitmq/kpi/60min/offset/value '-1'
consul kv put service/dataaggregator/rabbitmq/kpi/60min/timestamp/value '0'
consul kv put service/dataaggregator/rabbitmq/trace/consumer 'minutely-trace-aggregator'
consul kv put service/dataaggregator/rabbitmq/trace/offset/type 'offset'
consul kv put service/dataaggregator/rabbitmq/trace/offset/value '-1'
consul kv put service/dataaggregator/rabbitmq/trace/timestamp/value '0'
consul kv put service/dataaggregator/rabbitmq/transaction/1440min/consumer 'daily-txn-aggregator'
consul kv put service/dataaggregator/rabbitmq/transaction/1440min/offset/type 'offset'
consul kv put service/dataaggregator/rabbitmq/transaction/1440min/offset/value '-1'
consul kv put service/dataaggregator/rabbitmq/transaction/1440min/timestamp/value '0'
consul kv put service/dataaggregator/rabbitmq/transaction/15min/consumer 'quarter-hourly-txn-aggregator'
consul kv put service/dataaggregator/rabbitmq/transaction/15min/offset/type 'offset'
consul kv put service/dataaggregator/rabbitmq/transaction/15min/offset/value '-1'
consul kv put service/dataaggregator/rabbitmq/transaction/15min/timestamp/value '0'
consul kv put service/dataaggregator/rabbitmq/transaction/1min/consumer 'minutely-txn-aggregator'
consul kv put service/dataaggregator/rabbitmq/transaction/1min/offset/type 'offset'
consul kv put service/dataaggregator/rabbitmq/transaction/1min/offset/value '-1'
consul kv put service/dataaggregator/rabbitmq/transaction/1min/timestamp/value '0'
consul kv put service/dataaggregator/rabbitmq/transaction/30min/consumer 'half-hourly-txn-aggregator'
consul kv put service/dataaggregator/rabbitmq/transaction/30min/offset/type 'offset'
consul kv put service/dataaggregator/rabbitmq/transaction/30min/offset/value '-1'
consul kv put service/dataaggregator/rabbitmq/transaction/30min/timestamp/value '0'
consul kv put service/dataaggregator/rabbitmq/transaction/60min/consumer 'hourly-txn-aggregator'
consul kv put service/dataaggregator/rabbitmq/transaction/60min/offset/type 'offset'
consul kv put service/dataaggregator/rabbitmq/transaction/60min/offset/value '-1'
consul kv put service/dataaggregator/rabbitmq/transaction/60min/timestamp/value '0'
consul kv put service/dataaggregator/rabbitmq/watcher/kpi/consumer 'watcher-kpi-aggregator'
consul kv put service/dataaggregator/rabbitmq/watcher/kpi/offset/type 'offset'
consul kv put service/dataaggregator/rabbitmq/watcher/kpi/offset/value '-1'
consul kv put service/dataaggregator/rabbitmq/watcher/kpi/timestamp/value '0'
consul kv put service/dataaggregator/rabbitmq/watcher/kpis/consumer 'watcher-kpis-aggregator'
consul kv put service/dataaggregator/redis/agent/transaction/stream/name 'collated-agent-transactions'
consul kv put service/dataaggregator/redis/connections/maxwaittimeinsec '15'
consul kv put service/dataaggregator/redis/maxidleconnections '20'
consul kv put service/dataaggregator/redis/maxtotalconnections '50'
consul kv put service/dataaggregator/redis/minidleconnections '10'
consul kv put service/dataaggregator/redis/share/native/connection 'false'
consul kv put service/dataaggregator/redis/transaction/stream/name 'collated-transactions'
consul kv put service/dataaggregator/request/queue/max/size '100000'
consul kv put service/dataaggregator/rmq/queues/enabled 'false'
consul kv put service/dataaggregator/rmq/streams/enabled 'true'
consul kv put service/dataaggregator/rootloglevel 'ERROR'
consul kv put service/dataaggregator/schedulers/threadpoolmaxsize '50'
consul kv put service/dataaggregator/send/to/ingestion/service 'false'
consul kv put service/dataaggregator/service/applications/configurationcache/expire/interval/minutes '5'
consul kv put service/dataaggregator/service/applications/configurationcache/max/size '5000'
consul kv put service/dataaggregator/servicerules/configurationcache/expire/interval/minutes '60'
consul kv put service/dataaggregator/servicerules/configurationcache/max/size '1000'
consul kv put service/dataaggregator/services/configurationcache/expire/interval/minutes '60'
consul kv put service/dataaggregator/services/configurationcache/max/size '5000'
consul kv put service/dataaggregator/servicewise/agents/configurationcache/expire/interval/minutes '60'
consul kv put service/dataaggregator/servicewise/agents/configurationcache/max/size '5000'
consul kv put service/dataaggregator/servicewise/kpis/configurationcache/expire/interval/minutes '30'
consul kv put service/dataaggregator/servicewise/kpis/configurationcache/max/size '10000'
consul kv put service/dataaggregator/sslprotocol 'TLSv1.2'
consul kv put service/dataaggregator/statsloglevel 'DEBUG'
consul kv put service/dataaggregator/stream/offset/persistence/interval/mins '1'
consul kv put service/dataaggregator/tdigest/compression/factor '50'
consul kv put service/dataaggregator/threadpoolcoresize '50'
consul kv put service/dataaggregator/threadpoolmaxsize '200'
consul kv put service/dataaggregator/threadpoolqueuecapacity '10000'
consul kv put service/dataaggregator/trace/agent/data/violation/enabled 'false'
consul kv put service/dataaggregator/trace/attribute/key/agent/uid 'agent.uid'
consul kv put service/dataaggregator/trace/attribute/key/db/name 'db.name'
consul kv put service/dataaggregator/trace/attribute/key/db/operation 'db.operation'
consul kv put service/dataaggregator/trace/attribute/key/db/statement 'db.statement'
consul kv put service/dataaggregator/trace/attribute/key/http/method 'http.method'
consul kv put service/dataaggregator/trace/attribute/key/http/request/header/channel/id 'http.request.header.channelid'
consul kv put service/dataaggregator/trace/attribute/key/http/request/header/channel/name 'http.request.header.channelname'
consul kv put service/dataaggregator/trace/attribute/key/http/request/header/errorcode 'http.request.header.errorcode'
consul kv put service/dataaggregator/trace/attribute/key/http/request/header/is/microservice/call 'http.request.header.ismicroservicecall'
consul kv put service/dataaggregator/trace/attribute/key/http/request/header/journey/name 'http.request.header.journeyname'
consul kv put service/dataaggregator/trace/attribute/key/http/response/header/channel/id 'http.response.header.channelid'
consul kv put service/dataaggregator/trace/attribute/key/http/response/header/channel/name 'http.response.header.channelname'
consul kv put service/dataaggregator/trace/attribute/key/http/response/header/errorcode 'http.response.header.errorcode'
consul kv put service/dataaggregator/trace/attribute/key/http/response/header/is/microservice/call 'http.response.header.ismicroservicecall'
consul kv put service/dataaggregator/trace/attribute/key/http/response/header/journey/name 'http.response.header.journeyname'
consul kv put service/dataaggregator/trace/attribute/key/http/route 'http.route'
consul kv put service/dataaggregator/trace/attribute/key/http/scheme 'http.scheme'
consul kv put service/dataaggregator/trace/attribute/key/http/status/code 'http.status_code'
consul kv put service/dataaggregator/trace/attribute/key/http/target 'http.target'
consul kv put service/dataaggregator/trace/attribute/key/http/url 'http.url'
consul kv put service/dataaggregator/trace/attribute/key/instance/uid 'instance.uid'
consul kv put service/dataaggregator/trace/attribute/key/net/host/name 'net.host.name'
consul kv put service/dataaggregator/trace/attribute/key/net/host/port 'net.host.port'
consul kv put service/dataaggregator/trace/attribute/key/response/times/type 'responseTimes.responsetimetype'
consul kv put service/dataaggregator/trace/attribute/key/service/name 'service.name'
consul kv put service/dataaggregator/trace/attribute/key/span/status 'span.status'
consul kv put service/dataaggregator/trace/attribute/value/get/session/cache 'get sessionCache'
consul kv put service/dataaggregator/trace/attribute/value/jaeger/query 'jaeger-query'
consul kv put service/dataaggregator/trace/attribute/value/put/session/cache 'put sessionCache'
consul kv put service/dataaggregator/trace/attribute/value/span/status/ok 'OK'
consul kv put service/dataaggregator/trace/buffer/collated/agent/txn/delay/queue/ttl/mins '1'
consul kv put service/dataaggregator/trace/buffer/collated/txn/delay/queue/ttl/mins '1'
consul kv put service/dataaggregator/trace/collation/db/kpis/enabled 'false'
consul kv put service/dataaggregator/trace/collation/external/apis/enabled 'true'
consul kv put service/dataaggregator/trace/collation/for/root/server/span/only 'false'
consul kv put service/dataaggregator/trace/collation/gemfire/kpis/enabled 'false'
consul kv put service/dataaggregator/trace/collation/kafka/kpis/enabled 'false'
consul kv put service/dataaggregator/trace/delay/queue/message/ttl/mins '1'
consul kv put service/dataaggregator/trace/discovery/status '1'
consul kv put service/dataaggregator/trace/flow/maps/refresh/interval/mins '15'
consul kv put service/dataaggregator/trace/generation/enabled 'false'
consul kv put service/dataaggregator/trace/http/path/variable/exists 'true'
consul kv put service/dataaggregator/trace/internal/api/path/patterns '/APIServices/,actuator'
consul kv put service/dataaggregator/trace/producer/name 'trace-producer'
consul kv put service/dataaggregator/trace/send/collated/txn/to/buffer/rmq/queues 'true'
consul kv put service/dataaggregator/trace/transaction/slow/threshold/micros '40000'
consul kv put service/dataaggregator/trace/violation/generation/enabled 'false'
consul kv put service/dataaggregator/transaction/1440min/enabled 'true'
consul kv put service/dataaggregator/transaction/1440min/ooo/durationinmin '2'
consul kv put service/dataaggregator/transaction/15min/enabled 'true'
consul kv put service/dataaggregator/transaction/15min/ooo/durationinmin '2'
consul kv put service/dataaggregator/transaction/1min/enabled 'true'
consul kv put service/dataaggregator/transaction/1min/ooo/durationinmin '2'
consul kv put service/dataaggregator/transaction/30min/enabled 'true'
consul kv put service/dataaggregator/transaction/30min/ooo/durationinmin '2'
consul kv put service/dataaggregator/transaction/60min/enabled 'true'
consul kv put service/dataaggregator/transaction/60min/ooo/durationinmin '2'
consul kv put service/dataaggregator/transaction/bucketing/enabled 'false'
consul kv put service/dataaggregator/transaction/configurationcache/expire/interval/minutes '5'
consul kv put service/dataaggregator/transaction/configurationcache/max/size '1000'
consul kv put service/dataaggregator/transaction/creationurl/configurationcache/expire/interval/minutes '5'
consul kv put service/dataaggregator/transaction/creationurl/configurationcache/max/size '1000'
consul kv put service/dataaggregator/transaction/violation/configurationcache/expire/interval/minutes '5'
consul kv put service/dataaggregator/transaction/violation/configurationcache/max/size '1000'
consul kv put service/dataaggregator/transactions/rmq/enabled 'false'
consul kv put service/dataaggregator/transactions/waterfall/enabled 'false'
consul kv put service/dataaggregator/truststore '/opt/heal-data-aggregator/config/appnomic-truststore.jks'
consul kv put service/dataaggregator/truststorepassword '<password>'
consul kv put service/dataaggregator/types/configurationcache/expire/interval/minutes '5'
consul kv put service/dataaggregator/types/configurationcache/max/size '1000'
consul kv put service/dataaggregator/unique/id 'primary-dag'
consul kv put service/dataaggregator/watcher/kpi/ooo/durationinmin '2'
consul kv put service/dataaggregator/watcher/kpis/rmq/enabled 'false'
consul kv put service/rabbitmq/bufferCollatedTxnQueue buffer-collated-txn-messages
consul kv put service/rabbitmq/bufferCollatedTxnMessages/prefetchCount 100
consul kv put service/rabbitmq/bufferCollatedTxnMessages/acknowledgementMode AUTO
consul kv put service/rabbitmq/bufferCollatedTxnMessages/concurrentConsumerSize 1
consul kv put service/rabbitmq/bufferCollatedAgentTxnQueue buffer-collated-agent-txn-messages
consul kv put service/rabbitmq/bufferCollatedAgentTxnMessages/prefetchCount 100
consul kv put service/rabbitmq/bufferCollatedAgentTxnMessages/acknowledgementMode AUTO
consul kv put service/rabbitmq/bufferCollatedAgentTxnMessages/concurrentConsumerSize 1
consul kv put service/dataaggregator/opensearch/agent/transaction/scheduler/interval '*/1 * * * * *'
consul kv put service/dataaggregator/opensearch/transaction/scheduler/interval '*/1 * * * * *'
consul kv put service/dataaggregator/opensearch/kpi/scheduler/interval '*/1 * * * * *'
consul kv put service/dataaggregator/opensearch/service/collated/kpi/scheduler/interval '*/1 * * * * *'
```

### Data Aggregator v1.0.4 {#data-aggregator-v1-0-4}

The following content applies only to Data Aggregator v1.0.4:

> **Note**: Apply these changes only after Data Aggregator v1.0.3 has been deployed.

1\. Ensure the following consul key is present:

```
consul kv put service/dataaggregator/sync/delay/queue/map/interval/mins 5
```

2\. **Delete Keys:** Delete the following Consul Keys:

```
consul kv delete service/dataaggregator/trace/attribute/key/business/decline/prefix
consul kv delete service/dataaggregator/trace/attribute/key/http/path/filter/url
consul kv delete service/dataaggregator/trace/ooo/durationinmin
consul kv delete service/dataaggregator/trace/transaction/slow/threshold/millis
consul kv delete service/dataaggregator/agent/opensearch/transaction/scheduler/interval/secs
consul kv delete service/dataaggregator/opensearch/transaction/scheduler/interval/secs
consul kv delete service/dataaggregator/opensearch/kpi/scheduler/interval/secs
consul kv delete service/dataaggregator/trace/agent/data/violation/enabled
consul kv delete service/dataaggregator/trace/violation/generation/enabled
consul kv delete service/dataaggregator/trace/transaction/url/query/params/enabled
```
