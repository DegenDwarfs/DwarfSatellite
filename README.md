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

> SELECT * FROM loans WHERE isActive = ?;

> SELECT * FROM listings WHERE lender = ? AND isActive = ?;

> SELECT COUNT(*) FROM loans WHERE nft = ?;

## Tables
> listings

| listing_id | creator | list_date | token | amount | interest | length | nft | nft_id | offer_count | list_date | is_active
| ---------- | ------- | --------- | ----- | ------ | -------- | ------ | --- | ------ | ----------- | --------- | ---------
| 0 | 0x01.. | 16567... | 0x004.. | 250 | 0.25 | 7 | 0x005.. | 69 | 3 | 16576... | true


> loans

| loan_id | borrower | lender | token | amount | interest | length | nft | nft_id | loan_date | expiration | status
| ---------- | -------- | ------ | ----- | ------ | -------- | ------ | --- | ------ | --------- | ------- | ------
| 0 | 0x01.. | 0x02.. | 16567... | 250 | 0.25 | 7 | 0x005.. | 69 | 16576... | 16589... | settled
| 1 | 0x01.. | 0x02.. | 16567... | 250 | 0.25 | 69 | 0x005.. | 69 | 16576... | 16589... | active


> offers

| offer_id | fk_listing_id | lender | token | amount | interest | length |
| -------- | ------------- | ------ | ----- | ------ | -------- | ------ |
| 1 | 0 | 0x01.. | 0x004.. | 250 | 0.25 | 7 
