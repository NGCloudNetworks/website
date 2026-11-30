import { Course } from "@/types/course";

const course: Course = {
  slug: "linux-administration-training-hyderabad",

  title: "Linux Administration Training in Hyderabad",

  seoTitle: "Linux Administration Training in Hyderabad: RHEL Labs",

  seoDescription:
    "Linux administration training in Hyderabad: 1-month Red Hat Linux course, ₹10,000 + 18% GST, with LVM, RAID, SELinux, Apache and DNS labs. Book a free demo.",

  navCategory: "Cloud",

  excerpt:
    "Learn Red Hat Linux server administration from the command line to networking, storage, security and services, with daily hands-on labs, trainer Nazeer and interview preparation at our Ameenpur and Ameerpet branches in Hyderabad.",

  category: "Cloud Computing",

  // Placeholder poster. Replace with the real course poster when ready.
  image: "/courses/linux-administration-training-hyderabad.png",

  duration: "1 Month",
  price: "₹10,000",
  priceCurrency: "INR",

  priceDescription:
    "The Linux Administration training fee is ₹10,000 + 18% GST and includes live instructor-led sessions, hands-on server labs, recorded classes, assessments, interview preparation and resume support.",

  includedFeatures: [
    "Live instructor-led Linux Administration training",
    "Hands-on labs on Red Hat based servers",
    "Storage practicals: partitions, LVM and RAID",
    "Network services: SSH, NFS, FTP, Apache, DNS, DHCP and Samba",
    "Recorded sessions for revision",
    "Live doubt clarification",
    "Linux interview preparation",
    "Resume building support",
    "Classroom and online batches at both branches",
  ],

  pricingFaqs: [
    {
      question: "What is the Linux course fee in Hyderabad?",
      answer:
        "The Linux Administration course fee at NG Cloud Networks is ₹10,000 plus 18% GST for a 1-month program. The fee covers instructor-led training, hands-on labs, recorded sessions and interview preparation.",
    },
    {
      question: "Does the fee include a Red Hat certification exam?",
      answer:
        "No. The fee covers training. Official Red Hat exam fees are separate and paid directly to Red Hat if you choose to take a vendor certification.",
    },
    {
      question: "Is Linux also part of a combined course?",
      answer:
        "Yes. Linux Administration is one module of our Cloud Security combined program (CCNA + Linux + AWS + Multi Cloud Security). You can also join Linux on its own.",
    },
  ],

  tools: [
    "Red Hat Enterprise Linux (RHEL)",
    "Bash and Vim",
    "LVM and mdadm (RAID)",
    "firewalld",
    "SELinux",
    "OpenSSH",
    "Apache HTTPD",
    "BIND DNS and DHCP",
    "Samba and NFS",
    "OpenLDAP",
  ],

  whyLearn: {
    title: "Why Learn Linux Administration in 2026?",
    description:
      "Most servers, cloud instances and security tools run on Linux. Whether you are heading into cloud, DevOps, networking or cyber security, comfort with the Linux command line and server services is a basic expectation in job interviews.",
    points: [
      "Cloud platforms such as AWS and Azure run a large share of their workloads on Linux.",
      "A one-month course that moves from commands to real server services.",
      "Storage, networking, firewall and SELinux practicals you can explain in interviews.",
      "A strong base before AWS, cloud security or cyber security training.",
      "Entry route into Linux Administrator and Support Engineer roles.",
      "Includes resume building and interview preparation.",
    ],
  },

  skills: [
    "Linux command line",
    "File and directory management",
    "Users and groups",
    "File permissions, umask and ACLs",
    "Sudo and privilege control",
    "Disk partitions and file systems",
    "LVM and RAID",
    "Swap management",
    "Package management with YUM and RPM",
    "Service management",
    "Linux boot process",
    "Cron jobs and scheduling",
    "Backup and restore",
    "Network configuration",
    "firewalld and SELinux",
    "SSH administration",
    "NFS, FTP and Samba",
    "Apache web server",
    "DNS and DHCP servers",
    "LDAP basics",
    "Log analysis and monitoring",
    "Troubleshooting and patching",
  ],

  skillsOverview:
    "This course builds server administration skills in a practical order: commands and users first, then storage and system services, then networking and security, then the network services that real servers run. Each module has a lab so you configure it yourself before moving on.",

  labs: [
    "Create users and groups and set permissions, umask and ACLs",
    "Configure sudo access for a limited admin user",
    "Create partitions, file systems and a swap area",
    "Build and extend a logical volume with LVM",
    "Create a software RAID array",
    "Schedule jobs with cron and take a backup",
    "Configure network settings and firewalld rules",
    "Set up key-based SSH login",
    "Share a directory over NFS and Samba",
    "Host a website on Apache and run a DNS and DHCP server",
  ],

  projects: [
    "Secure multi-user Linux server build",
    "Storage setup with LVM and RAID",
    "Web and file server deployment (Apache, NFS, Samba)",
    "DNS and DHCP server configuration",
    "Server troubleshooting and patching exercise",
  ],

  curriculum: [
    {
      week: "Week 1",
      timeline: "Day 1 – Day 7",
      module: "Linux Fundamentals, Users and Permissions",
      description:
        "Starts with the Linux basics and the command line, then covers who can access what: users, groups, permissions, ACLs and sudo.",
      practicalLabs: [
        "Work through the file system with core commands",
        "Create users and groups and set ownership",
        "Apply permissions, umask and ACLs to a shared folder",
        "Configure sudo rules for a limited user",
      ],
      tools: ["RHEL", "Bash", "Vim"],
      topics: [
        "Introduction to Linux and Red Hat",
        "Basic and advanced commands",
        "File and directory management",
        "Users and groups",
        "File permissions and umask",
        "Access Control Lists (ACL)",
        "Sudo configuration",
        "Soft links, hard links and inodes",
      ],
    },
    {
      week: "Week 2",
      timeline: "Day 8 – Day 14",
      module: "Storage, Packages, Services and Boot",
      description:
        "Covers disks and storage, installing software, managing services, scheduling jobs and how a Linux system boots.",
      practicalLabs: [
        "Partition a disk and mount a file system",
        "Create, extend and snapshot a logical volume",
        "Build a RAID array",
        "Install packages from a YUM repository",
        "Create and schedule cron jobs",
      ],
      tools: ["LVM", "mdadm", "YUM / RPM", "cron"],
      topics: [
        "Disk partitions and file systems",
        "LVM",
        "RAID",
        "Swap management",
        "YUM and RPM package management",
        "Service management",
        "Linux boot process",
        "Cron and job scheduling",
        "Backup and restore",
      ],
    },
    {
      week: "Week 3",
      timeline: "Day 15 – Day 21",
      module: "Networking, Firewall and Security",
      description:
        "Moves to network configuration and server security: firewalld, SELinux and SSH, then file sharing and web hosting.",
      practicalLabs: [
        "Configure IP, hostname and DNS settings",
        "Open and close services with firewalld",
        "Switch SELinux modes and fix a context issue",
        "Set up key-based SSH login",
        "Mount an NFS share",
        "Host a site on Apache",
      ],
      tools: ["firewalld", "SELinux", "OpenSSH", "NFS", "Apache"],
      topics: [
        "Network configuration",
        "firewalld",
        "SELinux",
        "SSH",
        "NFS server and client",
        "FTP server",
        "Apache web server",
      ],
    },
    {
      week: "Week 4",
      timeline: "Day 22 – Day 30",
      module: "Network Services, Monitoring and Job Preparation",
      description:
        "Finishes with DNS, DHCP, Samba and LDAP, then logs, monitoring, troubleshooting and patching, plus resume and interview preparation.",
      practicalLabs: [
        "Configure a DNS server and a DHCP server",
        "Share files to Windows clients with Samba",
        "Read system logs to find a fault",
        "Monitor CPU, memory and disk in real time",
        "Patch a server and verify the update",
      ],
      tools: ["BIND", "DHCP", "Samba", "OpenLDAP", "System logs"],
      topics: [
        "DNS server",
        "DHCP server",
        "Samba server",
        "LDAP basics",
        "System logs",
        "Real-time monitoring",
        "Troubleshooting and patching",
        "Resume building and interview preparation",
      ],
    },
  ],

  // Indicative ranges only. Confirm with the institute before publishing as a claim.
  salaries: [
    { experience: "After Course (0–2 Years)", salary: "₹3 LPA – ₹5 LPA" },
    { experience: "Linux Administrator (2–5 Years)", salary: "₹5 LPA – ₹9 LPA" },
    { experience: "Senior Linux Administrator (5–8 Years)", salary: "₹9 LPA – ₹15 LPA" },
  ],

  jobRoles: [
    "Linux System Administrator",
    "Linux Support Engineer",
    "Server Administrator",
    "Cloud Support Engineer",
    "DevOps Trainee",
  ],

  careerPath: [
    { stage: "After Course", role: "Linux Support Engineer", salary: "₹3 – ₹5 LPA" },
    { stage: "2–5 Years", role: "Linux System Administrator", salary: "₹5 – ₹9 LPA" },
    { stage: "5–8 Years", role: "Senior Systems or Cloud Engineer", salary: "₹9 – ₹15 LPA" },
  ],

  outcomes: [
    "Work confidently on the Linux command line.",
    "Manage users, groups, permissions, ACLs and sudo.",
    "Build and manage storage with partitions, LVM and RAID.",
    "Install and manage software and services.",
    "Configure networking, firewalld and SELinux.",
    "Set up SSH, NFS, FTP, Apache, DNS, DHCP and Samba servers.",
    "Read logs, monitor a system and troubleshoot common faults.",
    "Explain your lab work in Linux interviews.",
  ],

  relatedCourses: [
    "/courses/aws-training-hyderabad",
    "/courses/cloud-security-training-hyderabad",
    "/courses/cyber-security-training-hyderabad",
    "/courses/ccna-training-hyderabad",
  ],

  relatedBlogs: [
    "/blog/best-cloud-security-training-in-hyderabad",
    "/blog/best-aws-training-in-hyderabad",
  ],

  tags: [
    "Linux Training Hyderabad",
    "Linux Administration Course Hyderabad",
    "Red Hat Linux Training Hyderabad",
    "RHCSA Training Hyderabad",
    "Linux Course Fee Hyderabad",
    "Linux Training Ameerpet",
    "Linux Training Ameenpur",
    "Linux Server Administration",
    "Linux Online Training",
  ],

  faqs: [
    {
      question: "Can a beginner learn Linux administration?",
      answer:
        "Yes. The course starts with the basics and commands, so basic computer skills are enough. Regular lab practice is what builds confidence.",
    },
    {
      question: "What is the duration of the Linux course?",
      answer:
        "The course runs for 1 month and covers Red Hat Linux administration from commands through to server services.",
    },
    {
      question: "Who teaches the Linux course?",
      answer:
        "The Linux course is taught by our trainer Nazeer Basha, with hands-on labs in every module.",
    },
    {
      question: "Which branches offer Linux training?",
      answer:
        "Both our Ameenpur and Ameerpet branches in Hyderabad. Online batches are also available.",
    },
    {
      question: "Does the course cover LVM, RAID and SELinux?",
      answer:
        "Yes. Storage with partitions, LVM and RAID, and security with firewalld and SELinux, each have their own practical sessions.",
    },
    {
      question: "Should I learn Linux before AWS or cyber security?",
      answer:
        "It helps. Most cloud servers and security tools run on Linux, so command line comfort makes AWS, cloud security and cyber security training easier to follow.",
    },
    {
      question: "Do you help with interview preparation?",
      answer:
        "Yes. The last module covers resume building and Linux interview preparation.",
    },
  ],

  seoContent: {
    introduction:
      "Linux runs most servers, cloud instances and security tools, which is why Linux skills show up in almost every cloud, DevOps and cyber security job description. NG Cloud Networks' Linux Administration training in Hyderabad is a 1-month, lab-based Red Hat Linux course taught by Nazeer Basha at our Ameenpur and Ameerpet branches.",

    sections: [
      {
        heading: "Who Should Take This Linux Course",
        paragraphs: [
          "The course suits freshers, support engineers, network engineers and anyone planning to move into cloud, DevOps or cyber security. No prior Linux knowledge is needed.",
        ],
      },
      {
        heading: "What You Will Learn",
        paragraphs: [
          "You start with commands, users, permissions, ACLs and sudo, then move to storage with LVM and RAID, package and service management, networking, firewalld, SELinux and SSH. The last week covers network services such as Apache, DNS, DHCP, Samba and LDAP, followed by monitoring and troubleshooting.",
        ],
      },
      {
        heading: "Practical Learning",
        paragraphs: [
          "Every module ends with a lab, so you configure the service yourself instead of only watching a demo. Classes are recorded for revision, and doubts are cleared live.",
        ],
      },
      {
        heading: "Linux Before Cloud and Cyber Security",
        paragraphs: [
          "Linux is the base for our <a href='/courses/aws-training-hyderabad'>AWS</a>, <a href='/courses/cloud-security-training-hyderabad'>Cloud Security</a> and <a href='/courses/cyber-security-training-hyderabad'>Cyber Security</a> courses. It is also included in our <a href='/cloud-security-combo-course-hyderabad'>Cloud Security combined program</a>.",
        ],
      },
      {
        heading: "Fee, Duration and Batches",
        paragraphs: [
          "The fee is ₹10,000 plus 18% GST for a 1-month course. Classroom and online batches run at both Ameenpur and Ameerpet.",
        ],
      },
    ],

    conclusion:
      "If you want a practical start on Linux servers, this 1-month course gives you the commands, storage, security and services that interviewers ask about. Book a free demo class to see the lab setup.",
  },

  cta: {
    title: "Start Linux Administration Training in Hyderabad",
    description:
      "Learn Red Hat Linux administration through daily labs with trainer Nazeer Basha, at Ameenpur or Ameerpet, in classroom or online batches.",
    primaryButton: "Book a Free Demo Class",
    primaryLink: "/contact",
    secondaryButton: "Talk to a Career Counselor",
    secondaryLink: "/contact",
    benefits: [
      { title: "Free Demo Session", description: "See the lab setup before you enrol." },
      { title: "Hands-on Labs", description: "A lab in every module." },
      { title: "Recorded Classes", description: "Revise any session at your own pace." },
      { title: "Interview Preparation", description: "Resume and Linux interview support." },
    ],
  },
};

export default course;