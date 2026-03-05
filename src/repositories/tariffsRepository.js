import { db } from "../config/knex";

export async function saveTariffs(tariffs) {
	return db("tariffs")
		.insert(tariffs)
		.onConflict(["warehouse_name", "date"])
		.merge();
}

export async function getTodayTariffs() {
	return db("tariffs")
		.where("date", new Date().toISOString().slice(0, 10))
		.orderBy("box_delivery_coef", "asc");
}
