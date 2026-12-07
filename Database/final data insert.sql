USE ProLancelkDB;
GO

-- Freelancers / -- Clients / -- Administrators/ -- Managers 
INSERT INTO Users (user_id, full_name, email, password_hash, role, phone, location, account_status, member_since, status_notes) VALUES
('U-101', 'Alex Morgan',      'alex@prolance.lk',    'hash_pw_101', 'Freelancer',    '+94 77 101 0001', 'Colombo, Sri Lanka',    'Active',    '2026-01-10', 'Verified Top AI Engineer'),
('U-102', 'Maya Fernando',    'maya@prolance.lk',    'hash_pw_102', 'Freelancer',    '+94 77 102 0002', 'Kandy, Sri Lanka',      'Active',    '2026-01-12', 'Verified NLP Specialist'),
('U-103', 'Nora Silva',       'nora@prolance.lk',    'hash_pw_103', 'Freelancer',    '+94 77 103 0003', 'Galle, Sri Lanka',      'Pending',   '2026-01-15', 'Awaiting portfolio review'),
('U-104', 'Ethan Park',       'ethan@prolance.lk',   'hash_pw_104', 'Freelancer',    '+94 77 104 0004', 'Colombo, Sri Lanka',    'Suspended', '2026-01-18', 'Temporary hold for ID check'),
('U-105', 'Amaya Perera',     'amaya@prolance.lk',   'hash_pw_105', 'Freelancer',    '+94 77 105 0005', 'Colombo, Sri Lanka',    'Active',    '2026-01-20', 'Active Computer Vision Pro'),
('U-106', 'Nimal Silva',      'nimal@prolance.lk',   'hash_pw_106', 'Freelancer',    '+94 77 106 0006', 'Negombo, Sri Lanka',    'Active',    '2026-01-22', 'Verified Data Scientist'),
('U-107', 'Kavindi Jay',      'kavindi@prolance.lk', 'hash_pw_107', 'Freelancer',    '+94 77 107 0007', 'Kurunegala, Sri Lanka', 'Active',    '2026-01-25', 'Active Chatbot Developer'),
('U-108', 'Dilan Fernando',   'dilan@prolance.lk',   'hash_pw_108', 'Freelancer',    '+94 77 108 0008', 'Moratuwa, Sri Lanka',   'Active',    '2026-01-28', 'MLOps & Cloud Specialist'),
('U-109', 'Rashmi De Silva',  'rashmi@prolance.lk',  'hash_pw_109', 'Freelancer',    '+94 77 109 0009', 'Colombo, Sri Lanka',    'Active',    '2026-02-01', 'Generative AI Consultant'),
('U-110', 'Tharindu Raj',     'tharindu@prolance.lk','hash_pw_110', 'Freelancer',    '+94 77 110 0010', 'Matara, Sri Lanka',     'Active',    '2026-02-03', 'Speech & Audio AI Expert'),

('U-201', 'Sarah Jenkins',    'sarah@novatech.lk',   'hash_pw_201', 'Client',        '+94 71 201 0001', 'Colombo, Sri Lanka',    'Active',    '2026-01-05', 'Enterprise Corporate Client'),
('U-202', 'Kasun Bandara',    'kasun@ceylonmart.lk', 'hash_pw_202', 'Client',        '+94 71 202 0002', 'Kandy, Sri Lanka',      'Active',    '2026-01-08', 'Verified E-Commerce Partner'),
('U-203', 'Dilini Wickrama',  'dilini@medilink.lk',  'hash_pw_203', 'Client',        '+94 71 203 0003', 'Colombo, Sri Lanka',    'Active',    '2026-01-11', 'Healthcare Tech Client'),
('U-204', 'Rohan Dias',       'rohan@finpulse.lk',   'hash_pw_204', 'Client',        '+94 71 204 0004', 'Colombo, Sri Lanka',    'Active',    '2026-01-14', 'FinTech Analytics Client'),
('U-205', 'Chamari Guna',     'chamari@eduspark.lk', 'hash_pw_205', 'Client',        '+94 71 205 0005', 'Galle, Sri Lanka',      'Active',    '2026-01-17', 'EdTech Startup Founder'),
('U-206', 'Nuwan Jayasuriya', 'nuwan@agrisense.lk',  'hash_pw_206', 'Client',        '+94 71 206 0006', 'Anuradhapura, SL',      'Active',    '2026-01-19', 'AgriTech Vision Client'),
('U-207', 'Thilini Peiris',   'thilini@lankabank.lk','hash_pw_207', 'Client',        '+94 71 207 0007', 'Colombo, Sri Lanka',    'Active',    '2026-01-21', 'Banking Automation Lead'),
('U-208', 'Sahan Rathnayake', 'sahan@logix.lk',      'hash_pw_208', 'Client',        '+94 71 208 0008', 'Negombo, Sri Lanka',    'Active',    '2026-01-24', 'Supply Chain Forecasting'),
('U-209', 'Isuri Senanayake', 'isuri@travelceylon.lk','hash_pw_209','Client',        '+94 71 209 0009', 'Colombo, Sri Lanka',    'Active',    '2026-01-27', 'Tourism AI Concierge'),
('U-210', 'Malith Kumara',    'malith@greengrid.lk', 'hash_pw_210', 'Client',        '+94 71 210 0010', 'Kurunegala, SL',        'Active',    '2026-01-30', 'Smart Energy Analytics'),

('U-301', 'Naduni Kalani',    'admin1@prolance.lk',  'hash_pw_301', 'Administrator', '+94 76 301 0001', 'Colombo, Sri Lanka',    'Active',    '2026-01-01', 'Lead System Administrator'),
('U-302', 'Charith Mendis',   'admin2@prolance.lk',  'hash_pw_302', 'Administrator', '+94 76 302 0002', 'Colombo, Sri Lanka',    'Active',    '2026-01-02', 'Trust & Safety Moderator'),
('U-303', 'Piumi Karuna',     'admin3@prolance.lk',  'hash_pw_303', 'Administrator', '+94 76 303 0003', 'Kandy, Sri Lanka',      'Active',    '2026-01-03', 'User Support Admin'),

('U-401', 'Harsha Wijesinghe','manager1@prolance.lk','hash_pw_401', 'Manager',       '+94 75 401 0001', 'Colombo, Sri Lanka',    'Active',    '2026-01-01', 'Head of Platform Analytics'),
('U-402', 'Sachini Abey',     'manager2@prolance.lk','hash_pw_402', 'Manager',       '+94 75 402 0002', 'Colombo, Sri Lanka',    'Active',    '2026-01-02', 'Revenue & Finance Manager'),
('U-403', 'Gayan Samara',     'manager3@prolance.lk','hash_pw_403', 'Manager',       '+94 75 403 0003', 'Galle, Sri Lanka',      'Active',    '2026-01-03', 'Operations Quality Manager');
GO

SELECT * FROM Users;

-- 2. AI_CATEGORIES 
INSERT INTO AI_Categories (category_id, category_name, description, status) VALUES
('CAT-01', 'Generative AI & LLMs',       'Custom GPT bots, RAG pipelines, and fine-tuned language models', 'Active'),
('CAT-02', 'Computer Vision',            'Object detection, medical imaging, OCR, and video analytics',     'Active'),
('CAT-03', 'Natural Language Processing','Sentiment analysis, text classification, and translation',      'Active'),
('CAT-04', 'Predictive Analytics',       'Demand forecasting, churn prediction, and tabular ML',          'Active'),
('CAT-05', 'AI Chatbots & Agents',       'Customer support bots, WhatsApp AI, and autonomous agents',     'Active'),
('CAT-06', 'Speech & Audio AI',          'Speech-to-text, Sinhala/Tamil voice synthesis, and cloning',    'Active'),
('CAT-07', 'Recommendation Systems',     'Personalized e-commerce and media recommendation engines',     'Active'),
('CAT-08', 'MLOps & Model Deployment',   'Docker, Kubernetes, AWS/Azure ML pipelines, and monitoring',    'Active'),
('CAT-09', 'AI Data Engineering',        'Data labeling, ETL pipelines, and vector database setup',       'Active'),
('CAT-10', 'AI Strategy & Consulting',   'Feasibility audits, AI roadmaps, and compliance reviews',       'Inactive');

SELECT * FROM AI_Categories;

-- 3. AI_SKILLS 
INSERT INTO AI_Skills (skill_id, skill_name, category, description, status) VALUES
('SKL-01', 'Python & PyTorch',       'Deep Learning',      'Deep neural network design and GPU training',           'Active'),
('SKL-02', 'LangChain & RAG',        'Generative AI',      'Retrieval-augmented generation and vector search',      'Active'),
('SKL-03', 'OpenAI & Claude APIs',   'Generative AI',      'Prompt engineering, function calling, and agents',      'Active'),
('SKL-04', 'YOLOv8 & OpenCV',        'Computer Vision',    'Real-time object detection and image processing',       'Active'),
('SKL-05', 'Hugging Face Transformers','NLP',                'Fine-tuning BERT, Llama, and multilingual models',     'Active'),
('SKL-06', 'Scikit-Learn & XGBoost', 'Machine Learning',   'Tabular regression, classification, and forecasting',   'Active'),
('SKL-07', 'TensorFlow & Keras',     'Deep Learning',      'Production neural networks and TFLite mobile models',   'Active'),
('SKL-08', 'Pinecone & ChromaDB',    'Vector Databases',   'Semantic embeddings indexing and similarity retrieval', 'Active'),
('SKL-09', 'Docker & AWS SageMaker', 'MLOps',              'Containerized model serving and CI/CD pipelines',       'Active'),
('SKL-10', 'Whisper & TTS',          'Speech AI',          'Automatic speech recognition and voice cloning',        'Active');
SELECT * FROM AI_Skills;

-- 4. FREELANCERS 
INSERT INTO Freelancers (freelancer_id, professional_title, bio, languages, avg_rating) VALUES
('U-101', 'Senior LLM & RAG Architect',        '6+ years building enterprise RAG systems and fine-tuned LLMs.',     'English, Sinhala',        4.90),
('U-102', 'NLP & Multilingual AI Engineer',    'Specialist in Sinhala/English NLP and text classification.',       'English, Sinhala, Tamil', 4.85),
('U-103', 'Junior Computer Vision Developer',  'Building OpenCV and YOLO inspection tools for manufacturing.',     'English, Sinhala',        4.20),
('U-104', 'Deep Learning Researcher',          'Focused on neural architecture optimization and PyTorch.',         'English',                 4.10),
('U-105', 'Lead Computer Vision Specialist',   'Medical imaging, defect detection, and real-time video AI.',       'English, Sinhala',        4.95),
('U-106', 'Predictive Analytics & ML Scientist','Time-series forecasting and credit scoring models.',              'English, Sinhala',        4.75),
('U-107', 'Conversational AI & Bot Builder',   'Omnichannel WhatsApp, Web, and Telegram AI assistants.',           'English, Sinhala, Tamil', 4.80),
('U-108', 'MLOps & Cloud AI Engineer',         'Scalable model deployment on AWS, Azure, and Kubernetes.',         'English',                 4.70),
('U-109', 'Generative AI & Agent Developer',   'Multi-agent workflows, LangGraph, and automated research tools.',  'English, Sinhala',        4.88),
('U-110', 'Speech & Audio AI Specialist',      'Custom Whisper transcription and neural voice synthesis.',         'English, Sinhala',        4.65);
SELECT * FROM Freelancers;


-- 5. CLIENTS 
INSERT INTO Clients (client_id, organization_name, organization_description) VALUES
('U-201', 'NovaTech Solutions Lanka', 'Enterprise software company integrating AI copilots'),
('U-202', 'CeylonMart E-Commerce',    'Online retail marketplace seeking smart recommendations'),
('U-203', 'MediLink Diagnostics',     'Private healthcare network adopting AI radiology tools'),
('U-204', 'FinPulse Capital',         'Digital lending and credit risk analytics firm'),
('U-205', 'EduSpark Academy',         'Online learning platform building AI tutors'),
('U-206', 'AgriSense Holdings',       'Smart agriculture company monitoring crop health via drones'),
('U-207', 'LankaTrust Bank PLC',      'Commercial bank automating customer support & KYC'),
('U-208', 'LogiX Freight Systems',    'Regional logistics and route optimization provider'),
('U-209', 'TravelCeylon Tours',       'Inbound tourism agency offering multilingual AI guides'),
('U-210', 'GreenGrid Energy',         'Solar microgrid operator forecasting power demand');

SELECT * FROM Clients;

-- 6. ADMINISTRATORS 
INSERT INTO Administrators (admin_id, department, access_level) VALUES
('U-301', 'Platform Operations', 'Full Admin'),
('U-302', 'Trust & Compliance',  'Moderator'),
('U-303', 'User Onboarding',     'Support');
SELECT * FROM Administrators;

-- 7. MANAGERS 
INSERT INTO Managers (manager_id, division, reporting_scope) VALUES
('U-401', 'Analytics & Strategy', 'Platform-Wide'),
('U-402', 'Finance & Revenue',    'Payments & Escrow'),
('U-403', 'Quality Assurance',    'Projects & Delivery');
SELECT * FROM Managers;

-- 8. FREELANCER_SKILLS 
INSERT INTO Freelancer_Skills (freelancer_id, skill_id, proficiency_level, years_experience) VALUES
('U-101', 'SKL-02', 'Expert',       4),
('U-101', 'SKL-03', 'Expert',       5),
('U-102', 'SKL-05', 'Expert',       5),
('U-103', 'SKL-04', 'Intermediate', 2),
('U-104', 'SKL-01', 'Advanced',     4),
('U-105', 'SKL-04', 'Expert',       6),
('U-105', 'SKL-01', 'Expert',       6),
('U-106', 'SKL-06', 'Expert',       5),
('U-107', 'SKL-03', 'Advanced',     3),
('U-108', 'SKL-09', 'Expert',       5),
('U-109', 'SKL-02', 'Expert',       3),
('U-110', 'SKL-10', 'Advanced',     4);

SELECT * FROM Freelancer_Skills;


-- 9. AI_SERVICES 
INSERT INTO AI_Services (service_id, freelancer_id, category_id, title, description, starting_price, delivery_days, revisions, status) VALUES
('SRV-01', 'U-101', 'CAT-01', 'Custom Enterprise RAG Knowledge Chatbot',   'Build a private document Q&A bot using LangChain, OpenAI, and Pinecone.',   450.00, 7,  3, 'Active'),
('SRV-02', 'U-102', 'CAT-03', 'Sinhala & English Sentiment Analyzer API',  'Fine-tuned transformer model for local social media and review analysis.', 320.00, 5,  2, 'Active'),
('SRV-03', 'U-105', 'CAT-02', 'Real-Time YOLOv8 Quality Inspection System', 'Custom object detection pipeline for factory assembly line cameras.',      650.00, 10, 3, 'Active'),
('SRV-04', 'U-106', 'CAT-04', 'Sales & Inventory Demand Forecasting Model','XGBoost & Prophet time-series forecasting dashboard with CSV export.',     380.00, 6,  2, 'Active'),
('SRV-05', 'U-107', 'CAT-05', '24/7 WhatsApp & Web AI Customer Agent',     'Automated booking and FAQ bot integrated with your CRM and WhatsApp API.',  290.00, 4,  3, 'Active'),
('SRV-06', 'U-110', 'CAT-06', 'Multilingual Call Center Speech-to-Text',   'Fine-tuned Whisper pipeline for call transcription and summary generation.', 410.00, 7,  2, 'Active'),
('SRV-07', 'U-106', 'CAT-07', 'E-Commerce Product Recommendation Engine',   'Collaborative filtering & vector similarity API to boost cart size.',      520.00, 8,  2, 'Active'),
('SRV-08', 'U-108', 'CAT-08', 'Production ML Model Docker & AWS Deployment','End-to-end FastAPI + Docker + AWS SageMaker deployment with monitoring.',  350.00, 5,  2, 'Active'),
('SRV-09', 'U-109', 'CAT-09', 'Vector Database & Document ETL Pipeline',   'Automated PDF chunking, embedding generation, and ChromaDB/Pinecone setup.', 260.00, 4,  2, 'Active'),
('SRV-10', 'U-101', 'CAT-01', 'Private Local Llama-3 Fine-Tuning Setup',   'On-premise open-source LLM fine-tuning on your proprietary dataset.',      750.00, 12, 3, 'Paused');


SELECT * FROM AI_Services

-- 10. SERVICE_DELIVERABLES ( Weak Entity)
INSERT INTO Service_Deliverables (service_id, item_no, deliverable_text) VALUES
('SRV-01', 1, 'Full Python FastAPI backend + Vector DB ingestion script'),
('SRV-01', 2, 'Web chat widget ready to embed on your site'),
('SRV-02', 1, 'REST API endpoint with batch sentiment scoring'),
('SRV-03', 1, 'Trained YOLOv8 weights (.pt & ONNX) + RTSP camera script'),
('SRV-03', 2, 'Accuracy evaluation report & confusion matrix'),
('SRV-04', 1, 'Trained forecasting model + 90-day prediction notebook'),
('SRV-05', 1, 'Configured WhatsApp Cloud API webhook & prompt flows'),
('SRV-06', 1, 'Whisper transcription pipeline with speaker diarization'),
('SRV-07', 1, 'Real-time recommendation REST API + integration guide'),
('SRV-08', 1, 'Production Dockerfile, CI/CD workflow & AWS deployment'),
('SRV-09', 1, 'Automated PDF/DOCX ingestion & embedding pipeline'),
('SRV-10', 1, 'LoRA adapter weights & local vLLM inference server setup');

SELECT * FROM Service_Deliverables;

-- 11. PROJECTS 
INSERT INTO Projects (project_id, client_id, category_id, title, description, specific_requirements, min_budget, max_budget, posted_date, deadline, work_location, status, service_id) VALUES
('PRJ-01', 'U-201', 'CAT-01', 'Internal HR Policy RAG Assistant',       'Need a secure chatbot answering employee HR questions from 200 PDFs.', 'Must cite exact PDF page numbers; zero data retention.', 500.00,  800.00,  '2026-02-01', '2026-02-20', 'Remote', 'Completed',   'SRV-01'),
('PRJ-02', 'U-202', 'CAT-07', 'Personalized Grocery Recommender',      'Recommend items at checkout based on Sri Lankan shopper baskets.',      'Latency under 150ms; REST API in Python.',               600.00,  950.00,  '2026-02-03', '2026-02-25', 'Remote', 'Completed',   'SRV-07'),
('PRJ-03', 'U-203', 'CAT-02', 'Chest X-Ray Anomaly Pre-Screener',      'Flag potential anomalies in X-ray scans to prioritize radiologist review.','DICOM support; sensitivity above 94%.',                  900.00,  1400.00, '2026-02-05', '2026-03-05', 'Hybrid', 'In progress', 'SRV-03'),
('PRJ-04', 'U-204', 'CAT-04', 'Micro-Loan Default Risk Scoring Model', 'Predict 30-day default probability from mobile transaction history.',    'SHAP explainability charts required for compliance.',    700.00,  1100.00, '2026-02-07', '2026-03-01', 'Remote', 'In progress', 'SRV-04'),
('PRJ-05', 'U-205', 'CAT-01', 'A/L Physics AI Study Tutor',            'Interactive Socratic tutor helping students solve past paper problems.',   'Supports LaTeX math equations and step hints.',          450.00,  750.00,  '2026-02-09', '2026-03-04', 'Remote', 'In progress', NULL),
('PRJ-06', 'U-206', 'CAT-02', 'Drone Tea Leaf Blight Detector',        'Detect blister blight disease from drone RGB imagery over estates.',      'Export model to run offline on edge device.',            800.00,  1250.00, '2026-02-11', '2026-03-10', 'On-site','Assigned',    NULL),
('PRJ-07', 'U-207', 'CAT-05', 'Trilingual Banking WhatsApp Concierge', 'Answer branch hours, card rates, and loan eligibility in 3 languages.',   'Sinhala, Tamil, and English support required.',          550.00,  900.00,  '2026-02-13', '2026-03-08', 'Remote', 'Assigned',    'SRV-05'),
('PRJ-08', 'U-208', 'CAT-04', 'Colombo Port Container Delay Predictor', 'Forecast customs clearance and delivery delays using historical logs.',   'Deliver Python API + PowerBI compatible output.',        650.00,  1000.00, '2026-02-15', '2026-03-15', 'Remote', 'Open',        NULL),
('PRJ-09', 'U-209', 'CAT-06', 'Voice-Guided Safari Audio Tour App',    'Generate natural English & German audio guides from GPS coordinates.',    'Low-latency TTS API with offline caching.',              400.00,  650.00,  '2026-02-17', '2026-03-18', 'Remote', 'Open',        'SRV-06'),
('PRJ-10', 'U-210', 'CAT-08', 'Solar Forecast MLOps Pipeline',         'Containerize and auto-retrain our existing solar yield model weekly.',   'AWS SageMaker + GitHub Actions CI/CD.',                  500.00,  850.00,  '2026-02-19', '2026-03-20', 'Remote', 'Open',        'SRV-08');

SELECT * FROM Projects;


-- 12. PROJECT_SKILLS 
INSERT INTO Project_Skills (project_id, skill_id) VALUES
('PRJ-01', 'SKL-02'),
('PRJ-01', 'SKL-08'),
('PRJ-02', 'SKL-06'),
('PRJ-03', 'SKL-01'),
('PRJ-03', 'SKL-04'),
('PRJ-04', 'SKL-06'),
('PRJ-05', 'SKL-03'),
('PRJ-06', 'SKL-04'),
('PRJ-07', 'SKL-03'),
('PRJ-08', 'SKL-06'),
('PRJ-09', 'SKL-10'),
('PRJ-10', 'SKL-09');

SELECT * FROM Project_Skills;

-- 13. PROPOSALS 
INSERT INTO Proposals (proposal_id, project_id, freelancer_id, proposed_price, estimated_duration_days, cover_letter, relevant_experience, submitted_date, status) VALUES
('PRP-01', 'PRJ-01', 'U-101', 650.00,  14, 'I will build a citation-backed RAG pipeline using LangChain and Pinecone.', 'Built 4 enterprise HR & legal RAG bots.',        '2026-02-02', 'Accepted'),
('PRP-02', 'PRJ-02', 'U-106', 780.00,  18, 'I can deliver a sub-100ms hybrid recommender trained on your order logs.',  'Deployed retail recommender for 50k SKUs.',       '2026-02-04', 'Accepted'),
('PRP-03', 'PRJ-03', 'U-105', 1150.00, 25, 'I specialize in DICOM medical imaging and high-sensitivity CNN detectors.', 'Published medical CV models with 96% recall.',   '2026-02-06', 'Accepted'),
('PRP-04', 'PRJ-04', 'U-106', 900.00,  20, 'I will build an XGBoost credit scorecard with full SHAP explainability.',   '5 years in FinTech risk modeling.',              '2026-02-08', 'Accepted'),
('PRP-05', 'PRJ-05', 'U-109', 600.00,  21, 'I will create a multi-step Socratic physics tutor with LaTeX rendering.',    'Built AI tutoring agents for STEM curricula.',   '2026-02-10', 'Accepted'),
('PRP-06', 'PRJ-06', 'U-105', 1050.00, 24, 'I will train an edge-optimized YOLOv8 model for drone blight detection.',   'Experienced in agricultural drone vision.',      '2026-02-12', 'Accepted'),
('PRP-07', 'PRJ-07', 'U-107', 720.00,  18, 'I can deploy a trilingual WhatsApp banking bot with strict guardrails.',     'Built trilingual bots for Sri Lankan enterprises.','2026-02-14', 'Accepted'),
('PRP-08', 'PRJ-08', 'U-106', 820.00,  20, 'I can model port dwell times using gradient boosting and weather features.',  'Logistics forecasting experience in Colombo.',   '2026-02-16', 'Submitted'),
('PRP-09', 'PRJ-09', 'U-110', 520.00,  15, 'I will build a neural TTS pipeline with offline mobile audio caching.',     'Developed multilingual audio guide systems.',    '2026-02-18', 'Submitted'),
('PRP-10', 'PRJ-01', 'U-109', 700.00,  16, 'Happy to implement a LangGraph HR assistant with role-based access.',       '3 years building RAG knowledge bases.',          '2026-02-02', 'Rejected');

SELECT * FROM Proposals;


-- 14. ASSIGNMENTS 
-- First add 3 quick assigned projects (PRJ-11 to PRJ-13) & proposals (PRP-11 to PRP-13) so Assignments has 10 full rows!
INSERT INTO Projects (project_id, client_id, category_id, title, description, specific_requirements, min_budget, max_budget, posted_date, deadline, work_location, status, service_id) VALUES
('PRJ-11', 'U-201', 'CAT-03', 'Customer Ticket Auto-Tagger',      'Classify incoming support emails into 12 urgency queues.',  'Accuracy > 92%; FastAPI endpoint.',      300.00, 500.00, '2026-02-04', '2026-02-22', 'Remote', 'Completed',   'SRV-02'),
('PRJ-12', 'U-202', 'CAT-09', 'Product Catalog Vector Search',    'Semantic search bar for 30,000 retail products.',           'ChromaDB/Pinecone + typo tolerance.',    350.00, 600.00, '2026-02-06', '2026-02-26', 'Remote', 'Completed',   'SRV-09'),
('PRJ-13', 'U-204', 'CAT-08', 'Fraud Model CI/CD Deployment',     'Automate retraining and canary rollout for fraud model.',   'Docker + AWS SageMaker pipelines.',      450.00, 750.00, '2026-02-08', '2026-02-28', 'Remote', 'In progress', 'SRV-08');


INSERT INTO Proposals (proposal_id, project_id, freelancer_id, proposed_price, estimated_duration_days, cover_letter, relevant_experience, submitted_date, status) VALUES
('PRP-11', 'PRJ-11', 'U-102', 400.00, 12, 'I will fine-tune a transformer classifier for your 12 support queues.', 'NLP classification specialist.', '2026-02-05', 'Accepted'),
('PRP-12', 'PRJ-12', 'U-109', 480.00, 14, 'I will build a hybrid semantic + keyword search API for your catalog.',  'Vector search architect.',       '2026-02-07', 'Accepted'),
('PRP-13', 'PRJ-13', 'U-108', 600.00, 15, 'I will set up automated SageMaker pipelines with drift alerts.',         'Senior MLOps engineer.',         '2026-02-09', 'Accepted');


INSERT INTO Assignments (assignment_id, project_id, proposal_id, freelancer_id, agreed_fee, assigned_date, due_date, progress_percent, status) VALUES
('ASN-01', 'PRJ-01', 'PRP-01', 'U-101', 650.00,  '2026-02-03', '2026-02-20', 100, 'Completed'),
('ASN-02', 'PRJ-02', 'PRP-02', 'U-106', 780.00,  '2026-02-05', '2026-02-25', 100, 'Completed'),
('ASN-03', 'PRJ-03', 'PRP-03', 'U-105', 1150.00, '2026-02-07', '2026-03-05', 65,  'In progress'),
('ASN-04', 'PRJ-04', 'PRP-04', 'U-106', 900.00,  '2026-02-09', '2026-03-01', 70,  'In progress'),
('ASN-05', 'PRJ-05', 'PRP-05', 'U-109', 600.00,  '2026-02-11', '2026-03-04', 50,  'In progress'),
('ASN-06', 'PRJ-06', 'PRP-06', 'U-105', 1050.00, '2026-02-13', '2026-03-10', 20,  'Assigned'),
('ASN-07', 'PRJ-07', 'PRP-07', 'U-107', 720.00,  '2026-02-15', '2026-03-08', 15,  'Assigned'),
('ASN-08', 'PRJ-11', 'PRP-11', 'U-102', 400.00,  '2026-02-06', '2026-02-22', 100, 'Completed'),
('ASN-09', 'PRJ-12', 'PRP-12', 'U-109', 480.00,  '2026-02-08', '2026-02-26', 100, 'Completed'),
('ASN-10', 'PRJ-13', 'PRP-13', 'U-108', 600.00,  '2026-02-10', '2026-02-28', 60,  'In progress');
SELECT * FROM Assignments;


-- 15. PROJECT_MILESTONES ( Weak Entity)
INSERT INTO Project_Milestones (milestone_id, assignment_id, title, due_date, is_completed) VALUES
(1, 'ASN-01', 'PDF Chunking & Vector Index Setup',     '2026-02-10', 1),
(2, 'ASN-01', 'RAG Citation UI & Final Handover',      '2026-02-20', 1),
(1, 'ASN-02', 'Basket Data Cleaning & Model Training', '2026-02-14', 1),
(2, 'ASN-02', 'Production REST API Integration',       '2026-02-25', 1),
(1, 'ASN-03', 'DICOM Preprocessing Pipeline',          '2026-02-18', 1),
(2, 'ASN-03', 'Clinical Sensitivity Validation',       '2026-03-05', 0),
(1, 'ASN-04', 'Feature Engineering & XGBoost Baseline','2026-02-19', 1),
(2, 'ASN-04', 'SHAP Compliance Dashboard',             '2026-03-01', 0),
(1, 'ASN-05', 'Physics Syllabus Prompt Architecture',  '2026-02-21', 1),
(1, 'ASN-08', 'Transformer Fine-Tuning & Eval',        '2026-02-22', 1),
(1, 'ASN-09', '30k SKU Embedding Indexing',            '2026-02-26', 1),
(1, 'ASN-10', 'Docker Container & SageMaker Endpoint', '2026-02-28', 0);
SELECT * FROM Project_Milestones ;


-- 16. PAYMENTS 
INSERT INTO Payments (payment_id, assignment_id, amount, payment_date, payment_reference, payment_method, status) VALUES
('PAY-01', 'ASN-01', 650.00,  '2026-02-20', 'TXN-PLK-20260220-01', 'Bank transfer', 'Paid'),
('PAY-02', 'ASN-02', 780.00,  '2026-02-25', 'TXN-PLK-20260225-02', 'Stripe',        'Paid'),
('PAY-03', 'ASN-08', 400.00,  '2026-02-22', 'TXN-PLK-20260222-03', 'Credit Card',   'Paid'),
('PAY-04', 'ASN-09', 480.00,  '2026-02-26', 'TXN-PLK-20260226-04', 'PayPal',        'Paid'),
('PAY-05', 'ASN-03', 575.00,  '2026-02-18', 'TXN-PLK-20260218-05', 'Bank transfer', 'Paid'),
('PAY-06', 'ASN-03', 575.00,  '2026-03-05', 'TXN-PLK-20260305-06', 'Bank transfer', 'Pending'),
('PAY-07', 'ASN-04', 450.00,  '2026-02-19', 'TXN-PLK-20260219-07', 'Stripe',        'Paid'),
('PAY-08', 'ASN-05', 300.00,  '2026-02-21', 'TXN-PLK-20260221-08', 'Credit Card',   'Pending'),
('PAY-09', 'ASN-06', 525.00,  '2026-02-24', 'TXN-PLK-20260224-09', 'Bank transfer', 'Pending'),
('PAY-10', 'ASN-10', 600.00,  '2026-02-28', 'TXN-PLK-20260228-10', 'Stripe',        'Failed');
SELECT * FROM  Payments;

-- 17. REVIEWS 
INSERT INTO Reviews (review_id, assignment_id, reviewer_id, reviewee_id, rating, comment, review_date, service_id) VALUES
('REV-01', 'ASN-01', 'U-201', 'U-101', 5.0, 'Alex delivered an accurate HR RAG bot ahead of schedule!',          '2026-02-21', 'SRV-01'),
('REV-02', 'ASN-01', 'U-101', 'U-201', 5.0, 'Clear requirements and prompt milestone approvals from NovaTech.',    '2026-02-21', NULL),
('REV-03', 'ASN-02', 'U-202', 'U-106', 4.8, 'Recommendation engine boosted checkout add-ons within days.',      '2026-02-26', 'SRV-07'),
('REV-04', 'ASN-02', 'U-106', 'U-202', 4.9, 'Great dataset documentation and responsive engineering team.',     '2026-02-26', NULL),
('REV-05', 'ASN-08', 'U-201', 'U-102', 4.9, 'Maya nailed Sinhala & English ticket routing with 95% accuracy.',   '2026-02-23', 'SRV-02'),
('REV-06', 'ASN-08', 'U-102', 'U-201', 5.0, 'Smooth collaboration and fast feedback on edge cases.',            '2026-02-23', NULL),
('REV-07', 'ASN-09', 'U-202', 'U-109', 4.9, 'Semantic catalog search handles spelling mistakes effortlessly.',  '2026-02-27', 'SRV-09'),
('REV-08', 'ASN-09', 'U-109', 'U-202', 4.8, 'Very organized client, clear API specs from day one.',             '2026-02-27', NULL),
('REV-09', 'ASN-03', 'U-203', 'U-105', 5.0, 'Milestone 1 DICOM pipeline exceeded our clinical benchmarks.',     '2026-02-20', 'SRV-03'),
('REV-10', 'ASN-04', 'U-204', 'U-106', 4.7, 'Solid baseline scorecard and clear SHAP feature explanations.',    '2026-02-22', 'SRV-04');
SELECT * FROM Reviews;

-- 18. REPORTS 
INSERT INTO Reports (report_id, generated_by, report_type, report_title, date_range_start, date_range_end, category_filter, summary_metrics) VALUES
('RPT-01', 'U-401', 'Project',    'February Generative AI Project Volume',     '2026-02-01', '2026-02-28', 'CAT-01', 'Total Projects: 3 | Completed: 2 | Avg Budget: $716.67'),
('RPT-02', 'U-402', 'Revenue',    'Q1 Platform Escrow & Fee Revenue Summary',  '2026-01-01', '2026-02-28', NULL,     'Gross Volume: $5,335.00 | Paid: $3,335.00 | Pending: $1,400.00'),
('RPT-03', 'U-401', 'Freelancer', 'Top Rated AI Freelancers Leaderboard',      '2026-01-01', '2026-02-28', NULL,     'Active Freelancers: 8 | Avg Rating: 4.71 | Top Skill: RAG & CV'),
('RPT-04', 'U-403', 'Service',    'Active AI Service Catalog Utilization',     '2026-02-01', '2026-02-28', 'CAT-02', 'Active Services: 9 | Direct Service Requests: 9 Projects'),
('RPT-05', 'U-402', 'Payment',    'Payment Gateway Success & Failure Audit',   '2026-02-01', '2026-02-28', NULL,     'Paid: 6 | Pending: 3 | Failed: 1 (Stripe retry queued)'),
('RPT-06', 'U-401', 'Client',     'Enterprise Client Retention & Repeat Spend','2026-01-01', '2026-02-28', NULL,     'Active Clients: 10 | Repeat Clients: 3 (NovaTech, CeylonMart, FinPulse)'),
('RPT-07', 'U-403', 'Project',    'Computer Vision Milestone Completion Rate', '2026-02-01', '2026-02-28', 'CAT-02', 'Active CV Projects: 2 | On-Schedule Milestones: 100%'),
('RPT-08', 'U-402', 'Revenue',    'Predictive Analytics Category Earnings',    '2026-02-01', '2026-02-28', 'CAT-04', 'Assigned Value: $900.00 | Open Pipeline: $825.00'),
('RPT-09', 'U-401', 'Freelancer', 'NLP & Multilingual Talent Supply Report',   '2026-01-01', '2026-02-28', 'CAT-03', 'Sinhala/Tamil Capable Freelancers: 7 | Avg Rating: 4.82'),
('RPT-10', 'U-403', 'Service',    'AI Chatbots & Agents Conversion Metrics',   '2026-02-01', '2026-02-28', 'CAT-05', 'Service Inquiries: 4 | Converted Assignments: 1');
SELECT * FROM Reports;


--19.complaints
INSERT INTO Complaints (complaint_id, complainant_id, accused_user_id, assignment_id, handled_by, category, description, filed_date, status, resolution_notes) VALUES
('CMP-01', 'U-203', 'U-104', NULL,     'U-302', 'Policy Violation', 'Freelancer submitted unverified credentials during onboarding.',       '2026-01-18', 'Resolved',     'Account U-104 suspended pending identity verification.'),
('CMP-02', 'U-201', 'U-101', 'ASN-01', 'U-301', 'Late Delivery',    'Initial PDF ingestion milestone was delayed by 24 hours.',              '2026-02-11', 'Resolved',     'Freelancer delivered updated index; client accepted milestone.'),
('CMP-03', 'U-108', 'U-204', 'ASN-10', 'U-301', 'Payment Dispute',  'Stripe milestone payment PAY-10 failed during automated settlement.',   '2026-02-28', 'Under Review', 'Finance team coordinating Stripe retry with client U-204.'),
('CMP-04', 'U-202', 'U-106', 'ASN-02', 'U-303', 'Quality Issue',    'API response time spiked above 200ms on high-traffic SKU queries.',     '2026-02-16', 'Resolved',     'Caching layer added; latency reduced to 85ms.'),
('CMP-05', 'U-205', 'U-109', 'ASN-05', 'U-303', 'Communication',    'Delayed response over weekend regarding physics prompt syllabus.',      '2026-02-22', 'Dismissed',    'Within agreed 48-hour weekend SLA window.'),
('CMP-06', 'U-105', 'U-203', 'ASN-03', 'U-302', 'Quality Issue',    'Sample DICOM dataset initially lacked anonymized metadata tags.',       '2026-02-09', 'Resolved',     'Client provided compliant anonymized batch within 12 hours.'),
('CMP-07', 'U-207', 'U-107', 'ASN-07', 'U-301', 'Late Delivery',    'Requested faster kickoff for Tamil language intent training.',           '2026-02-17', 'Open',         NULL),
('CMP-08', 'U-206', 'U-105', 'ASN-06', 'U-302', 'Communication',    'Need confirmation on drone imagery resolution format before field test.','2026-02-18', 'Open',         NULL),
('CMP-09', 'U-102', 'U-201', 'ASN-08', 'U-303', 'Payment Dispute',  'Clarification requested on credit card processing fee deduction.',      '2026-02-23', 'Resolved',     'Fee breakdown shared; full $400 payout confirmed.'),
('CMP-10', 'U-209', 'U-103', NULL,     'U-302', 'Policy Violation', 'Incomplete portfolio links submitted in direct service inquiry.',       '2026-01-16', 'Under Review', 'Account U-103 placed in Pending status until portfolio update.');


SELECT * FROM Complaints;