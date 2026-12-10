---
title: "Review AIOps Deployment Requirements"
description: "What to have in place before installing HEAL AIOps capabilities like Early Warning and Gen AI."
reading_time: 6
updated: "Oct 12, 2026"
updated_iso: "2026-10-12T08:10:40.149Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "bbfe8372-7db4-45bf-ae00-13ef67ebc569"
---

> **Note:** To upgrade an existing HEAL v2.3.4 environment to v2.4.1, follow [Upgrading to HEAL v2.4.1](upgrading-to-heal-v2-4-1-guide/index.md) instead of this installation guide.

## Introduction {#introduction}

This AIOps Installation Guide provides step-by-step instructions for installing HEAL’s AIOps capabilities, including Early Warning alerting, AI-driven event-graph-generator, capacity-planning and Gen AI. After installation, HEAL can detect anomalies proactively, shorten RCA time, and improve capacity planning.

## Prerequisites {#prerequisites}

Before installing HEAL AIOps, ensure that the core HEAL platform is already installed and running in your environment.

> **Note:**
> 
> For platform setup, refer to the HEAL Install Config Guide.

After the base installation is complete, verify that your infrastructure, software, and services meet the following prerequisites to enable AIOps features.

### 1\. Hardware and Sizing Requirements: {#1-hardware-and-sizing-requirements}

#### a. HEAL sizing: {#a-heal-sizing}

| Environment | Cores | RAM | Disk |
| --- | --- | --- | --- |
| HEAL 1 | 16 | 32 | 300GB |
| HEAL 2 | 16 | 32 | 300GB |
| HEAL 3 | 16 | 64 | 1 TB |

#### b. GPU Server Sizing {#b-gpu-server-sizing}

Below is the GPU Server sizing:

| Component | Specification |
| --- | --- |
| Processor | 2 x Intel Xeon Gold 6448Y 2.1 GHz (128 Threads)<br>**Minimum:** 16 cores<br>**Recommended:** 32 cores |
| Memory (RAM) | 1 TB DDR5 4800 MT/s<br>**Minimum:** 64 GB<br>**Recommended:** 128GB |
| GPU | 4 x NVIDIA L40S PCIe (192 GB GPU Memory)<br>**Preferred:** NVIDIA A100 (80 GB) or NVIDIA H100 (80 GB) or L40S (2 GB’s) |
| System Drive | 1 x 960GB NVMe U2 Gen4<br>**Minimum:** 1 TB<br>**Recommended:** 2 TB |
| Data Drive | 2 x 3.84TB NVMe U.2 Gen4 |
| Network Bandwidth | 1000Mbps Internet Bandwidth with unlimited ingress &amp; egress |

> **Note:**
> 
> The above sizing is for a maximum of 20-30 concurrent users. If the users exceed more than 30, then another GPU server should be added respectively.
> 
> If **L40S** GPUs are unavailable, then **2x H100 80GB** GPUs with **80GB VRAM** would be required.

### 2\. Software Requirements {#2-software-requirements}

i.   **Operating System**: Latest Ubuntu 22.04 LTS or RHEL 9.x.

ii.   **CUDA Toolkit**: CUDA (version 12.x and latest compatible version with Ubuntu LTS).

CUDA is optional but recommended for smooth operations.

iii.   **Container Runtime**: Docker (preferred) or Podman.

iv.   **MinIO**: version 1.0.0.

v.   **ML Flow**: version 1.0.2.

![Network configuration: Data Processing Backend → Port 3000 → Gen AI Assistant Backend → Port 8000 → End Users (User Interface)](https://docs.healsoftware.ai/v2.4.1/assets/media/id_aiops_network.png)

### 3\. Network Configuration {#3-network-configuration}

Ensure the following ports are open and reachable from the target systems:

**Ports to be Opened:**

-   **Port 3000**: AIOps &lt;-&gt; Gen AI data exchange
-   **Port 8000**: Gen AI UI and assistance access
-   **Port 5080**: Swagger UI
-   **Port 9002**: MLflow
-   **Port 9000**: MinIO
-   **Port 8005**: Event Graph Generator

Check if the ports are reachable through the target machine.

-   Ubuntu &amp; RHEL

```bash
telnet <GenAI server IP> 3000
telnet <GenAI server IP> 8000
```

### 4\. System Validation checklist {#4-system-validation-checklist}

Execute these checks to confirm environment readiness:

a. **Validate memory and CPU**

i. Memory

```bash
free -h or (cat /proc/meminfo)
```

ii. CPU

```bash
Lscpu or (cat /proc/cpuinfo)
```

> **Note:**
> 
> Verify adequate CPU resources (recommend at least 4 cores).

b. **Verify the GPU presence and CUDA.**

i. GPU

```bash
lspci | grep -i vga
```

ii. CUDA

```bash
nvcc --version
```

> **Note:**
> 
> If CUDA is not installed, this command will not be found.
> 
> Verify that CUDA is installed and the version is compatible with your requirements.

c. **Check the Operating System Version.**

```bash
cat /etc/os-release
uname -a
```

d. **Check Available Disk Space.**

```bash
df -h
```

e. **Check Network Connectivity.**

```bash
ping -c 4 google.com
ip a
```

### 5\. Container Runtime Validation {#5-container-runtime-validation}

a. **Check docker/podman version):**

-   **Docker (Ubuntu &amp; RHEL):**

```bash
docker --version
```

-   **Podman (Ubuntu &amp; RHEL):**

```bash
podman --version
```

> **Note:**
> 
> Confirm Docker or Podman is installed and running.

b. **Confirm Docker group access**

```bash
id $(whoami) | grep docker
```

If the user is not part of the docker group add the user to docker group:

```bash
sudo usermod -aG docker $USER
```

> **Note:**
> 
> Ensure the user has proper Docker access and group membership.

c. **Check if the Docker storage is available.**

```bash
docker info | grep 'Docker Root Dir'
df -h $(docker info --format '{{.DockerRootDir}}')
```

> **Note:**
> 
> Confirm sufficient space is available for Docker images (recommend at least 60GB free).

### 6\. Additional Checks {#6-additional-checks}

a. **Installed packages:**

-   Ubuntu

```bash
apt list --installed | grep <package-name>
```

-   RHEL

```bash
rpm -qa | grep <package-name>
```

b. **Running processes**

```bash
ps aux | grep <process-name>
```

c. **Uptime**

```bash
uptime
```

d. **Check System Logs**

```bash
sudo journalctl -p err..emerg
```

## Installation of AIOps {#installation-of-aiops}

> **Info:**
> 
> The following AIOps modules are already included and installed with the core HEAL platform:
> 
> -   Anomaly Detection
> -   Early Warning
> -   RCA
> -   Event Correlation
> -   Capacity Forecasting
> 
> You do not need to install these modules separately.

### Install Additional AIOps Modules {#install-additional-aiops-modules}

To complete the AIOps installation, deploy the following remaining modules:

-   Gen AI Assistant
-   Nginx (for load balancing)

Follow the steps in the sections below to deploy each of these components.

### 1\. Deploy Gen AI Modules {#1-deploy-gen-ai-modules}

a. **Prepare Gen AI images:**

Copy the following Docker images to your deployment system:

-   aiops-server
-   ragpoc-new
-   nginx

b. **Load the images on the server:**

```bash
docker load -i <image_name>
```

> **Note:**
> 
> All the above servers should be deployed on GPU servers.

c. **Run the Gen AI containers:**

i. Start the AIOps server:

```bash
docker run -d -p 8080:8080 aiops-server
```

ii. Start the Rag-Poc server:

> **Note:**
> 
> The Rag-Poc server must be deployed on a GPU-enabled server. You can either use all available GPUs or specify a particular GPU device.

**1: To use all available GPU servers, follow as below:**

a. Since the data file is large, it has been split into multiple files and stored in a single folder.

i. Navigate to the folder that contains the split files.

ii. Combine the split files into a single archive file, by executing the below command:

```bash
cat vllm_part_* > <final-image-archive.tar>
```

For example:

```bash
cat vllm_part_* > vllm-patched-with-dh-model-params.tar
```

b. Execute the below command, to load the image to the server:

```bash
docker load -i <name of the final huge file>
```

For example:

```bash
docker load -i vllm-patched-with-dh-model-params.tar
```

c. Identify GPU device numbers:

```bash
nvidia-smi
```

Example output:

```text
+-----------------------------------------------------------------------------------------------------------------------------+
| GPU Name                      Persistence-M| Bus-Id              | Memory-Usage | ...                                      |
|=============================================================================|
| 0       NVIDIA A100                              | 00000000:18:00.0 | ...             |
| 1       NVIDIA A100                              | 00000000:65:00.0 | ...             |
+-----------------------------------------------------------------------------------------------------------------------------+
```

Use the numbers under the GPU column as `<gpu-device-number>` values.

\* To use GPU 0: --gpus '"device=0"'

\* To use GPUs 0 and 1: --gpus '"device=0,1"'

> **Note:**
> 
> Consider only the GPU device numbers listed in the GPU column.

d. **Get the image name:** From the docker load output, locate the last Loaded image and copy the image name.

For example:

Image name: vllm-patched-with-dh-model-params.tar

e. Start the container by executing the command below by including below values:

\* gpu-device-number, image-name from point a &amp; b.

\* Consider available server port.

```bash
docker run -d --runtime=nvidia --name dh-concise-d1-embedded --gpus '"device=<gpu-device-number>"' -p <available server port>:8000 --ipc=host <image-name>
```

For example:

```bash
docker run -d --runtime=nvidia --name dh-concise-d1-embedded --gpus '"device=<gpu-device-number>"' -p <available server port>:8000 --ipc=host <image-name>
```

### 2\. Deploy Nginx {#2-deploy-nginx}

a. Provide the correct IP and port details of AIOps server and rag server in nginx configuration file:

> **Note:**
> 
> Except for IP and port details, do not change any other parameters in the configuration file.

```nginx
user nginx;
worker_processes auto;
error_log /var/log/nginx/error.log notice;
pid /run/nginx.pid;
events {
  worker_connections 4096;
}
http {
  include /etc/nginx/mime.types;
  default_type application/octet-stream;
  log_format main '$remote_addr - $remote_user [$time_local] "$request" '
             '$status $body_bytes_sent "$http_referer" '
             '"$http_user_agent" "$http_x_forwarded_for"';
  access_log /var/log/nginx/access.log main;
  sendfile on;
  #tcp_nopush on;
  keepalive_timeout 65;
  #gzip on;
  # Increased timeouts for proxying
  proxy_connect_timeout 600s;
  proxy_read_timeout 600s;
  proxy_send_timeout 600s;
  client_max_body_size 10m;
  upstream container1_upstream {
     server <AIOps server IP>:<AIOps server Port>; # Or container1:8081 if using Docker network
  }
     upstream container2_upstream {
     server <rag-server IP>:<rag-server Port>; # Or container2:8082 if using Docker network
  }
  server {
     listen 80; # Listen on the standard HTTP port
     location /aiops {
        proxy_pass http://<AIOps server IP>:<AIOps server Port>/v1/chat/completions;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
     }
     location /rag-server {
        proxy_pass http://<rag-server IP>:<rag-server Port>/v1/chat/completions;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
     }
   }
}
```

b. Use the following command to run the Nginx container:

```bash
docker run -d \
  --restart=always \
  --name nginx-lb \
  -p 8080:80 \
  -v /path/to/your/nginx.conf:/etc/nginx/nginx.conf:ro \
  nginx:latest
```
