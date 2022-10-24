import Keyv from "keyv";

export enum DatabaseKeys {
    keywords = "keywords",
}

export function database(guildID: string): Keyv {
    return new Keyv("sqlite://database/database.sqlite", { namespace: `${guildID}-database` });
}