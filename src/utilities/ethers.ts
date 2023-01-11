import { ethers } from "ethers";
import { Filter } from "@ethersproject/abstract-provider";
import { infuraID, infuraSecret, satelliteContractAddress } from "./dotenv";
import abi from "../../abi.json";

export const provider = new ethers.providers.InfuraProvider(
    "goerli", {
        projectId: infuraID,
        projectSecret: infuraSecret
    }
);

export const plutoPawnContract = new ethers.Contract(satelliteContractAddress, abi, provider);
export const plutoPawnContractInterface = new ethers.utils.Interface(abi);

export enum LogTopic {
    transfer = "Transfer(address,address,uint256)",
    listingCreated = "ListingCreated(uint256,address,address)",
    listingAccepted = "ListingAccepted(uint256,address,address,uint256)",
}

export enum LogDataABI {
    listingCreated = "event ListingCreated( unit256 id, address creator, address tokenAddress)"
}

export function makeListingCreatedFilter(fromBlock: number, offset: number): Filter {
    return {
        address: satelliteContractAddress,
        fromBlock: fromBlock,
        toBlock: fromBlock + offset,
        topics: [
            ethers.utils.id(LogTopic.listingCreated)
        ]
    };
}