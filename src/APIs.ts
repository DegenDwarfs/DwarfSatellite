import { HelloWorldAPI } from "./apis/HelloWorldAPI";
import { ShowListingsAPI } from "./apis/ShowListingsAPI";
import { API } from "./datamodel/API";

export const APIs: API[] = [
    HelloWorldAPI,
    ShowListingsAPI
];