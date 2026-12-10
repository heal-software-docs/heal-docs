---
title: "Node.js — Prerequisites"
description: "Prerequisites for monitoring Node.js with HEAL."
reading_time: 2
updated: "Sep 9, 2026"
updated_iso: "2026-09-09T16:35:37.505Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "e2048541-df96-4d53-8abf-8a3acf08549f"
---

Prerequisites to complete before adding this component in the HEAL Control Center.

The prerequisites for Node JS components include:

You should configure Component Agent (CA) to collect data from an end point that you created in the target Node JS application. CA pushes this data to HEAL for further analysis. Following are the prerequisites for CA to collect Node JS behavior metrics data:

1.  Install the following dependency from the root directory of the target application:
    
    ```
    npm install prom-client@14.0.1
    ```
    
    Verify whether the above dependency is reflecting in the `package.json` file. This enables HEAL to collect metrics directly from the target application via an endpoint.
    
2.  Copy the HEAL instrumentation file `heal-oob-metrics.js` in the target application directory and import it as a dependency in the entry file of the target application.Following is a sample entry file which creates an endpoint `/heal-nodejs-metrics` which needs to be accessible to CA:
    
    ```
    var express = require('express');
    var cors = require('cors');
    var bodyParser = require('body-parser');
    
    var app = express();
    require('dotenv').config()
    var port = process.env.port || 3001
    app.use(bodyParser.json())
    app.use(cors())
    
    // HEAL Code: Create an endpoint to export nodejs metrics using HEAL instrumentation code.
    // insert before service is started.
    app.use('/heal-nodejs-metrics', require('./heal-oob-metrics'))
    
    app.listen(port, () => console.log(`API listening on port ${port}!`));
    ```
    
3.  Once you register an endpoint, it starts collecting metrics from the Node JS application. CA needs to collect those metrics via this endpoint.CA needs to have access to the host address and port where this endpoint is running. Provide basic authentication details for CA to access this endpoint.
4.  Running the target application. While starting the target Node JS application, set the following environment variable as the node argument:
    
    ```
    HEAL_TARGET_APP="<Node JS target application name>" node <entry-file>
    ```
    
    Example:
    
    ```
    HEAL_TARGET_APP="Pet-Clinic" node server.js
    ```
    
    This categorizes and states that the collected metrics are part of the mentioned application.
    

---

**See also:** [Node.js (what HEAL monitors)](supported-technologies-node-js-applications.md) · [Setup &amp; configuration guide](supporting-node-js-component.md)
