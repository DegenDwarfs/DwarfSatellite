import { Request, Response } from "express";
import { Listing } from "../datamodel/Listing";
import { database, DatabaseKeys } from "../utilities/kevy";
import { API } from "../datamodel/API";
import { BigNumber } from "ethers";

export const ShowListingsAPI: API = {
    path: "/listings",
    handler: async (
        req: Request, 
        res: Response
        ) => {
            let listingsHTML = `<table><tr>
            <th>ID</th>
            <th>ListDate</th>
            <th>Creator</th>
            <th>IsActive</th>
            <th>TokenAddress</th>
            <th>LoanAmount</th>
            <th>LoanLength</th>
            <th>InterestRate</th>
            <th>NFTAddress</th>
            <th>NFTID</th>
            <th>OfferCount</th>
            <th>Signer</th>
            </tr>`;
            const listings = await database().get(DatabaseKeys.listings) as Listing[];
            for (const listing of listings) {
                listingsHTML += `<tr>
                <td>${BigNumber.from(listing.id).toNumber()}</td>
                <td>${BigNumber.from(listing.listDate).toNumber()}</td>
                <td>${listing.creator}</td>
                <td>${listing.isActive ? "True" : "False"}</td>
                <td>${listing.tokenAddress}</td>
                <td>${BigNumber.from(listing.loanAmount).toNumber()}</td>
                <td>${BigNumber.from(listing.loanLength).toNumber()}</td>
                <td>${BigNumber.from(listing.interestRate).toNumber()}</td>
                <td>${listing.nftAddress}</td>
                <td>${BigNumber.from(listing.nftId).toNumber()}</td>
                <td>${BigNumber.from(listing.offerCount).toNumber()}</td>
                <td>${listing.signer}</td>
                </tr>`;
            }
            listingsHTML += "</table>";
            res.send(listingsHTML);
    }
};