--Stored Procedure 1 – Create/Register Project
USE ProLancelkDB;
GO

CREATE OR ALTER PROCEDURE sp_CreateProject
    @project_id VARCHAR(20),
    @client_id VARCHAR(20),
    @category_id VARCHAR(20),
    @title VARCHAR(200),
    @description VARCHAR(MAX),
    @specific_requirements VARCHAR(MAX),
    @min_budget DECIMAL(10,2),
    @max_budget DECIMAL(10,2),
    @posted_date DATE,
    @deadline DATE,
    @work_location VARCHAR(100),
    @service_id VARCHAR(20) = NULL
AS
BEGIN
    SET NOCOUNT ON;

    INSERT INTO Projects
    (
        project_id,
        client_id,
        category_id,
        title,
        description,
        specific_requirements,
        min_budget,
        max_budget,
        posted_date,
        deadline,
        work_location,
        status,
        service_id
    )
    VALUES
    (
        @project_id,
        @client_id,
        @category_id,
        @title,
        @description,
        @specific_requirements,
        @min_budget,
        @max_budget,
        @posted_date,
        @deadline,
        @work_location,
        'Open',
        @service_id
    );
END;
GO
SELECT name
FROM sys.procedures
WHERE name = 'sp_CreateProject';

--Stored Procedure 2 – Retrieve Freelancers Based on Required Skills
USE ProLancelkDB;
GO

CREATE OR ALTER PROCEDURE sp_GetFreelancersBySkill
    @skill_id VARCHAR(20)
AS
BEGIN
    SET NOCOUNT ON;

    SELECT
        f.freelancer_id,
        u.full_name AS freelancer_name,
        f.professional_title,
        f.avg_rating,
        fs.proficiency_level,
        fs.years_experience
    FROM Freelancers f
    INNER JOIN Users u
        ON f.freelancer_id = u.user_id
    INNER JOIN Freelancer_Skills fs
        ON f.freelancer_id = fs.freelancer_id
    WHERE fs.skill_id = @skill_id
    ORDER BY f.avg_rating DESC;
END;
GO
SELECT name
FROM sys.procedures
WHERE name = 'sp_GetFreelancersBySkill';
EXEC sp_GetFreelancersBySkill 'SKL-01';
