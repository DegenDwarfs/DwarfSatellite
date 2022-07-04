# Dwarf Satellite
This Application facilitates the communitication between blockchain and PlutoPawn.
The Satellite will read the PlutoPawn contract data and aggregate it into a centralized database.
Load times on the Dwarf Pawn website will be drastically improved, compared to reading on-chain data for every request.
The Satellite should update data on listing and loaning events, to prevent the data from going stale.

<p align="center">
<img src="https://github.com/DegenDwarfs/DwarfSatellite/blob/main/images/satellite.png" width="500">
</p>

<br>

### Obstacles
We are used to using `ethers.js` and need to move to `web3.js`, since `ethers.js` will likely
not be able to handle our volume. So this should be developed in `web3.js` or `web3.py`.

### Objectives
The database should sync all of the data from the contract into object oriented tables. Instead
 of calling `loans()` until `loans.length()` is achieved and filtering out isActive, every time a 
 web request is created. We can just do simple SQL queries like:

> `SELECT * FROM loans WHERE isActive = ?;`

> `SELECT * FROM listings WHERE lender = ? AND isActive = ?;`





# Advanced Sample Hardhat Project

This project demonstrates an advanced Hardhat use case, integrating other tools commonly used alongside Hardhat in the ecosystem.

The project comes with a sample contract, a test for that contract, a sample script that deploys that contract, and an example of a task implementation, which simply lists the available accounts. It also comes with a variety of other tools, preconfigured to work with the project code.

Try running some of the following tasks:

```shell
npx hardhat accounts
npx hardhat compile
npx hardhat clean
npx hardhat test
npx hardhat node
npx hardhat help
REPORT_GAS=true npx hardhat test
npx hardhat coverage
npx hardhat run scripts/deploy.ts
TS_NODE_FILES=true npx ts-node scripts/deploy.ts
npx eslint '**/*.{js,ts}'
npx eslint '**/*.{js,ts}' --fix
npx prettier '**/*.{json,sol,md}' --check
npx prettier '**/*.{json,sol,md}' --write
npx solhint 'contracts/**/*.sol'
npx solhint 'contracts/**/*.sol' --fix
```

# Etherscan verification

To try out Etherscan verification, you first need to deploy a contract to an Ethereum network that's supported by Etherscan, such as Ropsten.

In this project, copy the .env.example file to a file named .env, and then edit it to fill in the details. Enter your Etherscan API key, your Ropsten node URL (eg from Alchemy), and the private key of the account which will send the deployment transaction. With a valid .env file in place, first deploy your contract:

```shell
hardhat run --network ropsten scripts/deploy.ts
```

Then, copy the deployment address and paste it in to replace `DEPLOYED_CONTRACT_ADDRESS` in this command:

```shell
npx hardhat verify --network ropsten DEPLOYED_CONTRACT_ADDRESS "Hello, Hardhat!"
```

# Performance optimizations

For faster runs of your tests and scripts, consider skipping ts-node's type checking by setting the environment variable `TS_NODE_TRANSPILE_ONLY` to `1` in hardhat's environment. For more details see [the documentation](https://hardhat.org/guides/typescript.html#performance-optimizations).
