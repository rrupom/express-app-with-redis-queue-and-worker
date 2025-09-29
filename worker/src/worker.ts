import { parentPort } from "worker_threads";

type Problem = {
  problemId: string;
  userId: string;
  code: string;
  language: string;
};

async function processSubmission(problem: Problem) {
  const { problemId, userId, code, language } = problem;

  await new Promise((resolve) => setTimeout(resolve, 3000));

  console.log(
    `[Worker ${process.pid}] Finished processing submission for problem ${problemId} - language ${language}`
  );
}

parentPort?.on("message", async (problem) => {
  await processSubmission(problem);

  parentPort?.postMessage("Done");
});
