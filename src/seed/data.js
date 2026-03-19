// const data = [
//   {
//     "basic_information": {
//       "worker_id": 102938,
//       "image_url": "https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg",
//       "name": "Elena Rodriguez",
//       "email": "e.rodriguez@techcorp.com",
//       "phone_number": "+34 912 345 678",
//       "role": "Senior Frontend Developer",
//       "status": "active",
//       "gender": "female"
//     },
//     "personal_information": {
//       "age": 31,
//       "nationality": "Spanish",
//       "home_address": { "address": "Calle de Serrano 45", "city": "Madrid", "postal_code": "28001" },
//       "level_of_education": "Master's",
//       "degrees": ["B.Sc in Computer Science", "M.Sc in Human-Computer Interaction"],
//       "hard_skills": ["React", "TypeScript", "Tailwind CSS", "Figma", "Next.js"],
//       "soft_skills": ["Mentorship", "Visual Communication", "Empathy"]
//     },
//     "job_information": {
//       "type_of_hire": "remote", "salary": 115000,
//       "achievements": [{ "date": "2024-01-15", "detail": "Led migration of design system to Tailwind" }],
//       "contributions": [{ "date": "2024-03-01", "description": "Refactored navigation", "type_of_contribution": "commit" }]
//     }
//   },
//   {
//     "basic_information": {
//       "worker_id": 102939,
//       "image_url": "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg",
//       "name": "Marcus Chen",
//       "email": "mchen@techcorp.com",
//       "phone_number": "+1 416-555-0199",
//       "role": "DevOps Engineer",
//       "status": "active",
//       "gender": "male"
//     },
//     "personal_information": {
//       "age": 29, "nationality": "Canadian",
//       "home_address": { "address": "789 King St W", "city": "Toronto", "postal_code": "M5V 1N5" },
//       "level_of_education": "Bachelor's",
//       "degrees": ["B.Eng in Software Engineering"],
//       "hard_skills": ["Kubernetes", "AWS", "Docker", "Terraform", "Go"],
//       "soft_skills": ["Critical Thinking", "Reliability", "Collaboration"]
//     },
//     "job_information": {
//       "type_of_hire": "hybrid", "salary": 130000,
//       "achievements": [{ "date": "2023-11-20", "detail": "Reduced deployment time by 40%" }],
//       "contributions": [{ "date": "2024-02-12", "description": "Peer review for security", "type_of_contribution": "review" }]
//     }
//   },
//   {
//     "basic_information": {
//       "worker_id": 102940,
//       "image_url": "https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg",
//       "name": "Sarah Al-Farsi",
//       "email": "sarah.f@techcorp.com",
//       "phone_number": "+962 6 123 4567",
//       "role": "Data Scientist",
//       "status": "active",
//       "gender": "female"
//     },
//     "personal_information": {
//       "age": 34, "nationality": "Jordanian",
//       "home_address": { "address": "Rainbow St", "city": "Amman", "postal_code": "11181" },
//       "level_of_education": "Ph.D",
//       "degrees": ["B.Sc in Statistics", "Ph.D in Machine Learning"],
//       "hard_skills": ["Python", "R", "TensorFlow", "SQL"],
//       "soft_skills": ["Analytical Skills", "Storytelling", "Patience"]
//     },
//     "job_information": {
//       "type_of_hire": "remote", "salary": 145000,
//       "achievements": [{ "date": "2024-02-01", "detail": "Developed churn prediction model" }],
//       "contributions": [{ "date": "2024-03-05", "description": "Updated pipeline scripts", "type_of_contribution": "commit" }]
//     }
//   },
//   {
//     "basic_information": {
//       "worker_id": 102941,
//       "image_url": "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg",
//       "name": "Liam O'Connor",
//       "email": "liam.oc@techcorp.com",
//       "phone_number": "+353 1 234 5678",
//       "role": "Backend Developer",
//       "status": "on_leave",
//       "gender": "male"
//     },
//     "personal_information": {
//       "age": 26, "nationality": "Irish",
//       "home_address": { "address": "12 Grafton St", "city": "Dublin", "postal_code": "D02 HE24" },
//       "level_of_education": "Bachelor's",
//       "degrees": ["B.Sc in Computing"],
//       "hard_skills": ["Node.js", "PostgreSQL", "Redis", "Express"],
//       "soft_skills": ["Problem Solving", "Time Management"]
//     },
//     "job_information": {
//       "type_of_hire": "office", "salary": 95000,
//       "achievements": [{ "date": "2023-09-10", "detail": "Implemented real-time notification system" }],
//       "contributions": [{ "date": "2024-01-20", "description": "API documentation", "type_of_contribution": "commit" }]
//     }
//   },
//   {
//     "basic_information": {
//       "worker_id": 102942,
//       "image_url": "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg",
//       "name": "Yuki Tanaka",
//       "email": "y.tanaka@techcorp.com",
//       "phone_number": "+81 3-1234-5678",
//       "role": "UX Researcher",
//       "status": "active",
//       "gender": "female"
//     },
//     "personal_information": {
//       "age": 30, "nationality": "Japanese",
//       "home_address": { "address": "2-chome-1-1 Nihonbashi", "city": "Tokyo", "postal_code": "103-0027" },
//       "level_of_education": "Master's",
//       "degrees": ["B.A in Psychology", "M.A in Cognitive Science"],
//       "hard_skills": ["User Interviewing", "Usability Testing", "Miro"],
//       "soft_skills": ["Active Listening", "Observation"]
//     },
//     "job_information": {
//       "type_of_hire": "hybrid", "salary": 105000,
//       "achievements": [{ "date": "2024-03-10", "detail": "Conducted global onboarding research" }],
//       "contributions": [{ "date": "2024-03-11", "description": "Research summary", "type_of_contribution": "review" }]
//     }
//   },
//   {
//     "basic_information": {
//       "worker_id": 102943,
//       "image_url": "https://images.pexels.com/photos/2269872/pexels-photo-2269872.jpeg",
//       "name": "Malik Johnson",
//       "email": "mjohnson@techcorp.com",
//       "phone_number": "+1 404-555-0122",
//       "role": "Security Analyst",
//       "status": "active",
//       "gender": "male"
//     },
//     "personal_information": {
//       "age": 35, "nationality": "American",
//       "home_address": { "address": "456 Oak Lane", "city": "Atlanta", "postal_code": "30301" },
//       "level_of_education": "Bachelor's",
//       "degrees": ["B.Sc in Cybersecurity"],
//       "hard_skills": ["Penetration Testing", "Wireshark", "Linux"],
//       "soft_skills": ["Attention to Detail", "Ethics"]
//     },
//     "job_information": {
//       "type_of_hire": "office", "salary": 125000,
//       "achievements": [{ "date": "2023-12-05", "detail": "Prevented high-level SQL injection" }],
//       "contributions": [{ "date": "2024-03-01", "description": "Reviewing firewall rules", "type_of_contribution": "review" }]
//     }
//   },
//   {
//     "basic_information": {
//       "worker_id": 102944,
//       "image_url": "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg",
//       "name": "Ingrid Larsen",
//       "email": "i.larsen@techcorp.com",
//       "phone_number": "+45 33 12 34 56",
//       "role": "Product Manager",
//       "status": "active",
//       "gender": "female"
//     },
//     "personal_information": {
//       "age": 38, "nationality": "Danish",
//       "home_address": { "address": "Strøget 10", "city": "Copenhagen", "postal_code": "1160" },
//       "level_of_education": "MBA",
//       "degrees": ["B.Sc in Business", "MBA"],
//       "hard_skills": ["Jira", "Agile", "Product Roadmap"],
//       "soft_skills": ["Leadership", "Strategic Thinking"]
//     },
//     "job_information": {
//       "type_of_hire": "hybrid", "salary": 160000,
//       "achievements": [{ "date": "2024-01-10", "detail": "Launched mobile app version 2.0" }],
//       "contributions": [{ "date": "2024-03-01", "description": "Updated PRD", "type_of_contribution": "review" }]
//     }
//   },
//   {
//     "basic_information": {
//       "worker_id": 102945,
//       "image_url": "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg",
//       "name": "Arjun Patel",
//       "email": "apatel@techcorp.com",
//       "phone_number": "+91 80 1234 5678",
//       "role": "QA Engineer",
//       "status": "active",
//       "gender": "male"
//     },
//     "personal_information": {
//       "age": 27, "nationality": "Indian",
//       "home_address": { "address": "15 MG Road", "city": "Bangalore", "postal_code": "560001" },
//       "level_of_education": "Bachelor's",
//       "degrees": ["B.Tech in IT"],
//       "hard_skills": ["Selenium", "Cypress", "Jest", "Postman"],
//       "soft_skills": ["Detail-Oriented", "Persistence"]
//     },
//     "job_information": {
//       "type_of_hire": "remote", "salary": 85000,
//       "achievements": [{ "date": "2024-02-15", "detail": "Automated 80% of regression testing" }],
//       "contributions": [{ "date": "2024-03-12", "description": "Fixed test pipeline", "type_of_contribution": "bug_fix" }]
//     }
//   },
//   {
//     "basic_information": {
//       "worker_id": 102946,
//       "image_url": "https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg",
//       "name": "Sofia Rossi",
//       "email": "s.rossi@techcorp.com",
//       "phone_number": "+39 02 123 4567",
//       "role": "UI Designer",
//       "status": "inactive",
//       "gender": "female"
//     },
//     "personal_information": {
//       "age": 25, "nationality": "Italian",
//       "home_address": { "address": "Via Dante 12", "city": "Milan", "postal_code": "20121" },
//       "level_of_education": "Bachelor's",
//       "degrees": ["B.A in Graphic Design"],
//       "hard_skills": ["Adobe XD", "Figma", "Illustrator"],
//       "soft_skills": ["Creativity", "Visual Literacy"]
//     },
//     "job_information": {
//       "type_of_hire": "office", "salary": 78000,
//       "achievements": [{ "date": "2023-08-01", "detail": "Rebranded corporate identity" }],
//       "contributions": [{ "date": "2023-11-15", "description": "Icon set design", "type_of_contribution": "commit" }]
//     }
//   },
//   {
//     "basic_information": {
//       "worker_id": 102947,
//       "image_url": "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg",
//       "name": "Lars Berg",
//       "email": "l.berg@techcorp.com",
//       "phone_number": "+47 22 33 44 55",
//       "role": "Cloud Architect",
//       "status": "active",
//       "gender": "male"
//     },
//     "personal_information": {
//       "age": 42, "nationality": "Norwegian",
//       "home_address": { "address": "Karl Johans gate 1", "city": "Oslo", "postal_code": "0154" },
//       "level_of_education": "Master's",
//       "degrees": ["B.Sc Computer Science", "M.Sc Cloud Systems"],
//       "hard_skills": ["Azure", "AWS", "Microservices"],
//       "soft_skills": ["Strategic Planning", "Mentoring"]
//     },
//     "job_information": {
//       "type_of_hire": "remote", "salary": 175000,
//       "achievements": [{ "date": "2024-03-01", "detail": "Migration to serverless architecture" }],
//       "contributions": [{ "date": "2024-03-05", "description": "Architecture review", "type_of_contribution": "review" }]
//     }
//   },
//   {
//     "basic_information": {
//       "worker_id": 102948,
//       "image_url": "https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg",
//       "name": "Amara Okafor",
//       "email": "a.okafor@techcorp.com",
//       "phone_number": "+234 803 123 4567",
//       "role": "Mobile Developer",
//       "status": "active",
//       "gender": "female"
//     },
//     "personal_information": {
//       "age": 28, "nationality": "Nigerian",
//       "home_address": { "address": "15 Victoria Island", "city": "Lagos", "postal_code": "101241" },
//       "level_of_education": "Bachelor's",
//       "degrees": ["B.Sc in Computer Science"],
//       "hard_skills": ["Kotlin", "Swift", "Flutter"],
//       "soft_skills": ["Adaptability", "User Centricity"]
//     },
//     "job_information": {
//       "type_of_hire": "remote", "salary": 92000,
//       "achievements": [{ "date": "2024-02-10", "detail": "Released internal HR iOS tool" }],
//       "contributions": [{ "date": "2024-03-01", "description": "UI bug fixes", "type_of_contribution": "bug_fix" }]
//     }
//   },
//   {
//     "basic_information": {
//       "worker_id": 102949,
//       "image_url": "https://images.pexels.com/photos/1680172/pexels-photo-1680172.jpeg",
//       "name": "Benjamin Müller",
//       "email": "b.mueller@techcorp.com",
//       "phone_number": "+49 30 123456",
//       "role": "Site Reliability Engineer",
//       "status": "active",
//       "gender": "male"
//     },
//     "personal_information": {
//       "age": 33, "nationality": "German",
//       "home_address": { "address": "Friedrichstraße 10", "city": "Berlin", "postal_code": "10117" },
//       "level_of_education": "Master's",
//       "degrees": ["M.Sc in Information Systems"],
//       "hard_skills": ["Go", "Kubernetes", "Prometheus"],
//       "soft_skills": ["Resilience", "Analytical Thinking"]
//     },
//     "job_information": {
//       "type_of_hire": "hybrid", "salary": 138000,
//       "achievements": [{ "date": "2023-11-05", "detail": "Achieved 99.99% uptime" }],
//       "contributions": [{ "date": "2024-02-20", "description": "Automated backups", "type_of_contribution": "commit" }]
//     }
//   },
//   {
//     "basic_information": {
//       "worker_id": 102950,
//       "image_url": "https://images.pexels.com/photos/3184405/pexels-photo-3184405.jpeg",
//       "name": "Chen Wei",
//       "email": "c.wei@techcorp.com",
//       "phone_number": "+86 21 1234 5678",
//       "role": "Full Stack Developer",
//       "status": "on_leave",
//       "gender": "male"
//     },
//     "personal_information": {
//       "age": 30, "nationality": "Chinese",
//       "home_address": { "address": "88 Nanjing Rd", "city": "Shanghai", "postal_code": "200001" },
//       "level_of_education": "Bachelor's",
//       "degrees": ["B.Sc Software Engineering"],
//       "hard_skills": ["Vue.js", "Django", "PostgreSQL"],
//       "soft_skills": ["Efficiency", "Documentation"]
//     },
//     "job_information": {
//       "type_of_hire": "office", "salary": 110000,
//       "achievements": [{ "date": "2023-12-20", "detail": "Rebuilt legacy CMS" }],
//       "contributions": [{ "date": "2024-01-05", "description": "DB optimization", "type_of_contribution": "new_feature" }]
//     }
//   },
//   {
//     "basic_information": {
//       "worker_id": 102951,
//       "image_url": "https://images.pexels.com/photos/1181682/pexels-photo-1181682.jpeg",
//       "name": "Isabella Silva",
//       "email": "i.silva@techcorp.com",
//       "phone_number": "+55 11 98765-4321",
//       "role": "Cybersecurity Specialist",
//       "status": "active",
//       "gender": "female"
//     },
//     "personal_information": {
//       "age": 27, "nationality": "Brazilian",
//       "home_address": { "address": "Av. Paulista 1000", "city": "São Paulo", "postal_code": "01310-100" },
//       "level_of_education": "Bachelor's",
//       "degrees": ["B.Sc in Computer Science"],
//       "hard_skills": ["Ethical Hacking", "OAuth 2.0", "Cloud Security"],
//       "soft_skills": ["Ethics", "Vigilance"]
//     },
//     "job_information": {
//       "type_of_hire": "remote", "salary": 115000,
//       "achievements": [{ "date": "2024-01-30", "detail": "Conducted 5 pentests" }],
//       "contributions": [{ "date": "2024-03-10", "description": "Fixed vuln", "type_of_contribution": "bug_fix" }]
//     }
//   },
//   {
//     "basic_information": {
//       "worker_id": 102952,
//       "image_url": "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg",
//       "name": "Omar Hassan",
//       "email": "o.hassan@techcorp.com",
//       "phone_number": "+20 2 23456789",
//       "role": "AI Researcher",
//       "status": "active",
//       "gender": "male"
//     },
//     "personal_information": {
//       "age": 35, "nationality": "Egyptian",
//       "home_address": { "address": "22 El Nil St", "city": "Cairo", "postal_code": "11511" },
//       "level_of_education": "Ph.D",
//       "degrees": ["Ph.D in Neural Networks"],
//       "hard_skills": ["PyTorch", "NLP", "Cuda"],
//       "soft_skills": ["Innovation", "Patience"]
//     },
//     "job_information": {
//       "type_of_hire": "hybrid", "salary": 155000,
//       "achievements": [{ "date": "2023-10-15", "detail": "Published in NeurIPS" }],
//       "contributions": [{ "date": "2024-02-05", "description": "Model review", "type_of_contribution": "review" }]
//     }
//   },
//   {
//     "basic_information": {
//       "worker_id": 102953,
//       "image_url": "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg",
//       "name": "Saanvi Iyer",
//       "email": "s.iyer@techcorp.com",
//       "phone_number": "+91 40 2345 6789",
//       "role": "Data Engineer",
//       "status": "active",
//       "gender": "female"
//     },
//     "personal_information": {
//       "age": 29, "nationality": "Indian",
//       "home_address": { "address": "Jubilee Hills", "city": "Hyderabad", "postal_code": "500033" },
//       "level_of_education": "Master's",
//       "degrees": ["B.Tech CS", "M.Sc Analytics"],
//       "hard_skills": ["Apache Spark", "Scala", "Kafka"],
//       "soft_skills": ["Logical Reasoning", "Precision"]
//     },
//     "job_information": {
//       "type_of_hire": "remote", "salary": 128000,
//       "achievements": [{ "date": "2024-01-12", "detail": "Built 1TB/day ETL pipeline" }],
//       "contributions": [{ "date": "2024-03-05", "description": "Schema migration", "type_of_contribution": "commit" }]
//     }
//   },
//   {
//     "basic_information": {
//       "worker_id": 102954,
//       "image_url": "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg",
//       "name": "Lucas Dubois",
//       "email": "l.dubois@techcorp.com",
//       "phone_number": "+33 1 42 60 00 00",
//       "role": "Cloud Architect",
//       "status": "active",
//       "gender": "male"
//     },
//     "personal_information": {
//       "age": 41, "nationality": "French",
//       "home_address": { "address": "15 Rue de Rivoli", "city": "Paris", "postal_code": "75001" },
//       "level_of_education": "Master's",
//       "degrees": ["M.Eng in Networks"],
//       "hard_skills": ["GCP", "Terraform", "Istio"],
//       "soft_skills": ["Leadership", "Mentorship"]
//     },
//     "job_information": {
//       "type_of_hire": "hybrid", "salary": 172000,
//       "achievements": [{ "date": "2023-09-30", "detail": "Migrated 50+ services to GCP" }],
//       "contributions": [{ "date": "2024-02-14", "description": "Cost audit", "type_of_contribution": "review" }]
//     }
//   },
//   {
//     "basic_information": {
//       "worker_id": 102955,
//       "image_url": "https://images.pexels.com/photos/3771089/pexels-photo-3771089.jpeg",
//       "name": "Fatima Zahra",
//       "email": "f.zahra@techcorp.com",
//       "phone_number": "+212 522 123456",
//       "role": "QA Lead",
//       "status": "active",
//       "gender": "female"
//     },
//     "personal_information": {
//       "age": 32, "nationality": "Moroccan",
//       "home_address": { "address": "Boulevard Anfa", "city": "Casablanca", "postal_code": "20000" },
//       "level_of_education": "Bachelor's",
//       "degrees": ["B.Sc in Software Engineering"],
//       "hard_skills": ["Selenium", "Playwright", "Jenkins"],
//       "soft_skills": ["Critical Thinking", "Organization"]
//     },
//     "job_information": {
//       "type_of_hire": "office", "salary": 105000,
//       "achievements": [{ "date": "2024-02-01", "detail": "Auto regression checkout flow" }],
//       "contributions": [{ "date": "2024-03-08", "description": "E2E suite", "type_of_contribution": "new_feature" }]
//     }
//   },
//   {
//     "basic_information": {
//       "worker_id": 102956,
//       "image_url": "https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg",
//       "name": "Erik Lindgren",
//       "email": "e.lindgren@techcorp.com",
//       "phone_number": "+46 8 123 45 67",
//       "role": "DevOps Engineer",
//       "status": "active",
//       "gender": "male"
//     },
//     "personal_information": {
//       "age": 36, "nationality": "Swedish",
//       "home_address": { "address": "Vasagatan 1", "city": "Stockholm", "postal_code": "111 20" },
//       "level_of_education": "Bachelor's",
//       "degrees": ["B.Sc System Admin"],
//       "hard_skills": ["Docker", "Kubernetes", "BASH"],
//       "soft_skills": ["Problem-solving", "Responsibility"]
//     },
//     "job_information": {
//       "type_of_hire": "remote", "salary": 122000,
//       "achievements": [{ "date": "2023-11-20", "detail": "Reduced incident response by 30%" }],
//       "contributions": [{ "date": "2024-02-28", "description": "Orchestration fix", "type_of_contribution": "bug_fix" }]
//     }
//   },
//   {
//     "basic_information": {
//       "worker_id": 102957,
//       "image_url": "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg",
//       "name": "Camila Rodriguez",
//       "email": "c.rod@techcorp.com",
//       "phone_number": "+52 55 1234 5678",
//       "role": "Product Designer",
//       "status": "on_leave",
//       "gender": "female"
//     },
//     "personal_information": {
//       "age": 26, "nationality": "Mexican",
//       "home_address": { "address": "Av. Reforma 222", "city": "Mexico City", "postal_code": "06600" },
//       "level_of_education": "Bachelor's",
//       "degrees": ["B.A in Visual Arts"],
//       "hard_skills": ["Figma", "Interaction Design", "Prototyping"],
//       "soft_skills": ["Creativity", "Empathy"]
//     },
//     "job_information": {
//       "type_of_hire": "hybrid", "salary": 88000,
//       "achievements": [{ "date": "2023-08-15", "detail": "Increased mobile DAU by 15%" }],
//       "contributions": [{ "date": "2023-12-01", "description": "Design audit", "type_of_contribution": "review" }]
//     }
//   },
//   {
//     "basic_information": {
//       "worker_id": 102958,
//       "image_url": "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg",
//       "name": "Samuel Park",
//       "email": "s.park@techcorp.com",
//       "phone_number": "+82 2 1234 5678",
//       "role": "Security Engineer",
//       "status": "active",
//       "gender": "male"
//     },
//     "personal_information": {
//       "age": 34, "nationality": "South Korean",
//       "home_address": { "address": "Teheran-ro", "city": "Seoul", "postal_code": "06236" },
//       "level_of_education": "Master's",
//       "degrees": ["M.Sc in Information Security"],
//       "hard_skills": ["JWT", "Encryption", "Python"],
//       "soft_skills": ["Vigilance", "Analysis"]
//     },
//     "job_information": {
//       "type_of_hire": "office", "salary": 140000,
//       "achievements": [{ "date": "2024-01-05", "detail": "Patched API zero-day" }],
//       "contributions": [{ "date": "2024-03-12", "description": "Security patch", "type_of_contribution": "bug_fix" }]
//     }
//   },
//   {
//     "basic_information": {
//       "worker_id": 102959,
//       "image_url": "https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg",
//       "name": "Elena Popova",
//       "email": "e.popova@techcorp.com",
//       "phone_number": "+7 495 123-45-67",
//       "role": "Full Stack Developer",
//       "status": "inactive",
//       "gender": "female"
//     },
//     "personal_information": {
//       "age": 30, "nationality": "Russian",
//       "home_address": { "address": "Arbat St", "city": "Moscow", "postal_code": "119019" },
//       "level_of_education": "Bachelor's",
//       "degrees": ["B.Sc Applied Math"],
//       "hard_skills": ["React", "Express", "MongoDB"],
//       "soft_skills": ["Logic", "Teamwork"]
//     },
//     "job_information": {
//       "type_of_hire": "remote", "salary": 96000,
//       "achievements": [{ "date": "2023-06-10", "detail": "Integrated payment gateways" }],
//       "contributions": [{ "date": "2023-10-05", "description": "Landing page rewrite", "type_of_contribution": "commit" }]
//     }
//   },
//   {
//     "basic_information": {
//       "worker_id": 102960,
//       "image_url": "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg",
//       "name": "David Smith",
//       "email": "d.smith@techcorp.com",
//       "phone_number": "+44 20 7946 0000",
//       "role": "Technical Writer",
//       "status": "active",
//       "gender": "male"
//     },
//     "personal_information": {
//       "age": 45, "nationality": "British",
//       "home_address": { "address": "221B Baker St", "city": "London", "postal_code": "NW1 6XE" },
//       "level_of_education": "Bachelor's",
//       "degrees": ["B.A in English Literature"],
//       "hard_skills": ["Markdown", "GitBook", "Docusaurus"],
//       "soft_skills": ["Communication", "Detail"]
//     },
//     "job_information": {
//       "type_of_hire": "remote", "salary": 75000,
//       "achievements": [{ "date": "2024-03-01", "detail": "Published developer portal" }],
//       "contributions": [{ "date": "2024-03-15", "description": "Doc review", "type_of_contribution": "review" }]
//     }
//   },
//   {
//     "basic_information": {
//       "worker_id": 102961,
//       "image_url": "https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg",
//       "name": "Zoe Chen",
//       "email": "z.chen@techcorp.com",
//       "phone_number": "+61 2 9876 5432",
//       "role": "Data Scientist",
//       "status": "active",
//       "gender": "female"
//     },
//     "personal_information": {
//       "age": 28, "nationality": "Australian",
//       "home_address": { "address": "15 George St", "city": "Sydney", "postal_code": "2000" },
//       "level_of_education": "Master's",
//       "degrees": ["M.Sc in Machine Learning"],
//       "hard_skills": ["Python", "Pandas", "Scikit-Learn"],
//       "soft_skills": ["Analysis", "Curiosity"]
//     },
//     "job_information": {
//       "type_of_hire": "hybrid", "salary": 118000,
//       "achievements": [{ "date": "2024-02-15", "detail": "Increased CTR by 12%" }],
//       "contributions": [{ "date": "2024-03-05", "description": "Notebook cleanup", "type_of_contribution": "commit" }]
//     }
//   },
//   {
//     "basic_information": {
//       "worker_id": 102962,
//       "image_id": 102962,
//       "name": "Ahmed Mansour",
//       "email": "a.mansour@techcorp.com",
//       "phone_number": "+20 10 1234 5678",
//       "role": "Backend Developer",
//       "status": "active",
//       "gender": "male"
//     },
//     "personal_information": {
//       "age": 31, "nationality": "Egyptian",
//       "home_address": { "address": "Zamalek", "city": "Cairo", "postal_code": "11561" },
//       "level_of_education": "Bachelor's",
//       "degrees": ["B.Sc Computer Engineering"],
//       "hard_skills": ["Node.js", "PostgreSQL", "AWS Lambda"],
//       "soft_skills": ["Execution", "Reliability"]
//     },
//     "job_information": {
//       "type_of_hire": "remote", "salary": 102000,
//       "achievements": [{ "date": "2023-12-10", "detail": "Decoupled billing to serverless" }],
//       "contributions": [{ "date": "2024-03-10", "description": "Websocket fix", "type_of_contribution": "bug_fix" }]
//     }
//   }
// ]

// export default data