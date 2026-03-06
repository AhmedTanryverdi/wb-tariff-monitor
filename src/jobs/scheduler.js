import cron from "node-cron";
import { syncTariffsFromWB } from "../services/wbService.js";
import { syncTariffsToSheets } from "../services/googleSheetsService.js";

export function startScheduler() {

  // каждый час
  cron.schedule("0 * * * *", async () => {
    console.log("Sync tariffs from WB");

    await syncTariffsFromWB();
  });

  // каждые 10 минут обновляем таблицы
  cron.schedule("*/10 * * * *", async () => {
    console.log("Sync tariffs to Google Sheets");

    await syncTariffsToSheets();
  });

}