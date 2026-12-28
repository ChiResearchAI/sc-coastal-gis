-- Every statement is safe to run again.

IF OBJECT_ID('dbo.County') IS NULL
CREATE TABLE dbo.County (
    Fips     varchar(5)    NOT NULL PRIMARY KEY,
    Name     nvarchar(60)  NOT NULL,
    LandSqMi float         NOT NULL,
    Shape    geometry      NOT NULL  -- WGS 84 (EPSG:4326), simplified for a web map
);

-- One row per place, indicator and edition. Fips '45' is the whole state.
IF OBJECT_ID('dbo.IndicatorValue') IS NULL
CREATE TABLE dbo.IndicatorValue (
    Fips      varchar(5)   NOT NULL,
    Indicator varchar(40)  NOT NULL,
    Edition   varchar(10)  NOT NULL CHECK (Edition IN ('current', 'earlier')),
    Value     float        NOT NULL,
    Margin    float        NULL,      -- 90 percent margin of error, where the source gives one
    Rating    nvarchar(40) NULL,      -- FEMA's own rating, where the source gives one
    PRIMARY KEY (Indicator, Edition, Fips)
);

IF OBJECT_ID('dbo.DataSync') IS NULL
CREATE TABLE dbo.DataSync (
    Layer        varchar(80)    NOT NULL PRIMARY KEY,
    Edition      varchar(10)    NOT NULL,
    Period       nvarchar(40)   NOT NULL,
    SourceUrl    nvarchar(300)  NOT NULL,
    RetrievedUtc datetime2(0)   NOT NULL
);

-- Counts only. No IP address or cookie is recorded.
IF OBJECT_ID('dbo.UsageDaily') IS NULL
CREATE TABLE dbo.UsageDaily (
    Day    date         NOT NULL,
    Event  varchar(40)  NOT NULL,
    Total  int          NOT NULL,
    PRIMARY KEY (Day, Event)
);
