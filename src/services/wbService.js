import { fetchTariffs } from "../clients/wbClient.js";
import { saveTariffs } from "../repositories/tariffsRepository.js";

function toNumber(value) {
	if (value === "-" || value === null || value === undefined) {
		return null;
	}
	return Number(value);
}


export async function syncTariffsFromWB() {
	try {
		// Получаем данные от WB через клиент
		const rawTariffs = await fetchTariffs();

		// Текущая дата (только дата, без времени)
		const currentDate = new Date().toISOString().slice(0, 10);

		// Обрабатываем/фильтруем данные
		const processedTariffs = rawTariffs.response.data.warehouseList.map(
			(tariff) => ({
				box_delivery_base: toNumber(tariff.boxDeliveryBase),
				box_delivery_coef_expr: toNumber(tariff.boxDeliveryCoefExpr),
				box_delivery_liter: toNumber(tariff.boxDeliveryLiter),
				box_delivery_marketplace_base:
					toNumber(tariff.boxDeliveryMarketplaceBase),
				box_delivery_marketplace_coef_expr:
					toNumber(tariff.boxDeliveryMarketplaceCoefExpr),
				box_delivery_marketplace_liter:
					toNumber(tariff.boxDeliveryMarketplaceLiter),
				box_storage_base: toNumber(tariff.boxStorageBase),
				box_storage_coef_expr: toNumber(tariff.boxStorageCoefExpr),
				box_storage_liter: toNumber(tariff.boxStorageLiter),
				geo_name: tariff.geoName,
				warehouse_name: tariff.warehouseName,
				date: currentDate,
			}),
		);

		// Сохраняем в БД через репозиторий
		await saveTariffs(processedTariffs);

		return {
			success: true,
			count: processedTariffs.length,
			data: processedTariffs,
		};
	} catch (error) {
		console.error("Критическая ошибка синхронизации с WB:", error);
		throw error;
	}
}
