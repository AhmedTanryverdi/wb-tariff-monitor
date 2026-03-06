import { google } from "googleapis";
import dotenv from "dotenv";

dotenv.config();


const keyFilePath = process.env.GOOGLE_KEY_FILE_PATH;

const auth = new google.auth.GoogleAuth({
	keyFile: `./${keyFilePath}`,
	scopes: [
		"https://www.googleapis.com/auth/spreadsheets",
		"https://www.googleapis.com/auth/drive",
	],
});

const sheets = google.sheets({ version: "v4", auth });

export async function updateCells(spreadsheetId, range, values) {
	return await sheets.spreadsheets.values.update({
		spreadsheetId,
		range,
		valueInputOption: "USER_ENTERED",
		resource: { values },
	});
}
