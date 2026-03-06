import axios from "axios";
import { env } from "../config/env.js";

export async function fetchTariffs() {
	try {
		const response = await axios.get(
			"https://common-api.wildberries.ru/api/v1/tariffs/box",
			{
				headers: {
					Authorization: env.wb.apiToken,
				},
				params: {
					date: new Date().toISOString().split("T")[0],
				},
			},
		);

		return response.data;
	} catch (error) {
        console.error(
			"Ошибка при получении тарифов WB:",
			error.response?.status,
			error.response?.data,
		);
        throw error;
    }
}
