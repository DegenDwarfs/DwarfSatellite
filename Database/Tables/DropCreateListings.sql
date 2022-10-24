USE DwarfSatellite;

DROP TABLE IF EXISTS Listings;

CREATE TABLE Listings
(
    Id INT IDENTITY PRIMARY KEY,
    CreatorAddress VARCHAR(50),
	ListDate DATETIME,
	TokenAddress VARCHAR(50),
	Amount INT,
	Interest DECIMAL,
	Length INT,
	NFTAddress VARCHAR(50),
	NFTId INT,
	OfferCount INT,
	IsActive BIT
);