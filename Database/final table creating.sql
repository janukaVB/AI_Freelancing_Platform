CREATE DATABASE ProLancelkDB;
GO
USE ProLancelkDB;
GO

 

-- create user table
CREATE TABLE Users (
    user_id         VARCHAR(10)  PRIMARY KEY,
    full_name       VARCHAR(100) NOT NULL,
    email           VARCHAR(120) NOT NULL UNIQUE,
    password_hash   VARCHAR(255) NOT NULL,
    role            VARCHAR(20)  NOT NULL CHECK (role IN ('Freelancer', 'Client', 'Administrator', 'Manager')),
    phone           VARCHAR(25)  NULL,
    location        VARCHAR(100) NULL,
    account_status  VARCHAR(20)  NOT NULL DEFAULT 'Active' CHECK (account_status IN ('Active', 'Pending', 'Suspended')),
    member_since    DATE         NOT NULL DEFAULT CAST(GETDATE() AS DATE)
);


-- crteate Freelancers table
CREATE TABLE Freelancers (
    freelancer_id       VARCHAR(10)  PRIMARY KEY,
    professional_title  VARCHAR(100) NOT NULL,
    bio                 VARCHAR(500) NULL,
    languages           VARCHAR(100) NULL DEFAULT 'English',
    avg_rating          DECIMAL(3,2) NOT NULL DEFAULT 0.00 CHECK (avg_rating BETWEEN 0.00 AND 5.00),
    CONSTRAINT FK_Freelancer_User FOREIGN KEY (freelancer_id) REFERENCES Users(user_id) ON DELETE CASCADE
);


-- create  Clients  table
CREATE TABLE Clients (
    client_id                 VARCHAR(10)  PRIMARY KEY,
    organization_name         VARCHAR(120) NOT NULL,
    organization_description  VARCHAR(500) NULL,
    CONSTRAINT FK_Client_User FOREIGN KEY (client_id) REFERENCES Users(user_id) ON DELETE CASCADE
);


-- create Administrators  table
CREATE TABLE Administrators (
    admin_id      VARCHAR(10) PRIMARY KEY,
    department    VARCHAR(80) NOT NULL DEFAULT 'Platform Operations',
    access_level  VARCHAR(30) NOT NULL DEFAULT 'Full Admin' CHECK (access_level IN ('Full Admin', 'Moderator', 'Support')),
    CONSTRAINT FK_Admin_User FOREIGN KEY (admin_id) REFERENCES Users(user_id) ON DELETE CASCADE
);


-- create Managers  table
CREATE TABLE Managers (
    manager_id       VARCHAR(10) PRIMARY KEY,
    division         VARCHAR(80) NOT NULL DEFAULT 'Analytics & Strategy',
    reporting_scope  VARCHAR(80) NOT NULL DEFAULT 'Platform-Wide',
    CONSTRAINT FK_Manager_User FOREIGN KEY (manager_id) REFERENCES Users(user_id) ON DELETE CASCADE
);


-- create ai category table

CREATE TABLE AI_Categories (
    category_id    VARCHAR(10)  PRIMARY KEY,
    category_name  VARCHAR(80)  NOT NULL UNIQUE,
    description    VARCHAR(300) NULL,
    status         VARCHAR(20)  NOT NULL DEFAULT 'Active' CHECK (status IN ('Active', 'Inactive'))
);

--create ai skills table

CREATE TABLE AI_Skills (
    skill_id     VARCHAR(10)  PRIMARY KEY,
    skill_name   VARCHAR(80)  NOT NULL UNIQUE,
    category     VARCHAR(50)  NOT NULL,
    description  VARCHAR(300) NULL,
    status       VARCHAR(20)  NOT NULL DEFAULT 'Active' CHECK (status IN ('Active', 'Inactive'))
);


-- create Freelancer_Skills table
CREATE TABLE Freelancer_Skills (
    freelancer_id      VARCHAR(10) NOT NULL,
    skill_id           VARCHAR(10) NOT NULL,
    proficiency_level  VARCHAR(20) NOT NULL CHECK (proficiency_level IN ('Beginner', 'Intermediate', 'Advanced', 'Expert')),
    years_experience   INT         NOT NULL DEFAULT 1 CHECK (years_experience >= 0),
    PRIMARY KEY (freelancer_id, skill_id),
    CONSTRAINT FK_FS_Freelancer FOREIGN KEY (freelancer_id) REFERENCES Freelancers(freelancer_id) ON DELETE CASCADE,
    CONSTRAINT FK_FS_Skill      FOREIGN KEY (skill_id)      REFERENCES AI_Skills(skill_id)
);

-- create ai services table

CREATE TABLE AI_Services (
    service_id      VARCHAR(10)   PRIMARY KEY,
    freelancer_id   VARCHAR(10)   NOT NULL,
    category_id     VARCHAR(10)   NOT NULL,
    title           VARCHAR(150)  NOT NULL,
    description     VARCHAR(600)  NOT NULL,
    starting_price  DECIMAL(10,2) NOT NULL CHECK (starting_price > 0),
    delivery_days   INT           NOT NULL CHECK (delivery_days > 0),
    revisions       INT           NOT NULL DEFAULT 2 CHECK (revisions >= 0),
    status          VARCHAR(20)   NOT NULL DEFAULT 'Active' CHECK (status IN ('Active', 'Paused', 'Inactive')),
    CONSTRAINT FK_Service_Freelancer FOREIGN KEY (freelancer_id) REFERENCES Freelancers(freelancer_id),
    CONSTRAINT FK_Service_Category   FOREIGN KEY (category_id)   REFERENCES AI_Categories(category_id)
);



-- create projects table

CREATE TABLE Projects (
    project_id             VARCHAR(10)   PRIMARY KEY,
    client_id              VARCHAR(10)   NOT NULL,
    category_id            VARCHAR(10)   NOT NULL,
    title                  VARCHAR(150)  NOT NULL,
    description            VARCHAR(800)  NOT NULL,
    specific_requirements  VARCHAR(600)  NULL,
    min_budget             DECIMAL(10,2) NOT NULL CHECK (min_budget > 0),
    max_budget             DECIMAL(10,2) NOT NULL,
    posted_date            DATE          NOT NULL DEFAULT CAST(GETDATE() AS DATE),
    deadline               DATE          NOT NULL,
    work_location          VARCHAR(50)   NOT NULL DEFAULT 'Remote',
    status                 VARCHAR(20)   NOT NULL DEFAULT 'Open' CHECK (status IN ('Open', 'Assigned', 'In progress', 'Completed', 'Cancelled')),
    CONSTRAINT CHK_Project_Budget   CHECK (max_budget >= min_budget),
    CONSTRAINT FK_Project_Client    FOREIGN KEY (client_id)   REFERENCES Clients(client_id),
    CONSTRAINT FK_Project_Category  FOREIGN KEY (category_id) REFERENCES AI_Categories(category_id)
);


-- M:N create project skills table
CREATE TABLE Project_Skills (
    project_id  VARCHAR(10) NOT NULL,
    skill_id    VARCHAR(10) NOT NULL,
    PRIMARY KEY (project_id, skill_id),
    CONSTRAINT FK_PS_Project FOREIGN KEY (project_id) REFERENCES Projects(project_id) ON DELETE CASCADE,
    CONSTRAINT FK_PS_Skill   FOREIGN KEY (skill_id)   REFERENCES AI_Skills(skill_id)
);
-- create proposals table

CREATE TABLE Proposals (
    proposal_id              VARCHAR(10)   PRIMARY KEY,
    project_id               VARCHAR(10)   NOT NULL,
    freelancer_id            VARCHAR(10)   NOT NULL,
    proposed_price           DECIMAL(10,2) NOT NULL CHECK (proposed_price > 0),
    estimated_duration_days  INT           NOT NULL CHECK (estimated_duration_days > 0),
    cover_letter             VARCHAR(800)  NOT NULL,
    relevant_experience      VARCHAR(400)  NULL,
    submitted_date           DATE          NOT NULL DEFAULT CAST(GETDATE() AS DATE),
    status                   VARCHAR(20)   NOT NULL DEFAULT 'Submitted' CHECK (status IN ('Submitted', 'Pending', 'Accepted', 'Rejected')),
    CONSTRAINT UQ_Project_Freelancer_Proposal UNIQUE (project_id, freelancer_id),
    CONSTRAINT FK_Proposal_Project    FOREIGN KEY (project_id)    REFERENCES Projects(project_id),
    CONSTRAINT FK_Proposal_Freelancer FOREIGN KEY (freelancer_id) REFERENCES Freelancers(freelancer_id)
);



-- create assignment table

CREATE TABLE Assignments (
    assignment_id     VARCHAR(10)   PRIMARY KEY,
    project_id        VARCHAR(10)   NOT NULL UNIQUE,
    proposal_id       VARCHAR(10)   NOT NULL UNIQUE,
    freelancer_id     VARCHAR(10)   NOT NULL,
    agreed_fee        DECIMAL(10,2) NOT NULL CHECK (agreed_fee > 0),
    assigned_date     DATE          NOT NULL DEFAULT CAST(GETDATE() AS DATE),
    due_date          DATE          NOT NULL,
    progress_percent  INT           NOT NULL DEFAULT 0 CHECK (progress_percent BETWEEN 0 AND 100),
    status            VARCHAR(20)   NOT NULL DEFAULT 'Assigned' CHECK (status IN ('Assigned', 'In progress', 'Completed', 'Cancelled')),
    CONSTRAINT FK_Assign_Project    FOREIGN KEY (project_id)    REFERENCES Projects(project_id),
    CONSTRAINT FK_Assign_Proposal   FOREIGN KEY (proposal_id)   REFERENCES Proposals(proposal_id),
    CONSTRAINT FK_Assign_Freelancer FOREIGN KEY (freelancer_id) REFERENCES Freelancers(freelancer_id)
);


-- Weak Entity : create project milestone table
CREATE TABLE Project_Milestones (
    milestone_id   INT           NOT NULL,
    assignment_id  VARCHAR(10)   NOT NULL,
    title          VARCHAR(150)  NOT NULL,
    due_date       DATE          NOT NULL,
    is_completed   BIT           NOT NULL DEFAULT 0,
    PRIMARY KEY (assignment_id, milestone_id),
    CONSTRAINT FK_Milestone_Assignment FOREIGN KEY (assignment_id) REFERENCES Assignments(assignment_id) ON DELETE CASCADE
);
-- create payment table

CREATE TABLE Payments (
    payment_id         VARCHAR(10)   PRIMARY KEY,
    assignment_id      VARCHAR(10)   NOT NULL,
    amount             DECIMAL(10,2) NOT NULL CHECK (amount > 0),
    payment_date       DATE          NOT NULL DEFAULT CAST(GETDATE() AS DATE),
    payment_reference  VARCHAR(80)   NOT NULL UNIQUE,
    payment_method     VARCHAR(40)   NOT NULL CHECK (payment_method IN ('Bank transfer', 'Credit Card', 'PayPal', 'Stripe')),
    status             VARCHAR(20)   NOT NULL DEFAULT 'Pending' CHECK (status IN ('Paid', 'Pending', 'Failed')),
    CONSTRAINT FK_Payment_Assignment FOREIGN KEY (assignment_id) REFERENCES Assignments(assignment_id)
);

--create review table

CREATE TABLE Reviews (
    review_id      VARCHAR(10)  PRIMARY KEY,
    assignment_id  VARCHAR(10)  NOT NULL,
    reviewer_id    VARCHAR(10)  NOT NULL,
    reviewee_id    VARCHAR(10)  NOT NULL,
    rating         DECIMAL(2,1) NOT NULL CHECK (rating BETWEEN 1.0 AND 5.0),
    comment        VARCHAR(600) NULL,
    review_date    DATE         NOT NULL DEFAULT CAST(GETDATE() AS DATE),
    CONSTRAINT UQ_Assignment_Reviewer UNIQUE (assignment_id, reviewer_id),
    CONSTRAINT CHK_Reviewer_Not_Reviewee CHECK (reviewer_id <> reviewee_id),
    CONSTRAINT FK_Review_Assignment FOREIGN KEY (assignment_id) REFERENCES Assignments(assignment_id),
    CONSTRAINT FK_Review_Reviewer   FOREIGN KEY (reviewer_id)   REFERENCES Users(user_id),
    CONSTRAINT FK_Review_Reviewee   FOREIGN KEY (reviewee_id)   REFERENCES Users(user_id)
);

--create reports tabel

CREATE TABLE Reports (
    report_id         VARCHAR(10)  PRIMARY KEY,
    generated_by      VARCHAR(10)  NOT NULL,
    report_type       VARCHAR(30)  NOT NULL CHECK (report_type IN ('Project', 'Freelancer', 'Client', 'Service', 'Payment', 'Revenue')),
    report_title      VARCHAR(150) NOT NULL,
    date_range_start  DATE         NOT NULL,
    date_range_end    DATE         NOT NULL,
    category_filter   VARCHAR(10)  NULL,
    summary_metrics   VARCHAR(500) NOT NULL,
    generated_at      DATETIME     NOT NULL DEFAULT GETDATE(),
    CONSTRAINT CHK_Report_Dates    CHECK (date_range_end >= date_range_start),
    CONSTRAINT FK_Report_Manager   FOREIGN KEY (generated_by)    REFERENCES Managers(manager_id),
    CONSTRAINT FK_Report_Category  FOREIGN KEY (category_filter) REFERENCES AI_Categories(category_id)
);

--create complaints table

CREATE TABLE Complaints (
    complaint_id      VARCHAR(10)  PRIMARY KEY,
    complainant_id    VARCHAR(10)  NOT NULL,
    accused_user_id   VARCHAR(10)  NOT NULL,
    assignment_id     VARCHAR(10)  NULL,
    handled_by        VARCHAR(10)  NULL,
    category          VARCHAR(40)  NOT NULL CHECK (category IN ('Late Delivery', 'Payment Dispute', 'Quality Issue', 'Policy Violation', 'Communication')),
    description       VARCHAR(600) NOT NULL,
    filed_date        DATE         NOT NULL DEFAULT CAST(GETDATE() AS DATE),
    status            VARCHAR(20)  NOT NULL DEFAULT 'Open' CHECK (status IN ('Open', 'Under Review', 'Resolved', 'Dismissed')),
    resolution_notes  VARCHAR(400) NULL,
    CONSTRAINT CHK_Complainant_Not_Accused CHECK (complainant_id <> accused_user_id),
    CONSTRAINT FK_Complaint_Complainant  FOREIGN KEY (complainant_id)  REFERENCES Users(user_id),
    CONSTRAINT FK_Complaint_Accused      FOREIGN KEY (accused_user_id) REFERENCES Users(user_id),
    CONSTRAINT FK_Complaint_Assignment   FOREIGN KEY (assignment_id)   REFERENCES Assignments(assignment_id),
    CONSTRAINT FK_Complaint_Admin        FOREIGN KEY (handled_by)      REFERENCES Administrators(admin_id)
);



-- 1. Save Admin status notes
ALTER TABLE Users
ADD status_notes VARCHAR(300) NULL;


-- 2. Track when a project originates from "Request service"
ALTER TABLE Projects
ADD service_id VARCHAR(10) NULL,
    CONSTRAINT FK_Project_Service FOREIGN KEY (service_id) REFERENCES AI_Services(service_id);


-- 3. Weak Entity for Service deliverables
CREATE TABLE Service_Deliverables (
    service_id        VARCHAR(10)  NOT NULL,
    item_no           INT          NOT NULL,
    deliverable_text  VARCHAR(200) NOT NULL,
    PRIMARY KEY (service_id, item_no),
    CONSTRAINT FK_SD_Service FOREIGN KEY (service_id) REFERENCES AI_Services(service_id) ON DELETE CASCADE
);


-- 4. Allow Reviews to also link to a Service listing
ALTER TABLE Reviews
ADD service_id VARCHAR(10) NULL,
    CONSTRAINT FK_Review_Service FOREIGN KEY (service_id) REFERENCES AI_Services(service_id);


 -- 5. Add outstanding amount for payment tracking
ALTER TABLE Assignments
ADD outstanding_amount DECIMAL(10,2) NULL;
