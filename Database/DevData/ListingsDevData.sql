USE [DwarfSatellite]
GO

INSERT INTO [dbo].[Listings]
           ([CreatorAddress]
           ,[ListDate]
           ,[TokenAddress]
           ,[Amount]
           ,[Interest]
           ,[Length]
           ,[NFTAddress]
           ,[NFTId]
           ,[OfferCount]
           ,[IsActive])
     VALUES
           (
			'CX0000000'
			,GETDATE()
			,'TX0000000'
			,9001
			,0.01
			,3
			,'NX0000000'
			,-1
			,2
			,1
		   )
GO


