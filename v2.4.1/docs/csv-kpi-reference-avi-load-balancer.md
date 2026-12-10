---
title: "Avi Load Balancer KPI reference"
description: "KPI names, identifiers, units and descriptions for Avi Load Balancer in the HEAL component inventory."
reading_time: 8
updated: "Dec 2, 2026"
updated_iso: "2026-12-02T09:44:58.014Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "be74b330-40a4-40a9-aff1-e92e387439a5"
---

Component key: `Avi Load Balancer`. Inventory type: LoadBalancer.

## HTTP Metrics {#http-metrics}

Category identifier: `HTTP_Metrics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| HTTP2 GET Requests | `avi_http2_metrics.sum_get_reqs` | Count | Total number of HTTP2 GET requests. |
| HTTP2 POST Requests | `avi_http2_metrics.sum_post_reqs` | Count | Total number of HTTP2 POST requests. |
| HTTP2 Other Requests | `avi_http2_metrics.sum_other_reqs` | Count | Total number of HTTP2 requests that are not GET or POST requests. |
| HTTP2 Response 1xx | `avi_http2_metrics.sum_resp_1xx` | Count | Total number of HTTP2 1xx responses. |
| HTTP2 Avg Response 1xx | `avi_http2_metrics.avg_resp_1xx` | Count | Rate of 1xx HTTP2 responses sent per second. |
| HTTP2 Response 2xx | `avi_http2_metrics.sum_resp_2xx` | Count | Total number of HTTP2 2xx responses. |
| HTTP2 Avg Response 2xx | `avi_http2_metrics.avg_resp_2xx` | Count | Rate of 2xx HTTP2 responses sent per second. |
| HTTP2 Response 3xx | `avi_http2_metrics.sum_resp_3xx` | Count | Total number of HTTP2 3xx responses. |
| HTTP2 Avg Response 3xx | `avi_http2_metrics.avg_resp_3xx` | Count | Rate of 3xx HTTP2 responses sent per second. |
| HTTP2 Response 4xx | `avi_http2_metrics.sum_resp_4xx` | Count | Total number of HTTP2 4xx error responses. |
| HTTP2 Avg Response 4xx | `avi_http2_metrics.avg_resp_4xx` | Count | Rate of HTTP2 4xx responses sent per second. |
| HTTP2 Avg Response 4xx Avi Errors | `avi_http2_metrics.avg_resp_4xx_avi_errors` | Count | Rate of HTTP2 4xx responses as errors sent by NSX Advanced Load Balancer. It does not include any error codes excluded in the analytics profile and pool server errors. |
| HTTP2 Response 5xx | `avi_http2_metrics.sum_resp_5xx` | Count | Total number of HTTP2 5xx error responses. |
| HTTP2 Avg Response 5xx | `avi_http2_metrics.avg_resp_5xx` | Count | Rate of 5xx HTTP2 responses sent per second. |
| HTTP2 Avg Response 5xx Avi Errors | `avi_http2_metrics.avg_resp_5xx_avi_errors` | Count | Rate of HTTP2 5xx responses as errors sent by NSX Advanced Load Balancer. It does not include any error codes excluded in the analytics profile and pool server errors. |
| HTTP2 Avg Error Responses | `avi_http2_metrics.avg_error_responses` | Count | Rate of HTTP2 error responses sent per second. It does not include errors excluded in analytics profile. |
| HTTP2 Pct Response Errors | `avi_http2_metrics.pct_response_errors` | Percentage | Percent of HTTP2 4xx and 5xx responses. It does not include errors excluded in analytics profile. |
| HTTP2 Avg Total Requests | `avi_http2_metrics.avg_total_requests` | Count | Average rate of client HTTP2 requests received by the virtual service per second. |
| HTTP2 Avg Complete Responses | `avi_http2_metrics.avg_complete_responses` | Count | Rate of HTTP2 responses sent per second. |

## Insight Metrics {#insight-metrics}

Category identifier: `Insight_Metrics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Source Insights Avg Bandwidth | `avi_source_insights.avg_bandwidth` | Bytes per Second | Rate of network throughput. |
| Source Insights Avg Client End-to-End Latency | `avi_source_insights.avg_client_end2end_latency` | Milliseconds | Client end to end latency for successful responses. |
| Source Insights Avg Complete Connections | `avi_source_insights.avg_complete_conns` | Count | Rate of connections per second. |
| Source Insights Avg Complete Responses | `avi_source_insights.avg_complete_responses` | Count | Rate of completed responses including response errors. |
| Source Insights Avg Dropped Connections | `avi_source_insights.avg_dropped_conns` | Count | Rate of dropped connections per second |
| Source Insights Avg Error Responses | `avi_source_insights.avg_error_responses` | Count | Rate of errored requests per second. |
| Source Insights Avg HTTP Timeout | `avi_source_insights.avg_http_timeout` | Milliseconds | Rate of HTTP timeouts per second. |
| Source Insights Avg Policy Drops | `avi_source_insights.avg_policy_drops` | Count | Rate of connections per second dropped by policies. |
| Source Insights Avg Total Requests | `avi_source_insights.avg_total_requests` | Count | Rate of HTTP requests per second. |
| Source Insights Max Open Connections | `avi_source_insights.max_open_conns` | Count | Maximum number of concurrent open connections. |

## Layer 4 Metrics {#layer-4-metrics}

Category identifier: `Layer_4_Metrics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Client Apdex C | `avi_l4_client.apdexc` | Count | Measures the network connection quality (errors and lossy connections) between clients and the virtual service. |
| Client Apdex RTT | `avi_l4_client.apdexrtt` | Milliseconds | Measures the network connection quality against the Round Trip Time between clients and the virtual service. |
| Avg Application DOS Attacks | `avi_l4_client.avg_application_dos_attacks` | Count | Number of application layer DoS attacks occurring. |
| Avg Bandwidth | `avi_l4_client.avg_bandwidth` | Bytes per Second | Average transmit and receive network bandwidth between client and virtual service. |
| Avg Complete Connections | `avi_l4_client.avg_complete_conns` | Count | Rate of total connections completed (closed) per second. |
| Avg Connections Dropped | `avi_l4_client.avg_connections_dropped` | Count | Rate of dropped connections per second. |
| Avg DOS Attacks | `avi_l4_client.avg_dos_attacks` | Count | Number of application plus network layer DoS attacks occurring. |
| Avg DOS Bandwidth | `avi_l4_client.avg_dos_bandwidth` | Bytes per Second | Average transmit and receive network bandwidth between client and virtual service related to DoS attack. |
| Avg Errored Connections | `avi_l4_client.avg_errored_connections` | Count | Rate of connections per second classified as errored. |
| Avg Client Latency | `avi_l4_client.avg_l4_client_latency` | Milliseconds | Average L4 connection duration which does not include client RTT. |
| Avg Lossy Connections | `avi_l4_client.avg_lossy_connections` | Count | Rate of connections per second classified as lossy. |
| Avg Network DOS Attacks | `avi_l4_client.avg_network_dos_attacks` | Count | Number of network layer DoS attacks occurring. |
| Avg New Established Connections | `avi_l4_client.avg_new_established_conns` | Count | New client connections per second. |
| Avg Policy Drops | `avi_l4_client.avg_policy_drops` | Count | Rate of connections dropped per second due to virtual service policies. This includes rate limits. |
| Avg Total RTT | `avi_l4_client.avg_total_rtt` | Milliseconds | Average network round trip time between client and virtual service. |
| Max Open Connections | `avi_l4_client.max_open_conns` | Count | Maximum number of concurrently open connections. |
| Pct Application DOS Attacks | `avi_l4_client.pct_application_dos_attacks` | Percentage | Percentage of HTTP application requests classified as a DoS attack. |
| Pct Connection Errors | `avi_l4_client.pct_connection_errors` | Percentage | Percentage of network connections to the virtual service classified as errored due to dropped or lossy. |
| Pct Connections DOS Attacks | `avi_l4_client.pct_connections_dos_attacks` | Percentage | Percentage of network connections classfied as a DoS attack. |
| Pct DOS Bandwidth | `avi_l4_client.pct_dos_bandwidth` | Percentage | Percentage of network bandwidth classified as part of a DoS attack. |
| Pct DOS Received Bytes | `avi_l4_client.pct_dos_rx_bytes` | Percentage | Percentage of bytes received that are classified as part of a DoS atack. |
| Pct Packets DOS Attacks | `avi_l4_client.pct_pkts_dos_attacks` | Percentage | Percentage of packets that are classified as part of a DoS attack. |
| Pct Policy Drops | `avi_l4_client.pct_policy_drops` | Percentage | Percentage of network connections dropped due to a virtual service network security policy. |
| Connection Errors | `avi_l4_client.sum_connection_errors` | Count | Total number of client network connections that were lossy or dropped. |
| Finished Connections | `avi_l4_client.sum_finished_conns` | Count | Total number of completed connections. |
| Lossy Connections | `avi_l4_client.sum_lossy_connections` | Count | Total connections that were classified as lossy due to high packet retransmissions. |
| Lossy Requests | `avi_l4_client.sum_lossy_req` | Count | Total HTTP requests that were classified as lossy due to high packet retransmissions. |

## Layer 7 Metrics {#layer-7-metrics}

Category identifier: `Layer_7_Metrics`.

| KPI | Identifier | Unit | Description |
| --- | --- | --- | --- |
| Client Apdex R | `avi_l7_client.apdexr` | Count | Measures the clients view of the quality (response time and errors) of server responses. |
| Avg Application Response Time | `avi_l7_client.avg_application_response_time` | Milliseconds | Average server/application response latency. |
| Avg Blocking Time | `avi_l7_client.avg_blocking_time` | Milliseconds | Average time client was blocked as reported by client. Client Insights must be set to Active. |
| Avg Browser Rendering Time | `avi_l7_client.avg_browser_rendering_time` | Milliseconds | Average time browser spend rendering a web page. Client Insights must be set to Active. |
| Avg Client Data Transfer Time | `avi_l7_client.avg_client_data_transfer_time` | Milliseconds | Average time required to transmit a file through layer 7 protocol (such as HTTP) from a virtual service to a client   excluding the Round Trip Time. |
| Avg Client RTT | `avi_l7_client.avg_client_rtt` | Milliseconds | Average Round Trip Time between client and virtual service. |
| Avg Client Transaction Latency | `avi_l7_client.avg_client_txn_latency` | Milliseconds | Client transaction time averaged across all HTTP requests. |
| Avg Complete Responses | `avi_l7_client.avg_complete_responses` | Count | Average rate of HTTP responses sent to clients per second. |
| Avg Connection Time | `avi_l7_client.avg_connection_time` | Milliseconds | Average client connection latency as reported by client. Client Insights must be set to Active to gather RUM data. |
| Avg DNS Lookup Time | `avi_l7_client.avg_dns_lookup_time` | Milliseconds | Average DNS name lookup time as reported by the client. Client Insights must be set to Active to gather RUM data. |
| Avg DOM Content Load Time | `avi_l7_client.avg_dom_content_load_time` | Milliseconds | Average Dom content load time as reported by clients. Client Insights must be set to Active to gather RUM data. |
| Avg Error Responses | `avi_l7_client.avg_error_responses` | Count | Rate of HTTP error responses per second sent to clients. It does not include error codes that have been excluded in analytics profile. |
| Avg Frustrated Responses | `avi_l7_client.avg_frustrated_responses` | Count | Number of client HTTP requests that are completed but classified in the Frustrated latency bucket. |
| Avg HTTP Headers Bytes | `avi_l7_client.avg_http_headers_bytes` | Bytes | Average size of HTTP headers per request. |
| Avg HTTP Headers Count | `avi_l7_client.avg_http_headers_count` | Count | Average number of HTTP headers per request. |
| Avg HTTP Parameters Count | `avi_l7_client.avg_http_params_count` | Count | Average number of HTTP request parameters per request. |
| Avg Page Download Time | `avi_l7_client.avg_page_download_time` | Milliseconds | Page download time as reported by clients. Requires Client Insights set to Active. |
| Avg Page Load Time | `avi_l7_client.avg_page_load_time` | Milliseconds | Page load time as reported by clients. Requires Client Insights set to Active. |
| Avg Parameters per Request | `avi_l7_client.avg_params_per_req` | Count | Average number of HTTP request parameters per request   taking into account only requests with parameters. |
| Avg POST Bytes | `avi_l7_client.avg_post_bytes` | Bytes | Average size of HTTP POST request. |
| Avg Redirection Time | `avi_l7_client.avg_redirection_time` | Milliseconds | Latency incurred by following redirects as reported by clients. Client Insights must be set to Active. |
| Avg Response 1xx | `avi_l7_client.avg_resp_1xx` | Count | Rate of HTTP 1xx responses sent to clients. |
| Avg Response 2xx | `avi_l7_client.avg_resp_2xx` | Count | Rate of HTTP 2xx responses sent to clients. |
| Avg Response 3xx | `avi_l7_client.avg_resp_3xx` | Count | Rate of HTTP 3xx responses sent to clients. |
| Avg Response 4xx | `avi_l7_client.avg_resp_4xx` | Count | Rate of HTTP 4xx responses sent to clients. |
| Avg Response 4xx Avi Errors | `avi_l7_client.avg_resp_4xx_avi_errors` | Count | Rate of HTTP 4xx responses sent to clients from the Controller  such as through custom security policies. This does not include errors excluded through the analytics profile or server generated 4xx errors. |
| Avg Response 5xx | `avi_l7_client.avg_resp_5xx` | Count | Rate of HTTP 5xx responses sent to clients. |
| Avg Response 5xx Avi Errors | `avi_l7_client.avg_resp_5xx_avi_errors` | Count | Rate of HTTP 5xx responses sent to clients from the Controller such as through custom security policies. This does not include errors excluded through the analytics profile or server generated 5xx errors. |
| Avg RUM Client Data Transfer Time | `avi_l7_client.avg_rum_client_data_transfer_time` | Milliseconds | Total client data transfer time as reported by clients. Client Insights must be set to Active to gather RUM data. |
| Avg Satisfactory Responses | `avi_l7_client.avg_satisfactory_responses` | Count | Number of client HTTP requests that are completed and classified in the Satisfied latency bucket. |
| Avg Server RTT | `avi_l7_client.avg_server_rtt` | Milliseconds | Average Round Trip Time between the SE and server. |
| Avg Service Time | `avi_l7_client.avg_service_time` | Milliseconds | Average latency from the virtual services receipt of a request to start of the response. Client Insights must be set to Active to gather RUM data. |
| Avg SSL Connections | `avi_l7_client.avg_ssl_connections` | Count | New SSL transactions per second (TPS) including SSL session reuse and failed handshake negotiations. |
| Avg SSL Errors | `avi_l7_client.avg_ssl_errors` | Count | SSL connection errors per second due to clients   protocol errors   network errors and handshake timeouts. |
| Avg SSL Failed Connections | `avi_l7_client.avg_ssl_failed_connections` | Count | SSL connection errors per second due to protocol network or timeout issues. |
| Avg SSL Handshakes New | `avi_l7_client.avg_ssl_handshakes_new` | Count | New SSL transactions per second (TPS)  excluding session reuse and errored connection attempts. |
| Avg SSL Handshakes Non-PFS | `avi_l7_client.avg_ssl_handshakes_non_pfs` | Count | New SSL handshakes/transactions per second (TPS) without Perfect Forward Secrecy. |
| Avg SSL Handshakes PFS | `avi_l7_client.avg_ssl_handshakes_pfs` | Count | New SSL handshakes / transactions per second (TPS) that used Perfect Forward Secrecy. |
| Avg SSL Handshakes Reused | `avi_l7_client.avg_ssl_handshakes_reused` | Count | Successfully resumed SSL sessions per second. |
| Avg Tolerated Responses | `avi_l7_client.avg_tolerated_responses` | Count | Number of HTTP requests which had response latency classified as Tolerated per the virtual service analytics profile. |
| Avg Total Requests | `avi_l7_client.avg_total_requests` | Count | Client HTTP requests per second received by the virtual service. |
| Avg URI Length | `avi_l7_client.avg_uri_length` | Bytes | Average length of HTTP URI per request. |
| Avg WAF Disabled | `avi_l7_client.avg_waf_disabled` | Count | Average number of transactions per second bypassing WAF. |
| Avg WAF Attacks | `avi_l7_client.avg_waf_attacks` | Count | Average number of WAF attacks. |
| Avg Waiting Time | `avi_l7_client.avg_waiting_time` | Milliseconds | Average waiting time reported by the client. Client Insights must be set to Active. |
| Max SSL Open Sessions | `avi_l7_client.max_ssl_open_sessions` | Count | Maximum number of concurrently open SSL sessions. |
| Pct Cache Hits | `avi_l7_client.pct_cache_hits` | Percentage | Percent of HTTP requests served from cache. |
| Pct Cacheable Hits | `avi_l7_client.pct_cacheable_hits` | Percentage | Percent of HTTP requests that were eligible to be served from cache. |
| Pct GET Requests | `avi_l7_client.pct_get_reqs` | Percentage | Number of HTTP GET requests as a percentage of total requests received. |
| Pct POST Requests | `avi_l7_client.pct_post_reqs` | Percentage | Number of HTTP POST requests as a percentage of total requests received. |
| Pct Response Errors | `avi_l7_client.pct_response_errors` | Percentage | Percent of 4xx and 5xx HTTP responses. |
| Pct SSL Failed Connections | `avi_l7_client.pct_ssl_failed_connections` | Percentage | Percent of SSL connection failures due to protocol   network  or timeout errors. |
| Pct WAF Disabled | `avi_l7_client.pct_waf_disabled` | Percentage | Transactions bypassing WAF as the percentage of total requests received. |
| RUM Apdex R | `avi_l7_client.rum_apdexr` | Count | Quality (combination of performance and errors) of HTTP responses to clients based on RUM data. Client Insights must be set to Active for RUM data. |
| Errors | `avi_l7_client.sum_errors` | Count | Total number of HTTP 400 and 500 errors sent to a client. |
| GET Requests | `avi_l7_client.sum_get_reqs` | Count | Total number of HTTP GET requests. |
| HTTP Headers Bytes | `avi_l7_client.sum_http_headers_bytes` | Bytes | Total size of HTTP request headers in a given metrics interval. |
| HTTP Headers Count | `avi_l7_client.sum_http_headers_count` | Count | Total number of HTTP headers across all requests in a given metrics interval. |
| HTTP Params Count | `avi_l7_client.sum_http_params_count` | Count | Total number of HTTP request parameters. |
| Number RUM Samples | `avi_l7_client.sum_num_rum_samples` | Count | Total number of samples used for RUM metrics to gather RUM data. |
| Other Requests | `avi_l7_client.sum_other_reqs` | Count | Total number of HTTP requests that are not GET or POST requests. |
| POST Bytes | `avi_l7_client.sum_post_bytes` | Bytes | Total size of HTTP POST requests. |
| POST Requests | `avi_l7_client.sum_post_reqs` | Count | Total number of HTTP POST requests. |
| Requests with Params | `avi_l7_client.sum_reqs_with_params` | Count | Total number of HTTP requests containing at least one parameter. |
| Total Responses | `avi_l7_client.sum_total_responses` | Count | Total number of HTTP responses sent to clients. |
| URI Length | `avi_l7_client.sum_uri_length` | Bytes | Total length of HTTP request URIs. |
| WAF Disabled | `avi_l7_client.sum_waf_disabled` | Count | Total number of requests bypassing WAF in a given metrics interval. |
