import axios from "axios";
import { env } from "../config/env";

export async function fetchTariffs() {
	try {
		const response = await axios.get(
			"https://common-api.wildberries.ru/api/v1/tariffs/box",
			{
				headers: {
					Authorization: env.wb.apiToken,
				},
			},
		);

		return response.data;
	} catch (error) {
        console.error("Ошибка при получении тарифов WB:", error);
        throw error;
    }
}
