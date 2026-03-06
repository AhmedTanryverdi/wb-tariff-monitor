import { env } from "./src/config/env.js";

export default {
	development: {
		client: "pg",
		connection: {
			host: env.db.host,
			port: env.db.port,
			database: env.db.name,
			user: env.db.user,
			password: env.db.password,
		},
		migrations: {
			directory: "./src/migrations",
		},
	},
};
