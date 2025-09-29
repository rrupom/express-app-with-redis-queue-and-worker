import { parentPort } from "worker_threads";
async function processSubmission(problem) {
    const { problemId, userId, code, language } = problem;
    await new Promise((resolve) => setTimeout(resolve, 3000));
    console.log(`[Worker ${process.pid}] Finished processing submission for problem ${problemId} - language ${language}`);
}
parentPort?.on("message", async (problem) => {
    await processSubmission(problem);
    parentPort?.postMessage("Done");
});
//# sourceMappingURL=worker.js.map