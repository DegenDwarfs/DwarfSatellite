import { Client, Constants } from "discord.js";
import { log } from "../utilities/log";
import { Event } from "../datamodel/Event";
import { fetchListingsCreatedData } from "../dataProcessing/listings/listingsCreated";

export const ReadyEvent: Event = {
    name: Constants.Events.CLIENT_READY,
    once: true,
    execute: async(client: Client) => {
        if (!client.user || !client.application) {
            return;
        }

        log(`${client.user.username} is online.`);

        await fetchListingsCreatedData();
    }
};