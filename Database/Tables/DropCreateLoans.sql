USE DwarfSatellite;

DROP TABLE IF EXISTS Loans;

CREATE TABLE Loans
(
    Id INT IDENTITY PRIMARY KEY,
    BorrowerAddress VARCHAR(50),
	LenderAddress VARCHAR(50),
	TokenAddress VARCHAR(50),
	LoanDate DATETIME,
	ExpirationDate DATETIME,
	Interest DECIMAL,
	Length INT,
	NFTAddress VARCHAR(50),
	NFTId INT,	
	StatusId INT NOT NULL

	FOREIGN KEY (StatusId) REFERENCES LoanStatus(Id) 
);