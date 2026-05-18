const express = require("express");
const client = require("prom-client");

const app = express();
const port = 3000;

// collect default metrics
client.collectDefaultMetrics();

// custom counter
const requestCounter = new client.Counter({
  name: "node_request_count",
  help: "Total number of requests",
});

app.get("/", (req, res) => {
  requestCounter.inc();

  res.json({
    message: "Hello from Kubernetes monitored app",
  });
});

// metrics endpoint
app.get("/metrics", async (req, res) => {
  res.set("Content-Type", client.register.contentType);
  res.end(await client.register.metrics());
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});