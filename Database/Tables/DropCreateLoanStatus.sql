USE DwarfSatellite;

DROP TABLE IF EXISTS LoanStatus;

CREATE TABLE LoanStatus
(
    Id INT IDENTITY PRIMARY KEY,
    LoanStatus VARCHAR(50),	
);