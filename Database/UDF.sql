--UDF 1 — Freelancer Average Rating
USE ProLancelkDB;
GO

CREATE OR ALTER FUNCTION fn_GetFreelancerAverageRating
(
    @freelancer_id VARCHAR(20)
)
RETURNS DECIMAL(10,2)
AS
BEGIN
    DECLARE @avg_rating DECIMAL(10,2);

    SELECT @avg_rating = AVG(CAST(rating AS DECIMAL(10,2)))
    FROM Reviews
    WHERE reviewee_id = @freelancer_id;

    RETURN ISNULL(@avg_rating, 0);
END;
GO
SELECT dbo.fn_GetFreelancerAverageRating('U-101') AS AverageRating;

--UDF 2 – Project Fee Calculation

USE ProLancelkDB;
GO

CREATE OR ALTER FUNCTION fn_CalculateProjectFee
(
    @project_id VARCHAR(20)
)
RETURNS DECIMAL(10,2)
AS
BEGIN
    DECLARE @project_fee DECIMAL(10,2);

    SELECT @project_fee =
        (min_budget + max_budget) / 2.0
    FROM Projects
    WHERE project_id = @project_id;

    RETURN ISNULL(@project_fee, 0);
END;
GO
SELECT dbo.fn_CalculateProjectFee('PRJ-01') AS ProjectFee;