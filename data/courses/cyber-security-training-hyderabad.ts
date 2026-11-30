import { Course } from "@/types/course";

const course: Course = {
  slug: "cyber-security-training-hyderabad",

  title: "Cyber Security Training in Hyderabad",

  seoTitle: "Cyber Security Training in Hyderabad: SOC & Ethical Hacking",

  seoDescription:
    "Cyber security training in Hyderabad: 4-month course, ₹25,000 + 18% GST, covering networking, firewalls, SOC and SIEM, ethical hacking and cloud security. Book a free demo.",

  navCategory: "Security",

  excerpt:
    "A 4-month, lab-based cyber security course covering networking and Linux for security, firewalls, SOC and SIEM monitoring, ethical hacking and cloud security, taught by Nazeer Basha at our Ameenpur and Ameerpet branches in Hyderabad.",

  category: "Cyber Security",

  // Placeholder poster. Replace with the real course poster when ready.
  image: "/courses/cyber-security-training-hyderabad.png",

  duration: "4 Months",
  price: "₹25,000",
  priceCurrency: "INR",

  priceDescription:
    "The Cyber Security training fee is ₹25,000 + 18% GST and includes live instructor-led sessions, hands-on security labs, recorded classes, assessments, interview preparation and resume support.",

  includedFeatures: [
    "Live instructor-led Cyber Security training",
    "Hands-on labs in a safe practice environment",
    "SOC monitoring and SIEM practicals",
    "Ethical hacking and vulnerability assessment labs",
    "Firewall configuration practicals",
    "Recorded sessions for revision",
    "Weekly practical assessments",
    "Cyber Security interview preparation",
    "Resume building support",
    "Classroom and online batches at both branches",
  ],

  pricingFaqs: [
    {
      question: "What is the Cyber Security course fee in Hyderabad?",
      answer:
        "The Cyber Security course fee at NG Cloud Networks is ₹25,000 plus 18% GST for a 4-month program. The fee covers instructor-led training, hands-on labs, recorded sessions and interview preparation.",
    },
    {
      question: "Does the fee include certification exam vouchers?",
      answer:
        "No. The fee covers training. Exam fees for vendor or industry certifications are paid directly to the certifying body when you choose to take one.",
    },
    {
      question: "Can I join with no IT background?",
      answer:
        "Yes. The first month covers networking and Linux for security, so basic computer skills and regular practice are enough to start.",
    },
  ],

  tools: [
    "Kali Linux",
    "Wireshark",
    "Nmap",
    "Metasploit",
    "Burp Suite",
    "Splunk or ELK (SIEM)",
    "Firewalls (Palo Alto, FortiGate)",
    "Linux command line",
    "AWS and Azure security services",
  ],

  whyLearn: {
    title: "Why Learn Cyber Security in 2026?",
    description:
      "Companies of every size need people who can monitor systems, spot attacks and fix weaknesses. A practical course that combines defence (SOC and firewalls) with offence (ethical hacking) gives you a clear route into entry-level security jobs.",
    points: [
      "Covers both defensive work (SOC, SIEM, firewalls) and offensive testing (ethical hacking).",
      "Starts from networking and Linux, so beginners are not left behind.",
      "Each month ends with practical lab work you can describe in interviews.",
      "Includes an introduction to cloud security on AWS and Azure.",
      "Leads towards SOC Analyst, Security Analyst and Junior Penetration Tester roles.",
      "Links to our Palo Alto, FortiGate and Cloud Security courses for further specialisation.",
    ],
  },

  skills: [
    "Networking fundamentals for security",
    "Linux command line for security work",
    "Network security concepts",
    "Firewall configuration",
    "VPN fundamentals",
    "SOC operations",
    "SIEM monitoring and log analysis",
    "Incident detection and response",
    "Threat intelligence basics",
    "Reconnaissance and scanning",
    "Vulnerability assessment",
    "Web application security",
    "Exploitation and post-exploitation basics",
    "Password and wireless attacks",
    "Cloud security fundamentals",
    "Security reporting",
  ],

  skillsOverview:
    "The course builds up in four stages: the networking and Linux base, then network defence and firewalls, then SOC monitoring and ethical hacking, and finally cloud security with a capstone and interview preparation. You use each skill in a lab before moving on.",

  labs: [
    "Capture and read network traffic in Wireshark",
    "Harden a Linux machine and review its logs",
    "Configure firewall rules, NAT and a VPN",
    "Collect logs into a SIEM and build alerts",
    "Investigate a simulated security incident",
    "Scan a practice network and list its vulnerabilities",
    "Test a practice web application for common flaws",
    "Review IAM and storage settings in a cloud account",
    "Write a security assessment report",
  ],

  projects: [
    "Secure network design with firewall policies",
    "SOC monitoring and alert setup with a SIEM",
    "Vulnerability assessment of a practice environment",
    "Ethical hacking exercise with a written report",
    "Cloud security review capstone",
  ],

  curriculum: [
    {
      week: "Month 1",
      timeline: "Weeks 1 – 4",
      module: "Networking and Linux for Security",
      description:
        "Builds the base every security role needs: how networks carry traffic, how Linux systems work and where the first security risks appear.",
      practicalLabs: [
        "Capture and read traffic in Wireshark",
        "Plan IP addressing and subnets for a small network",
        "Create users, set permissions and read logs on Linux",
      ],
      tools: ["Wireshark", "Linux", "Packet tracer or lab network"],
      topics: [
        "How networks work: OSI and TCP/IP",
        "IP addressing and subnetting",
        "Switching, VLANs and routing basics",
        "Common protocols: DNS, DHCP, HTTP, SSH",
        "Linux commands and file system",
        "Users, groups and permissions",
        "Services, logs and basic hardening",
        "Introduction to cyber security concepts",
      ],
    },
    {
      week: "Month 2",
      timeline: "Weeks 5 – 8",
      module: "Network Security and Firewalls",
      description:
        "Covers how networks are defended: access control, firewalls, VPNs and the common attacks they are built to stop.",
      practicalLabs: [
        "Write and test firewall policies",
        "Configure NAT and a site-to-site or remote-access VPN",
        "Block and log a simulated attack",
      ],
      tools: ["Palo Alto", "FortiGate", "ACLs", "VPN"],
      topics: [
        "Security principles and the CIA triad",
        "Common network attacks and defences",
        "Access control lists",
        "Firewall concepts and policies",
        "NAT and security zones",
        "VPN fundamentals",
        "Intrusion detection and prevention basics",
        "Network segmentation",
      ],
    },
    {
      week: "Month 3",
      timeline: "Weeks 9 – 12",
      module: "SOC, SIEM and Ethical Hacking",
      description:
        "Covers both sides of security work: monitoring and responding like a SOC analyst, then testing systems like an ethical hacker.",
      practicalLabs: [
        "Send logs to a SIEM and create alerts",
        "Triage and document a simulated incident",
        "Scan a practice network and report vulnerabilities",
        "Test a practice web application for common flaws",
      ],
      tools: ["Splunk or ELK", "Nmap", "Kali Linux", "Metasploit", "Burp Suite"],
      topics: [
        "SOC roles and workflow",
        "Log sources and SIEM basics",
        "Alerts, triage and incident response steps",
        "Threat intelligence basics",
        "Reconnaissance and scanning",
        "Vulnerability assessment",
        "Web application security basics",
        "Password, wireless and social engineering attacks",
        "Exploitation and post-exploitation basics",
        "Writing a security report",
      ],
    },
    {
      week: "Month 4",
      timeline: "Weeks 13 – 16",
      module: "Cloud Security, Capstone and Job Preparation",
      description:
        "Introduces securing AWS and Azure accounts, then brings the course together in a capstone project with resume and interview preparation.",
      practicalLabs: [
        "Review IAM, network and storage settings in a cloud account",
        "Turn on cloud logging and read the alerts",
        "Complete a capstone security assessment",
        "Mock interview round",
      ],
      tools: ["AWS", "Azure", "Cloud logging tools"],
      topics: [
        "Cloud security basics and the shared responsibility model",
        "Identity and access management in the cloud",
        "Cloud network and storage security",
        "Cloud logging and monitoring",
        "Capstone project",
        "Resume building",
        "Mock interviews",
        "Certification roadmap guidance",
      ],
    },
  ],

  // Indicative ranges only. Confirm with the institute before publishing as a claim.
  salaries: [
    { experience: "After Course (0–2 Years)", salary: "₹3.5 LPA – ₹6 LPA" },
    { experience: "Security Analyst (2–5 Years)", salary: "₹6 LPA – ₹12 LPA" },
    { experience: "Senior Security Engineer (5–8 Years)", salary: "₹12 LPA – ₹20 LPA" },
  ],

  jobRoles: [
    "SOC Analyst",
    "Cyber Security Analyst",
    "Security Operations Engineer",
    "Junior Penetration Tester",
    "Network Security Engineer",
    "Vulnerability Analyst",
  ],

  careerPath: [
    { stage: "After Course", role: "SOC Analyst (L1)", salary: "₹3.5 – ₹6 LPA" },
    { stage: "2–5 Years", role: "Security Analyst or Engineer", salary: "₹6 – ₹12 LPA" },
    { stage: "5–8 Years", role: "Senior Security Engineer", salary: "₹12 – ₹20 LPA" },
  ],

  outcomes: [
    "Explain how networks and Linux systems work and where they are weak.",
    "Configure firewall policies, NAT and VPNs.",
    "Collect and analyse logs in a SIEM and triage alerts.",
    "Follow an incident response process and document it.",
    "Run a vulnerability assessment and write a report.",
    "Test web applications and systems for common flaws in a lab.",
    "Review basic security settings in AWS and Azure.",
    "Present your lab and capstone work in interviews.",
  ],

  relatedCourses: [
    "/courses/linux-administration-training-hyderabad",
    "/courses/palo-alto-firewall-training-hyderabad",
    "/courses/fortigate-firewall-training-hyderabad",
    "/courses/cloud-security-training-hyderabad",
  ],

  relatedBlogs: [
    "/blog/best-cloud-security-training-in-hyderabad",
  ],

  tags: [
    "Cyber Security Training Hyderabad",
    "Cyber Security Course Hyderabad",
    "Cyber Security Course Fee Hyderabad",
    "Ethical Hacking Course Hyderabad",
    "SOC Analyst Training Hyderabad",
    "SIEM Training Hyderabad",
    "Cyber Security Training Ameerpet",
    "Cyber Security Training Ameenpur",
    "Cyber Security Online Training",
  ],

  faqs: [
    {
      question: "How long is the Cyber Security course?",
      answer:
        "The course runs for 4 months and is split into four stages: networking and Linux, network security and firewalls, SOC and ethical hacking, and cloud security with a capstone.",
    },
    {
      question: "What is the Cyber Security course fee?",
      answer:
        "The fee is ₹25,000 plus 18% GST. It covers training, labs, recorded sessions and interview preparation.",
    },
    {
      question: "Can a beginner join the Cyber Security course?",
      answer:
        "Yes. The first month teaches networking and Linux from the basics, so you can start without prior IT experience.",
    },
    {
      question: "Does the course cover both SOC and ethical hacking?",
      answer:
        "Yes. SIEM monitoring, alert triage and incident response are covered along with scanning, vulnerability assessment and web application testing.",
    },
    {
      question: "Who teaches the Cyber Security course?",
      answer:
        "The course is taught by our trainer Nazeer Basha, with hands-on labs in every stage.",
    },
    {
      question: "Which branches offer Cyber Security training?",
      answer:
        "Both our Ameenpur and Ameerpet branches in Hyderabad. Online batches are also available.",
    },
    {
      question: "What job roles can I apply for after this course?",
      answer:
        "Graduates commonly apply for SOC Analyst, Cyber Security Analyst, Network Security Engineer and Junior Penetration Tester roles.",
    },
    {
      question: "How is this different from the Cloud Security course?",
      answer:
        "Cyber Security is broad: networks, firewalls, SOC and ethical hacking, with an introduction to cloud. Cloud Security goes deep on AWS and Azure only. Many students take Cyber Security first and add Cloud Security after.",
    },
  ],

  seoContent: {
    introduction:
      "Cyber security teams need people who can watch for attacks, test for weaknesses and configure defences. NG Cloud Networks' Cyber Security Training in Hyderabad is a 4-month, lab-based course taught by Nazeer Basha at our Ameenpur and Ameerpet branches, covering networking and Linux, firewalls, SOC and SIEM, ethical hacking and cloud security.",

    sections: [
      {
        heading: "Who Should Take This Cyber Security Course",
        paragraphs: [
          "The course suits graduates, freshers, network and support engineers and system administrators who want to move into security. No prior security knowledge is needed because the course starts with networking and Linux.",
        ],
      },
      {
        heading: "What the 4 Months Cover",
        paragraphs: [
          "Month 1 covers networking and Linux for security. Month 2 covers network security and firewalls. Month 3 covers SOC and SIEM monitoring together with ethical hacking. Month 4 introduces cloud security and ends with a capstone project and interview preparation.",
        ],
      },
      {
        heading: "Defence and Offence in One Course",
        paragraphs: [
          "Many courses teach only one side. Here you learn to monitor and respond like a SOC analyst and also to scan and test systems like an ethical hacker, so you understand attacks from both directions.",
        ],
      },
      {
        heading: "Practical Learning",
        paragraphs: [
          "Every stage has labs: reading traffic, writing firewall policies, building SIEM alerts, scanning a practice network and reviewing a cloud account. Classes are recorded for revision.",
        ],
      },
      {
        heading: "Next Steps After This Course",
        paragraphs: [
          "You can specialise further with our <a href='/courses/palo-alto-firewall-training-hyderabad'>Palo Alto</a> or <a href='/courses/fortigate-firewall-training-hyderabad'>FortiGate</a> firewall courses, or go deeper on the cloud with <a href='/courses/cloud-security-training-hyderabad'>Cloud Security</a>. If you need a stronger Linux base first, see our <a href='/courses/linux-administration-training-hyderabad'>Linux Administration</a> course.",
        ],
      },
      {
        heading: "Fee, Duration and Batches",
        paragraphs: [
          "The fee is ₹25,000 plus 18% GST for a 4-month course. Classroom and online batches run at both Ameenpur and Ameerpet.",
        ],
      },
    ],

    conclusion:
      "If you want a practical route into security roles, this course gives you networking, firewalls, SOC monitoring, ethical hacking and cloud basics in one 4-month program. Book a free demo class to see the labs.",
  },

  cta: {
    title: "Start Cyber Security Training in Hyderabad",
    description:
      "Learn networking, firewalls, SOC and SIEM, ethical hacking and cloud security with trainer Nazeer Basha, at Ameenpur or Ameerpet, in classroom or online batches.",
    primaryButton: "Book a Free Demo Class",
    primaryLink: "/contact",
    secondaryButton: "Talk to a Career Counselor",
    secondaryLink: "/contact",
    benefits: [
      { title: "Free Demo Session", description: "See the lab setup before you enrol." },
      { title: "Hands-on Labs", description: "Practical work in every stage." },
      { title: "Recorded Classes", description: "Revise any session at your own pace." },
      { title: "Interview Preparation", description: "Resume and mock interview support." },
    ],
  },
};

export default course;