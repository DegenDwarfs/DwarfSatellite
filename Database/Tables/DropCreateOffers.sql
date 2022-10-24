USE DwarfSatellite;

DROP TABLE IF EXISTS Offers;

CREATE TABLE Offers
(
    Id INT IDENTITY PRIMARY KEY,
    ListingId INT NOT NULL,
	LenderAddress VARCHAR(50),
	TokenAddress VARCHAR(50),
	Amount INT,
	Interest DECIMAL,
	Length INT,

	FOREIGN KEY (ListingId) REFERENCES Listings(Id) 
);