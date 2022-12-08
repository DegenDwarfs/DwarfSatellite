import { BigNumber } from "ethers";

export interface Listing {
    id: BigNumber,
    listDate: BigNumber,
    creator: string,
    isActive: boolean,
    tokenAddress: string,
    loanAmount: BigNumber,
    loanLength: BigNumber,
    interestRate: BigNumber,
    nftAddress: string,
    nftId: BigNumber,
    offerCount: BigNumber,
    signer: string
}