---
title: "Nomad File Changes"
description: "Nomad File Changes in Data Aggregator Guide."
reading_time: 10
updated: "Aug 26, 2026"
updated_iso: "2026-08-26T11:10:03.078Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Mahalya R","initials":"MR"}]
heal_id: "83727599-e9b3-4efb-b6d3-fef4dca5b899"
---

## Nomad File Changes {#nomad-file-changes}

Ensure the below nomad file changes are met:

### HAProxy Nomad File {#haproxy-nomad-file}

In the HAProxy Nomad file, under the **config &gt; volume** section: 

**Nomad file name:** haproxy-otel-lb 

1\. Provide the HAProxy path: 

***"&lt;a1home&gt;/Appsone\_Service/conf/HAPROXY-OTEL:/usr/local/etc/haproxy"***    

2\. Provide the path where the logs have to be collected. 

**"&lt;a1home&gt;/centralized\_logs/haproxy-otel-lb:/tmp/logs"**  

### OTEL Collector LB Nomad File {#otel-collector-lb-nomad-file}

**Nomad file name:** otel-collector-lb-1 

Update the changes below of OTEL LB-1 as follows: 

1\. Provide the OTEL LB path, under **template &gt; source** section: 

OTEL LB 1: ***"&lt;a1home&gt;/Appsone\_Service/conf-template/heal-opentelemetry-collector/config-lb-1.yaml"***         

2\. Provide the path where the logs have to be collected, under the **config &gt; volumes** section. 

OTEL LB 1: **"*&lt;a1home&gt;/centralized\_logs/otel-collector-lb-1:/tmp/logs",*** 

3\. Maintain a separate nomad file and perform the same changes for all the nodes of OTEL LB, respectively. 

**For example:** OTEL LB-2, OTEL LB-3, etc. 

**Example file:**

```
job "otel-collector-lb-1n2" {
region = "India"
datacenters = ["dc1"]
group "otel-collector-lb-1" {
network {
port "port1" {
static = "55681"
to = 55681
}
port "port2" {
static = "8889"
to = 8889
}
port "port3" {
static = "13134"
to = 13134
}
port "modelport" {
static = "4321"
to = 4321
}
}
task "otel-collector-lb-1" {
driver = "docker"

constraint {
attribute = "${attr.unique.network.ip-address}"
value = "<IP of the specific node of otel lb>"
}
template {
source = "/opt/Heal/Appsone_Service/conf-template/heal-opentelemetry-collector/config-lb-18-1.yaml"
destination = "local/otel-lb-config.yaml"
change_mode = "restart"
}
config {
image = "perf.heal:8091/heal-opentelemetry-collector:1.3.0"
network_mode="host"
cap_add = [ "all" ]
volumes = [
"/opt/Heal/centralized_logs/otel-collector-lb-1:/tmp/logs",        #Update the required path.
"/opt/Heal/Appsone_Service/data/cert/appnomic-rootca.crt:/opt/heal-opentelemetry-collector/root-ca.pem",
"local/otel-lb-config.yaml:/opt/heal-opentelemetry-collector/run-config/config.yaml",
"/opt/Heal/Appsone_Service/data/otelfilesystem1:/var/lib/otelcol/storage"
]
ports = [ "port1", "port2", "port3", "modelport" ]
}
resources {
cpu = 3000
memory = 5120
}
service {
name = "otel-collector-lb-1"
tags = ["otel-collector-lb-1"]
port = "modelport"
check {
type = "tcp"
port = "modelport"
interval = "60s"
timeout = "5s"
}
}
}
}
group "otel-collector-lb-2" {
network {
port "port1" {
static = "55681"
to = 55681
}
port "port2" {
static = "8889"
to = 8889
}
port "port3" {
static = "13134"
to = 13134
}
port "modelport" {
static = "4321"
to = 4321
}
}
task "otel-collector-lb-2" {
driver = "docker"

constraint {
attribute = "${attr.unique.network.ip-address}"
value = "<IP of the specific node of HAProxy otel lb>"
}
template {
source = "/opt/Heal/Appsone_Service/conf-template/heal-opentelemetry-collector/config-lb-19-1.yaml"
destination = "local/otel-lb-config.yaml"
change_mode = "restart"
}
config {
image = "perf.heal:8091/heal-opentelemetry-collector:1.3.0"
network_mode="host"
cap_add = [ "all" ]
volumes = [
"/opt/Heal/centralized_logs/otel-collector-lb-2:/tmp/logs",      #Update the required path.
"/opt/Heal/Appsone_Service/data/cert/appnomic-rootca.crt:/opt/heal-opentelemetry-collector/root-ca.pem",
"local/otel-lb-config.yaml:/opt/heal-opentelemetry-collector/run-config/config.yaml",
"/opt/Heal/Appsone_Service/data/otelfilesystem1:/var/lib/otelcol/storage"
]
ports = [ "port1", "port2", "port3", "modelport" ]
}
resources {
cpu = 3000
memory = 5120
}
service {
name = "otel-collector-lb2"
tags = ["otel-collector-lb2"]
port = "modelport"
check {
type = "tcp"
port = "modelport"
interval = "60s"
timeout = "5s"
}
}
}
}
}
```

 

### OTEL Collector Nomad File {#otel-collector-nomad-file}

**Nomad file name:** otel-collector-1n2 

Update the changes below for OTEL Collector as follows: 

1\. Provide the OTEL Collector path, under **template &gt; source** section: 

OTEL LB 1: ***"&lt;a1home&gt;/******Appsone\_Service/conf-template/heal-opentelemetry-collector/config-otel-coll-1-no-sampling.yaml"***   

2\. Provide the path where the logs have to be collected, under the **config &gt; volumes** section. 

OTEL LB 1: **"*&lt;a1home&gt;/centralized\_logs/otel-collector-node-1:/tmp/logs",*** 

3\. Maintain a separate nomad file and perform the same changes for all the nodes of OTEL Collector, respectively. 

**For example:** OTEL Collector 2, OTEL Collector 3, etc. 

**Example file:**

```
job "otel-collector-1n2" {
    region = "India"
    datacenters = ["dc1"]
    group "otel-collector-node-1" {
    network {
    port "port1" {
    static = "55682"
    to = 55682
    }
    port "port2" {
    static = "8888"
    to = 8888
    }
    port "port3" {
    static = "13133"
    to = 13133
    }
    port "port4" {
    static = "4320"
    to = 4320
    }
    }
    task "otel-collector-node-1" {
    driver = "docker"
    constraint {
    attribute = "${attr.unique.network.ip-address}"
    value = "<IP of the specific node of otel collector>"
    }
    template {
    source = "/opt/Heal/Appsone_Service/conf-template/heal-opentelemetry-collector/config-otel-coll-1-no-sampling-18-1.yaml"
    destination = "local/config-otel-col1-nosampling.yaml"
    change_mode = "restart"
    }
    config {
    image = "perf.heal:8091/heal-opentelemetry-collector:1.3.0"
    network_mode="host"
    cap_add = [ "all" ]
    volumes = [
    "/opt/Heal/centralized_logs/otel-collector-node1:/tmp/logs",        #Update the required path.
    "/opt/Heal/Appsone_Service/data/cert/appnomic-rootca.crt:/opt/heal-opentelemetry-collector/root-ca.pem",
    "local/config-otel-col1-nosampling.yaml:/opt/heal-opentelemetry-collector/run-config/config.yaml",
    "/opt/Heal/Appsone_Service/data/otelfilesystem2:/var/lib/otelcol/storage"
    ]
    ports = [ "port1", "port2", "port3", "port4" ]
    }
    resources {
    cpu = 2000
    memory = 4096
    }
env {
    GOMEMLIMIT = "3GiB"
    }
    service {
    name = "otel-collector-node-1"
    tags = ["otel-collector-node-1"]
    port = "port4"
    check {
    type = "tcp"
    port = "port4"
    interval = "60s"
    timeout  = "5s"
    initial_status = "passing"
    check_restart {
    limit = 10
    grace = "90s"
    ignore_warnings = false
    }
    }
    }
    }
    }
    group "otel-collector-node-2" {
    network {
    port "port1" {
    static = "55682"
    to = 55682
    }
    port "port2" {
    static = "8888"
    to = 8888
    }
    port "port3" {
    static = "13133"
    to = 13133
    }
    port "port4" {
    static = "4320"
    to = 4320
    }
    }
    task "otel-collector-node-2" {
    driver = "docker"
    constraint {
    attribute = "${attr.unique.network.ip-address}"
    value = "<IP of the specific node of otel collector>"
    }
    template {
    source = "/opt/Heal/Appsone_Service/conf-template/heal-opentelemetry-collector/config-otel-coll-2-no-sampling-19-1.yaml"
    destination = "local/config-otel-col2-nosampling.yaml"
    change_mode = "restart"
    }
    config {
    image = "perf.heal:8091/heal-opentelemetry-collector:1.3.0"
    network_mode="host"
    cap_add = [ "all" ]
    volumes = [
    "/opt/Heal/centralized_logs/otel-collector-node2:/tmp/logs",           #Update the required path.
    "/opt/Heal/Appsone_Service/data/cert/appnomic-rootca.crt:/opt/heal-opentelemetry-collector/root-ca.pem",
    "local/config-otel-col2-nosampling.yaml:/opt/heal-opentelemetry-collector/run-config/config.yaml",
    "/opt/Heal/Appsone_Service/data/otelfilesystem2:/var/lib/otelcol/storage"
    ]
    ports = [ "port1", "port2", "port3", "port4" ]
    }
    resources {
    cpu = 2000
    memory = 4096
    }
env {
    GOMEMLIMIT = "3GiB"
    }
    service {
    name = "otel-collector-node-2"
    tags = ["otel-collector-node-2"]
    port = "port4"
    check {
    type = "tcp"
    port = "port4"
    interval = "60s"
    timeout  = "5s"
    initial_status = "passing"
    check_restart {
    limit = 10
    grace = "90s"
    ignore_warnings = false
    }
    }
    }
    }
    }
}
```

 

### RabbitMQ Nomad File {#rabbitmq-nomad-file}

  

**Nomad file name:** rabbitmq-1 (this is for RabbitMQ 1) 

  

Update the changes below under all the nodes of RabbitMQ as follows:

  

1\. Under the template data section, add the following two lines below.

```
RABBITMQ_DIST_PORT=25674
RABBITMQ_NODENAME="rabbit1@rabbitmq-lb-node1"
```

a. **Port number:** Update the next sequence number.

**For example:** Default is 25673.

b. Update the RabbitMQ Node name respectively.

2\. Update the parameters below under the **config &gt; volumes** section.

a. Logs to be collected: ***"&lt;a1home&gt;/centralized\_logs/rabbitmq-node-1:/tmp/logs",***

b. Provide the config file path: 

***"&lt;a1home&gt;/Appsone\_Service/conf/rabbitmq/rabbitmq.conf.tmpl:/etc/confd/templates/rabbitmq.conf.tmpl",***

c. Create a ***rabbitmqnoncluster*** folder in the below directory: 

***"&lt;a1home&gt;/Appsone\_Service/data/rabbitmqnoncluster:/var/lib/rabbitmq"***

3\. Maintain a separate nomad file and perform the same changes for all the nodes of RabbitMQ, respectively. 

**For example:** RabbitMQ 2, RabbitMQ 3, etc. 

**Example file:**

```
job "rabbitmq-dag" {
region = "India"
datacenters = ["dc1"]

group "rabbitmq-dag-1" {
network {
port "amqp" {
static = "5673"
to = 5673
}
port "https" {
static = "15673"
to = 15673
}
port "sync" {
static = "4371"
to = 4371
}
port "cluster" {
static = "25674"
to = 25674
}
}
task "rabbitmq-dag-1" {
driver = "docker"
constraint {
attribute = "${attr.unique.network.ip-address}"
value = "<IP of the specific node of rabbitmq dag>"
}

template {
data = <<EOH
RABBITMQ_USER_ID="{{ key "service/users/userid" }}"
RABBITMQ_GROUP_ID="{{ key "service/users/groupid" }}"
ROOT_LOGLEVEL="{{ key "service/rabbitmq/node2/log/mode" }}"
LOG_COUNT="{{key "service/rabbitmq/node2/log/count"}}"
LOG_SIZE="{{key "service/rabbitmq/node2/log/size"}}"
MANAGEMENT_METRICS_COLLECTOR="{{ key "service/rabbitmq/metricscollector" }}"
RABBITMQ_ERLANG_COOKIE="XNPBMEHDAMLFJQKVOMJI"
RABBITMQ_DIST_PORT=25674
RABBITMQ_NODENAME="rabbit1@rabbitmq-dag-1"
#TZ="{{ key "service/heal/timezone" }}"
EOH

destination = "local/file.env"
env = true
}

config {
image = "perf.heal:8091/rabbitmq:4.1.4"
network_mode="host"
cap_add = [ "all" ]
ports = [ "amqp", "https", "sync", "cluster"]
volumes = [
"/opt/Heal/centralized_logs/rabbitmq-dag-1:/tmp/logs",      #Update the required path.
"/opt/Heal/Appsone_Service/health_chk_script/rabbitmq.sh:/tmp/rabbitmq.sh",
"/opt/Heal/Appsone_Service/data/cert/appnomic-keystore.pem:/etc/rabbitmq/appnomic-keystore.pem",
"/opt/Heal/Appsone_Service/data/cert/appnomic-key.pem:/etc/rabbitmq/appnomic-key.pem",
"/opt/Heal/Appsone_Service/data/cert/appnomic-cacert.pem:/etc/rabbitmq/appnomic-cacert.pem",
"/opt/Heal/Appsone_Service/conf/rabbitmq/rabbitmq.conf.tmpl:/etc/confd/templates/rabbitmq.conf.tmpl",
"/opt/Heal/Appsone_Service/conf/rabbitmq/rabbitmq.json:/etc/rabbitmq/rabbitmq.json",
"/opt/Heal/Appsone_Service/data/rabbitmqnoncluster:/var/lib/rabbitmq"
]
hostname = "rabbitmq-dag-1"
}

resources {
cpu = 2000
memory = 2048
}

service {
name = "rabbitmq-dag-1"
tags = ["mq", "rabbitmq-dag-1"]
port = "amqp"
check {
type = "tcp"
port = "amqp"
interval = "60s"
timeout = "5s"
initial_status = "passing"
check_restart {
limit = 10
grace = "90s"
ignore_warnings = false
}
}
}
}
}

group "rabbitmq-dag-2" {
network {
port "amqp" {
static = "5673"
to = 5673
}
port "https" {
static = "15673"
to = 15673
}
port "sync" {
static = "4371"
to = 4371
}
port "cluster" {
static = "25674"
to = 25674
}
}
task "rabbitmq-dag-2" {
driver = "docker"
constraint {
attribute = "${attr.unique.network.ip-address}"
value = "<IP of the specific node of rabbitmq dag>"
}

template {
data = <<EOH
RABBITMQ_USER_ID="{{ key "service/users/userid" }}"
RABBITMQ_GROUP_ID="{{ key "service/users/groupid" }}"
ROOT_LOGLEVEL="{{ key "service/rabbitmq/node3/log/mode" }}"
LOG_COUNT="{{key "service/rabbitmq/node3/log/count"}}"
LOG_SIZE="{{key "service/rabbitmq/node3/log/size"}}"
MANAGEMENT_METRICS_COLLECTOR="{{ key "service/rabbitmq/metricscollector" }}"
RABBITMQ_ERLANG_COOKIE="XNPBMEHDAMLFJQKVOMJI"
RABBITMQ_DIST_PORT=25674
RABBITMQ_NODENAME="rabbit2@rabbitmq-dag-2"
#TZ="{{ key "service/heal/timezone" }}"
EOH

destination = "local/file.env"
env = true
}

config {
image = "perf.heal:8091/rabbitmq:4.1.4"
network_mode="host"
cap_add = [ "all" ]
ports = [ "amqp", "https", "sync", "cluster"]
volumes = [
"/opt/Heal/centralized_logs/rabbitmq-dag-2:/tmp/logs",           #Update the required path.
"/opt/Heal/Appsone_Service/health_chk_script/rabbitmq.sh:/tmp/rabbitmq.sh",
"/opt/Heal/Appsone_Service/data/cert/appnomic-keystore.pem:/etc/rabbitmq/appnomic-keystore.pem",
"/opt/Heal/Appsone_Service/data/cert/appnomic-key.pem:/etc/rabbitmq/appnomic-key.pem",
"/opt/Heal/Appsone_Service/data/cert/appnomic-cacert.pem:/etc/rabbitmq/appnomic-cacert.pem",
"/opt/Heal/Appsone_Service/conf/rabbitmq/rabbitmq.conf.tmpl:/etc/confd/templates/rabbitmq.conf.tmpl",
"/opt/Heal/Appsone_Service/conf/rabbitmq/rabbitmq.json:/etc/rabbitmq/rabbitmq.json",
"/opt/Heal/Appsone_Service/data/rabbitmqnoncluster:/var/lib/rabbitmq"
]
hostname = "rabbitmq-dag-2"
}

resources {
cpu = 2000
memory = 2048
}

service {
name = "rabbitmq-dag-2"
tags = ["mq", "rabbitmq-dag-2"]
port = "amqp"
check {
type = "tcp"
port = "amqp"
interval = "60s"
timeout = "5s"
initial_status = "passing"
check_restart {
limit = 10
grace = "90s"
ignore_warnings = false
}
}
}
}
}

}
```

 

### Data Aggregator Nomad File {#data-aggregator-nomad-file}

  

**Nomad file name:** heal-data-aggregator-1 and heal-data-aggregator-2 

  

1\. Update the parameters below under the **config &gt; volumes** section.

a. Logs to be collected: ***"&lt;a1home&gt;/centralized\_logs/heal-data-aggregator-1:/tmp/logs",***

b. Provide the config file path: ***"&lt;a1home&gt;/mountFiles/DAG/conf1.properties.tmpl:/etc/consul-template/templates/conf.properties.tmpl",***

c. Create a ***persistedFiles*** folder in the directory below: 

***"&lt;a1home&gt;/mountFiles/DAG/persistedFiles1:/opt/heal-data-aggregator/config/persistedFiles"***

2\. Maintain a separate nomad file and perform the same changes for all the nodes of the Data Aggregator, respectively. 

**For example:** Data Aggregator 2, Data Aggregator 3, etc. 

**Example file:**

```
job "heal-data-aggregator-1" {
region = "India"
datacenters = ["dc1"]

group "heal-data-aggregator-1" {
network {
port "backend_port" {
static = 9443
to = 9443
}
port "jmx_port" {
static = 11119
to = 11119
}

}
task "heal-data-aggregator-1" {
driver = "docker"
constraint {
attribute = "${attr.unique.network.ip-address}"
value = "<IP of the specific node of data aggregator>"
}

template {
data = <<EOH
UID="{{ key "service/users/userid" }}"
GID="{{ key "service/users/groupid" }}"
CONSUL_URL="{{ key "service/consul/https/url" }}"
JMX_PORT="11119"
JVM_PARAMETERS = "{{key "service/heal-dag-service/jvmparameters"}}"
NOMAD_MEMORY_LIMIT_PERCENTAGE = "{{key "service/healapiservice/nomadMemoryLimitPercentage" }}"
EOH
destination = "local/file.env"
env = true
}

config {
image = "perf.heal:8091/heal-data-aggregator:1.0.6-SNAPSHOT"
network_mode="host"
cap_add = [ "all" ]
volumes = [
"/opt/Heal/centralized_logs/heal-data-aggregator-1:/tmp/logs",     #Update the required path.
"/opt/Heal/Appsone_Service/data/cert/cacerts:/etc/ssl/certs/java/cacerts",
"/opt/Heal/Appsone_Service/data/cert/appnomic-keystore.jks:/opt/heal-data-aggregator/config/appnomic-keystore.jks",
"/opt/Heal/Appsone_Service/data/cert/appnomic-truststore.jks:/opt/heal-data-aggregator/config/appnomic-truststore.jks",
"/opt/Heal/Appsone_Service/data/keystore.p12:/opt/heal-data-aggregator/config/keystore.p12",
"/opt/Heal/mountFiles/DAG/conf.properties.tmpl:/etc/consul-template/templates/conf.properties.tmpl",
"/opt/Heal/mountFiles/DAG/persistedFiles:/opt/heal-data-aggregator/config/persistedFiles"
]
#entrypoint = [ "/bin/bash", "-c", "sleep 60000" ]
ports = [ "backend_port", "jmx_port" ]
extra_hosts = [
"opensearch-node1.example:192.0.2.52",
"opensearch-node2.example:192.0.2.53",
"opensearch-node3.example:192.0.2.54",
"redis-node1.example:192.0.2.55",
"rabbitmq-node1.example:192.0.2.55",
"rabbitmq-node1:192.0.2.55",
"keycloak-node1.example:192.0.2.55",
"control-center-node1.example:192.0.2.55",
"ui-service-node1.example:192.0.2.55",
"reporting-data-service-node1.example:192.0.2.55",
"data-receiver-node1.example:192.0.2.55",
"data-receiver-node2.example:192.0.2.55",
"data-emitter-node1.example:192.0.2.55",
"haproxy-node1.example:127.0.0.1",
"redis-service-node1.example:192.0.2.55",
"root-cause-analyser-node1.example:192.0.2.55",
"notification-processor-node1.example:192.0.2.55",
"trinodb-node1.example:192.0.2.55",
"incident-management-broker-node1.example:192.0.2.55",
"grafana-node2.example:192.0.2.55",
"minio-node2.example:192.0.2.55",
"action-detector-node2.example:192.0.2.55",
"heal-job-executor-node2.example:192.0.2.55",
"supervisorcontroller-node2.example:192.0.2.55",
"ui2x-node2.example:192.0.2.55",
"heal-api-service-node2.example:192.0.2.55",
"event-detector-node2.example:192.0.2.55",
"heal-scheduler-service-node2.example:192.0.2.55",
"redis-node2.example:192.0.2.56",
"rabbitmq-node2.example:192.0.2.56",
"rabbitmq-node2:192.0.2.56",
"data-receiver-node1.example:192.0.2.56",
"data-receiver-node2.example:192.0.2.56",
"data-emitter-node2.example:192.0.2.56",
"otel-collector-node1.example:192.0.2.56",
"mlflow-node1.example:192.0.2.56",
"minio-node1.example:192.0.2.56",
"llm-integration-service-node1.example:192.0.2.56",
"jaeger-node1.example:192.0.2.56",
"heal-computed-service-node1.example:192.0.2.56",
"grafana-node1.example:192.0.2.56",
"action-detector-node1.example:192.0.2.56",
"supervisorcontroller-node1.example:192.0.2.56",
"signal-detector-node1.example:192.0.2.56",
"keycloak-node2.example:192.0.2.56",
"reporting-data-service-node2.example:192.0.2.56",
"ui-service-node2.example:192.0.2.56",
"mle-node2.example:192.0.2.56",
"advanced-analytics-ds-node2.example:192.0.2.56",
"a1eventhandler-node2.example:192.0.2.56",
"root-cause-analyser-node2.example:192.0.2.56",
"redis-node3.example:192.0.2.57",
"rabbitmq-node3.example:192.0.2.57",
"rabbitmq-node3:192.0.2.57",
"data-receiver-node1.example:192.0.2.57",
"data-receiver-node2.example:192.0.2.57",
"redis-service-node2.example:192.0.2.57",
"otel-collector-node2.example:192.0.2.57",
"ui2x-node1.example:192.0.2.57",
"heal-api-service-node1.example:192.0.2.57",
"jaeger-node2.example:192.0.2.57",
"mle-node1.example:192.0.2.57",
"heal-job-executor-node1.example:192.0.2.57",
"heal-scheduler-service-node1.example:192.0.2.57",
"advanced-analytics-ds-node2.example:192.0.2.57",
"a1eventhandler-node1.example:192.0.2.57",
"event-detector-node1.example:192.0.2.57",
"notification-processor-node1.example:192.0.2.57",
"mlflow-node2.example:192.0.2.57",
"llm-integration-service-node2.example:192.0.2.57",
"trinodb-node2.example:192.0.2.57",
"control-center-node2.example:192.0.2.57",
"signal-detector-node2.example:192.0.2.57",
"heal-computed-service-node2.example:192.0.2.57",
"incident-management-broker-node2.example:192.0.2.57",
"rabbitmq-dag-1:192.0.2.56",
"rabbitmq-dag-2:192.0.2.57",
"perf-server1:192.0.2.52",
"perf-server2:192.0.2.53",
"perf-server3:192.0.2.54",
"perf-server4:192.0.2.55",
"perf-server5:192.0.2.56",
"perf-server6:192.0.2.57" ]
}

resources {
cpu = 6000
memory = 6144
}
service {
name = "heal-data-aggregator-1"
tags = ["heal-data-aggregator-1"]
port = "backend_port"
check {
port = "backend_port"
type = "tcp"
interval = "60s"
timeout = "5s"
initial_status = "passing"
check_restart {
limit = 10
grace = "90s"
ignore_warnings = false
}
}
}

}
}
}
```

 

### Data Aggregator (Collation &amp; Violation) Nomad File {#data-aggregator-collation-violation-nomad-file}

  

**Nomad file name:** heal-data-aggregator-collated 

  

1\. Update the parameters below under the **config &gt; volumes** section.

a. Logs to be collected: 

***"&lt;a1home&gt;/centralized\_logs/heal-data-aggregator-collated:/tmp/logs",***

b. Provide the config file path: 

***"&lt;a1home&gt;/mountFile/DAG/2-conf.properties.tmpl:/etc/consul-template/templates/conf.properties.tmpl",***

c. Create a ***persistedFiles*** folder in the directory below: 

***"&lt;a1home&gt;/mountFile/DAG/persistedFiles1:/opt/heal-data-aggregator/config/persistedFiles"***

2\. Maintain a separate nomad file and perform the same changes for all the nodes of the Data Aggregator, respectively. 

**For example:** Data Aggregator 2, Data Aggregator 3, etc. 

**Example file:**

```
job "heal-data-aggregator-collated" {
region = "India"
datacenters = ["dc1"]

group "heal-data-aggregator-collated" {
network {
port "backend_port" {
static = 9443
to = 9443
}
port "jmx_port" {
static = 11119
to = 11119
}

}
task "heal-data-aggregator-collated" {
driver = "docker"
constraint {
attribute = "${attr.unique.network.ip-address}"
value = "<IP of the specific node of data aggregator collated>"
}

template {
data = <<EOH
UID="{{ key "service/users/userid" }}"
GID="{{ key "service/users/groupid" }}"
CONSUL_URL="{{ key "service/consul/https/url" }}"
JMX_PORT="11119"
JVM_PARAMETERS = "{{key "service/heal-dag-service/jvmparameters"}}"
NOMAD_MEMORY_LIMIT_PERCENTAGE = "{{key "service/healapiservice/nomadMemoryLimitPercentage" }}"
EOH
destination = "local/file.env"
env = true
}

config {
image = "perf.heal:8091/heal-data-aggregator:1.0.6-SNAPSHOT"
network_mode="host"
cap_add = [ "all" ]
volumes = [
"/opt/Heal/centralized_logs/heal-data-aggregator-collated:/tmp/logs",     #Update the required path.
"/opt/Heal/Appsone_Service/data/cert/cacerts:/etc/ssl/certs/java/cacerts",
"/opt/Heal/Appsone_Service/data/cert/appnomic-keystore.jks:/opt/heal-data-aggregator/config/appnomic-keystore.jks",
"/opt/Heal/Appsone_Service/data/cert/appnomic-truststore.jks:/opt/heal-data-aggregator/config/appnomic-truststore.jks",
"/opt/Heal/Appsone_Service/data/keystore.p12:/opt/heal-data-aggregator/config/keystore.p12",
"/opt/Heal/mountFile/DAG/conf.properties.tmpl:/etc/consul-template/templates/conf.properties.tmpl",
"/opt/Heal/mountFile/DAG/persistedFiles:/opt/heal-data-aggregator/config/persistedFiles"
]
#entrypoint = [ "/bin/bash", "-c", "sleep 60000" ]
ports = [ "backend_port", "jmx_port" ]
extra_hosts = [
"opensearch-node1.example:192.0.2.52",
"opensearch-node2.example:192.0.2.53",
"opensearch-node3.example:192.0.2.54",
"redis-node1.example:192.0.2.55",
"rabbitmq-node1.example:192.0.2.55",
"rabbitmq-node1:192.0.2.55",
"keycloak-node1.example:192.0.2.55",
"control-center-node1.example:192.0.2.55",
"ui-service-node1.example:192.0.2.55",
"reporting-data-service-node1.example:192.0.2.55",
"data-receiver-node1.example:192.0.2.55",
"data-receiver-node2.example:192.0.2.55",
"data-emitter-node1.example:192.0.2.55",
"haproxy-node1.example:127.0.0.1",
"redis-service-node1.example:192.0.2.55",
"root-cause-analyser-node1.example:192.0.2.55",
"notification-processor-node1.example:192.0.2.55",
"trinodb-node1.example:192.0.2.55",
"incident-management-broker-node1.example:192.0.2.55",
"grafana-node2.example:192.0.2.55",
"minio-node2.example:192.0.2.55",
"action-detector-node2.example:192.0.2.55",
"heal-job-executor-node2.example:192.0.2.55",
"supervisorcontroller-node2.example:192.0.2.55",
"ui2x-node2.example:192.0.2.55",
"heal-api-service-node2.example:192.0.2.55",
"event-detector-node2.example:192.0.2.55",
"heal-scheduler-service-node2.example:192.0.2.55",
"redis-node2.example:192.0.2.56",
"rabbitmq-node2.example:192.0.2.56",
"rabbitmq-node2:192.0.2.56",
"data-receiver-node1.example:192.0.2.56",
"data-receiver-node2.example:192.0.2.56",
"data-emitter-node2.example:192.0.2.56",
"otel-collector-node1.example:192.0.2.56",
"mlflow-node1.example:192.0.2.56",
"minio-node1.example:192.0.2.56",
"llm-integration-service-node1.example:192.0.2.56",
"jaeger-node1.example:192.0.2.56",
"heal-computed-service-node1.example:192.0.2.56",
"grafana-node1.example:192.0.2.56",
"action-detector-node1.example:192.0.2.56",
"supervisorcontroller-node1.example:192.0.2.56",
"signal-detector-node1.example:192.0.2.56",
"keycloak-node2.example:192.0.2.56",
"reporting-data-service-node2.example:192.0.2.56",
"ui-service-node2.example:192.0.2.56",
"mle-node2.example:192.0.2.56",
"advanced-analytics-ds-node2.example:192.0.2.56",
"a1eventhandler-node2.example:192.0.2.56",
"root-cause-analyser-node2.example:192.0.2.56",
"redis-node3.example:192.0.2.57",
"rabbitmq-node3.example:192.0.2.57",
"rabbitmq-node3:192.0.2.57",
"data-receiver-node1.example:192.0.2.57",
"data-receiver-node2.example:192.0.2.57",
"redis-service-node2.example:192.0.2.57",
"otel-collector-node2.example:192.0.2.57",
"ui2x-node1.example:192.0.2.57",
"heal-api-service-node1.example:192.0.2.57",
"jaeger-node2.example:192.0.2.57",
"mle-node1.example:192.0.2.57",
"heal-job-executor-node1.example:192.0.2.57",
"heal-scheduler-service-node1.example:192.0.2.57",
"advanced-analytics-ds-node2.example:192.0.2.57",
"a1eventhandler-node1.example:192.0.2.57",
"event-detector-node1.example:192.0.2.57",
"notification-processor-node1.example:192.0.2.57",
"mlflow-node2.example:192.0.2.57",
"llm-integration-service-node2.example:192.0.2.57",
"trinodb-node2.example:192.0.2.57",
"control-center-node2.example:192.0.2.57",
"signal-detector-node2.example:192.0.2.57",
"heal-computed-service-node2.example:192.0.2.57",
"incident-management-broker-node2.example:192.0.2.57",
"rabbitmq-dag-1:192.0.2.56",
"rabbitmq-dag-2:192.0.2.57",
"perf-server1:192.0.2.52",
"perf-server2:192.0.2.53",
"perf-server3:192.0.2.54",
"perf-server4:192.0.2.55",
"perf-server5:192.0.2.56",
"perf-server6:192.0.2.57" ]
}

resources {
cpu = 3500
memory = 3072
}
service {
name = "heal-data-aggregator-collated"
tags = ["heal-data-aggregator-collated"]
port = "backend_port"
check {
port = "backend_port"
type = "tcp"
interval = "60s"
timeout = "5s"
initial_status = "passing"
check_restart {
limit = 10
grace = "90s"
ignore_warnings = false
}
}
}

}
}
}
```
