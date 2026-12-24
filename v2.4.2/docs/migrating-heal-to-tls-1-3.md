---
title: "Migrating HEAL to TLS 1.3"
description: "Mandatory step: move HEAL's services to TLS 1.3 only."
reading_time: 8
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T10:48:02.158Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "ef519202-1d9d-4564-9c99-dde4187d98cc"
---

Moving HEAL to TLS 1.3 is a mandatory step of the upgrade to HEAL v2.4.2. Run the migration after you complete [Post Installation](upg241-post-installation.md).

The TLS 1.3 migration scripts move HEAL's services from TLS 1.2 to TLS 1.3 only. They work in three phases, with a read-only check before the migration and after each phase. They back up every file they change, and each run can be rolled back.

## <span id="what-changes"></span>What the migration changes {#what-the-migration-changes}

| Service | What changes | Restart |
| --- | --- | --- |
| Percona | Phase 2: replication between the nodes uses TLS, and the replication user must then use TLS. Phase 4: TLS 1.3 only. | Not needed (live change) |
| OpenSearch | Phase 3: TLS 1.3 is allowed alongside TLS 1.2. Phase 4: TLS 1.3 only. | One node at a time |
| Redis | Phase 4: TLS 1.3 only on every TLS port. | Not needed (live change) |
| RabbitMQ | Phase 4: TLS 1.3 only, in a rebuilt RabbitMQ image. | Yes |
| Keycloak | Phase 4: HTTPS accepts TLS 1.3 only. | Yes |
| Grafana | Phase 4: the minimum TLS version is 1.3. | Yes |
| Trino | Phase 2: an HTTPS port is added. Phase 4: TLS 1.3 only. | Yes |
| Jaeger query | Phase 2: the query ports use TLS, in a rebuilt Jaeger image. Phase 4: TLS 1.3 only. | Yes |
| HAProxy | Phase 3: TLS 1.2 is the minimum and TLS 1.3 ciphers are added. Phase 4: TLS 1.3 only. HAProxy is changed last. | Yes |

The scripts do not change Nginx or OpenSearch Dashboards.

## Before you begin {#before-you-begin}

-   Complete [Post Installation](upg241-post-installation.md) first. Its step 10 replaces the Grafana template `grafana.ini.tpl`, and phase 4 of the migration changes the same file. If you replace the template after the migration, run `bash migrate.sh --phase 4 --service grafana --force` again, restart Grafana, and run `validate.sh` for phase 4.
-   Choose one node of the HEAL cluster to run the scripts on. It needs `nomad`, `consul`, `jq`, `openssl` 1.1.1 or later, `curl` and `tar`. Run the scripts in an interactive terminal, because `migrate.sh` can ask you to confirm a step.
-   Every Java application that connects to these services, the HEAL modules included, must support TLS 1.3 before phase 4:
    -   JDK 11 must be 11.0.10 or later. JDK 17 and JDK 21 support TLS 1.3.
    -   MySQL Connector/J must be 8.0.19 or later. Connector/J 5.1 cannot use TLS 1.3.
    -   No setting may pin TLS 1.2, such as `SSLContext.getInstance("TLSv1.2")`, `-Djdk.tls.client.protocols=TLSv1.2`, `-Dhttps.protocols=TLSv1.2` or the JDBC option `enabledTLSProtocols=TLSv1.2`.The precheck lists the Percona and RabbitMQ clients that still use TLS 1.2, and old Connector/J drivers.

-   If the HEAL installation directory is not on shared storage (NFS), the scripts copy changed files to the other nodes over SSH. The user in `SSH_USER` then needs key-based SSH from this node to every other node. For a node without it, the run pauses and prints the steps to copy and apply the files by hand. Type `done` when the files are on the node, and the run continues.
-   Plan the restarts. A restart interrupts data collection, so the scripts restart nothing unless you ask them to.

## Set up the scripts {#set-up-the-scripts}

1.  Copy the TLS 1.3 migration package that HEAL provides to the node, and extract it:
    
    ```bash
    tar -xzf tls13-migration-scripts.tar.gz
    cd scripts
    ```
    
2.  Open `services.conf` and check the settings against your installation. Paths are relative to the HEAL installation directory, which the scripts read from the Consul key `service/upgrade/installationpath`. Check in particular:
    -   `OPENSEARCH_CONFIG_DIR` and `OPENSEARCH_CONFIG_PATTERN`: where the OpenSearch template of each node is.
    -   `RABBITMQ_TLS_PORTS`, `JAEGER_TLS_PORTS`, `TRINO_HTTP_PORT`, `TRINO_PEM`, `REDIS_CA` and `SSH_USER`.At every run, the scripts read the other ports from the configuration of each service, and the passwords from Consul.

## <span id="check-readiness"></span>Check that the cluster is ready {#check-that-the-cluster-is-ready}

Run the precheck. It changes nothing. It tests every TLS port for TLS 1.2 and TLS 1.3, reads the current TLS settings, lists the clients that still use TLS 1.2 or no TLS, finds old Connector/J drivers and checks the health of each service.

```bash
bash precheck.sh
```

Fix every FAIL before you continue. The script exits with 0 when there is none.

## Run the migration {#run-the-migration}

Run the phases in order. For each command:

1.  Preview it with `--dry-run`. A dry run shows the change to every file and changes nothing. For example:
    
    ```bash
    bash migrate.sh --phase 2 --service percona --dry-run
    ```
    
2.  Run it without `--dry-run`.
3.  Restart the jobs on the checklist that the run prints. See [Restart the services](migrating-heal-to-tls-1-3.md#restart-the-services).
4.  Run `validate.sh` for the phase.

Each service has a primary and a secondary job, and only one of them runs at a time. The scripts change both. The job that is not running is reported as a WARN (standby), and its live checks are skipped.

### <span id="phase-2"></span>Phase 2: add TLS where it is missing {#phase-2-add-tls-where-it-is-missing}

```bash
bash migrate.sh --phase 2 --service percona
bash migrate.sh --phase 2 --service trino
bash migrate.sh --phase 2 --service jaeger
bash validate.sh --phase 2
```

-   Percona: replication between the nodes moves to TLS. When every node replicates over TLS, the replication user is required to use TLS.
-   Trino: an HTTPS port (`TRINO_TLS_PORT`) is added to its configuration and job file. The HTTP port stays available. `TRINO_PEM` is the certificate file (certificate chain and key) inside the Trino container, and its folder must already be a volume in the Trino job.
-   Jaeger query: the Jaeger configuration is inside its image, so the run prints the settings to add and saves them as `manual-jaeger.md` in the folder of the run. Build an image with them, set `JAEGER_IMAGE` in `services.conf`, and run the command again to deploy it. The query port (16686 by default) changes from HTTP to HTTPS, so make these changes at the same time:
    -   In Grafana, change the address of the Jaeger data source to `https://`, and either skip TLS verification or add the CA certificate.
    -   In `haproxy.cfg`, add `ssl verify none`, or `ssl ca-file` with the CA certificate, to the server line of the Jaeger backend.
    -   If the Jaeger job has a Nomad check on the query port, set `protocol = "https"` and `tls_skip_verify = true`.

### <span id="phase-3"></span>Phase 3: allow TLS 1.3 alongside TLS 1.2 {#phase-3-allow-tls-1-3-alongside-tls-1-2}

```bash
bash migrate.sh --phase 3
bash validate.sh --phase 3
bash precheck.sh --force
```

The last command checks every service again. `--force` is needed because the precheck skips services that passed it in the last 24 hours. Continue to phase 4 only when no client uses TLS 1.2 any more. Clients without TLS are listed for information: removing TLS 1.2 does not affect them.

### <span id="phase-4"></span>Phase 4: TLS 1.3 only {#phase-4-tls-1-3-only}

Change the backends first and HAProxy last:

```bash
bash migrate.sh --phase 4 --service percona,redis
bash migrate.sh --phase 4 --service opensearch
bash migrate.sh --phase 4 --service keycloak,grafana,trino
bash migrate.sh --phase 4 --service rabbitmq,jaeger
bash migrate.sh --phase 4 --service haproxy
bash validate.sh --phase 4
```

-   Percona and Redis change live and need no restart. Before it changes Percona, the run lists the clients that still use TLS 1.2 and asks whether to continue. To make Percona also refuse connections without TLS, set `PERCONA_REQUIRE_SECURE_TRANSPORT=1` in `services.conf` before this step. Clients that use no TLS then stop working, so the precheck reports them as a WARN.
-   OpenSearch: the run changes the files only. Its checklist gives the restart, one node at a time.
-   RabbitMQ and Jaeger query: the run prints the settings for their images, and saves them as `manual-rabbitmq.md` and `manual-jaeger.md` in the folder of the run. Rebuild the images, set `RABBITMQ_IMAGE` and `JAEGER_IMAGE` in `services.conf`, and run the command again.
-   HAProxy: the run tests the new configuration with `haproxy -c` in the running container before it adds HAProxy to the checklist. Connections from HAProxy to the backends keep TLS 1.2 as the minimum. When every backend accepts TLS 1.3 only, set `HAPROXY_BACKENDS_TLS13=1` in `services.conf` and run HAProxy again. `--force` is needed, because HAProxy is already done for phase 4:
    
    ```bash
    bash migrate.sh --phase 4 --service haproxy --force
    ```
    

After phase 4, `validate.sh` checks that every TLS port refuses TLS 1.2 and accepts TLS 1.3. Also check that the logs of the HEAL modules show no `SSLHandshakeException`, `protocol_version` or `handshake_failure` errors.

## Restart the services {#restart-the-services}

At the end of each run, `migrate.sh` prints a restart checklist in rollout order, and saves it as `RESTART-STEPS.txt` in the folder of the run. Restart the jobs on it when it suits data collection. For OpenSearch, the checklist takes one node at a time, with the commands that wait for the cluster to be green again. HAProxy comes last.

Then run `validate.sh` for the phase. It first checks that every job on the checklist was restarted. For a job that was not, it reports a FAIL with the restart command and skips the TLS checks of that service, because they would test the old configuration.

To restart the jobs during the run instead, add `--restart` to the `migrate.sh` command.

## <span id="check-progress"></span>Check progress and resume {#check-progress-and-resume}

```bash
bash status.sh
```

It shows the latest precheck, migrate and validate result of each service in each phase, the jobs that still wait for a restart, and the last runs. It reads only files on the node.

Each script records a checkpoint when a service finishes. After a failure, an abort or Ctrl+C, run the same command again: it skips the services that are done and continues with the rest. To redo a service, add `--force`. Precheck and validate results expire after 24 hours (`CHECKPOINT_TTL_HOURS`), because they describe the live state. Migrate results do not expire.

The scripts keep everything in `/var/tmp/tls13-migration` (`STATE_ROOT`) on the node: a folder for each run, with its report, the changes, the backups and the restart steps, and `originals/`, which keeps the first copy of every file that the migration changed.

## <span id="roll-back"></span>Roll back a run {#roll-back-a-run}

```bash
bash migrate.sh --rollback migrate-<timestamp>
```

Use the run name that `status.sh` shows. The rollback restores every file that the run changed and copies them to the other nodes. Each node keeps its own `server_id` in `my.cnf`. The rollback prints the live Percona and Redis settings to change back by hand. Jobs that were not restarted with the migrated configuration need nothing. The others go on a new restart checklist, or restart at once with `--restart`.

To roll back several runs, roll back the newest first. To return to the state before the migration, use the files in `originals/`.
