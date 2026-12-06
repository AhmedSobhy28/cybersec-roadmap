import {
  FoundationData,
  Group,
  Phase,
  PortfolioProject,
  ResourceLink,
  SpecializationTrack,
  TocItem,
  Week,
} from './types';

const learn = (items: string[]): Group => ({ heading: 'Learn', icon: '📘', type: 'list', items });
const build = (items: string[]): Group => ({ heading: 'Build', icon: '🛠️', type: 'list', items });
const output = (items: string[]): Group => ({ heading: 'Output', icon: '📤', type: 'list', items });
const choose = (items: string[]): Group => ({ heading: 'Choose Your Path', icon: '🧭', type: 'list', items });
const goal = (text: string): Group => ({ heading: 'Goal', icon: '🎯', type: 'note', text });
const why = (text: string): Group => ({ heading: 'Why It Matters', icon: '💡', type: 'note', text });

export const foundationData: FoundationData = {
  intro:
    'Cyber Security is the practice of protecting systems, networks, applications, and data from digital attacks, unauthorized access, and damage, ensuring the confidentiality, integrity, and availability of information.',
  protects: {
    heading: 'What Security Protects',
    items: [
      'Sensitive data & personal information',
      'Network infrastructure & servers',
      'Applications & software systems',
      'Cloud environments & containers',
      'Critical infrastructure (power, finance, healthcare)',
    ],
  },
  matters: {
    heading: 'Why It Matters',
    items: [
      'Prevents financial & reputational damage',
      'Protects user privacy & trust',
      'Required by law & compliance (GDPR, HIPAA)',
      'Stops attackers before damage is done',
      'Keeps businesses operational 24/7',
    ],
  },
  coreComponents: [
    { icon: '🛡️', title: 'Network Security', desc: 'Protects data in transit across networks.', example: 'e.g. Firewalls, VPNs, IDS/IPS' },
    { icon: '🔐', title: 'Cryptography', desc: 'Secures data through encoding & encryption.', example: 'e.g. TLS, AES, hashing' },
    { icon: '🕵️', title: 'Threat Intelligence', desc: 'Identifies and analyzes attacker behavior.', example: 'e.g. MITRE ATT&CK, IOCs' },
    { icon: '🚨', title: 'Incident Response', desc: 'Detects, contains, and recovers from breaches.', example: 'e.g. SOC playbooks' },
    { icon: '🎯', title: 'Penetration Testing', desc: 'Simulates attacks to find weaknesses.', example: 'e.g. Ethical hacking, red teaming' },
  ],
  challenges: [
    { icon: '🦠', text: 'Constantly evolving malware & ransomware' },
    { icon: '👤', text: 'Human error & social engineering' },
    { icon: '🏛️', text: 'Legacy systems with outdated security' },
    { icon: '⚖️', text: 'Complex compliance & regulations' },
  ],
  opportunity: {
    text:
      'Cyber Security is one of the fastest-growing and most in-demand fields in tech. Skilled professionals can work as analysts, penetration testers, consultants, or build their own security firm, with salaries and demand rising every year.',
    paths: [
      { icon: '🧑‍💻', title: 'SOC Analyst' },
      { icon: '🎯', title: 'Penetration Tester' },
      { icon: '🏗️', title: 'Security Engineer' },
      { icon: '🕵️', title: 'Threat Hunter' },
      { icon: '💼', title: 'Security Consultant' },
    ],
  },
};

const basePhases: Phase[] = [
  {
    id: 'phase1',
    number: '01',
    title: 'Networking & Systems Fundamentals',
    weeksRange: 'Weeks 1–4',
    intro: 'Before you can secure anything, you need to understand how systems and networks actually work. This phase builds the technical foundation every security skill depends on.',
    weeks: [
      { id: 'p1w1', label: 'Week 1', title: 'Computer & OS Fundamentals', groups: [
        learn(['How computers process and store data', 'Windows, Linux, and macOS fundamentals', 'File systems and permissions']),
        goal('Comfortably navigate and administer an operating system from the command line.'),
      ]},
      { id: 'p1w2', label: 'Week 2', title: 'Networking Basics', groups: [
        learn(['OSI model and TCP/IP stack', 'IP addressing, subnetting, and routing', 'DNS, DHCP, and common protocols (HTTP, FTP, SSH)']),
        goal('Understand how data travels across networks and where attacks can intercept it.'),
      ]},
      { id: 'p1w3', label: 'Week 3', title: 'Linux & Command Line Mastery', groups: [
        learn(['Linux file system hierarchy', 'Bash scripting basics', "Package management & permissions (chmod, chown)"]),
        build(['A Linux home lab environment']),
      ]},
      { id: 'p1w4', label: 'Week 4', title: 'Networking Deep Dive', groups: [
        learn(['Firewalls, NAT, and VLANs', 'Wireless security basics (WPA2/WPA3)', 'Packet analysis with Wireshark']),
        build(['Capture and analyze your first network packets']),
      ]},
    ],
  },
  {
    id: 'phase2',
    number: '02',
    title: 'Security Fundamentals & Threats',
    weeksRange: 'Weeks 5–8',
    intro: 'With the technical base in place, it\u2019s time to understand the threat landscape: how attackers think, what they target, and the principles that guide every security decision.',
    weeks: [
      { id: 'p2w1', label: 'Week 5', title: 'CIA Triad & Security Principles', groups: [
        learn(['Confidentiality, Integrity, Availability', 'Risk, threat, vulnerability, and exploit', 'Defense in depth & least privilege']),
        goal('Think like a security professional when evaluating any system.'),
      ]},
      { id: 'p2w2', label: 'Week 6', title: 'Common Attack Types', groups: [
        learn(['Phishing, social engineering, and pretexting', 'Malware types: viruses, worms, ransomware, trojans', 'Man-in-the-middle & DoS/DDoS attacks']),
        goal('Recognize attack patterns before they cause damage.'),
      ]},
      { id: 'p2w3', label: 'Week 7', title: 'Web & Application Threats', groups: [
        learn(['OWASP Top 10 overview', 'SQL injection & XSS fundamentals', 'Authentication & session attacks']),
        build(['Exploit a vulnerable web app in a safe lab (DVWA)']),
      ]},
      { id: 'p2w4', label: 'Week 8', title: 'Cryptography Essentials', groups: [
        learn(['Symmetric vs asymmetric encryption', 'Hashing algorithms & digital signatures', 'PKI, certificates, and TLS handshakes']),
        goal('Understand how encryption protects data at rest and in transit.'),
      ]},
    ],
  },
  {
    id: 'phase3',
    number: '03',
    title: 'Offensive Security (Ethical Hacking)',
    weeksRange: 'Weeks 9–13',
    intro: 'Now you go on the attack, legally. This phase teaches the mindset and toolkit of a penetration tester, from reconnaissance to exploitation and reporting.',
    weeks: [
      { id: 'p3w1', label: 'Week 9', title: 'Recon & Footprinting', groups: [
        learn(['Passive vs active reconnaissance', 'OSINT techniques and tools (theHarvester, Shodan)', 'Scanning with Nmap']),
        build(['Full recon report on a lab target']),
      ]},
      { id: 'p3w2', label: 'Week 10', title: 'Vulnerability Scanning & Analysis', groups: [
        learn(['Vulnerability scanners (Nessus, OpenVAS)', 'CVE & CVSS scoring', 'Prioritizing findings by risk']),
        build(['Vulnerability assessment report']),
      ]},
      { id: 'p3w3', label: 'Week 11', title: 'Exploitation Fundamentals', groups: [
        learn(['Metasploit framework basics', 'Manual exploitation techniques', 'Privilege escalation (Windows & Linux)']),
        build(['Compromise a vulnerable machine end-to-end (HackTheBox)']),
      ]},
      { id: 'p3w4', label: 'Week 12', title: 'Web App Penetration Testing', groups: [
        learn(['Burp Suite proxy & intercepting requests', 'Advanced injection & broken access control', 'API security testing']),
        build(['Full pentest on a vulnerable web application']),
      ]},
      { id: 'p3w5', label: 'Week 13', title: 'Reporting & Red Teaming', groups: [
        learn(['Writing professional pentest reports', 'Red team vs blue team vs purple team', 'Social engineering & physical security testing']),
        output(['Your first complete penetration test report']),
      ]},
    ],
  },
  {
    id: 'phase4',
    number: '04',
    title: 'Defensive Security & Blue Team',
    weeksRange: 'Weeks 14–17',
    intro: 'Attackers get the headlines, but defenders keep the lights on. This phase covers detection, monitoring, and incident response — the daily work of a SOC.',
    weeks: [
      { id: 'p4w1', label: 'Week 14', title: 'Security Monitoring & SIEM', groups: [
        learn(['SIEM fundamentals (Splunk, ELK, Wazuh)', 'Log analysis and correlation rules', 'Setting up alerts for suspicious activity']),
        build(['A home SOC monitoring dashboard']),
      ]},
      { id: 'p4w2', label: 'Week 15', title: 'Threat Detection & Hunting', groups: [
        learn(['MITRE ATT&CK framework', 'Indicators of Compromise (IOCs)', 'Proactive threat hunting techniques']),
        goal('Detect attacker behavior before automated tools flag it.'),
      ]},
      { id: 'p4w3', label: 'Week 16', title: 'Incident Response', groups: [
        learn(['The incident response lifecycle (NIST)', 'Containment, eradication, and recovery', 'Digital forensics basics']),
        build(['Run a tabletop incident response exercise']),
      ]},
      { id: 'p4w4', label: 'Week 17', title: 'Endpoint & Email Security', groups: [
        learn(['EDR/XDR tools and behavior', 'Email security: SPF, DKIM, DMARC', 'Malware analysis basics (static & dynamic)']),
        goal('Stop threats at the endpoint before they spread.'),
      ]},
    ],
  },
  {
    id: 'phase5',
    number: '05',
    title: 'Tools, Cloud & Scripting',
    weeksRange: 'Weeks 18–22',
    intro: 'Modern security runs on the cloud and on code. This phase builds the practical skills to secure cloud environments and automate security work with scripting.',
    weeks: [
      { id: 'p5w1', label: 'Week 18', title: 'Scripting for Security', groups: [
        learn(['Python fundamentals for security automation', 'Writing simple scanning & parsing scripts', 'Automating repetitive security tasks']),
        build(['A custom Python recon tool']),
      ]},
      { id: 'p5w2', label: 'Week 19', title: 'Cloud Security Fundamentals', groups: [
        learn(['AWS, Azure, and GCP security models', 'Shared responsibility model', 'IAM, security groups, and misconfigurations']),
        build(['Secure a sample cloud environment']),
      ]},
      { id: 'p5w3', label: 'Week 20', title: 'Container & DevSecOps Basics', groups: [
        learn(['Docker & Kubernetes security basics', 'CI/CD pipeline security', 'Shift-left security practices']),
        goal('Understand how security integrates into modern development.'),
      ]},
      { id: 'p5w4', label: 'Week 21', title: 'Identity & Access Management', groups: [
        learn(['Authentication protocols (OAuth, SAML, MFA)', 'Zero Trust architecture', 'Privileged access management (PAM)']),
        goal('Design access systems that minimize attacker opportunity.'),
      ]},
      { id: 'p5w5', label: 'Week 22', title: 'Building Your Home Lab', groups: [
        learn(['Virtualization with VirtualBox/VMware', 'Building vulnerable-by-design labs', 'Capture The Flag (CTF) platforms']),
        build(['A fully functional personal security lab']),
      ]},
    ],
  },
  {
    id: 'phase6',
    number: '06',
    title: 'Certifications & Specialization',
    weeksRange: 'Weeks 23–26',
    intro: 'Certifications validate your skills to employers and help you choose a specialization. This phase maps the certification landscape and helps you pick your lane.',
    weeks: [
      { id: 'p6w1', label: 'Week 23', title: 'Certification Landscape', groups: [
        learn(['CompTIA Security+, Network+', 'CEH, OSCP, and offensive certs', 'CISSP, CISM, and management certs']),
        goal('Understand which certifications match your career goals.'),
      ]},
      { id: 'p6w2', label: 'Week 24', title: 'Choosing Your Specialization', groups: [
        choose(['Penetration Testing / Red Team', 'SOC Analyst / Blue Team', 'Cloud Security', 'GRC & Compliance', 'Security Engineering']),
        output(['Your chosen specialization confirmed']),
      ]},
      { id: 'p6w3', label: 'Week 25', title: 'Deep Skill Building', groups: [
        learn(['Advanced topics in your chosen path', 'Practice exams & study strategies', 'Building a study schedule that sticks']),
        output(['A personalized study plan']),
      ]},
      { id: 'p6w4', label: 'Week 26', title: 'Hands-On Practice', groups: [
        learn(['TryHackMe & HackTheBox learning paths', 'Mock interviews & practical labs', 'Documenting your learning publicly']),
        build(['A portfolio of completed labs & writeups']),
      ]},
    ],
  },
  {
    id: 'phase7',
    number: '07',
    title: 'Get Hired & Build Career',
    weeksRange: 'Weeks 27–30',
    intro: 'The final phase: acquire your first role and build long-term momentum. This is where preparation meets opportunity: resume, network, and interview skills.',
    weeks: [
      { id: 'p7w1', label: 'Week 27', title: 'Resume & Portfolio', groups: [
        learn(['Writing a security-focused resume', 'Building a GitHub & writeup portfolio', 'Creating a LinkedIn that attracts recruiters']),
        output(['A polished resume & portfolio live online']),
      ]},
      { id: 'p7w2', label: 'Week 28', title: 'Networking & Job Search', groups: [
        learn(['Finding entry-level security roles', 'Networking at conferences & online communities', 'Leveraging referrals and communities (Discord, LinkedIn)']),
        output(['A target list of companies & roles']),
      ]},
      { id: 'p7w3', label: 'Week 29', title: 'Interview Preparation', groups: [
        learn(['Common technical interview questions', 'Practical assessment & CTF-style interviews', 'Behavioral interview techniques']),
        output(['🎯 Land your first interview']),
      ]},
      { id: 'p7w4', label: 'Week 30', title: 'Landing & Growing Your Career', groups: [
        learn(['Negotiating your first offer', 'Continuous learning & staying current', 'Building toward senior & specialized roles']),
        output(['🏆 Start your cyber security career']),
      ]},
    ],
  },
];

type WeekDetails = Pick<Week, 'difficulty' | 'estimatedTime' | 'resources' | 'lab' | 'checkpoints'>;

const resource = (title: string, source: string, url: string): ResourceLink => ({ title, source, url });

const trustedResources = {
  windowsDocs: resource('Windows technical documentation', 'Microsoft Learn', 'https://learn.microsoft.com/en-us/windows/'),
  linuxIntro: resource('Introduction to Linux', 'The Linux Foundation', 'https://training.linuxfoundation.org/training/introduction-to-linux/'),
  ciscoNetworking: resource('Networking basics', 'Cisco', 'https://www.cisco.com/c/en/us/solutions/small-business/resource-center/networking/networking-basics.html'),
  cloudflareDns: resource('What is DNS?', 'Cloudflare Learning Center', 'https://www.cloudflare.com/learning/dns/what-is-dns/'),
  linuxCommandLine: resource('The Linux command line for beginners', 'Ubuntu Tutorials', 'https://ubuntu.com/tutorials/command-line-for-beginners'),
  bashGuide: resource('Bash Reference Manual', 'GNU', 'https://www.gnu.org/software/bash/manual/bash.html'),
  wiresharkDocs: resource('Wireshark User Guide', 'Wireshark', 'https://www.wireshark.org/docs/wsug_html_chunked/'),
  nistCsf: resource('Cybersecurity Framework', 'NIST', 'https://www.nist.gov/cyberframework'),
  cisaRansomware: resource('StopRansomware guidance', 'CISA', 'https://www.cisa.gov/stopransomware'),
  owaspTop10: resource('OWASP Top 10', 'OWASP', 'https://owasp.org/www-project-top-ten/'),
  portswiggerAcademy: resource('Web Security Academy', 'PortSwigger', 'https://portswigger.net/web-security'),
  mdnTls: resource('Transport Layer Security', 'MDN Web Docs', 'https://developer.mozilla.org/en-US/docs/Web/Security/Transport_Layer_Security'),
  nmapDocs: resource('Nmap Reference Guide', 'Nmap', 'https://nmap.org/book/man.html'),
  nvd: resource('National Vulnerability Database', 'NIST NVD', 'https://nvd.nist.gov/'),
  cvss: resource('CVSS specification', 'FIRST', 'https://www.first.org/cvss/'),
  metasploitDocs: resource('Metasploit documentation', 'Rapid7', 'https://docs.rapid7.com/metasploit/'),
  burpDocs: resource('Burp Suite documentation', 'PortSwigger', 'https://portswigger.net/burp/documentation'),
  mitreAttack: resource('ATT&CK knowledge base', 'MITRE', 'https://attack.mitre.org/'),
  splunkDocs: resource('Splunk Search Manual', 'Splunk Docs', 'https://docs.splunk.com/Documentation/Splunk/latest/Search/GetstartedwithSearch'),
  wazuhDocs: resource('Wazuh documentation', 'Wazuh', 'https://documentation.wazuh.com/current/index.html'),
  cisaIr: resource('Incident response resources', 'CISA', 'https://www.cisa.gov/topics/cyber-threats-and-response/incident-response'),
  pythonDocs: resource('Python tutorial', 'Python Docs', 'https://docs.python.org/3/tutorial/'),
  awsShared: resource('Shared Responsibility Model', 'AWS', 'https://aws.amazon.com/compliance/shared-responsibility-model/'),
  azureSecurity: resource('Azure security documentation', 'Microsoft Learn', 'https://learn.microsoft.com/en-us/azure/security/'),
  kubernetesSecurity: resource('Kubernetes security checklist', 'Kubernetes Docs', 'https://kubernetes.io/docs/concepts/security/security-checklist/'),
  dockerSecurity: resource('Docker security', 'Docker Docs', 'https://docs.docker.com/engine/security/'),
  nistZeroTrust: resource('Zero Trust Architecture', 'NIST SP 800-207', 'https://csrc.nist.gov/pubs/sp/800/207/final'),
  virtualBoxDocs: resource('VirtualBox user manual', 'Oracle', 'https://www.virtualbox.org/manual/'),
  kaliDocs: resource('Kali Linux documentation', 'Kali Docs', 'https://www.kali.org/docs/'),
  comptiaSecurity: resource('Security+ certification', 'CompTIA', 'https://www.comptia.org/certifications/security'),
  offsecOscp: resource('OSCP certification', 'OffSec', 'https://www.offsec.com/courses/pen-200/'),
  isc2Cissp: resource('CISSP certification', 'ISC2', 'https://www.isc2.org/certifications/cissp'),
  linkedinProfile: resource('Build your LinkedIn profile', 'LinkedIn Help', 'https://www.linkedin.com/help/linkedin/answer/a554351'),
};

const weekDetails: Record<string, WeekDetails> = {
  p1w1: {
    difficulty: 'Beginner',
    estimatedTime: '5-7 hours',
    resources: [trustedResources.windowsDocs, trustedResources.linuxIntro],
    lab: {
      title: 'Create admin and standard users on Windows or Linux',
      tool: 'Windows Settings, Linux terminal',
      expectedOutput: 'A short note explaining file ownership, permissions, and privilege boundaries.',
    },
    checkpoints: ['Navigate files from a terminal', 'Explain user vs administrator/root permissions', 'Change permissions safely on test files'],
  },
  p1w2: {
    difficulty: 'Beginner',
    estimatedTime: '6-8 hours',
    resources: [trustedResources.ciscoNetworking, trustedResources.cloudflareDns],
    lab: {
      title: 'Map your home network basics',
      tool: 'ipconfig/ifconfig, ping, traceroute, nslookup',
      expectedOutput: 'A network note with IP, gateway, DNS server, and one traced route.',
    },
    checkpoints: ['Explain IP, subnet, gateway, and DNS', 'Identify TCP vs UDP use cases', 'Trace how a browser reaches a website'],
  },
  p1w3: {
    difficulty: 'Beginner',
    estimatedTime: '6-8 hours',
    resources: [trustedResources.linuxCommandLine, trustedResources.bashGuide],
    lab: {
      title: 'Build a Linux practice VM',
      tool: 'Ubuntu or Kali VM, Bash',
      expectedOutput: 'A working VM with a documented folder structure and five useful shell commands.',
    },
    checkpoints: ['Use grep, find, chmod, chown, and systemctl', 'Write a simple Bash script', 'Install and remove packages from the CLI'],
  },
  p1w4: {
    difficulty: 'Beginner',
    estimatedTime: '7-9 hours',
    resources: [trustedResources.wiresharkDocs, trustedResources.ciscoNetworking],
    lab: {
      title: 'Capture DNS and HTTP traffic',
      tool: 'Wireshark',
      expectedOutput: 'A packet capture screenshot plus notes for source, destination, protocol, and risk.',
    },
    checkpoints: ['Read basic packets in Wireshark', 'Explain NAT and firewall filtering', 'Identify DNS and HTTP conversations'],
  },
  p2w1: {
    difficulty: 'Beginner',
    estimatedTime: '5-7 hours',
    resources: [trustedResources.nistCsf, trustedResources.mitreAttack],
    lab: {
      title: 'Threat model a simple login page',
      tool: 'Markdown or draw.io',
      expectedOutput: 'A one-page model listing assets, threats, vulnerabilities, and controls.',
    },
    checkpoints: ['Define risk, threat, vulnerability, and exploit', 'Apply CIA triad to a real feature', 'Suggest layered controls for one scenario'],
  },
  p2w2: {
    difficulty: 'Beginner',
    estimatedTime: '6-8 hours',
    resources: [trustedResources.cisaRansomware, trustedResources.mitreAttack],
    lab: {
      title: 'Classify common attack scenarios',
      tool: 'MITRE ATT&CK Navigator',
      expectedOutput: 'A small matrix mapping three attacks to tactics and defensive ideas.',
    },
    checkpoints: ['Recognize phishing and malware patterns', 'Explain DoS vs DDoS at a high level', 'Map attacks to likely business impact'],
  },
  p2w3: {
    difficulty: 'Beginner',
    estimatedTime: '7-10 hours',
    resources: [trustedResources.owaspTop10, trustedResources.portswiggerAcademy],
    lab: {
      title: 'Complete three beginner web security labs',
      tool: 'PortSwigger Web Security Academy',
      expectedOutput: 'Three completed lab notes covering vulnerability, payload, and remediation.',
    },
    checkpoints: ['Explain injection, XSS, and broken access control', 'Use a proxy to inspect requests', 'Describe a secure fix for each issue'],
  },
  p2w4: {
    difficulty: 'Beginner',
    estimatedTime: '6-8 hours',
    resources: [trustedResources.mdnTls, trustedResources.nistCsf],
    lab: {
      title: 'Inspect a TLS certificate chain',
      tool: 'Browser security panel, openssl',
      expectedOutput: 'Certificate notes covering issuer, validity, public key, and trust chain.',
    },
    checkpoints: ['Differentiate hashing and encryption', 'Explain symmetric vs asymmetric crypto', 'Describe what TLS protects and what it does not'],
  },
  p3w1: {
    difficulty: 'Intermediate',
    estimatedTime: '7-10 hours',
    resources: [trustedResources.nmapDocs, trustedResources.mitreAttack],
    lab: {
      title: 'Run authorized reconnaissance on a lab target',
      tool: 'Nmap, DNS tools',
      expectedOutput: 'A recon report with hosts, ports, services, and next-step hypotheses.',
    },
    checkpoints: ['Separate passive and active recon', 'Run safe Nmap scans', 'Document findings without exaggerating risk'],
  },
  p3w2: {
    difficulty: 'Intermediate',
    estimatedTime: '7-10 hours',
    resources: [trustedResources.nvd, trustedResources.cvss],
    lab: {
      title: 'Prioritize five vulnerabilities',
      tool: 'NVD, CVSS calculator, lab scan output',
      expectedOutput: 'A ranked vulnerability list with severity, exploitability, and fix priority.',
    },
    checkpoints: ['Look up a CVE in NVD', 'Explain CVSS limits', 'Prioritize by context, not score alone'],
  },
  p3w3: {
    difficulty: 'Intermediate',
    estimatedTime: '8-12 hours',
    resources: [trustedResources.metasploitDocs, trustedResources.kaliDocs],
    lab: {
      title: 'Exploit a vulnerable VM in an isolated lab',
      tool: 'Kali, Metasploit, local vulnerable VM',
      expectedOutput: 'An end-to-end lab writeup with exploit path, evidence, and remediation.',
    },
    checkpoints: ['Use Metasploit responsibly in a lab', 'Explain exploitation prerequisites', 'Document privilege escalation evidence'],
  },
  p3w4: {
    difficulty: 'Intermediate',
    estimatedTime: '8-12 hours',
    resources: [trustedResources.burpDocs, trustedResources.portswiggerAcademy],
    lab: {
      title: 'Complete an access control or injection lab set',
      tool: 'Burp Suite Community, PortSwigger Academy',
      expectedOutput: 'A mini pentest report with request evidence and remediation notes.',
    },
    checkpoints: ['Intercept and replay requests', 'Test authorization boundaries', 'Write a clear web finding'],
  },
  p3w5: {
    difficulty: 'Intermediate',
    estimatedTime: '6-9 hours',
    resources: [trustedResources.mitreAttack, trustedResources.nistCsf],
    lab: {
      title: 'Turn lab findings into an executive report',
      tool: 'Markdown, PDF exporter',
      expectedOutput: 'A polished report with summary, scope, findings, evidence, and fixes.',
    },
    checkpoints: ['Separate executive and technical details', 'Rate risk with business context', 'Recommend practical remediation'],
  },
  p4w1: {
    difficulty: 'Intermediate',
    estimatedTime: '7-10 hours',
    resources: [trustedResources.splunkDocs, trustedResources.wazuhDocs],
    lab: {
      title: 'Build a basic log monitoring dashboard',
      tool: 'Wazuh, Splunk free, or ELK',
      expectedOutput: 'A dashboard screenshot showing authentication or endpoint events.',
    },
    checkpoints: ['Ingest sample logs', 'Search for failed logins', 'Create one alert-worthy query'],
  },
  p4w2: {
    difficulty: 'Intermediate',
    estimatedTime: '7-10 hours',
    resources: [trustedResources.mitreAttack, trustedResources.wazuhDocs],
    lab: {
      title: 'Create a detection idea from ATT&CK',
      tool: 'MITRE ATT&CK, SIEM query language',
      expectedOutput: 'One detection rule idea mapped to tactic, technique, data source, and false positives.',
    },
    checkpoints: ['Map behavior to ATT&CK', 'Name required logs for a detection', 'Explain likely false positives'],
  },
  p4w3: {
    difficulty: 'Intermediate',
    estimatedTime: '6-9 hours',
    resources: [trustedResources.cisaIr, trustedResources.nistCsf],
    lab: {
      title: 'Run a tabletop ransomware scenario',
      tool: 'Incident response checklist',
      expectedOutput: 'A timeline with detection, containment, communication, recovery, and lessons learned.',
    },
    checkpoints: ['Explain incident phases', 'Choose containment actions', 'Write a concise incident timeline'],
  },
  p4w4: {
    difficulty: 'Intermediate',
    estimatedTime: '6-9 hours',
    resources: [trustedResources.cisaRansomware, trustedResources.mitreAttack],
    lab: {
      title: 'Analyze a suspicious email safely',
      tool: 'Email headers, sandbox notes, URL reputation checks',
      expectedOutput: 'A phishing analysis note with indicators and recommended controls.',
    },
    checkpoints: ['Read key email headers', 'Explain SPF, DKIM, and DMARC purpose', 'Identify endpoint behavior worth alerting on'],
  },
  p5w1: {
    difficulty: 'Intermediate',
    estimatedTime: '7-10 hours',
    resources: [trustedResources.pythonDocs, trustedResources.nmapDocs],
    lab: {
      title: 'Write a small log parser',
      tool: 'Python',
      expectedOutput: 'A script that extracts IPs, counts events, and prints a simple summary.',
    },
    checkpoints: ['Read files safely in Python', 'Parse text into structured fields', 'Handle errors without crashing'],
  },
  p5w2: {
    difficulty: 'Intermediate',
    estimatedTime: '7-10 hours',
    resources: [trustedResources.awsShared, trustedResources.azureSecurity],
    lab: {
      title: 'Review cloud IAM and network exposure',
      tool: 'AWS or Azure free tier sandbox',
      expectedOutput: 'A checklist of risky settings and safer alternatives.',
    },
    checkpoints: ['Explain shared responsibility', 'Identify overly broad IAM permissions', 'Spot public network exposure'],
  },
  p5w3: {
    difficulty: 'Intermediate',
    estimatedTime: '7-10 hours',
    resources: [trustedResources.dockerSecurity, trustedResources.kubernetesSecurity],
    lab: {
      title: 'Scan and harden a sample container',
      tool: 'Docker, Trivy or similar scanner',
      expectedOutput: 'Before/after notes showing image risks and hardening changes.',
    },
    checkpoints: ['Explain image provenance risk', 'Avoid running containers as root', 'Name core Kubernetes security controls'],
  },
  p5w4: {
    difficulty: 'Intermediate',
    estimatedTime: '6-9 hours',
    resources: [trustedResources.nistZeroTrust, trustedResources.azureSecurity],
    lab: {
      title: 'Design an access model for a small team',
      tool: 'Diagramming tool, IAM checklist',
      expectedOutput: 'A role matrix showing users, privileges, MFA, and review cadence.',
    },
    checkpoints: ['Explain MFA and least privilege', 'Separate authentication from authorization', 'Design access reviews'],
  },
  p5w5: {
    difficulty: 'Intermediate',
    estimatedTime: '8-12 hours',
    resources: [trustedResources.virtualBoxDocs, trustedResources.kaliDocs],
    lab: {
      title: 'Build a personal cyber range',
      tool: 'VirtualBox, Kali, vulnerable VM, isolated network',
      expectedOutput: 'A lab diagram plus a snapshot strategy and safety boundaries.',
    },
    checkpoints: ['Isolate lab networking', 'Snapshot VMs before testing', 'Document lab credentials and scope'],
  },
  p6w1: {
    difficulty: 'Beginner',
    estimatedTime: '4-6 hours',
    resources: [trustedResources.comptiaSecurity, trustedResources.offsecOscp],
    lab: {
      title: 'Compare two certification paths',
      tool: 'Certification objectives and job descriptions',
      expectedOutput: 'A decision table comparing cost, skills, prerequisites, and target roles.',
    },
    checkpoints: ['Match certs to job goals', 'Read official exam objectives', 'Avoid choosing a cert only by popularity'],
  },
  p6w2: {
    difficulty: 'Beginner',
    estimatedTime: '4-6 hours',
    resources: [trustedResources.mitreAttack, trustedResources.isc2Cissp],
    lab: {
      title: 'Choose a specialization track',
      tool: 'Track comparison checklist',
      expectedOutput: 'A one-page specialization plan with target role, skills, labs, and portfolio goals.',
    },
    checkpoints: ['Name your target role', 'Pick skills to deepen', 'Choose one portfolio project for proof'],
  },
  p6w3: {
    difficulty: 'Intermediate',
    estimatedTime: '6-10 hours',
    resources: [trustedResources.portswiggerAcademy, trustedResources.mitreAttack],
    lab: {
      title: 'Create a focused 30-day study sprint',
      tool: 'Calendar, lab platform, notes',
      expectedOutput: 'A dated study plan with measurable weekly outcomes.',
    },
    checkpoints: ['Define weekly targets', 'Choose practice labs that match the role', 'Schedule review and rest days'],
  },
  p6w4: {
    difficulty: 'Intermediate',
    estimatedTime: '8-12 hours',
    resources: [trustedResources.portswiggerAcademy, trustedResources.kaliDocs],
    lab: {
      title: 'Publish three technical writeups',
      tool: 'GitHub, blog, or portfolio site',
      expectedOutput: 'Three writeups showing setup, process, evidence, and lessons learned.',
    },
    checkpoints: ['Write clearly without leaking secrets', 'Include screenshots and commands', 'Explain what you would do differently next time'],
  },
  p7w1: {
    difficulty: 'Beginner',
    estimatedTime: '5-8 hours',
    resources: [trustedResources.linkedinProfile, trustedResources.comptiaSecurity],
    lab: {
      title: 'Turn your projects into resume bullets',
      tool: 'Resume draft, portfolio links',
      expectedOutput: 'A resume section with measurable impact and links to proof.',
    },
    checkpoints: ['Lead bullets with outcomes', 'Link to public proof', 'Tailor keywords to the target role'],
  },
  p7w2: {
    difficulty: 'Beginner',
    estimatedTime: '4-7 hours',
    resources: [trustedResources.linkedinProfile, trustedResources.nistCsf],
    lab: {
      title: 'Build a target company tracker',
      tool: 'Spreadsheet or Notion',
      expectedOutput: 'A list of 20 roles with requirements, gaps, referral notes, and next actions.',
    },
    checkpoints: ['Find entry-level role titles', 'Track application status', 'Write a short outreach message'],
  },
  p7w3: {
    difficulty: 'Intermediate',
    estimatedTime: '6-9 hours',
    resources: [trustedResources.portswiggerAcademy, trustedResources.mitreAttack],
    lab: {
      title: 'Run a mock technical interview',
      tool: 'Practice questions, lab walkthrough, timer',
      expectedOutput: 'A scored practice session with missed topics and follow-up study tasks.',
    },
    checkpoints: ['Explain your lab decisions out loud', 'Answer fundamentals without memorized scripts', 'Review misses immediately'],
  },
  p7w4: {
    difficulty: 'Beginner',
    estimatedTime: '4-6 hours',
    resources: [trustedResources.nistCsf, trustedResources.linkedinProfile],
    lab: {
      title: 'Create a first-90-days growth plan',
      tool: 'Markdown or document',
      expectedOutput: 'A plan covering onboarding, skills, mentor questions, and measurable milestones.',
    },
    checkpoints: ['Know what to ask before accepting', 'Plan continuous learning', 'Define your next role milestone'],
  },
};

function addLearningDetails(week: Week): Week {
  return { ...week, ...weekDetails[week.id] };
}

export const phases: Phase[] = basePhases.map((phase) => ({
  ...phase,
  lastUpdated: 'July 2026',
  weeks: phase.weeks.map(addLearningDetails),
}));

export const specializationTracks: SpecializationTrack[] = [
  {
    title: 'Penetration Testing',
    focus: 'Find, validate, and report exploitable weaknesses in authorized environments.',
    skills: ['Recon', 'Web testing', 'Privilege escalation', 'Reporting'],
    starterProject: 'A full vulnerable-web-app pentest report with remediation advice.',
  },
  {
    title: 'Blue Team / SOC',
    focus: 'Monitor systems, detect threats, triage alerts, and respond to incidents.',
    skills: ['SIEM', 'Log analysis', 'Detection engineering', 'Incident response'],
    starterProject: 'A home SOC dashboard with one custom detection rule.',
  },
  {
    title: 'Web Security',
    focus: 'Secure applications, APIs, authentication flows, and developer workflows.',
    skills: ['OWASP Top 10', 'Burp Suite', 'Secure coding', 'API testing'],
    starterProject: 'Three PortSwigger lab writeups grouped by vulnerability class.',
  },
  {
    title: 'Cloud Security',
    focus: 'Protect IAM, networks, workloads, and data across cloud environments.',
    skills: ['IAM', 'Cloud logging', 'Network controls', 'Misconfiguration review'],
    starterProject: 'A cloud security review checklist for a small demo environment.',
  },
  {
    title: 'GRC & Compliance',
    focus: 'Translate security risk into policies, controls, audits, and business decisions.',
    skills: ['Risk assessment', 'NIST CSF', 'Policies', 'Control mapping'],
    starterProject: 'A mini risk register mapped to NIST CSF functions.',
  },
  {
    title: 'Malware & Threat Analysis',
    focus: 'Understand attacker behavior, indicators, and defensive detection opportunities.',
    skills: ['Static analysis', 'Behavior notes', 'IOCs', 'ATT&CK mapping'],
    starterProject: 'A safe malware-analysis style report using public sandbox data.',
  },
];

export const portfolioProjects: PortfolioProject[] = [
  {
    title: 'Personal Security Lab',
    outcome: 'A repeatable local lab for Linux, networking, web security, and monitoring practice.',
    proof: 'Network diagram, VM list, safety boundaries, and setup screenshots.',
  },
  {
    title: 'Vulnerability Report',
    outcome: 'A professional report that explains impact, evidence, risk, and remediation.',
    proof: 'Executive summary, technical finding, reproduction steps, and fix guidance.',
  },
  {
    title: 'SIEM Detection Rule',
    outcome: 'A defensive rule that identifies suspicious behavior from real or sample logs.',
    proof: 'Query, mapped ATT&CK technique, test event, false-positive notes.',
  },
  {
    title: 'Web Security Writeups',
    outcome: 'Clear explanations of common web vulnerabilities and how to prevent them.',
    proof: 'Three lab writeups with request evidence and secure remediation.',
  },
  {
    title: 'Cloud Misconfiguration Review',
    outcome: 'A practical review of IAM, exposed services, logging, and storage risks.',
    proof: 'Checklist, screenshots, prioritized findings, and safer configuration notes.',
  },
  {
    title: 'Incident Response Tabletop',
    outcome: 'A realistic response plan for ransomware, phishing, or credential theft.',
    proof: 'Timeline, decisions, communication notes, and lessons learned.',
  },
];

export const tocItems: TocItem[] = [
  { id: 'foundation', number: '00', title: 'What is Cyber Security?', subtitle: 'Foundations' },
  ...phases.map((p) => ({ id: p.id, number: p.number, title: p.title, subtitle: p.weeksRange })),
  { id: 'tracks', number: '08', title: 'Specialization Tracks', subtitle: 'Choose a direction' },
  { id: 'projects', number: '09', title: 'Portfolio Projects', subtitle: 'Proof of skill' },
];

function countListItems(): number {
  let count = foundationData.protects.items.length + foundationData.matters.items.length;
  phases.forEach((p) =>
    p.weeks.forEach((w) =>
      w.groups.forEach((g) => {
        if (g.type === 'list') count += g.items?.length ?? 0;
      })
    )
  );
  return count;
}

export const TOTAL_ITEMS = countListItems();
