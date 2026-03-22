const data = [
  {
    "basic_information": {
      "worker_id": 102938,
      "image_url": "https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg",
      "first_name": "Elena",
      "last_name": "Rodriguez",
      "email": "e.rodriguez@techcorp.com",
      "phone_number": "+34 912 345 678",
      "role": "Senior Frontend Developer",
      "status": "active",
      "gender": "female"
    },
    "personal_information": {
      "date_of_birth": "1995-05-14",
      "age": 31,
      "nationality": "Spanish",
      "home_address": { "address": "Calle de Serrano 45", "city": "Madrid", "postal_code": "28001" },
      "level_of_education": "Master's",
      "degrees": ["B.Sc in Computer Science", "M.Sc in HCI"],
      "hard_skills": ["React", "TypeScript", "Tailwind CSS"],
      "soft_skills": ["Mentorship", "Empathy"]
    },
    "job_information": {
      "type_of_hire": "remote",
      "salary": 115000,
      "achievements": [{ "date": "2024-01-15", "detail": "Led migration to Tailwind" }],
      "contributions": [{ "date": "2026-02-01", "description": "Refactored nav", "type_of_contribution": "commit" }]
    }
  },
  {
    "basic_information": {
      "worker_id": 102939,
      "image_url": "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg",
      "first_name": "Marcus",
      "last_name": "Chen",
      "email": "mchen@techcorp.com",
      "phone_number": "+1 416-555-0199",
      "role": "DevOps Engineer",
      "status": "active",
      "gender": "male"
    },
    "personal_information": {
      "date_of_birth": "1997-11-20",
      "age": 29,
      "nationality": "Canadian",
      "home_address": { "address": "789 King St W", "city": "Toronto", "postal_code": "M5V 1N5" },
      "level_of_education": "Bachelor's",
      "degrees": ["B.Eng in Software Engineering"],
      "hard_skills": ["Kubernetes", "AWS", "Docker"],
      "soft_skills": ["Critical Thinking", "Collaboration"]
    },
    "job_information": {
      "type_of_hire": "hybrid",
      "salary": 130000,
      "achievements": [{ "date": "2025-11-20", "detail": "Reduced deployment time" }],
      "contributions": [{ "date": "2026-02-12", "description": "Security review", "type_of_contribution": "review" }]
    }
  },
  {
    "basic_information": {
      "worker_id": 102940,
      "image_url": "https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg",
      "first_name": "Sarah",
      "last_name": "Al-Farsi",
      "email": "sarah.f@techcorp.com",
      "phone_number": "+962 6 123 4567",
      "role": "Data Scientist",
      "status": "active",
      "gender": "female"
    },
    "personal_information": {
      "date_of_birth": "1992-03-08",
      "age": 34,
      "nationality": "Jordanian",
      "home_address": { "address": "Rainbow St", "city": "Amman", "postal_code": "11181" },
      "level_of_education": "Ph.D",
      "degrees": ["Ph.D in Machine Learning"],
      "hard_skills": ["Python", "TensorFlow", "SQL"],
      "soft_skills": ["Analytical Skills", "Storytelling"]
    },
    "job_information": {
      "type_of_hire": "remote",
      "salary": 145000,
      "achievements": [{ "date": "2024-02-01", "detail": "Churn prediction model" }],
      "contributions": [{ "date": "2026-03-05", "description": "Pipeline scripts", "type_of_contribution": "commit" }]
    }
  },
  {
    "basic_information": {
      "worker_id": 102943,
      "image_url": "https://images.pexels.com/photos/2269872/pexels-photo-2269872.jpeg",
      "first_name": "Malik",
      "last_name": "Johnson",
      "email": "mjohnson@techcorp.com",
      "phone_number": "+1 404-555-0122",
      "role": "Security Analyst",
      "status": "active",
      "gender": "male"
    },
    "personal_information": {
      "date_of_birth": "1991-08-12",
      "age": 35,
      "nationality": "American",
      "home_address": { "address": "456 Oak Lane", "city": "Atlanta", "postal_code": "30301" },
      "level_of_education": "Bachelor's",
      "degrees": ["B.Sc in Cybersecurity"],
      "hard_skills": ["Penetration Testing", "Wireshark", "Linux"],
      "soft_skills": ["Attention to Detail", "Ethics"]
    },
    "job_information": {
      "type_of_hire": "office",
      "salary": 125000,
      "achievements": [{ "detail": "SQL injection prevention" }],
      "contributions": [{ "type_of_contribution": "bug_fix", "description": "Firewall patch" }]
    }
  },
  {
    "basic_information": {
      "worker_id": 102944,
      "image_url": "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg",
      "first_name": "Ingrid",
      "last_name": "Larsen",
      "email": "i.larsen@techcorp.com",
      "phone_number": "+45 33 12 34 56",
      "role": "Product Manager",
      "status": "active",
      "gender": "female"
    },
    "personal_information": {
      "date_of_birth": "1988-11-03",
      "age": 38,
      "nationality": "Danish",
      "home_address": { "address": "Strøget 10", "city": "Copenhagen", "postal_code": "1160" },
      "level_of_education": "MBA",
      "degrees": ["MBA"],
      "hard_skills": ["Jira", "Agile", "Roadmap"],
      "soft_skills": ["Leadership", "Public Speaking"]
    },
    "job_information": {
      "type_of_hire": "hybrid",
      "salary": 160000,
      "achievements": [{ "detail": "Launched App v2.0" }],
      "contributions": [{ "type_of_contribution": "review", "description": "PRD Review" }]
    }
  },
  {
    "basic_information": {
      "worker_id": 102948,
      "image_url": "https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg",
      "first_name": "Amara",
      "last_name": "Okafor",
      "email": "a.okafor@techcorp.com",
      "phone_number": "+234 803 123 4567",
      "role": "Mobile Developer",
      "status": "active",
      "gender": "female"
    },
    "personal_information": {
      "date_of_birth": "1998-02-10",
      "age": 28,
      "nationality": "Nigerian",
      "home_address": { "address": "15 Victoria Island", "city": "Lagos", "postal_code": "101241" },
      "level_of_education": "Bachelor's",
      "degrees": ["B.Sc in Computer Science"],
      "hard_skills": ["Kotlin", "Swift", "Flutter"],
      "soft_skills": ["Adaptability", "Speed"]
    },
    "job_information": { "type_of_hire": "remote", "salary": 92000, "achievements": [], "contributions": [] }
  },
  {
    "basic_information": {
      "worker_id": 102949,
      "image_url": "https://images.pexels.com/photos/1680172/pexels-photo-1680172.jpeg",
      "first_name": "Benjamin",
      "last_name": "Müller",
      "email": "b.mueller@techcorp.com",
      "phone_number": "+49 30 123456",
      "role": "Site Reliability Engineer",
      "status": "active",
      "gender": "male"
    },
    "personal_information": {
      "date_of_birth": "1993-06-30",
      "age": 33,
      "nationality": "German",
      "home_address": { "address": "Friedrichstraße 10", "city": "Berlin", "postal_code": "10117" },
      "level_of_education": "Master's",
      "degrees": ["M.Sc in Information Systems"],
      "hard_skills": ["Go", "Kubernetes", "Prometheus"],
      "soft_skills": ["Resilience", "Analytical Thinking"]
    },
    "job_information": { "type_of_hire": "hybrid", "salary": 138000, "achievements": [], "contributions": [] }
  },
  {
    "basic_information": {
      "worker_id": 102953,
      "image_url": "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg",
      "first_name": "Saanvi",
      "last_name": "Iyer",
      "email": "s.iyer@techcorp.com",
      "phone_number": "+91 40 2345 6789",
      "role": "Data Engineer",
      "status": "active",
      "gender": "female"
    },
    "personal_information": {
      "date_of_birth": "1997-04-12",
      "age": 29,
      "nationality": "Indian",
      "home_address": { "address": "Jubilee Hills", "city": "Hyderabad", "postal_code": "500033" },
      "level_of_education": "Master's",
      "degrees": ["M.Sc Analytics"],
      "hard_skills": ["Apache Spark", "Scala", "Kafka"],
      "soft_skills": ["Logical Reasoning", "Precision"]
    },
    "job_information": { "type_of_hire": "remote", "salary": 128000, "achievements": [], "contributions": [] }
  },
  {
    "basic_information": {
      "worker_id": 102954,
      "image_url": "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg",
      "first_name": "Lucas",
      "last_name": "Dubois",
      "email": "l.dubois@techcorp.com",
      "phone_number": "+33 1 42 60 00 00",
      "role": "Cloud Architect",
      "status": "active",
      "gender": "male"
    },
    "personal_information": {
      "date_of_birth": "1985-09-30",
      "age": 41,
      "nationality": "French",
      "home_address": { "address": "15 Rue de Rivoli", "city": "Paris", "postal_code": "75001" },
      "level_of_education": "Master's",
      "degrees": ["M.Eng in Networks"],
      "hard_skills": ["GCP", "Terraform", "Istio"],
      "soft_skills": ["Leadership", "Mentorship"]
    },
    "job_information": { "type_of_hire": "hybrid", "salary": 172000, "achievements": [], "contributions": [] }
  },
  {
    "basic_information": {
      "worker_id": 102955,
      "image_url": "https://images.pexels.com/photos/3771089/pexels-photo-3771089.jpeg",
      "first_name": "Fatima",
      "last_name": "Zahra",
      "email": "f.zahra@techcorp.com",
      "phone_number": "+212 522 123456",
      "role": "QA Lead",
      "status": "active",
      "gender": "female"
    },
    "personal_information": {
      "date_of_birth": "1994-01-02",
      "age": 32,
      "nationality": "Moroccan",
      "home_address": { "address": "Boulevard Anfa", "city": "Casablanca", "postal_code": "20000" },
      "level_of_education": "Bachelor's",
      "degrees": ["B.Sc in SE"],
      "hard_skills": ["Selenium", "Playwright", "Jenkins"],
      "soft_skills": ["Critical Thinking", "Organization"]
    },
    "job_information": { "type_of_hire": "office", "salary": 105000, "achievements": [], "contributions": [] }
  },
  {
    "basic_information": {
      "worker_id": 102958,
      "image_url": "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg",
      "first_name": "Samuel",
      "last_name": "Park",
      "email": "s.park@techcorp.com",
      "phone_number": "+82 2 1234 5678",
      "role": "Security Engineer",
      "status": "active",
      "gender": "male"
    },
    "personal_information": {
      "date_of_birth": "1992-07-25",
      "age": 34,
      "nationality": "South Korean",
      "home_address": { "address": "Teheran-ro", "city": "Seoul", "postal_code": "06236" },
      "level_of_education": "Master's",
      "degrees": ["M.Sc in InfoSec"],
      "hard_skills": ["JWT", "Encryption", "Python"],
      "soft_skills": ["Vigilance", "Analysis"]
    },
    "job_information": { "type_of_hire": "office", "salary": 140000, "achievements": [], "contributions": [] }
  },
  {
    "basic_information": {
      "worker_id": 102963,
      "image_url": "https://images.pexels.com/photos/1181685/pexels-photo-1181685.jpeg",
      "first_name": "Nia",
      "last_name": "Traoré",
      "email": "n.traore@techcorp.com",
      "phone_number": "+225 07 12 34 56 78",
      "role": "Compliance Officer",
      "status": "active",
      "gender": "female"
    },
    "personal_information": {
      "date_of_birth": "1987-10-10",
      "age": 39,
      "nationality": "Ivorian",
      "home_address": { "address": "Plateau Ave", "city": "Abidjan", "postal_code": "00225" },
      "level_of_education": "Master's",
      "degrees": ["LL.B in Law"],
      "hard_skills": ["GDPR", "Risk Assessment", "Auditing"],
      "soft_skills": ["Integrity", "Diplomacy"]
    },
    "job_information": { "type_of_hire": "remote", "salary": 112000, "achievements": [], "contributions": [] }
  },
  {
    "basic_information": {
      "worker_id": 102964,
      "image_url": "https://images.pexels.com/photos/845457/pexels-photo-845457.jpeg",
      "first_name": "Lukas",
      "last_name": "Nielsen",
      "email": "l.nielsen@techcorp.com",
      "phone_number": "+45 35 12 34 56",
      "role": "Engineering Manager",
      "status": "active",
      "gender": "male"
    },
    "personal_information": {
      "date_of_birth": "1982-12-15",
      "age": 44,
      "nationality": "Danish",
      "home_address": { "address": "Nyhavn 17", "city": "Copenhagen", "postal_code": "1051" },
      "level_of_education": "Master's",
      "degrees": ["M.Sc Tech Management"],
      "hard_skills": ["Agile", "System Design", "Budgeting"],
      "soft_skills": ["Conflict Resolution", "Mentorship"]
    },
    "job_information": { "type_of_hire": "hybrid", "salary": 185000, "achievements": [], "contributions": [] }
  }
]

export default data 