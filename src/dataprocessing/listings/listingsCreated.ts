import { LogTopic, makeListingCreatedFilter, plutoPawnContract, provider } from "../../utilities/ethers";
import { Listing } from "../../datamodel/Listing";
import { database, DatabaseKeys } from "../../utilities/kevy";
import { satelliteContractAddress } from "../../utilities/dotenv";
import { Log } from "@ethersproject/abstract-provider";
import { BigNumber, ethers } from "ethers";

let currentBlock = 7758996;

export async function fetchListingsCreatedData() {
    const mostRecentBlock = await provider.getBlockNumber();

    // This might be a point of improvement later on to reduce downtime.
    // Instead of starting from scratch, it might be better to start from a database and just check validity.
    let listings: Listing[] = [];

    do {
        console.log(currentBlock);
        try {
            const offset = 1000;
            const createdListingLogs: Log[] = await provider.getLogs(makeListingCreatedFilter(currentBlock, offset));
            currentBlock += offset;
            listings = await processCreatedListingLogs(listings, createdListingLogs);
        } catch {
            const offset = 100;
            const createdListingEvents: Log[] = await provider.getLogs(makeListingCreatedFilter(currentBlock, offset));
            currentBlock += offset;
            listings = await processCreatedListingLogs(listings, createdListingEvents);
        }
    } while (currentBlock < mostRecentBlock);

    await database().set(DatabaseKeys.listings, listings);

    provider.on(
        {
            address: satelliteContractAddress,
            topics: [
                ethers.utils.id(LogTopic.listingCreated)
            ]
        },
        onListingCreated
    );
    
    provider.on(
        {
            address: satelliteContractAddress,
            topics: [
                ethers.utils.id(LogTopic.listingAccepted)
            ]
        },
        onListingAccepted
    );
}

function processCreatedListingLogs(listings: Listing[], logs: Log[]) {
    logs.forEach(entry => {
        processCreatedListingLog(listings, entry);
    });

    return listings;
}

async function processCreatedListingLog(listings: Listing[], entry: Log) {
    const listingsID = BigNumber.from(plutoPawnContract.interface.parseLog(entry).args["id"]).toNumber();
    const listing: Listing = await plutoPawnContract.listings(listingsID);
    if (listing.isActive) {
        listings.push({
            id: listing.id,
            listDate: listing.listDate,
            creator: listing.creator,
            isActive: listing.isActive,
            tokenAddress: listing.tokenAddress,
            loanAmount: listing.loanAmount,
            loanLength: listing.loanLength,
            interestRate: listing.interestRate,
            nftAddress: listing.nftAddress,
            nftId: listing.nftId,
            offerCount: listing.offerCount,
            signer: listing.signer
        } as Listing);
    }
}

async function processListingAcceptedLog(listings: Listing[], entry: Log) {
    const listingsID = BigNumber.from(plutoPawnContract.interface.parseLog(entry).args["id"]).toNumber();
    const listingIndex = listings.findIndex(element => BigNumber.from(element.id).toNumber() === listingsID);
    if (listingIndex > -1) {
        const listing: Listing = listings[listingIndex];
        listing.isActive = false;
        listings[listingIndex] = listing;
    }
}

async function onListingCreated(log: Log) {
    const listings = await database().get(DatabaseKeys.listings) as Listing[];
    await processCreatedListingLog(listings, log);
    await database().set(DatabaseKeys.listings, listings);
    currentBlock = await provider.getBlockNumber();
}

async function onListingAccepted(log: Log) {
    const listings = await database().get(DatabaseKeys.listings) as Listing[];
    await processListingAcceptedLog(listings, log);
    await database().set(DatabaseKeys.listings, listings);
    currentBlock = await provider.getBlockNumber();
}