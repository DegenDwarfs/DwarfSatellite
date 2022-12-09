import { Events } from "./Events";
import { client } from "./utilities/client";
import { botTokenID } from "./utilities/dotenv";
import { log } from "./utilities/log";
import express = require("express");
import { AddressInfo } from "net";
import { APIs } from "./APIs";

console.log("Bot is starting...");

for (const event of Events) {
    if (event.once) {
        client.once(event.name, (...args) => event.execute(...args));
    } else {
        client.on(event.name, (...args) => event.execute(...args));
    }
}

process.on("uncaughtException", error => {
    log(`Uncaught Exception: ${error}`);
});

process.on("unhandledRejection", error => {
    log(`Unhandled Rejection: ${error}`);
});

client.login(botTokenID);

const app = express();

for (const api of APIs) {
    app.get(api.path, (...args) => api.handler(...args));
}

const server = app.listen(8081, function () {
   const host = (server.address() as AddressInfo).address;
   const port = (server.address() as AddressInfo).port;
   
   console.log("Example app listening at http://%s:%s", host, port);
});