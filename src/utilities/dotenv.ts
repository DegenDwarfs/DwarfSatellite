import dotenv = require("dotenv");
dotenv.config();

export const botTokenID = process.env.BOT_TOKEN_ID;
export const etherscanAPIKey = process.env.ETHERSCAN_API_KEY;
export const infuraID = process.env.INFURA_PROJECT_ID;
export const infuraSecret = process.env.INFURA_PROJECT_SECRET;
export const clientId = process.env.CLIENT_ID as string;
export const clientSecret = process.env.CLIENT_SECRET as string;
export const satelliteContractAddress = process.env.SATELLITE_CONTRACT_ADDRESS as string;


