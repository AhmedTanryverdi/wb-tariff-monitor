import { fetchTariffs } from "../clients/wbClient";
import { saveTariffs } from "../repositories/tariffsRepository";

export async function syncTariffsFromWB() {
	try {
		// Получаем данные от WB через клиент
		const rawTariffs = await fetchTariffs();

		// Обрабатываем/фильтруем данные
		const processedTariffs = rawTariffs.map((tariff) => ({
			tariff_id: tariff.id,
			coefficient: tariff.coefficient,
			date: new Date(tariff.date),
			created_at: new Date(),
		}));

		// оставляем только актуальные тарифы
		const activeTariffs = processedTariffs.filter(
			(tariff) => tariff.coefficient > 0,
		);

		// Сохраняем в БД через репозиторий
		await saveTariffs(activeTariffs);

		return {
			success: true,
			count: activeTariffs.length,
			data: activeTariffs,
		};
	} catch (error) {
		console.error("Критическая ошибка синхронизации с WB:", error);
		throw error;
	}
}
