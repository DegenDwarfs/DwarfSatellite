import Keyv from "keyv";

export enum DatabaseKeys {
    keywords = "keywords",
    listings = "listings",
}

export function database(): Keyv {
    return new Keyv("sqlite://database/database.sqlite");
}