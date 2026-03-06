export async function up(knex) {
	await knex.schema.createTable("tariffs", (table) => {
		table.increments("id").primary();

		// Основные идентификаторы
		table.string("warehouse_name").notNullable();
		table.string("geo_name"); // может быть nullable

		// Доставка коробок
		table.float("box_delivery_base");
		table.float("box_delivery_coef_expr");
		table.float("box_delivery_liter");

		// Доставка на маркетплейсе
		table.float("box_delivery_marketplace_base");
		table.float("box_delivery_marketplace_coef_expr");
		table.float("box_delivery_marketplace_liter");

		// Хранение коробок
		table.float("box_storage_base");
		table.float("box_storage_coef_expr");
		table.float("box_storage_liter");

		// Временные метки
		table.date("date").notNullable();
		table.timestamp("created_at").defaultTo(knex.fn.now());

		// Уникальный ключ по складу и дате
		table.unique(["warehouse_name", "date"]);
	});
}

export async function down(knex) {
	await knex.schema.dropTable("tariffs");
}
