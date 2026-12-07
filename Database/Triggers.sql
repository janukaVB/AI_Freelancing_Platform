-- Trigger 01 - Automatically Update Project Status
--Trigger 1 — trg_AutoUpdateProjectStatus
USE ProLancelkDB;
GO

CREATE OR ALTER TRIGGER trg_AutoUpdateProjectStatus
ON Assignments
AFTER INSERT
AS
BEGIN
    SET NOCOUNT ON;

    UPDATE p
    SET p.status = 'Assigned'
    FROM Projects p
    INNER JOIN inserted i
        ON p.project_id = i.project_id
    WHERE p.status = 'Open';
END;
GO
SELECT 
    name,
    is_disabled
FROM sys.triggers
WHERE name = 'trg_AutoUpdateProjectStatus';
  
--trigger 02-update out sanding amount
--Trigger 2 — trg_UpdateOutstandingAmount

USE ProLancelkDB;
GO

CREATE OR ALTER TRIGGER trg_UpdateOutstandingAmount
ON Payments
AFTER INSERT, UPDATE, DELETE
AS
BEGIN
    SET NOCOUNT ON;

    UPDATE a
    SET outstanding_amount =
        a.agreed_fee - ISNULL(p.total_paid, 0)
    FROM Assignments a
    LEFT JOIN (
        SELECT 
            assignment_id,
            SUM(CASE 
                WHEN status = 'Paid' THEN amount 
                ELSE 0 
            END) AS total_paid
        FROM Payments
        GROUP BY assignment_id
    ) p
        ON a.assignment_id = p.assignment_id
    WHERE a.assignment_id IN (
        SELECT assignment_id FROM inserted
        UNION
        SELECT assignment_id FROM deleted
    );
END;
GO
SELECT name, is_disabled
FROM sys.triggers
WHERE name = 'trg_UpdateOutstandingAmount';

--trigger 3-Automatically updates a freelancer’s average rating
--trigger 3- trg_UpdateFreelancerRating

USE ProLancelkDB;
GO

CREATE OR ALTER TRIGGER trg_UpdateFreelancerRating
ON Reviews
AFTER INSERT, UPDATE, DELETE
AS
BEGIN
    SET NOCOUNT ON;

    UPDATE f
    SET f.avg_rating = ISNULL(r.average_rating, 0)
    FROM Freelancers f
    INNER JOIN (
        SELECT 
            reviewee_id AS freelancer_id,
            AVG(CAST(rating AS DECIMAL(10,2))) AS average_rating
        FROM Reviews
        GROUP BY reviewee_id
    ) r
        ON f.freelancer_id = r.freelancer_id
    WHERE f.freelancer_id IN (
        SELECT reviewee_id FROM inserted
        UNION
        SELECT reviewee_id FROM deleted
    );
END;
GO
SELECT 
    name,
    is_disabled
FROM sys.triggers
WHERE name = 'trg_UpdateFreelancerRating';