import { getTodayTariffs } from "../repositories/tariffsRepository.js";
import { updateCells } from "../clients/googleSheetsClient.js";
import { env } from "../config/env.js";

export async function syncTariffsToSheets() {
	const tariffs = await getTodayTariffs();

	if (!tariffs.length) {
		console.log("No tariffs found for today");
		return;
	}

	const values = tariffs.map((t) => [
		t.warehouse_name,
		t.geo_name,
		t.box_delivery_base,
		t.box_delivery_coef_expr,
		t.box_delivery_liter,
		t.box_delivery_marketplace_base,
		t.box_delivery_marketplace_coef_expr,
		t.box_delivery_marketplace_liter,
		t.box_storage_base,
		t.box_storage_coef_expr,
		t.box_storage_liter,
		t.date,
		t.created_at,
	]);

	const header = [
		[
			"warehouse_name",
			"geo_name",
			"box_delivery_base",
			"box_delivery_coef_expr",
			"box_delivery_liter",
			"box_delivery_marketplace_base",
			"box_delivery_marketplace_coef_expr",
			"box_delivery_marketplace_liter",
			"box_storage_base",
			"box_storage_coef_expr",
			"box_storage_liter",
			"date",
			"created_at",
		],
	];

	for (const sheetId of env.google.sheetsIds) {
		
		await updateCells(sheetId, "stocks_coefs!A1:N1", header);

		await updateCells(sheetId, "stocks_coefs!A2:N1000", values);
	}

	console.log("Google Sheets updated");
}
