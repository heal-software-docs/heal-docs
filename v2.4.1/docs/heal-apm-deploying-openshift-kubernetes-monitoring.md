---
title: "OpenShift & Kubernetes Monitoring Deployment Options"
description: "Operator and Kubernetes deployment options for HEAL container monitoring."
reading_time: 1
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:13.499Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Mahalya R","initials":"MR"}]
heal_id: "3f8d3a06-71f4-410e-aebc-d71dd8eb3d4a"
---

Use the Operator or Kubernetes deployment assets supplied for your HEAL release. Confirm compatibility, permissions, network paths, resource requirements, and rollback procedures before enabling monitoring in a production cluster.

## Deployment Options {#deployment-options}

### OpenShift Operator {#openshift-operator}

For supported OpenShift environments, the release-provided HEAL Operator can manage the lifecycle and configuration of monitoring components in the cluster. Use only the Operator bundle supplied for the installed HEAL release.

### Kubernetes Deployment Assets {#kubernetes-deployment-assets}

For supported Kubernetes environments, use the release-provided manifests or charts for the required node-level, application-level, discovery, and telemetry components. Apply least-privilege service accounts and review every requested cluster permission before deployment.

## Verify Support Before Deployment {#verify-support-before-deployment}

Deployment assets, permissions, and supported versions vary by HEAL release. Confirm the target platform in [OpenShift](heal-apm-openshift-kubernetes.md) or [Kubernetes](heal-apm-openshift-kubernetes.md), then use the Operator or manifests supplied for that HEAL release. Do not infer support from a generic Kubernetes version or reuse manifests from another release.

## Validate the Deployment {#validate-the-deployment}

In a representative non-production cluster, verify component readiness, expected telemetry, TLS and collector reachability, namespace and workload scope, resource consumption, failure behavior, and clean rollback. For product coverage and day-to-day analysis, continue with [OpenShift &amp; Kubernetes Monitoring Overview](heal-apm-openshift-kubernetes.md).
