USE [DwarfSatellite]
GO

INSERT INTO [dbo].[Loans]
           ([BorrowerAddress]
           ,[LenderAddress]
           ,[TokenAddress]
           ,[LoanDate]
           ,[ExpirationDate]
           ,[Interest]
           ,[Length]
           ,[NFTAddress]
           ,[NFTId]
           ,[StatusId])
     VALUES
           (
			'CX0000000'
			,'LX0000000'
			,'TX0000000'
			,GETDATE()
			,GETDATE() + 5
			,0.01
			,3
			,'NX0000000'
			,-1
			,1
		   )
GO


