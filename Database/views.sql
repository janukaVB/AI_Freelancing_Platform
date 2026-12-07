--View 1 – Freelancer Project Summary
USE ProLancelkDB;
GO

CREATE OR ALTER VIEW vw_FreelancerProjectSummary
AS
SELECT
    f.freelancer_id,
    u.full_name AS freelancer_name,
    p.project_id,
    p.title AS project_title,
    a.agreed_fee,
    a.status AS assignment_status,
    a.progress_percent,
    a.due_date
FROM Assignments a
INNER JOIN Freelancers f
    ON a.freelancer_id = f.freelancer_id
INNER JOIN Users u
    ON f.freelancer_id = u.user_id
INNER JOIN Projects p
    ON a.project_id = p.project_id;
GO
SELECT *
FROM vw_FreelancerProjectSummary;

--View 2 – Project Payment Summary.
USE ProLancelkDB;
GO

CREATE OR ALTER VIEW vw_ProjectPaymentSummary
AS
SELECT
    p.project_id,
    p.title AS project_title,
    a.assignment_id,
    a.agreed_fee,
    ISNULL(SUM(CASE 
        WHEN pay.status = 'Paid' THEN pay.amount 
        ELSE 0 
    END), 0) AS total_paid,
    a.outstanding_amount,
    CASE
        WHEN a.outstanding_amount = 0 THEN 'Paid'
        ELSE 'Pending'
    END AS payment_status
FROM Projects p
INNER JOIN Assignments a
    ON p.project_id = a.project_id
LEFT JOIN Payments pay
    ON a.assignment_id = pay.assignment_id
GROUP BY
    p.project_id,
    p.title,
    a.assignment_id,
    a.agreed_fee,
    a.outstanding_amount;
GO
SELECT *
FROM vw_ProjectPaymentSummary;

--View 3 — Client Project Summary
USE ProLancelkDB;
GO

CREATE OR ALTER VIEW vw_ClientProjectSummary
AS
SELECT
    c.client_id,
    u.full_name AS client_name,
    p.project_id,
    p.title AS project_title,
    p.min_budget,
    p.max_budget,
    p.posted_date,
    p.deadline,
    p.status AS project_status
FROM Clients c
INNER JOIN Users u
    ON c.client_id = u.user_id
INNER JOIN Projects p
    ON c.client_id = p.client_id;
GO
SELECT *
FROM vw_ClientProjectSummary;