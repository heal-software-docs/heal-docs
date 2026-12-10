---
title: "CA Service Desk — Data Template Usage"
description: "Map HEAL values to CA Service Desk requests in post-data.xml."
reading_time: 1
updated: "Dec 4, 2026"
updated_iso: "2026-12-04T07:07:06.959Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "b9049ac3-9359-41be-ab69-502e52d43097"
---

The `meta-template` folder contains the `post-data.xml` file, which is used to raise a request in CA Service Desk through its SOAP web service. The template uses `%s` placeholders that HEAL replaces with actual values at runtime.

```text
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:ser="http://www.ca.com/UnicenterServicePlus/ServiceDesk">
  <soapenv:Header/>
  <soapenv:Body>
    <ser:createRequest>
      <sid>%s</sid>
      <creatorHandle></creatorHandle>
      <attrVals>
        <string>customer</string>
        <string>%s</string>
        <string>requested_by</string>
        <string>%s</string>
        <string>category</string>
        <string>400146</string>
        <string>description</string>
        <string>%s</string>
        <string>summary</string>
        <string></string>
        <string>impact</string>
        <string>5</string>
        <string>type</string>
        <string>R</string>
        <string>zfmdpc</string>
        <string>400001</string>
      </attrVals>
      <propertyValues>
        <string></string>
      </propertyValues>
      <template></template>
      <attributes>
        <string>persistent_id</string>
      </attributes>
      <newRequestHandle></newRequestHandle>
      <newRequestNumber></newRequestNumber>
    </ser:createRequest>
  </soapenv:Body>
</soapenv:Envelope>
```

<div class="admonition info"><p class="admonition-title">Next</p><p>Review the end-to-end connector workflow in the <a href="../heal-connectors-sop/">HEAL Connectors SOP</a>, or see where CA Service Desk fits among the integrations in the <a href="../agents-and-connectors/">Agents &amp; Connectors Overview</a>.</p></div>
