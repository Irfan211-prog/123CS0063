const { Worker } = require("bullmq");

console.log("🚀 Worker started... waiting for jobs");

const worker = new Worker(
  "notificationQueue",
  async (job) => {
    console.log("🟡 JOB RECEIVED");
    console.log(job.data);
  },
  {
    connection: {
      host: "127.0.0.1",
      port: 6379
    }
  }
);