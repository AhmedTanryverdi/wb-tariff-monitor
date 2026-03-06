import { startScheduler } from "./src/jobs/scheduler.js";

async function start() {
	console.log("Service started");

	startScheduler();
}

start();
