import express, { json } from "express";
import { createClient } from "redis";
const app = express();
app.use(express.json());
const client = createClient();
client.on("error", (error) => console.log(error));
app.get("/", (request, response) => {
    response.json({ message: "App is running healthy" });
});
app.post("/submit", async (request, response) => {
    const { problemId, code, userId, language } = request.body;
    try {
        await client.lPush("submissions", JSON.stringify({ problemId, code, userId, language }));
        response.status(200).json("Submission successful");
    }
    catch (error) {
        console.log("Redis error", error);
        response.status(500).json("Failed to store submission");
    }
});
async function startServer() {
    try {
        await client.connect();
        console.log("Connected to Redis");
        app.listen(3000, () => console.log("App is listening on port 3000"));
    }
    catch (error) {
        console.log("Failed to connect to redis", error);
        process.exit(1);
    }
}
startServer();
//# sourceMappingURL=index.js.map