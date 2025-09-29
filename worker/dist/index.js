import { createClient } from "redis";
import { Worker } from "worker_threads";
const WORKERS = 4;
const workers = [];
const idleWorkers = [];
const client = createClient();
async function start() {
    try {
        await client.connect();
        for (let i = 0; i < WORKERS; i++) {
            const worker = new Worker(new URL("./worker.js", import.meta.url));
            workers.push(worker);
            idleWorkers.push(worker);
            worker.on("message", (message) => {
                if (message === "Done") {
                    idleWorkers.push(worker);
                }
            });
            worker.on("error", (error) => {
                console.log("Worker error", error);
            });
        }
        while (true) {
            if (idleWorkers.length === 0) {
                await new Promise((resolve) => setTimeout(resolve, 4000));
                continue;
            }
            const result = await client.brPop("submissions", 0);
            if (!result)
                continue;
            const worker = idleWorkers.shift();
            if (worker) {
                const submission = JSON.parse(result.element);
                worker.postMessage(submission);
            }
        }
    }
    catch (error) {
        console.log("Redis connection error", error);
        process.exit(1);
    }
}
start();
//# sourceMappingURL=index.js.map