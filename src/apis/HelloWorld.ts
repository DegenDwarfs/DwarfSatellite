import { Request, Response } from "express";
import { API } from "../datamodel/API";

export const HelloWorldAPI: API = {
    path: "/",
    handler: (
        req: Request, 
        res: Response
        ) => {
            res.send("Hello World");
    }
};