USE DwarfSatellite
GO

DROP TABLE IF EXISTS #statusToInsert;

CREATE TABLE #statusToInsert
(  
    LoanStatus VARCHAR(50),	
);

INSERT INTO #statusToInsert 
			(LoanStatus)
	VALUES
           ('pending')
		   ,('active')
		   ,('settled')	

INSERT INTO [dbo].[LoanStatus]
           ([LoanStatus])
SELECT LoanStatus
FROM #statusToInsert toInsert
WHERE NOT EXISTS 
(
	SELECT LoanStatus
	FROM LoanStatus	
)	   
GO
