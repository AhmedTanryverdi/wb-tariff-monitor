import { updateCells } from "../clients/googleSheetsClient";

export async function syncTariffsToSheets(tariffs) {
	const spreadsheetId = process.env.GOOGLE_SHEETS_IDS;
	const formattedData = tariffs.map((tariff) => [
		tariff.productId,
		tariff.price,
		tariff.coefficient,
		new Date().toISOString(),
	]);

	await updateCells(
		spreadsheetId,
		"stocks_coefs!A2:D", // начинаем со второй строки (первая — заголовки)
		formattedData,
	);
}
