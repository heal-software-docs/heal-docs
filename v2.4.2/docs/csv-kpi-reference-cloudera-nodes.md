---
title: "Cloudera Nodes KPI reference"
description: "KPI names, identifiers, units and descriptions for Cloudera Nodes in the HEAL component inventory."
reading_time: 3
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:57.903Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "224d3744-ad48-4d78-a21c-bb50ee93b81f"
---

Component key: `Cloudera Nodes`. Inventory type: Host.

## CPU {#cpu}

Category identifier: `Cloudera_CPU`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| CPU Util | `CN_cpu_percent` | Percentage | CPU Utilization |
| CPU User Rate | `CN_cpu_user_rate` | Percentage | CPU User Time Rate |
| CPU System Rate | `CN_cpu_system_rate` | Percentage | CPU System Time Rate |
| CPU IO Wait | `CN_cpu_iowait_rate` | Percentage | CPU I/O Wait Time Rate |
| Idle Util | `CN_cpu_idle_rate` | Percentage | CPU Idle Time Rate |
| Logical CPU Cores | `CN_cores` | Count | CPU Cores |
| Load Average (1m) | `CN_load_1` | Count | Load Average (1m)) |
| IRQ CPU Time | `CN_cpu_irq_rate` | Percentage | CPU IRQ Time Rate |

## Disk {#disk}

Category identifier: `Cloudera_Disk`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Disk Writes Across Disks | `CN_write_ios_rate_across_disks` | Seconds | Write IOPS across all disks |
| Total Disk Await Write Time Across Disks | `CN_total_await_write_time_across_disks` | Milliseconds | Total write wait time across all disks |
| Disk Average Queue Length Across Disks | `CN_average_queue_length_across_disks` | Seconds | Average disk queue length across all disks. |
| Disk Bytes Written Across Disks | `CN_write_bytes_rate_across_disks` | BytesPerSecond | Write throughput across all disks. |
| Disk Bytes Read Across Disks | `CN_read_bytes_rate_across_disks` | BytesPerSecond | Read throughput across all disks. |
| Disk Await Write Time Across Disks | `CN_await_write_time_across_disks` | Milliseconds | Write wait time across all disks |
| Total Disk Await Time Across Disks | `CN_total_await_time_across_disks` | Milliseconds | Total wait time across all disks |
| Disk Await Read Time Across Disks | `CN_await_read_time_across_disks` | Milliseconds | Read wait time across all disks. |
| Total Disk Bytes Read Across Disks | `CN_total_read_bytes_rate_across_disks` | BytesPerSecond | Total read throughput across all disks |
| Total Disk Bytes Written Across Disks | `CN_total_write_bytes_rate_across_disks` | BytesPerSecond | Total write throughput across all disks |
| Total Disk Average Queue Length Across Disks | `CN_total_average_queue_length_across_disks` | Count | Total average queue length across all disks |
| Total Disk Writes Across Disks | `CN_total_write_ios_rate_across_disks` | Seconds | Total write IOPS across all disks |
| Disk Await Time Across Disks | `CN_await_time_across_disks` | Milliseconds | Overall wait time across all disks. |
| Disk IO Utilization Across Disks | `CN_utilization_across_disks` | Percentage | Disk utilization across all disks |
| Disk Average Request Size Across Disks | `CN_average_request_size_across_disks` | Count | Average request size across all disks. |
| Disk Reads Across Disks | `CN_read_ios_rate_across_disks` | Seconds | Read IOPS across all disks. |
| Total Disk Reads Across Disks | `CN_total_read_ios_rate_across_disks` | Seconds | Total read IOPS across all disks. |
| Total Disk Average Request Size Across Disks | `CN_total_average_request_size_across_disks` | Count | Total average request size across all disks |

## Memory {#memory}

Category identifier: `Cloudera_Memory`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Physical Memory Total | `CN_physical_memory_total` | Byte | Total amount of physical memory (RAM) available on the host. |
| Swap Out Rate | `CN_swap_out_rate` | Seconds | Rate at which pages are written from memory to swap. |
| Swap Used | `CN_swap_used` | Byte | Total swap space currently used. |
| Swap Free | `CN_swap_free` | Byte | Swap space currently available. |
| Swap Total | `CN_swap_total` | Byte | Total configured swap space. |
| Physical Memory Dirty Ratio | `CN_physical_memory_dirty_ratio` | Percentage | Ratio of dirty memory pages to total physical memory. |
| Physical Memory Buffers | `CN_physical_memory_buffers` | Byte | Physical memory used for kernel buffers. |
| Physical Memory Dirty | `CN_physical_memory_dirty` | Byte | Amount of memory marked dirty and pending writeback. |
| Physical Memory Writeback | `CN_physical_memory_writeback` | Byte | Amount of memory actively being written back to disk. |
| Physical Memory Commit Limit | `CN_physical_memory_commit_limit` | Byte | Maximum memory that can be committed based on RAM and swap limits. |
| Physical Memory Free | `CN_physical_memory_memfree` | Byte | Amount of completely unused physical memory. |
| Physical Memory Caches | `CN_physical_memory_cached` | Byte | Physical memory used for filesystem/page cache. |

## Network {#network}

Category identifier: `Cloudera_Network`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Packets Transmitted Across Network Interfaces | `CN_packets_transmit_rate_across_network_interfaces` | Seconds | Rate of packets transmitted across network interfaces. |
| Packets Received Across Network Interfaces | `CN_packets_receive_rate_across_network_interfaces` | Seconds | Rate of packets received across network interfaces |
| LAST\_ACK TCP Connection Count | `CN_tcp_connection_count_last_ack` | Count | Number of TCP connections in LAST\_ACK state |
| CLOSE TCP Connection Count | `CN_tcp_connection_count_close` | Count | Number of TCP connections in CLOSE state. |
| LISTEN TCP Connection Count | `CN_tcp_connection_count_listen` | Count | Number of TCP connections in LISTEN state. |
| Total Packet Collisions Across Network Interfaces | `CN_total_colls_transmit_rate_across_network_interfaces` | Seconds | Total collision rate while transmitting across all network interfaces |
| TIME\_WAIT TCP Connection Count | `CN_tcp_connection_count_time_wait` | Count | Number of TCP connections in TIME\_WAIT state. |
| SYN\_SENT TCP Connection Count | `CN_tcp_connection_count_syn_sent` | Count | Number of TCP connections in SYN\_SENT state |
| Total Disk Await Read Time Across Disks | `CN_total_await_read_time_across_disks` | Milliseconds | Total read await time across disks. |
| Packet Collisions Across Network Interfaces | `CN_colls_transmit_rate_across_network_interfaces` | Seconds | Collision rate while transmitting across network interfaces. |
| Bytes Received Across Network Interfaces | `CN_bytes_receive_rate_across_network_interfaces` | BytesPerSecond | Rate of bytes received across network interfaces |
| CLOSING TCP Connection Count | `CN_tcp_connection_count_closing` | Count | Number of TCP connections in CLOSING state. |
| Dropped Packets Receive Across Network Interfaces | `CN_drop_receive_rate_across_network_interfaces` | Seconds | Rate of dropped received packets across network interfaces. |
| Total Packets Transmitted Across Network Interfaces | `CN_total_packets_transmit_rate_across_network_interfaces` | Seconds | Total rate of transmitted packets across all network interfaces |
| Total Transmit Errors Across Network Interfaces | `CN_total_errs_transmit_rate_across_network_interfaces` | Seconds | Total transmit error rate across all network interfaces. |
| Total Dropped Packets Receive Across Network Interfaces | `CN_total_drop_receive_rate_across_network_interfaces` | Seconds | Total rate of dropped received packets across all network interfaces |
| Total Bytes Received Across Network Interfaces | `CN_total_bytes_receive_rate_across_network_interfaces` | BytesPerSecond | Total rate of received bytes across all network interfaces. |
| Total Packet Frame Errors Across Network Interfaces | `CN_total_frame_receive_rate_across_network_interfaces` | Seconds | Total frame receive error rate across all network interfaces. |
| Total Dropped Packets Transmit Across Network Interfaces | `CN_total_drop_transmit_rate_across_network_interfaces` | Seconds | Total rate of dropped transmitted packets across all network interfaces. |
| Total Bytes Transmitted Across Network Interfaces | `CN_total_bytes_transmit_rate_across_network_interfaces` | BytesPerSecond | Total rate of transmitted bytes across all network interfaces. |
| Total Packets Received Across Network Interfaces | `CN_total_packets_receive_rate_across_network_interfaces` | Seconds | Total rate of received packets across all network interfaces. |
| Bytes Transmitted Across Network Interfaces | `CN_bytes_transmit_rate_across_network_interfaces` | BytesPerSecond | Rate of bytes transmitted across network interfaces. |
| FIN\_WAIT1 TCP Connection Count | `CN_tcp_connection_count_fin_wait1` | Count | Number of TCP connections in FIN\_WAIT1 state. |
| FIN\_WAIT2 TCP Connection Count | `CN_tcp_connection_count_fin_wait2` | Count | Number of TCP connections in FIN\_WAIT2 state. |
| SYN\_RECV TCP Connection Count | `CN_tcp_connection_count_syn_recv` | Count | Number of TCP connections in SYN\_RECV state. |
| Receive Errors Across Network Interfaces | `CN_errs_receive_rate_across_network_interfaces` | Seconds | Receive error rate across network interfaces |
| ESTABLISHED TCP Connection Count | `CN_tcp_connection_count_established` | Count | Number of TCP connections in ESTABLISHED state. |
| Total Receive Errors Across Network Interfaces | `CN_total_errs_receive_rate_across_network_interfaces` | Seconds | Total receive error rate across all network interfaces. |
| Packet Frame Errors Across Network Interfaces | `CN_frame_receive_rate_across_network_interfaces` | Seconds | Frame receive error rate across network interfaces. |
| Transmit Errors Across Network Interfaces | `CN_errs_transmit_rate_across_network_interfaces` | Seconds | Transmit error rate across network interfaces. |
| CLOSE\_WAIT TCP Connection Count | `CN_tcp_connection_count_close_wait` | Count | Number of TCP connections in CLOSE\_WAIT state. |
| Dropped Packets Transmit Across Network Interfaces | `CN_drop_transmit_rate_across_network_interfaces` | Seconds | Rate of dropped transmitted packets across network interfaces. |
