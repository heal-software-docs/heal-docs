---
title: "CA Service Desk — Data Template Usage"
description: "How the post-data.xml SOAP template maps HEAL values into CA Service Desk requests."
reading_time: 1
updated: "Jul 30, 2026"
updated_iso: "2026-07-30T06:11:22.553Z"
authors: [{"name":"Samir Senapati","initials":"SS"}]
heal_id: "d750a865-018e-4c94-8f40-44072a3fa9c9"
---

The meta-template folder contains the **post-data.xml** file, which is used to raise a request in **CA Service Desk** through its SOAP web service. The template uses `%s` placeholders that HEAL substitutes with actual values at runtime.

```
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

**Next** — Review the end-to-end connector workflow in the [HEAL Connectors SOP](heal-connectors-sop/index.md), or see where CA Service Desk fits among the integrations in the [Agents &amp; Connectors Overview](agents-and-connectors/index.md).
