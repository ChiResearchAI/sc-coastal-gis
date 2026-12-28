-- All geometry is stored in EPSG:2273 (NAD83 / South Carolina, international feet),
-- so lengths, areas and distances come back in feet without conversion.
-- Every statement is safe to run again.

IF OBJECT_ID('dbo.BeachArea') IS NULL
CREATE TABLE dbo.BeachArea (
    Id            int            NOT NULL PRIMARY KEY,
    Name          nvarchar(100)  NOT NULL,
    LinesInEffect nvarchar(40)   NOT NULL,
    HasPrevious   bit            NOT NULL,
    Geom          geometry       NOT NULL
);

IF OBJECT_ID('dbo.Parcel') IS NULL
CREATE TABLE dbo.Parcel (
    Id         int            NOT NULL PRIMARY KEY,
    Pin        nvarchar(50)   NULL,
    AltPin     nvarchar(50)   NULL,
    County     nvarchar(40)   NOT NULL,
    BeachName  nvarchar(100)  NOT NULL,
    BeachId    int            NULL,
    Geom       geometry       NOT NULL
);

IF OBJECT_ID('dbo.JurisdictionLine') IS NULL
CREATE TABLE dbo.JurisdictionLine (
    Id          int IDENTITY   NOT NULL PRIMARY KEY,
    SourceId    int            NOT NULL,
    Kind        varchar(10)    NOT NULL CHECK (Kind IN ('baseline', 'setback')),
    Edition     varchar(10)    NOT NULL CHECK (Edition IN ('current', 'previous')),
    BeachId     int            NULL,
    SourceBeach nvarchar(100)  NOT NULL,
    Zone        nvarchar(40)   NULL,
    DataYear    int            NULL,
    RateFtPerYr decimal(9,4)   NULL,
    Geom        geometry       NOT NULL
);

IF OBJECT_ID('dbo.NourishmentProject') IS NULL
CREATE TABLE dbo.NourishmentProject (
    Id            int            NOT NULL PRIMARY KEY,
    Area          nvarchar(100)  NOT NULL,
    ProjectYear   int            NULL,
    Permit        nvarchar(100)  NULL,
    Sponsor       nvarchar(200)  NULL,
    SandSource    nvarchar(200)  NULL,
    LengthFt      float          NULL,
    SandCubicYards float         NULL,
    TotalCost     float          NULL,
    Geom          geometry       NOT NULL
);

-- One project can cover more than one beach.
IF OBJECT_ID('dbo.NourishmentBeach') IS NULL
CREATE TABLE dbo.NourishmentBeach (
    ProjectId int NOT NULL,
    BeachId   int NOT NULL,
    PRIMARY KEY (ProjectId, BeachId)
);

IF OBJECT_ID('dbo.AccessPoint') IS NULL
CREATE TABLE dbo.AccessPoint (
    Id            int            NOT NULL PRIMARY KEY,
    BeachId       int            NULL,
    Name          nvarchar(200)  NOT NULL,
    ParkingSpaces nvarchar(50)   NULL,
    AccessibleAccess nvarchar(50) NULL,
    Restrooms     nvarchar(50)   NULL,
    Geom          geometry       NOT NULL
);

IF OBJECT_ID('dbo.DataSync') IS NULL
CREATE TABLE dbo.DataSync (
    Layer        varchar(60)    NOT NULL PRIMARY KEY,
    SourceUrl    nvarchar(300)  NOT NULL,
    RetrievedUtc datetime2(0)   NOT NULL,
    [RowCount]   int            NOT NULL
);

-- Counts only. No address, parcel, IP address or cookie is recorded.
IF OBJECT_ID('dbo.UsageDaily') IS NULL
CREATE TABLE dbo.UsageDaily (
    Day    date         NOT NULL,
    Event  varchar(40)  NOT NULL,
    Total  int          NOT NULL,
    PRIMARY KEY (Day, Event)
);

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IX_Parcel_Pin')
    CREATE INDEX IX_Parcel_Pin ON dbo.Parcel (Pin);
IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IX_Parcel_AltPin')
    CREATE INDEX IX_Parcel_AltPin ON dbo.Parcel (AltPin);
IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IX_Line_Beach')
    CREATE INDEX IX_Line_Beach ON dbo.JurisdictionLine (BeachId, Edition, Kind);
IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'SX_Parcel')
    CREATE SPATIAL INDEX SX_Parcel ON dbo.Parcel (Geom)
        WITH (BOUNDING_BOX = (1900000, 50000, 2900000, 850000));
IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'SX_Line')
    CREATE SPATIAL INDEX SX_Line ON dbo.JurisdictionLine (Geom)
        WITH (BOUNDING_BOX = (1900000, 50000, 2900000, 850000));
