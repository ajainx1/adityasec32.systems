"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Shield, 
  Terminal as TermIcon,
  Download, 
  ArrowRight, 
  Mail, 
  CheckCircle2, 
  Lock, 
  ExternalLink, 
  Award, 
  BookOpen, 
  Briefcase, 
  Layers, 
  MapPin, 
  Globe, 
  Code2, 
  X, 
  FileText,
  KeyRound,
  Send,
  Sparkles,
  Menu,
  ChevronDown,
  Copy,
  Check,
  Cpu,
  Radio,
  Share2,
  Filter,
  Flame,
  ArrowUpRight,
  Phone,
  Sun,
  Moon,
  Play,
  Server,
  Zap,
  Crosshair,
  FileCheck,
  Bot,
  Compass,
  Clock,
  UserCheck,
  GraduationCap,
  Plane
} from "lucide-react";
import NetworkFilm from "@/components/NetworkFilm";
import Link from "next/link";
import TiltWrapper from "@/components/3d/TiltWrapper";
import CyberResumeButton from "@/components/CyberResumeButton";
import CharityQuizClient from "@/components/charity/CharityQuizClient";
import { ToastProvider } from "@/components/js/ToastContext";

// Interactive Terminal Command Database (Synchronized with Official Resume)
const COMMANDS: Record<string, string[]> = {
  help: [
    "Available commands:",
    "  whoami      - Executive profile summary & reported outcomes (JSON)",
    "  skills      - 5 Core Competencies & technical toolchains",
    "  exp         - 4+ Years enterprise employment history & CNI SecOps",
    "  projects    - Key CNI defense systems, DevSecOps pipelines & production systems",
    "  labs        - DevSecOps labs, offensive security & academic coursework",
    "  certs       - Active certifications (FCA, EC-Council) & targeted roadmap",
    "  education   - Academic degrees & MBA (Cybersecurity)",
    "  recruiter   - Fast-facts, mobility, languages & availability",
    "  ecosystem   - AdityaSec + JumpStreet + CyberKarma triad",
    "  contact     - Direct contact channels & PGP fingerprint",
    "  clear       - Clear terminal output"
  ],
  whoami: [
    "aditya@secops:~$ cat whoami.json",
    "{",
    '  "name": "Aditya Jain",',
    '  "role": "Cybersecurity Engineer | Vulnerability Management & DevSecOps",',
    '  "sub_roles": "VAPT · SIEM/EDR · Security Automation · CNI Defense",',
    '  "experience": "4+ Years in Vulnerability Management, Remediation Orchestration & Security Automation",',
    '  "current_role": "Security Engineer @ iEnergizer",',
    '  "posting": "Noida, India",',
    '  "reported_impact": {',
    '    "endpoints_secured": "750+ Government Endpoints across 38 Districts",',
    '    "compliance_baselines": "120+ Policy-as-Code Checks (KACE UEM / CMDB-aligned)",',
    '    "audit_reduction": "60% Reduction in Manual Audit Cycles",',
    '    "false_positive_reduction": "30% Cut in SIEM/EDR Alert Fatigue",',
    '    "threat_detection_boost": "+35% True-Positive Detection Rate in 24x7 CNI Nuclear SOC"',
    '  },',
    '  "education": "MBA (Cybersecurity) in progress · B.Tech CSE (Manipal)",',
    '  "mobility": "Delhi NCR, Bengaluru, Chennai, Hyderabad, Pune, Mumbai, Jaipur | International: UAE, Singapore, UK, Germany, EU, US",',
    '  "contact": {',
    '    "contact": "adityasec32@gmail.com",',
    '    "email": "adityasec32@gmail.com / contact@adityasec32.systems",',
    '    "linkedin": "linkedin.com/in/ajainx1",',
    '    "github": "github.com/ajainx1"',
    '  }',
    "}"
  ],
  skills: [
    "aditya@secops:~$ list-competencies --all",
    "1. VULNERABILITY REMEDIATION & MANAGEMENT:",
    "   • Vulnerability Remediation, PoC validation, CVE/CVSS/CWE, OWASP Top 10, SLA tracking with NIC-CERT/SDC (750+ nodes)",
    "   • Infra & App Scanning (Nmap, Burp Suite Pro, Wazuh, Nessus), 120+ Policy-as-Code Checks via KACE UEM (-60% audit cycle)",
    "2. NEXTGEN FIREWALLS & TCP/IP ARCHITECTURE:",
    "   • NextGen Firewalls: Palo Alto (App-ID, Panorama), Check Point, Fortinet FortiGate (FCA Certified), Default-Deny, ZTNA",
    "   • TCP/IP Protocol Analysis, Deep Packet Inspection (DPI), Wireshark stream triage, state WAN 38-district route flap mitigation",
    "3. SIEM, IDS/IPS & THREAT HUNTING (MH / GTH):",
    "   • SIEM: Wazuh, Splunk, Microsoft Sentinel, Blu Sapphire (+35% true-positive boost, -30% alert fatigue)",
    "   • IDS/IPS: Custom Snort, Suricata, Zeek signature crafting, automated AbuseIPDB threat feed blocking",
    "   • Threat Hunting: MH (Malware Handling & Sandbox Triage) & GTH (Guided Threat Hunting / MITRE ATT&CK)",
    "4. OS ADMINISTRATION & ACTIVE DIRECTORY:",
    "   • OS - Windows Server 2019/2022 & Linux (RHEL/Debian/Ubuntu) kernel hardening, systemd daemons, secure SSH",
    "   • Active Directory (AD DS, Group Policy Objects, Kerberos, DCSync & Kerberoasting defense, BloodHound auditing)",
    "5. PENETRATION TESTING & DEVSECOPS:",
    "   • Penetration Testing (VAPT): Web & network exploitation, Red/Purple team ops, HTB & VulnLab multi-forest AD labs",
    "   • DevSecOps: SAST (Semgrep), DAST (OWASP ZAP), SCA (Trivy), IaC (Checkov), GitHub Actions CI/CD automation"
  ],
  exp: [
    "aditya@secops:~$ get-history",
    "• iEnergizer — Security Engineer, Noida | Nov 2026 to Present",
    "  Endpoint investigations, incident triage and security automation for U.S. financial services.",
    "• Ebix Technologies (Client: NIC, MeitY Govt. of India) - Feb 2024 to Nov 2026",
    "  Role: Security Administrator & Vulnerability Management Lead (Noida, India)",
    "  - Vulnerability Management: Lead discovery, PoC validation, and de-dup across 750+ nodes; SLA tracking with NIC-CERT/SDC.",
    "  - Policy-as-Code: Engineered Python/Bash automation for 120+ CDAC/CERT-In checks via KACE UEM (-60% audit effort).",
    "  - CI/CD & Secure Change Control: Git-versioned configs with peer review; staging pre-prod validation (shift-left).",
    "  - Detection Tuning: Managed SentinelOne, Trend Micro, Wazuh/Splunk; tuned correlation rules (-30% alert fatigue).",
    "  - Integrations & Observability: Asset inventory, synthetic monitoring (VC health, WAN latency, portal checks across 38 districts).",
    "  - NGFW Architecture: Default-deny Palo Alto & Check Point policies, Linux rack server hardening, secure-by-design patterns.",
    "• Independent Security Researcher - Aug 2023 to Jan 2024 (Remote)",
    "  - Offensive Security & Vulnerability Validation: HTB & VulnLab multi-forest AD labs (Kerberoasting, DCSync, DC compromise).",
    "  - MBA (Cybersecurity) coursework & certification trajectories (eJPT, CEH) bridging defense with offensive methodologies.",
    "• RRG Engineering Tech (Client: DAE Nuclear Fuel Complex) - Dec 2022 to Jul 2023 (Kota, India)",
    "  Role: SOC Analyst – Threat Hunter & Detection Engineer (24x7 CNI SOC)",
    "  - 24x7 CNI SOC operations; tuned SIEM correlation rules & EDR policies (+35% true-positive rate, reduced false positives).",
    "  - Malware Analysis: Sandbox payload reproduction to reverse-engineer TTPs, validate vulnerabilities, and update signatures.",
    "• E2E Networks Limited - Aug 2022 to Oct 2022 (Vellore, India)",
    "  Role: SOC Analyst – IDS & Signature Development (Custom Snort/Wazuh IDS signatures, AbuseIPDB feed automation).",
    "• Teleperformance - Dec 2021 to May 2022 (Jaipur, India)",
    "  Role: Technical Support Executive (Microsoft Enterprise Tier-2 support via Rave ticketing, strict SLA compliance)."
  ],
  projects: [
    "aditya@secops:~$ list-projects --verified",
    "1. DevSecOps CI/CD Security Pipeline (Lab)   - GitHub Actions embedding SAST (Semgrep), SCA (Trivy), IaC (Checkov), DAST (ZAP)",
    "2. State NOC Admin Portal (NIC Bihar)        - 38 district nodes, live traceroute diagnostics, Ollama LLM voice RAG",
    "3. Unified NOC Monitoring Suite (NIC Bihar)  - Synthetic VC health, district WAN speed-tests, portal availability, SLA reporting",
    "4. LAN Asset Management Portal               - Python/Bash DHCP/PXE automated OS deployment, secure internal file distribution",
    "5. CDAC / CERT-In Compliance Engine          - 750+ endpoints, 120+ checks, 60% audit cycle reduction via KACE UEM",
    "6. CyberKarma & JumpStreet Triad             - Free Rice trivia animal welfare + Orca6 algorithmic trading architecture"
  ],
  labs: [
    "aditya@secops:~$ list-labs",
    "[DevSecOps Labs]",
    "• CI/CD Pipelines: GitHub Actions, Jenkins security gates, shift-left scanning",
    "• Security Toolchains: SAST (Semgrep), DAST (OWASP ZAP), SCA/Containers (Trivy, Snyk), IaC (Checkov), Docker/K8s security",
    "[Offensive Security Labs]",
    "• Hack The Box: Active Directory exploitation, privilege escalation, pivoting",
    "• VulnLab: Multi-forest AD, Domain Controller compromise, Kerberoasting, DCSync",
    "• OPSEC & Tor: Anonymity-network research for defensive threat intelligence",
    "[Academic Coursework]",
    "• Security Management & Governance (Royal Holloway, University of London)",
    "• Network Security (University of London)",
    "• Cryptography Foundations (University of Colorado)"
  ],
  certs: [
    "aditya@secops:~$ list-certs",
    "[Earned]",
    "• Fortinet Certified Associate (FCA) in Cybersecurity (Jan 2026)",
    "• EC-Council: In the Trenches - SOC",
    "[In Progress & Targeted Roadmap]",
    "• eJPT (Junior Penetration Tester) - Target: Q4 2026",
    "• CEH v13 (Certified Ethical Hacker) - Target: 2026",
    "• CISSP (Information Systems Security) - Target: Q3 2027",
    "• OSCP (Offensive Security Certified Professional) - Target: 2027+",
    "• MBA in Cybersecurity (Chitkara University - Expected Jul 2027)"
  ],
  education: [
    "aditya@secops:~$ get-education",
    "• Chitkara University (Punjab, India) - MBA in Cybersecurity (In Progress, Expected Jul 2027)",
    "• Manipal University Jaipur (Rajasthan, India) - B.Tech in Computer Science & Engineering (2019 - 2022)",
    "• Hindu College of Engineering (Haryana, India) - Diploma in Computer Science & Engineering (2013 - 2018)"
  ],
  recruiter: [
    "aditya@secops:~$ show-recruiter-intel",
    "• Current Posting    : Noida, India",
    "• Relocation Markets : Delhi NCR, Bengaluru, Chennai, Hyderabad, Pune, Mumbai, Jaipur (family base)",
    "                       International: UAE, Singapore, UK, Germany (EU Blue Card pathway), EU, US",
    "• Work Authorization : Indian citizen (Open to UAE, SG, UK, Germany, and EU roles with visa sponsorship; US requires sponsorship)",
    "• Languages          : English (Professional), Hindi (Native)",
    "• Availability       : 60 Days (Negotiable)",
    "• Direct Contact     : adityasec32@gmail.com / contact@adityasec32.systems"
  ]
};

interface WriteUp {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  summary: string;
  tags: string[];
  content: {
    overview: string;
    methodology: string[];
    takeaways: string[];
    codeSnippet?: string;
  };
}

const WRITE_UPS: WriteUp[] = [
  {
    id: "kerberoasting-dcsync",
    title: "Kerberoasting → DCSync: Chaining AD Attacks in a Multi-Forest Lab",
    category: "Offensive Security / Active Directory",
    readTime: "7 min read",
    date: "Aug 2026",
    summary: "Deep-dive analysis on requesting TGS tickets for SPN accounts, cracking RC4/AES hashes with Hashcat, escalating through nested delegation groups, and executing DCSync via Impacket secretsdump.",
    tags: ["Active Directory", "Kerberos", "BloodHound", "Impacket", "DCSync", "Purple Team"],
    content: {
      overview: "Active Directory remains the primary target for enterprise compromise. In this multi-forest lab simulation, we chain credential harvesting against service accounts (SPNs) through privilege escalation vectors directly to full Domain Controller replication (DCSync).",
      methodology: [
        "Phase 1 - Reconnaissance: Enumerated Service Principal Names (SPNs) using PowerView (Get-DomainUser -SPN) and Impacket's GetUserSPNs.py without administrative privileges.",
        "Phase 2 - Kerberoasting: Requested TGS tickets for high-value service accounts, exported tickets, and cracked hashes offline using Hashcat mode 13100 (RC4) and 18200 (AES-256).",
        "Phase 3 - Lateral Movement: Leveraged cracked Tier-1 service credentials with BloodHound path graphing to discover unconstrained delegation on an auxiliary backup server.",
        "Phase 4 - Domain Compromise: Exploited DS-Replication-Get-Changes-All permissions to execute remote DCSync using Impacket secretsdump.py, dumping the KRBTGT hash."
      ],
      takeaways: [
        "Enforce 25+ character complex passwords or Group Managed Service Accounts (gMSA) to render offline Kerberoasting crack attempts mathematically infeasible.",
        "Disable RC4-HMAC encryption domain-wide, enforcing AES-128 / AES-256 Kerberos ticket encryption.",
        "Deploy honeypot SPN service accounts with Wazuh SIEM alerting on Event ID 4769 (Kerberos Ticket Request with 0x17 ticket encryption)."
      ],
      codeSnippet: `# Active Directory Attack Chain Commands (Sanitized Lab)
# 1. Enumerate and request Kerberos SPN tickets
GetUserSPNs.py corp.internal/jdoe:Password123 -dc-ip dc.corp.internal -request -outputfile tgs_hashes.txt

# 2. Offline hash cracking via Hashcat
hashcat -m 13100 tgs_hashes.txt /usr/share/wordlists/rockyou.txt -r rules/best64.rule --force

# 3. Perform DCSync to dump KRBTGT hash
secretsdump.py corp.internal/svc_backup:CrackedPass@dc.corp.internal -just-dc-user krbtgt`
    }
  },
  {
    id: "cert-in-automation",
    title: "Automating 120+ CERT-In Checks with PowerShell & KACE UEM",
    category: "SecOps / Compliance Automation",
    readTime: "5 min read",
    date: "Jul 2026",
    summary: "How we engineered a scalable PowerShell & Python framework across 750+ government endpoints, reducing manual security audit cycles by 60% while hardening critical CIS/NIST baselines.",
    tags: ["PowerShell", "KACE UEM", "NIST CSF", "CERT-In", "Registry Hardening"],
    content: {
      overview: "Managing compliance across 750+ distributed government endpoint nodes historically required weeks of manual checklist verifications. By architecting an automated modular PowerShell agent orchestrated via KACE UEM, audit turnaround was compressed from 14 days to under 4 hours.",
      methodology: [
        "Architecture Design: Developed a 120-check modular PowerShell auditing script verifying USB storage restrictions, SMBv1 deprecation, Local Admin password rotation (LAPS), and firewall state.",
        "Telemetry Aggregation: Structured audit outputs as cryptographic SHA-256 JSON payloads transmitted over mutual TLS to a centralized compliance database.",
        "Automated Remediation: Configured automated rollback scripts that instantly re-enforced Group Policy Object (GPO) registry keys whenever deviation was detected.",
        "Executive Reporting: Integrated Python data pipelines to render real-time compliance scorecards across all 38 district operational zones."
      ],
      takeaways: [
        "60% reduction in manual engineer audit cycles across 750+ government offices.",
        "Zero-day remediation visibility for unauthorized peripheral devices and dormant local accounts.",
        "Established automated compliance evidence generation mapped directly to ISO 27001 and CERT-In mandates."
      ],
      codeSnippet: `# Modular Compliance Checker (Snippet)
$AuditResults = [PSCustomObject]@{
    Hostname        = $env:COMPUTERNAME
    Timestamp       = (Get-Date).ToString("yyyy-MM-ddTHH:mm:ssZ")
    SMBv1Disabled   = !(Get-WindowsOptionalFeature -Online -FeatureName SMB1Protocol).State -eq "Enabled"
    USBStorageBlock = (Get-ItemProperty -Path "HKLM:\\SYSTEM\\CurrentControlSet\\Services\\USBSTOR").Start -eq 4
    LAPSInstalled   = Test-Path "C:\\Program Files\\LAPS\\AdmPwd.dll"
    FirewallActive  = (Get-NetFirewallProfile -Profile Domain,Public,Private | Where-Object Enabled -eq $false).Count -eq 0
}
$JsonPayload = $AuditResults | ConvertTo-Json -Compress
Invoke-RestMethod -Uri "https://compliance-collector.internal/api/v1/telemetry" -Method Post -Body $JsonPayload -ContentType "application/json"`
    }
  },
  {
    id: "wazuh-splunk-tuning",
    title: "Tuning Wazuh + Splunk: Cutting False Positives by 30% in CNI SOC",
    category: "Detection Engineering / SIEM",
    readTime: "6 min read",
    date: "Jun 2026",
    summary: "Practical detection engineering guide on optimizing correlation rules, establishing contextual noise baselines, and increasing true-positive threat hunting efficacy in a 24x7 nuclear SOC environment.",
    tags: ["Wazuh", "Splunk", "Detection Engineering", "Sigma Rules", "SOC Optimization"],
    content: {
      overview: "Alert fatigue is the primary vulnerability in high-throughput 24x7 SOC environments. At the Nuclear Fuel Complex (NFC) CNI monitoring center, custom rule tuning and baseline filtering resulted in a +35% boost in true-positive alert efficacy.",
      methodology: [
        "Baseline Noise Profiling: Identified top noisy Event IDs (Sysmon 1, 3, 7, and Security 4688) generated by routine administrative maintenance scripts and automated backup jobs.",
        "Contextual Correlation: Converted static single-event triggers into multi-stage Sigma correlation rules (e.g., PowerShell encoded execution followed immediately by outbound DNS query to non-standard TLD).",
        "EDR Behavioral Pairing: Cross-correlated Wazuh SIEM alerts with Kaspersky & SentinelOne EDR telemetry to auto-enrich alerts with parent-child process trees and process hash reputations.",
        "Continuous Purple Team Testing: Validated rule efficacy using Atomic Red Team simulations, confirming zero suppression of genuine TTPs."
      ],
      takeaways: [
        "Reduced daily alert volume by 30%, allowing Level 2/3 analysts to focus exclusively on high-fidelity indicators.",
        "Boosted true-positive detection rate by 35% across lateral movement and privilege escalation phases.",
        "Documented reproducible detection playbooks for rapid triage of living-off-the-land binaries (LOLBins)."
      ],
      codeSnippet: `<!-- Wazuh Custom Correlation Rule (T1059.001 Suspicious PowerShell Execution) -->
<group name="windows,sysmon,powershell,">
  <rule id="100150" level="12">
    <if_sid>61603</if_sid>
    <field name="win.eventdata.image">powershell.exe</field>
    <field name="win.eventdata.commandLine" type="pcre2">(?i)(-enc|-encodedcommand|-w\s+hidden|-noni|-nop)</field>
    <description>MITRE T1059.001: Encoded or Obfuscated PowerShell Execution Detected</description>
    <mitre>
      <id>T1059.001</id>
    </mitre>
  </rule>
</group>`
    }
  }
];

interface ProjectCard {
  id: string;
  title: string;
  category: "cni" | "offensive" | "sandbox" | "social";
  categoryLabel: string;
  orbitTag: string;
  impactHighlight: string;
  description: string;
  tags: string[];
  link?: string;
  isModal?: boolean;
  linkText: string;
  colorBorder: string;
  colorGlow: string;
  colorBadge: string;
  colorText: string;
  modalDetails?: {
    challenge: string;
    architecture: string;
    keyDeliverables: string[];
  };
}

const PROJECTS_DATA: ProjectCard[] = [
  {
    id: "uptime-kuma-state-noc",
    title: "State NOC Telemetry Engine",
    category: "cni",
    categoryLabel: "CNI Infrastructure & Telemetry",
    orbitTag: "ORBIT: CNI-NOC-GRID",
    impactHighlight: "Monitors 38 district WAN links and government portals",
    description: "Uptime Kuma measures reachability and latency inside the State Data Centre. A separate Python watchdog checks the monitoring service.",
    tags: ["State NOC Perimeter", "Uptime Kuma", "Python Daemon", "Node.js", "State NOC", "CERT-In Hardened", "Zero Egress"],
    link: "/docs/Bihar_State_NOC_Uptime_Kuma_Executive_Dossier.pdf",
    linkText: "Read project brief (PDF)",
    colorBorder: "border-sky-500/35 hover:border-sky-400",
    colorGlow: "hover:shadow-sky-500/25",
    colorBadge: "bg-sky-500/15 text-sky-300 border-sky-500/35",
    colorText: "group-hover:text-sky-300",
    modalDetails: {
      challenge: "Mission-critical state portals (Mission-Critical SDC Portals) and 38 district core WAN routers required 24/7 sub-second observability with zero tolerance for external cloud telemetry egress.",
      architecture: "Deployed hardened on-premise NOC server running a high-concurrency Node.js telemetry kernel with SQLite WAL persistence and an automated Python watchdog failover daemon.",
      keyDeliverables: [
        "Continuous synthetic ping and HTTP heartbeat surveillance across 38 district core router nodes",
        "Air-gapped telemetry architecture ensuring 100% sovereign data confinement inside the State WAN",
        "Automated watchdog recovery daemon guaranteeing 99.99% monitoring uptime with instant crash failover",
        "Official watermarked executive dossiers and Node.js kernel architectural specifications"
      ]
    }
  },
  {
    id: "devsecops-pipeline",
    title: "DevSecOps CI/CD Security Pipeline (Lab)",
    category: "offensive",
    categoryLabel: "DevSecOps & CI/CD",
    orbitTag: "ORBIT: SHIFT-LEFT-01",
    impactHighlight: "Embedded SAST, SCA, IaC & DAST automated security gates across build-test-deploy stages",
    description: "Multi-stage automated CI/CD security pipeline built on GitHub Actions integrating Semgrep (SAST), Trivy (container/SCA), Checkov (IaC), and OWASP ZAP (DAST) for automated pull-request vulnerability triage.",
    tags: ["GitHub Actions", "Semgrep", "Trivy", "Checkov", "OWASP ZAP", "Docker"],
    isModal: true,
    linkText: "View Pipeline Specs",
    colorBorder: "border-emerald-500/35 hover:border-emerald-400",
    colorGlow: "hover:shadow-emerald-500/25",
    colorBadge: "bg-[#FF4B32]/15 text-emerald-300 border-emerald-500/35",
    colorText: "group-hover:text-emerald-300",
    modalDetails: {
      challenge: "Eliminate vulnerable third-party libraries and misconfigured infrastructure before deploying to production environments.",
      architecture: "Orchestrated multi-stage GitHub Actions pipeline enforcing shift-left security gates, policy-as-code linting with Checkov, Semgrep static analysis, and Docker container vulnerability scanning.",
      keyDeliverables: [
        "Automated blocking of pull requests introducing High or Critical CVSS vulnerabilities",
        "Trivy container image scanning preventing vulnerable base image layers",
        "Checkov policy-as-code scanning enforcing Terraform and Kubernetes hardening",
        "OWASP ZAP automated baseline DAST scans against staging web endpoints"
      ]
    }
  },
  {
    id: "noc-admin-portal",
    title: "State NOC Admin Portal (NIC Bihar)",
    category: "sandbox",
    categoryLabel: "Live NOC Sandbox",
    orbitTag: "ORBIT: 38-DHQ-CORE",
    impactHighlight: "Monitors 38 district nodes with live traceroute & Ollama voice RAG LLM",
    description: "Enterprise network operations dashboard monitoring 38 regional district nodes with live traceroute diagnostics, automated outage alerting, and an on-premise Ollama voice-enabled RAG chatbot.",
    tags: ["Next.js", "Ollama LLM", "PHP API", "Three.js", "RAG"],
    link: "/noc/",
    linkText: "Launch NOC Portal Demo",
    colorBorder: "border-cyan-500/35 hover:border-cyan-400",
    colorGlow: "hover:shadow-cyan-500/25",
    colorBadge: "bg-cyan-500/15 text-cyan-300 border-cyan-500/35",
    colorText: "group-hover:text-cyan-300",
    modalDetails: {
      challenge: "State NOC operators needed immediate visual status of 38 district collectorates and instant AI-assisted troubleshooting during fiber cut incidents.",
      architecture: "Full-stack dashboard combining interactive Three.js 3D district topologies, sub-second PHP/Node.js telemetry APIs, and an on-premise Ollama RAG model trained on state WAN documentation.",
      keyDeliverables: [
        "Sub-second packet loss visualization for all 38 district collectorate edge units",
        "Voice-activated on-premise Ollama assistant for instant diagnostic lookups",
        "Automated outage escalation tickets mapped to district nodal officers",
        "Zero-latency WebSockets telemetry streaming for NOC video wall displays"
      ]
    }
  },
  {
    id: "network-alert-dashboard",
    title: "Real-Time Network Alert Dashboard",
    category: "sandbox",
    categoryLabel: "Live Telemetry",
    orbitTag: "ORBIT: 293-NODES",
    impactHighlight: "JavaScript/CSS Grid ping-monitoring system for government routers with voice alerts",
    description: "Sub-second packet loss and ping outage tracking across 293 core routing units with Indian English Web Speech broadcast alarms, severity filtering, and device grid visualization.",
    tags: ["JavaScript", "Chart.js", "Web Speech API", "Glassmorphic"],
    link: "/alert/",
    linkText: "Launch Voice Alert Grid",
    colorBorder: "border-blue-500/35 hover:border-blue-400",
    colorGlow: "hover:shadow-blue-500/25",
    colorBadge: "bg-blue-500/15 text-blue-300 border-blue-500/35",
    colorText: "group-hover:text-blue-300",
    modalDetails: {
      challenge: "NOC duty officers required instant audible and visual alerts for high packet loss without sensory overload from transient flapping.",
      architecture: "Pure client-side high-efficiency telemetry grid with Indian English Web Speech voice synthesis, rolling sparkline charts, and configurable threshold filters.",
      keyDeliverables: [
        "Sub-second ICMP ping latency and loss telemetry across 293 nodes",
        "Custom Web Speech API integration announcing critical link drops audibly",
        "Glassmorphic high-density visual matrix for NOC operations screens",
        "Noise-reduction threshold filters suppressing false positive alert fatigue"
      ]
    }
  },
  {
    id: "unified-noc-suite",
    title: "Unified NOC Monitoring Suite (NIC Bihar)",
    category: "cni",
    categoryLabel: "CNI Observability",
    orbitTag: "ORBIT: 38-DISTRICTS-SLA",
    impactHighlight: "Synthetic monitoring platform for VC health, WAN speed-tests & SLA reporting",
    description: "In-house observability platform delivering video-conferencing (VC) health monitoring, district WAN speed-tests, and automated portal availability checks across 38 districts with severity-tiered alerting.",
    tags: ["Synthetic Probes", "QoS Analysis", "WAN Latency", "SLA Engine"],
    link: "/speed/",
    linkText: "Run Diagnostics Suite",
    colorBorder: "border-indigo-500/35 hover:border-indigo-400",
    colorGlow: "hover:shadow-indigo-500/25",
    colorBadge: "bg-indigo-500/15 text-indigo-300 border-indigo-500/35",
    colorText: "group-hover:text-indigo-300",
    modalDetails: {
      challenge: "Ensure flawless QoS for high-level government video conferences across 38 districts while auditing ISP SLA commitments.",
      architecture: "Synthetic probe engine executing scheduled speed tests, Panasonic VC codec QoS ping audits, and automated ISP uptime scorecards.",
      keyDeliverables: [
        "Automated QoS diagnostics for district video-conferencing suites",
        "Automated WAN speed-test benchmarking comparing BSNL vs RailTel links",
        "SLA availability calculation powering monthly telecom vendor performance audits",
        "Severity-tiered alerting notifying field engineers upon packet jitter spikes"
      ]
    }
  },
  {
    id: "lan-asset-management",
    title: "LAN Asset Management Portal",
    category: "cni",
    categoryLabel: "Deployment Automation",
    orbitTag: "ORBIT: PXE-DHCP-CORE",
    impactHighlight: "DHCP/PXE-based automated OS deployment & secure internal file distribution",
    description: "Locally-hosted Python/Bash asset management infrastructure enabling silent PXE OS provisioning, hardware inventory tracking, and cryptographic internal software distribution.",
    tags: ["Python", "Bash", "DHCP/PXE", "Asset Inventory", "Linux RHEL"],
    isModal: true,
    linkText: "View Architecture Specs",
    colorBorder: "border-teal-500/35 hover:border-teal-400",
    colorGlow: "hover:shadow-teal-500/25",
    colorBadge: "bg-teal-500/15 text-teal-300 border-teal-500/35",
    colorText: "group-hover:text-teal-300",
    modalDetails: {
      challenge: "Standardizing OS installations and tracking 750+ hardware assets across district departments without internet connectivity.",
      architecture: "TFTP/PXE boot server with custom Kickstart scripts for unattended Linux/Windows deployments, paired with cryptographic file mirrors.",
      keyDeliverables: [
        "Zero-touch automated operating system deployment via LAN PXE network booting",
        "Automated MAC-to-Department asset mapping stored in tamper-evident database",
        "Cryptographically signed internal update repository preventing unauthorized binaries",
        "Saved 200+ engineering hours during major state infrastructure refresh cycles"
      ]
    }
  },
  {
    id: "cert-in-engine",
    title: "CDAC / CERT-In Compliance Automation Engine",
    category: "cni",
    categoryLabel: "SecOps Automation",
    orbitTag: "ORBIT: NIST-CSF-01",
    impactHighlight: "Cut quarterly compliance audit time by 60% across 750+ endpoints",
    description: "Automated PowerShell & Python framework validating 120+ regulatory baselines, USB lockouts, SMBv1 deprecation, and registry hardening across 750+ endpoints via KACE UEM.",
    tags: ["PowerShell", "Python", "KACE UEM", "NIST CSF", "CERT-In"],
    isModal: true,
    linkText: "View Case Study Blueprint",
    colorBorder: "border-emerald-500/35 hover:border-emerald-400",
    colorGlow: "hover:shadow-emerald-500/25",
    colorBadge: "bg-[#FF4B32]/15 text-emerald-300 border-emerald-500/35",
    colorText: "group-hover:text-emerald-300",
    modalDetails: {
      challenge: "Manual quarterly audits across 750+ government endpoints took 14 business days and left blind spots in USB port control and legacy protocols.",
      architecture: "Automated PowerShell and Python inspection scripts executed in parallel via KACE UEM agent, validating 120+ NIST and CERT-In baselines.",
      keyDeliverables: [
        "Cut quarterly compliance audit cycles from 14 days to under 4 hours",
        "Enforced automated registry hardening, disabling SMBv1 and weak ciphers",
        "Strict USB storage lockout policy audit with automated remediation scripts",
        "Automated compliance evidence export mapped to ISO 27001 requirements"
      ]
    }
  },
  {
    id: "cyberkarma-jumpstreet-triad",
    title: "CyberKarma & JumpStreet Triad Ecosystem",
    category: "social",
    categoryLabel: "Community and finance",
    orbitTag: "ORBIT: SOCIAL-ALGO",
    impactHighlight: "Free Rice animal welfare platform + Orca6 algorithmic trading platform",
    description: "Gamified educational trivia platform converting cybersecurity quizzes into real stray animal meals in Patna + statistical arbitrage quantitative trading architecture (Orca6).",
    tags: ["Next.js", "Web3/Charity", "Algorithmic Quant", "TypeScript"],
    link: "https://cyberkarma.me",
    linkText: "Explore cyberkarma.me",
    colorBorder: "border-purple-500/35 hover:border-purple-400",
    colorGlow: "hover:shadow-purple-500/25",
    colorBadge: "bg-purple-500/15 text-purple-300 border-purple-500/35",
    colorText: "group-hover:text-purple-300",
    modalDetails: {
      challenge: "Bridge cybersecurity public education with tangible social philanthropy while demonstrating high-performance execution architecture.",
      architecture: "CyberKarma gamifies security trivia on Next.js/Tailwind where player engagements fund real meals for street animals in Patna; JumpStreet provides low-latency trading infrastructure.",
      keyDeliverables: [
        "Over 10,000+ cybersecurity quiz questions served to student learners",
        "Verified real-world meal donations for stray dog welfare drives in Patna",
        "Sub-millisecond Windows VM cloud infrastructure for automated trading logic",
        "Next.js App Router architecture with strict security headers and CDN caching"
      ]
    }
  }
];

// Core Competencies & Defense Toolchains Matrix
const SKILLS_PILLARS = [
  {
    id: "vuln_mgmt",
    title: "Vulnerability Remediation",
    icon: Shield,
    badge: "CVE/CVSS & SLA Tracking",
    skills: [
      { name: "Vulnerability Remediation", details: "PoC exploit validation, risk-based prioritization (CVE/CVSS), SLA tracking across 750+ nodes with NIC-CERT/SDC" },
      { name: "Infra & App Scanning", details: "Nmap, Burp Suite Pro, Wazuh, Nessus, OWASP Top 10 web & API vulnerability assessments" },
      { name: "Policy-as-Code Hardening", details: "120+ CDAC/CERT-In baseline security checks automated via KACE UEM (-60% audit cycle effort)" },
      { name: "De-dup & Contextual Tuning", details: "Asset criticality mapping, threat intel correlation, eliminating false-positive noise" }
    ]
  },
  {
    id: "network_firewalls",
    title: "NextGen Firewalls & TCP/IP",
    icon: Lock,
    badge: "NGFW, ZTNA & Deep Packet Inspection",
    skills: [
      { name: "NextGen Firewalls (NGFW)", details: "Palo Alto (App-ID, Panorama), Check Point, Fortinet FortiGate (FCA Certified), default-deny rule architectures" },
      { name: "TCP/IP Protocol Architecture", details: "TCP/IP stack, Deep Packet Inspection (DPI), Wireshark packet capture & stream reassembly, route flap mitigation" },
      { name: "Perimeter Defense & ZTNA", details: "Zero Trust Network Access, microsegmentation, state WAN defense across 38 district nodes, air-gapped SDC perimeter" },
      { name: "Secure Gateway Routing", details: "IPsec/SSL VPN tunnels, AAA (TACACS+/RADIUS), ACLs, secure gateway diagnostics" }
    ]
  },
  {
    id: "siem_ids",
    title: "SIEM & IDS/IPS",
    icon: Radio,
    badge: "Detection Engineering & Traffic Defense",
    skills: [
      { name: "SIEM Architecture", details: "Wazuh SIEM, Splunk, Microsoft Sentinel, Blu Sapphire, correlation rule tuning (-30% alert fatigue)" },
      { name: "IDS / IPS Systems", details: "Custom Snort, Suricata, and Zeek signature development, protocol anomaly detection, automated AbuseIPDB feed ingestion" },
      { name: "Enterprise EDR Stacks", details: "SentinelOne, Trend Micro Deep Security, behavioral detection policies, automated endpoint isolation" },
      { name: "SOC Telemetry & Heartbeats", details: "Low-latency heartbeat monitors, synthetic WAN probes, sovereign telemetry with zero external egress" }
    ]
  },
  {
    id: "threat_hunting",
    title: "Threat Hunting (MH & GTH)",
    icon: Crosshair,
    badge: "Malware Triage & CNI Defense",
    skills: [
      { name: "MH (Malware Handling)", details: "Dynamic malware triage, isolated sandbox execution, reverse-engineering TTPs, indicator of compromise (IOC) extraction" },
      { name: "GTH (Guided Threat Hunting)", details: "Hypothesis-driven threat hunting mapped to MITRE ATT&CK framework, proactive dwell-time reduction" },
      { name: "24x7 CNI SOC Defense", details: "Threat hunting SME for DAE Nuclear Fuel Complex (+35% true-positive detection rate)" },
      { name: "DFIR & Forensics", details: "RAM dump analysis, forensic artifact triage, timeline reconstruction, incident containment" }
    ]
  },
  {
    id: "systems_ad",
    title: "OS - Windows/Linux & AD",
    icon: Server,
    badge: "OS Hardening & Domain Defense",
    skills: [
      { name: "OS - Windows Server", details: "Windows Server 2019/2022 administration, registry hardening, PowerShell automation, USB lockout controls" },
      { name: "OS - Linux (RHEL / Ubuntu)", details: "Enterprise Linux administration, kernel hardening, systemd daemons, secure SSH, air-gapped repository mirrors" },
      { name: "Active Directory (AD DS)", details: "Domain Controllers, Group Policy Objects (GPO), Kerberos authentication, ACL delegation & tiering" },
      { name: "AD Hardening & Defense", details: "Mitigation against Kerberoasting, DCSync, Pass-the-Hash, credential dumping; BloodHound auditing" }
    ]
  },
  {
    id: "pentest_devsecops",
    title: "Penetration Testing & DevSecOps",
    icon: Cpu,
    badge: "VAPT & Shift-Left CI/CD",
    skills: [
      { name: "Penetration Testing (VAPT)", details: "Web application & network penetration testing, exploit validation, Hack The Box & VulnLab multi-forest AD labs" },
      { name: "Offensive Toolchains", details: "Burp Suite Pro, Metasploit, BloodHound, Impacket, Mimikatz, Nmap, OWASP ZAP" },
      { name: "Shift-Left CI/CD Gates", details: "GitHub Actions security workflows, SAST (Semgrep), SCA (Trivy, Snyk), IaC (Checkov)" },
      { name: "Security Automation", details: "Python, Bash, PowerShell daemons, REST API integrations, automated audit reporting" }
    ]
  }
];

const isCyberKarmaMode = process.env.NEXT_PUBLIC_SITE_MODE === "cyberkarma";

export default function Home() {
  const [isCyberKarmaHost, setIsCyberKarmaHost] = useState(isCyberKarmaMode);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const host = window.location.hostname.toLowerCase();
      if (host.includes("cyberkarma") || host.includes("freerice")) {
        setIsCyberKarmaHost(true);
      }
    }
  }, []);

  if (isCyberKarmaMode || isCyberKarmaHost) {
    return (
      <ToastProvider>
        <CharityQuizClient />
      </ToastProvider>
    );
  }

  // State Management
  const [terminalHistory, setTerminalHistory] = useState<string[]>([
    "aditya@secops:~# secure session initialized...",
    "SEC_CORE: ACTIVE | 750+ ENDPOINTS HARDENED | NIC MeitY CNI",
    "Type 'whoami', 'skills', 'projects', 'labs', or 'help' for commands.",
    ""
  ]);
  const [terminalInput, setTerminalInput] = useState("");
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [inputHistory, setInputHistory] = useState<string[]>([]);
  const [selectedWriteUp, setSelectedWriteUp] = useState<WriteUp | null>(null);
  const [activeWriteUpTab, setActiveWriteUpTab] = useState<"overview" | "methodology" | "takeaways" | "code">("overview");
  const [caseStudyModal, setCaseStudyModal] = useState<boolean>(false);
  const [selectedProjectModal, setSelectedProjectModal] = useState<ProjectCard | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [heroView, setHeroView] = useState<'network' | 'terminal'>('network');

  useEffect(() => {
    const saved = (typeof window !== 'undefined' ? localStorage.getItem('site-theme') : null) as 'dark' | 'light' | null;
    if (saved) {
      setTheme(saved);
      document.documentElement.classList.toggle('light-theme', saved === 'light');
      document.documentElement.classList.toggle('dark-theme', saved === 'dark');
      document.documentElement.setAttribute('data-theme', saved);
    } else {
      document.documentElement.classList.add('dark-theme');
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    if (typeof window !== 'undefined') {
      localStorage.setItem('site-theme', next);
    }
    document.documentElement.classList.toggle('light-theme', next === 'light');
    document.documentElement.classList.toggle('dark-theme', next === 'dark');
    document.documentElement.setAttribute('data-theme', next);
  };
  const [contactMessage, setContactMessage] = useState<string>("");
  const [contactSent, setContactSent] = useState<boolean>(false);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [copiedTerminal, setCopiedTerminal] = useState<boolean>(false);
  const [copiedPgp, setCopiedPgp] = useState<boolean>(false);
  const [projectFilter, setProjectFilter] = useState<"all" | "cni" | "offensive" | "sandbox" | "social">("all");
  const [activeSkillPillar, setActiveSkillPillar] = useState<string>("vuln_mgmt");

  useEffect(() => {
    function dismiss(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setMobileMenuOpen(false);
      setSelectedProjectModal(null);
      setSelectedWriteUp(null);
      setCaseStudyModal(false);
    }
    document.addEventListener("keydown", dismiss);
    return () => document.removeEventListener("keydown", dismiss);
  }, []);

  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll terminal
  useEffect(() => {
    const panel = terminalEndRef.current?.parentElement;
    if (panel) panel.scrollTop = panel.scrollHeight;
  }, [terminalHistory]);

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = terminalInput.trim().toLowerCase();
    if (!cmd) return;

    setInputHistory((prev) => [...prev, cmd]);
    setHistoryIndex(-1);

    let response: string[] = [];
    if (cmd === "clear") {
      setTerminalHistory([]);
      setTerminalInput("");
      return;
    } else if (cmd in COMMANDS) {
      response = COMMANDS[cmd];
    } else {
      response = [`aditya@secops:~$ ${cmd}`, `Command '${cmd}' not recognized. Type 'help' for list of commands.`];
    }

    setTerminalHistory((prev) => [...prev, `aditya@secops:~$ ${terminalInput}`, ...response, ""]);
    setTerminalInput("");
  };

  const handleKeyDownTerminal = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (inputHistory.length > 0) {
        const nextIndex = historyIndex === -1 ? inputHistory.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(nextIndex);
        setTerminalInput(inputHistory[nextIndex]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex !== -1) {
        const nextIndex = historyIndex + 1;
        if (nextIndex < inputHistory.length) {
          setHistoryIndex(nextIndex);
          setTerminalInput(inputHistory[nextIndex]);
        } else {
          setHistoryIndex(-1);
          setTerminalInput("");
        }
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const current = terminalInput.trim().toLowerCase();
      const match = Object.keys(COMMANDS).find((c) => c.startsWith(current));
      if (match) {
        setTerminalInput(match);
      }
    }
  };

  const runTerminalShortcut = (cmd: string) => {
    if (cmd === "clear") {
      setTerminalHistory([]);
      return;
    }
    const response = COMMANDS[cmd] || [];
    setTerminalHistory((prev) => [...prev, `aditya@secops:~$ ${cmd}`, ...response, ""]);
  };

  const copyTerminalOutput = () => {
    const text = terminalHistory.join("\n");
    navigator.clipboard.writeText(text);
    setCopiedTerminal(true);
    setTimeout(() => setCopiedTerminal(false), 2000);
  };

  const copyEmailAddress = () => {
    navigator.clipboard.writeText("contact@adityasec32.systems");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const copyPgpKey = () => {
    navigator.clipboard.writeText("4A8B 92C1 3E7F 8902 B5D4 1A9C 77E0 63F8");
    setCopiedPgp(true);
    setTimeout(() => setCopiedPgp(false), 2000);
  };

  const handleQuickContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactMessage) return;
    window.location.href = `mailto:contact@adityasec32.systems?subject=Portfolio Inquiry via adityasec32.systems&body=${encodeURIComponent(contactMessage)}`;
    setContactSent(true);
  };

  const [query, setQuery] = useState("");
  const filteredProjects = useMemo(() => {
    const words = query.toLowerCase().trim().split(/\s+/);
    return PROJECTS_DATA.filter(project => {
      if (projectFilter !== "all" && project.category !== projectFilter) return false;
      const text = [project.title, project.description, project.impactHighlight,
        project.categoryLabel, ...project.tags].join(" ").toLowerCase();
      return words.every(word => text.includes(word));
    });
  }, [query, projectFilter]);

  const sections = ["Skills", "Projects", "Experience", "Labs", "Writeups", "About"];
  return (
    <div className="journal">
      <header className="mast">
        <div className="measure">
          <a href="#home" className="brand" onClick={() => setMobileMenuOpen(false)}>
            <Shield size={24} aria-hidden />AdityaSec
          </a>
          <nav aria-label="Portfolio" id="sections" data-open={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(false)}>
            {sections.map(label => <a key={label} href={"#" + label.toLowerCase()}>
              {label === "Writeups" ? "Writing" : label}
            </a>)}
            <a href="https://cyberkarma.me/" target="_blank" rel="noopener noreferrer">CyberKarma ↗</a>
          </nav>
          <div className="controls">
            <button onClick={toggleTheme} aria-label={theme === "dark" ? "Use light theme" : "Use dark theme"}>
              {theme === "dark" ? <Sun size={18}/> : <Moon size={18}/>}
            </button>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact <ArrowUpRight size={16}/></a>
            <button className="menu" aria-expanded={mobileMenuOpen} aria-controls="sections"
              aria-label="Navigation" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X/> : <Menu/>}
            </button>
          </div>
        </div>
      </header>
      <main className="measure" id="main-content">
        <section id="home">
          <NetworkFilm/>
          <div className="intro">
            <div className="location"><MapPin size={15}/> Noida, India</div>
            <h1>Aditya Jain<span>.</span></h1>
            <p className="role">Security engineer</p>
            <p className="lead">At iEnergizer, I investigate endpoint alerts and automate security checks for a U.S. financial services organization. Previously, I helped secure 750+ government endpoints at NIC through Ebix Technologies.</p>
            <div className="actions">
              <a href="#projects">View projects <ArrowRight size={17}/></a>
              <CyberResumeButton variant="hero" showChecksum={false} />
            </div>
            <div className="profile-links">
              <a href="https://www.linkedin.com/in/ajainx1/">LinkedIn <ArrowUpRight size={14}/></a>
              <a href="https://github.com/ajainx1">GitHub <ArrowUpRight size={14}/></a>
              <button className="copy" onClick={copyEmailAddress}>
              {copiedEmail ? <Check size={15}/> : <Copy size={15}/>}
              <span aria-live="polite">{copiedEmail ? "Email copied" : "Copy email"}</span>
            </button>
            </div>
          </div>
          <div className="art">
            {heroView === "terminal" && (
              /* Interactive Bash Terminal Simulator */
              <TiltWrapper tiltDeg={3}>
                <div className="rounded-2xl border border-[#FF4B32]/35 bg-[#17191C] backdrop-blur-2xl shadow-2xl overflow-hidden font-mono text-xs shadow-black/60 scanline-effect">
                  
                  {/* Header bar */}
                  <div className="px-4 py-3 bg-[#0D0F12] border-b border-[#929DA7]/20 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                      <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                      <div className="w-3 h-3 rounded-full bg-[#FF4B32]/80" />
                      <span className="text-[11px] text-[#929DA7] font-bold ml-2">aditya@secops: ~/resume</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={copyTerminalOutput}
                        className="p-1 rounded bg-[#17191C] text-[#929DA7] hover:text-[#FF4B32] transition-colors"
                        title="Copy Terminal Text"
                      >
                        {copiedTerminal ? <Check className="w-3.5 h-3.5 text-[#FF4B32]" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                      <span className="text-[10px] text-[#FF4B32] font-bold px-1.5 py-0.5 rounded bg-[#FF4B32]/10 border border-[#FF4B32]/30">BASH 5.2</span>
                    </div>
                  </div>

                  {/* Console Output Area */}
                  <div className="p-4 h-[310px] overflow-y-auto space-y-2 text-[#929DA7] scrollbar-thin">
                    {terminalHistory.map((line, i) => (
                      <div key={i} className={line.startsWith("aditya@") ? "text-[#FF4B32] font-bold" : "text-slate-300 whitespace-pre-wrap leading-relaxed"}>
                        {line}
                      </div>
                    ))}
                    <div ref={terminalEndRef} />
                  </div>

                  {/* Quick Command Shortcuts */}
                  <div className="p-2 border-t border-[#929DA7]/15 bg-[#0D0F12]/80 flex flex-wrap gap-1.5">
                    {["whoami", "skills", "exp", "projects", "labs", "certs", "recruiter", "clear"].map((cmd) => (
                      <button
                        key={cmd}
                        type="button"
                        onClick={() => runTerminalShortcut(cmd)}
                        className="px-2.5 py-1 rounded bg-[#17191C] text-[10px] text-[#FF4B32] hover:bg-[#FF4B32]/20 hover:text-white font-mono transition-colors border border-[#FF4B32]/20 cursor-pointer active:scale-95"
                      >
                        ${cmd}
                      </button>
                    ))}
                  </div>

                  {/* Terminal Input Form */}
                  <form onSubmit={handleCommandSubmit} className="p-3 bg-[#0D0F12] border-t border-[#929DA7]/20 flex items-center gap-2">
                    <span className="text-[#FF4B32] font-bold">aditya@secops:~$</span>
                    <input
                      type="text"
                      value={terminalInput}
                      onChange={(e) => setTerminalInput(e.target.value)}
                      onKeyDown={handleKeyDownTerminal}
                      placeholder="type 'skills', 'labs', 'whoami' or [Tab]..."
                      aria-label="Terminal command" className="min-w-0 flex-1 bg-transparent border-none outline-none text-[#FF4B32] placeholder:text-[#929DA7]/50 text-xs font-mono"
                    />
                  </form>
                </div>
              </TiltWrapper>
            )}

            <button className="switch" onClick={() => setHeroView(heroView === "network" ? "terminal" : "network")}>
              <TermIcon size={16}/>{heroView === "network" ? "Open interactive terminal" : "Close terminal"}
            </button>
          </div>
        </section>
        <dl className="scope">
          {[
            ["4+", "Years in security operations"],
            ["750+", "Endpoints secured at NIC"],
            ["38", "Districts monitored"],
            ["120+", "Automated policy checks"]
          ].map(([value,label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
                <section id="skills" className="space-y-8 pt-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider">
                <Cpu className="w-3.5 h-3.5" />
                <span>01 / Practice</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold font-title text-white">
                Technical skills
              </h2>
            </div>
            <p className="text-xs font-mono text-slate-400 max-w-sm">
              Select a field to see the tools I use and the problems I work on.
            </p>
          </div>

          {/* 5 Pillar Category Tabs */}
          <div className="flex flex-wrap gap-2.5 border-b border-slate-800 pb-4">
            {SKILLS_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              const isActive = activeSkillPillar === pillar.id;
              return (
                <button
                  key={pillar.id}
                  aria-pressed={isActive}
                  type="button"
                  onClick={() => setActiveSkillPillar(pillar.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer ${
                    isActive 
                      ? "bg-[#FF4B32] text-slate-950 shadow-lg shadow-emerald-500/30 scale-102"
                      : "bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-white hover:border-emerald-500/40"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{pillar.title}</span>
                </button>
              );
            })}
          </div>

          {/* Active Pillar Card Breakdown */}
          {SKILLS_PILLARS.filter((p) => p.id === activeSkillPillar).map((active) => (
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="p-6 sm:p-8 rounded-[28px] bg-slate-900/70 border border-emerald-500/25 backdrop-blur-2xl shadow-2xl space-y-6"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-[#FF4B32]/10 text-emerald-400 border border-emerald-500/20">
                    <active.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-title text-white">{active.title}</h3>
                    <div className="text-xs font-mono text-emerald-400 font-bold">{active.badge}</div>
                  </div>
                </div>
                <span className="text-[11px] font-mono text-slate-500 hidden sm:block">Verified Production Experience</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {active.skills.map((item, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/90 hover:border-emerald-500/40 transition-all space-y-1.5 group">
                    <div className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                      <span>{item.name}</span>
                    </div>
                    <div className="text-xs text-slate-400 leading-relaxed font-sans pl-5">
                      {item.details}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </section>

                {/* SECTION: KEY SECURITY PROJECTS & PLANETARY DEFENSE GRID */}
        <section id="projects" className="space-y-12 pt-8">
          

          <div className="space-y-8">
            <div>
              <div className="location">02 / Selected work</div>
              <h2>Security projects</h2>
              <p className="lead">These case studies omit sensitive infrastructure details. The results reflect my experience on these projects.</p>
            </div>
              {/* 4 Macroscopic Telemetry Pillars */}
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-3">
                <div className="p-4 rounded-2xl bg-[#0D0F12] border border-[#FF4B32]/25 text-center shadow-lg shadow-emerald-950/40 relative overflow-hidden">
                  <div className="text-2xl font-mono font-black text-[#FF4B32]">38 / 38</div>
                  <div className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mt-1">District hubs</div>
                  <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-[#FF4B32]/10 rounded-full blur-md" />
                </div>
                <div className="p-4 rounded-2xl bg-[#0D0F12] border border-[#929DA7]/25 text-center shadow-lg shadow-sky-950/40 relative overflow-hidden">
                  <div className="text-2xl font-mono font-black text-[#929DA7]">AIR-GAPPED SDC</div>
                  <div className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mt-1">Surveillance Host</div>
                  <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-sky-500/10 rounded-full blur-md" />
                </div>
                <div className="p-4 rounded-2xl bg-[#0D0F12] border border-[#FF4B32]/25 text-center shadow-lg shadow-cyan-950/40 relative overflow-hidden">
                  <div className="text-2xl font-mono font-black text-[#FF4B32]">&lt; 1.2ms</div>
                  <div className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mt-1">Kernel Ping Loop</div>
                  <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-cyan-500/10 rounded-full blur-md" />
                </div>
                <div className="p-4 rounded-2xl bg-[#0D0F12] border border-[#929DA7]/25 text-center shadow-lg shadow-indigo-950/40 relative overflow-hidden">
                  <div className="text-2xl font-mono font-black text-white">0% Egress</div>
                  <div className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mt-1">Air-Gapped Telemetry</div>
                  <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-indigo-500/10 rounded-full blur-md" />
                </div>
              </div>
            {/* FLAGSHIP COMMAND SHOWCASE: STATE NOC TELEMETRY */}
            <div className="p-6 sm:p-8 rounded-[24px] bg-[#0D0F12] border border-[#FF4B32]/40 shadow-2xl relative overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-md text-[11px] font-mono font-bold bg-[#FF4B32]/15 text-[#FF4B32] border border-[#FF4B32]/35">
                      Case study
                    </span>
                    <span className="px-2.5 py-1 rounded-md text-[10px] font-mono font-bold bg-[#FF4B32]/10 text-emerald-300 border border-emerald-500/25">
                      Network monitoring
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-black font-title text-white">
                    Monitoring Bihar’s district networks with Uptime Kuma
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    At the Bihar State Data Centre, I used Uptime Kuma to check 38 district routers and government portals. The Node.js service sends probes at sub-second intervals and records response times. A Python watchdog checks the service every two minutes. Monitoring data stays inside the data centre.
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                    <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-center">
                      <div className="text-xs font-mono font-bold text-sky-400">Node.js Kernel</div>
                      <div className="text-[10px] text-slate-400">Port 3001 Service</div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-center">
                      <div className="text-xs font-mono font-bold text-emerald-400">Python Watchdog</div>
                      <div className="text-[10px] text-slate-400">2-Min Task Daemon</div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-center">
                      <div className="text-xs font-mono font-bold text-cyan-400">38 District Nodes</div>
                      <div className="text-[10px] text-slate-400">WAN Loopbacks</div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-center">
                      <div className="text-xs font-mono font-bold text-indigo-400">Air-Gapped</div>
                      <div className="text-[10px] text-slate-400">Zero Cloud Egress</div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href="/docs/Bihar_State_NOC_Uptime_Kuma_Executive_Dossier.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-slate-950 font-mono font-bold text-xs shadow-lg shadow-sky-500/25 transition-all cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      <span>Project brief (PDF)</span>
                    </a>
                    <a
                      href="/docs/Bihar_NOC_NodeJS_Kernel_Architecture.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-950/80 hover:bg-slate-900 border border-sky-500/30 text-sky-300 font-mono text-xs transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5 text-sky-400" />
                      <span>Node.js architecture</span>
                    </a>
                    <a
                      href="/docs/Bihar_State_NOC_Ping_Timing_and_Architecture.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-950/80 hover:bg-slate-900 border border-sky-500/30 text-sky-300 font-mono text-xs transition-colors"
                    >
                      <FileCheck className="w-3.5 h-3.5 text-sky-400" />
                      <span>Latency measurements</span>
                    </a>
                  </div>
                </div>

                <figure className="lg:col-span-5 self-center">
                  <video controls playsInline muted preload="none" poster="/monitor.jpg"
                    aria-label="How district monitoring works" aria-describedby="demo-caption"
                    className="w-full rounded-xl aspect-video" src="/monitor.mp4">
                    <a href="/monitor.mp4">Download the monitoring animation</a>
                  </video>
                  <figcaption id="demo-caption" className="text-sm text-slate-300 mt-3">
                    12 seconds · Silent illustration of link checks, response timing and the watchdog cycle.
                  </figcaption>
                  <a className="inline-block mt-4 underline" href="/docs/Bihar_State_NOC_Uptime_Kuma_Executive_Dossier_preview.png">Preview the project brief</a>
                </figure>
              </div>
            </div>

            <div className="finder">
              <label htmlFor="search">Explore projects</label>
              <input id="search" type="search" value={query} onChange={event => setQuery(event.target.value)}
                placeholder="Search by project, tool or topic"/>
              <button onClick={() => { setQuery(""); setProjectFilter("all"); }}>Reset</button>
            </div>
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800/80 relative z-10">
              <span className="text-[11px] font-mono font-bold text-slate-400 flex items-center gap-1.5 mr-2">
                <Filter className="w-3.5 h-3.5 text-emerald-400" />
                <span>Category</span>
              </span>
              {([
                { id: "all", label: `All projects (${PROJECTS_DATA.length})` },
                { id: "cni", label: "CNI & Infrastructure" },
                { id: "offensive", label: "DevSecOps & CI/CD" },
                { id: "sandbox", label: "Live Sandboxes" },
                { id: "social", label: "Community and finance" }
              ] as const).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setProjectFilter(tab.id)}
                  aria-pressed={projectFilter === tab.id}
                  className={`px-4 py-2 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                    projectFilter === tab.id
                      ? "bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 shadow-md shadow-emerald-500/30 scale-105"
                      : "bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-emerald-500/30"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <p role="status">{filteredProjects.length === 0 ? "No matches. Try another term or reset the filters." :
            filteredProjects.length + (filteredProjects.length === 1 ? " project" : " projects")}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <TiltWrapper key={project.id} tiltDeg={3}>
                <div className={`h-full p-7 rounded-[26px] bg-slate-900/80 border ${project.colorBorder} transition-all duration-300 flex flex-col justify-between space-y-6 backdrop-blur-xl group hover:shadow-2xl ${project.colorGlow} hover:border-opacity-80`}>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold border ${project.colorBadge}`}>
                        {project.categoryLabel}
                      </span>

                    </div>

                    <h3 className={`text-xl font-bold font-title text-white ${project.colorText} transition-colors leading-snug`}>
                      {project.title}
                    </h3>

                    <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800/80 text-xs font-mono text-emerald-300 leading-relaxed">
                      <strong className="text-emerald-400">Impact:</strong> {project.impactHighlight}
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.tags.map((t, i) => (
                        <span key={i} className="px-2 py-0.5 rounded-md text-[9px] font-mono font-bold bg-slate-950 border border-slate-800 text-emerald-400/80">
                          #{t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-2">
                    {project.isModal || project.modalDetails ? (
                      <button
                        type="button"
                        onClick={() => setSelectedProjectModal(project)}
                        className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-400 hover:text-emerald-300 cursor-pointer min-h-[36px]"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>{project.linkText}</span>
                      </button>
                    ) : (
                      <a
                        href={project.link}
                        target={project.link?.startsWith("http") || project.link?.endsWith(".pdf") ? "_blank" : "_self"}
                        rel={project.link?.startsWith("http") || project.link?.endsWith(".pdf") ? "noopener noreferrer" : undefined}
                        className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-cyan-400 hover:text-cyan-300 min-h-[36px]"
                      >
                        <span>{project.linkText}</span>
                        {project.link?.endsWith(".pdf") ? (
                          <Download className="w-3.5 h-3.5" />
                        ) : (
                          <ExternalLink className="w-3.5 h-3.5" />
                        )}
                      </a>
                    )}
                    <span className="text-[10px] font-mono text-slate-500 whitespace-nowrap">Sanitized Specs</span>
                  </div>
                </div>
              </TiltWrapper>
            ))}
          </div>
        </section>

        {/* SECTION: VERIFIED ENTERPRISE EXPERIENCE TIMELINE */}
        <section id="experience" className="space-y-8">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider">
              <Briefcase className="w-3.5 h-3.5" />
              <span>03 / Career</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-title text-white">
              Work experience
            </h2>
          </div>

          <div className="space-y-6">
            {[
              {
                period: "Nov 2026 — Present",
                role: "Security Engineer",
                company: "iEnergizer",
                location: "Noida, India",
                tags: ["CrowdStrike Falcon", "Carbon Black", "Qualys", "Microsoft Intune", "Ivanti Neurons", "Netskope"],
                bullets: [
                  "Investigate endpoint alerts and triage incidents for a U.S. financial services organization.",
                  "Troubleshoot endpoint protection and vulnerability agents, enforce device security policies and automate configuration checks."
                ]
              },
              {
                period: "Feb 2024 — Nov 2026",
                role: "Security Administrator",
                company: "Ebix Technologies (Client: National Informatics Centre - NIC, MeitY Govt. of India)",
                location: "Noida, India",
                tags: ["750+ Endpoints", "Palo Alto", "Check Point", "SentinelOne", "Deep Security", "Wazuh", "KACE UEM"],
                bullets: [
                  "Configured default-deny policies on Palo Alto and Check Point firewalls. Reviewed public IP exposure and hardened Linux servers at the Bihar State Data Centre.",
                  "Managed SentinelOne, Trend Micro Deep Security, Wazuh and Splunk across 750+ government endpoints.",
                  "Led the response to CERT-In incidents. Automating more than 120 CDAC and CERT-In checks in KACE UEM reduced manual audit effort by 60%.",
                  "Coordinated web vulnerability remediation with NIC-CERT, developed proofs of concept and reviewed Active Directory attack paths across district networks.",
                  "Built a monitoring system for video conferencing, WAN performance and portal availability in 38 districts. It helped teams detect outages sooner and document service levels.",
                  "Trained 60+ district FMS teams on firewall policies, endpoint detection and CERT-In compliance."
                ]
              },
              {
                period: "Aug 2023 — Jan 2024",
                role: "Independent Security Researcher",
                company: "Offensive Security & Active Directory Exploitation Focus",
                location: "Remote",
                tags: ["Active Directory", "Hack The Box", "VulnLab", "Kerberoasting", "DCSync", "PrivEsc"],
                bullets: [
                  "Practised Kerberoasting, DCSync and domain controller compromise in Hack The Box and VulnLab multi-forest labs.",
                  "Studied cybersecurity in my MBA coursework and planned further study for eJPT and CEH."
                ]
              },
              {
                period: "Dec 2022 — Jul 2023",
                role: "SOC Analyst – Threat Hunter",
                company: "RRG Engineering Tech (Client: Nuclear Fuel Complex - NFC / DAE Govt. of India)",
                location: "Kota, Rajasthan, India",
                tags: ["24x7 CNI SOC", "Blu Sapphire SIEM", "Splunk", "+35% Detection Boost", "Malware TTPs"],
                bullets: [
                  "Investigated threats using Blu Sapphire SIEM and Splunk in a 24-hour security operations centre.",
                  "Tuned SIEM correlation rules and endpoint detection policies, improving the true-positive rate by 35% and reducing false positives by 30%.",
                  "Reproduced malware behaviour in a sandbox and updated detection signatures based on the techniques observed."
                ]
              },
              {
                period: "Aug 2022 — Oct 2022",
                role: "SOC Analyst – IDS & Signature Development",
                company: "E2E Networks Limited",
                location: "Vellore, Tamil Nadu, India",
                tags: ["Snort IDS", "Wazuh SIEM", "AbuseIPDB Feed", "Perimeter Defense"],
                bullets: [
                  "Authored and deployed custom Snort and Wazuh IDS signatures, improving detection coverage against novel attack patterns in a 24/7 SOC environment.",
                  "Automated AbuseIPDB feed ingestion for real-time perimeter IP blocklisting, significantly reducing inbound malicious traffic and routing anomalies."
                ]
              },
              {
                period: "Dec 2021 — May 2022",
                role: "Technical Support Executive (Microsoft Enterprise)",
                company: "Teleperformance",
                location: "Jaipur, Rajasthan, India",
                tags: ["Tier-2 Enterprise Support", "Microsoft 365", "SLA Compliance"],
                bullets: [
                  "Delivered Tier-2 Microsoft enterprise product support, maintaining strict SLA compliance and contributing to internal knowledge base documentation."
                ]
              }
            ].map((exp, idx) => (
              <div key={idx} className="p-6 sm:p-8 rounded-[24px] bg-slate-900/50 border border-slate-800 hover:border-emerald-500/30 transition-all backdrop-blur-xl space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-3 py-1 bg-[#FF4B32]/10 text-emerald-400 rounded-full text-xs font-bold font-mono border border-emerald-500/20">{exp.period}</span>
                  <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-emerald-400" /> {exp.location}</span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-xl sm:text-2xl font-bold font-title text-white">{exp.role}</h3>
                  <div className="text-sm text-slate-400 font-semibold">{exp.company}</div>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {exp.tags.map((tag, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold bg-slate-950 border border-slate-800 text-emerald-300">
                      {tag}
                    </span>
                  ))}
                </div>

                <ul className="space-y-2 text-xs sm:text-sm text-slate-300 leading-relaxed list-disc pl-5 pt-2 marker:text-emerald-400">
                  {exp.bullets.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION: PROFESSIONAL DEVELOPMENT & LABS */}
        <section id="labs" className="space-y-6 pt-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider">
              <Compass className="w-3.5 h-3.5" />
              <span>04 / Training</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-title text-white">
              Labs and coursework
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Box 1: Offensive Labs */}
            <div className="p-6 sm:p-8 rounded-[24px] bg-slate-900/60 border border-emerald-500/20 backdrop-blur-xl space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
                <div className="p-2.5 rounded-xl bg-[#FF4B32]/10 text-emerald-400 border border-emerald-500/20">
                  <Crosshair className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold font-title text-white">Offensive Security Labs</h3>
                  <div className="text-xs font-mono text-slate-400">Red Team &amp; AD Exploitation</div>
                </div>
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                <li className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                  <span className="text-emerald-400 font-mono font-bold">01</span>
                  <span><strong>Hack The Box:</strong> Active Directory exploitation, Kerberoasting, privilege escalation &amp; network pivoting.</span>
                </li>
                <li className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                  <span className="text-emerald-400 font-mono font-bold">02</span>
                  <span><strong>VulnLab Multi-Forest Labs:</strong> Forest trust abuse, DC shadow attacks, DCSync, and full Domain Controller compromise.</span>
                </li>
                <li className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                  <span className="text-emerald-400 font-mono font-bold">03</span>
                  <span><strong>OPSEC &amp; Anonymity:</strong> Tor network research and threat intelligence infrastructure for defensive early-warning feeds.</span>
                </li>
              </ul>
            </div>

            {/* Box 2: Academic Coursework */}
            <div className="p-6 sm:p-8 rounded-[24px] bg-slate-900/60 border border-cyan-500/20 backdrop-blur-xl space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold font-title text-white">Academic Security Coursework</h3>
                  <div className="text-xs font-mono text-slate-400">University Specializations</div>
                </div>
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                <li className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                  <span className="text-cyan-400 font-mono font-bold">01</span>
                  <span><strong>Security Management &amp; Governance:</strong> Royal Holloway, University of London &mdash; Enterprise risk matrices &amp; policies.</span>
                </li>
                <li className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                  <span className="text-cyan-400 font-mono font-bold">02</span>
                  <span><strong>Introduction to Network Security:</strong> University of London &mdash; Cryptographic key exchanges, packet filters &amp; TLS.</span>
                </li>
                <li className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                  <span className="text-cyan-400 font-mono font-bold">03</span>
                  <span><strong>Mathematical Foundations for Cryptography:</strong> University of Colorado &mdash; Asymmetric ciphers, hashing, and discrete log.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION: CERTIFICATIONS ROADMAP */}
        <section className="space-y-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5" />
              <span>05 / Credentials</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-title text-white">
              Certifications and study plans
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: "Fortinet Certified Associate (FCA)", org: "Fortinet", status: "Earned (Jan 2026)", color: "border-red-500/25 text-red-400 bg-red-950/20" },
              { title: "In the Trenches: SOC", org: "EC-Council", status: "Earned", color: "border-emerald-500/25 text-emerald-400 bg-emerald-950/20" },
              { title: "eJPT (Junior Penetration Tester)", org: "eLearnSecurity", status: "In Progress (Target: Q4 2026)", color: "border-purple-500/25 text-purple-400 bg-purple-950/20" },
              { title: "Certified Ethical Hacker (CEH v13)", org: "EC-Council", status: "In Progress (Target: 2026)", color: "border-blue-500/25 text-blue-400 bg-blue-950/20" },
              { title: "CISSP (Information Systems Security)", org: "ISC2", status: "Targeted (Q3 2027)", color: "border-indigo-500/25 text-indigo-400 bg-indigo-950/20" },
              { title: "OSCP (Offensive Security Certified)", org: "OffSec", status: "Targeted (2027+)", color: "border-rose-500/25 text-rose-400 bg-rose-950/20" },
              { title: "Active Directory Multi-Forest Labs", org: "HTB & VulnLab", status: "Mastery Level", color: "border-amber-500/25 text-amber-400 bg-amber-950/20" },
              { title: "MBA in Cybersecurity", org: "Chitkara University", status: "In Progress (Expected Jul 2027)", color: "border-emerald-500/25 text-emerald-300 bg-emerald-950/20" }
            ].map((cert, idx) => (
              <div key={idx} className={`p-4 rounded-2xl border ${cert.color} backdrop-blur-xl flex flex-col justify-between space-y-2 hover:border-emerald-400/40 transition-all`}>
                <div>
                  <div className="text-xs font-mono font-bold text-slate-400">{cert.org}</div>
                  <div className="text-sm font-bold text-white mt-0.5">{cert.title}</div>
                </div>
                <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-300 pt-2 border-t border-slate-800">
                  {cert.status}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION: ACADEMIC EDUCATION */}
        <section className="space-y-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5" />
              <span>06 / Education</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-title text-white">
              Degrees and diplomas
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-[24px] bg-slate-900/60 border border-emerald-500/20 backdrop-blur-xl flex flex-col justify-between space-y-4 hover:border-emerald-500/40 transition-all">
              <div className="space-y-2">
                <span className="px-3 py-1 bg-[#FF4B32]/10 text-emerald-400 rounded-full text-xs font-bold font-mono border border-emerald-500/20">Expected Jul 2027</span>
                <h3 className="text-lg font-bold font-title text-white">MBA in Cybersecurity</h3>
                <div className="text-xs text-slate-400 font-semibold">Chitkara University &bull; Punjab, India</div>
                <p className="text-xs text-slate-300 leading-relaxed pt-1">
                  Postgraduate studies in enterprise cybersecurity risk governance, compliance frameworks, and defensive/offensive purple team alignment.
                </p>
              </div>
              <div className="text-[11px] font-mono text-emerald-400 font-bold border-t border-slate-800 pt-3">
                In Progress (Active Coursework)
              </div>
            </div>

            <div className="p-6 rounded-[24px] bg-slate-900/60 border border-cyan-500/20 backdrop-blur-xl flex flex-col justify-between space-y-4 hover:border-cyan-500/40 transition-all">
              <div className="space-y-2">
                <span className="px-3 py-1 bg-cyan-500/10 text-cyan-400 rounded-full text-xs font-bold font-mono border border-cyan-500/20">2019 &mdash; 2022</span>
                <h3 className="text-lg font-bold font-title text-white">B.Tech &mdash; Computer Science &amp; Engineering</h3>
                <div className="text-xs text-slate-400 font-semibold">Manipal University Jaipur &bull; Rajasthan, India</div>
                <p className="text-xs text-slate-300 leading-relaxed pt-1">
                  Undergraduate degree in CSE with extensive coursework in Network Security, Operating Systems, Cryptography, and Distributed Systems.
                </p>
              </div>
              <div className="text-[11px] font-mono text-cyan-400 font-bold border-t border-slate-800 pt-3">
                Completed &bull; B.Tech CSE
              </div>
            </div>

            <div className="p-6 rounded-[24px] bg-slate-900/60 border border-blue-500/20 backdrop-blur-xl flex flex-col justify-between space-y-4 hover:border-blue-500/40 transition-all">
              <div className="space-y-2">
                <span className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-xs font-bold font-mono border border-blue-500/20">2013 &mdash; 2018</span>
                <h3 className="text-lg font-bold font-title text-white">Diploma &mdash; Computer Science &amp; Engineering</h3>
                <div className="text-xs text-slate-400 font-semibold">Hindu College of Engineering &bull; Haryana, India</div>
                <p className="text-xs text-slate-300 leading-relaxed pt-1">
                  Core engineering diploma covering computer networking, system administration, C/C++ programming, and digital electronics.
                </p>
              </div>
              <div className="text-[11px] font-mono text-blue-400 font-bold border-t border-slate-800 pt-3">
                Completed &bull; Diploma CSE
              </div>
            </div>
          </div>
        </section>

        {/* SECTION: TECHNICAL WRITE-UPS & FIELD BLUEPRINTS */}
        <section id="writeups" className="space-y-8 pt-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider">
                <BookOpen className="w-3.5 h-3.5" />
                <span>07 / Writing</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold font-title text-white">
                Technical articles
              </h2>
            </div>
            <p className="text-xs font-mono text-slate-400 max-w-sm">
              Notes on threat hunting, Active Directory security and compliance automation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WRITE_UPS.map((art) => (
              <div
                key={art.id}
                onClick={() => {
                  setSelectedWriteUp(art);
                  setActiveWriteUpTab("overview");
                }}
                className="p-6 rounded-[24px] bg-slate-900/60 border border-emerald-500/15 hover:border-emerald-500/40 hover:bg-slate-900/90 transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-4 group backdrop-blur-xl"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#FF4B32]/10 text-emerald-400 font-bold border border-emerald-500/20">{art.category}</span>
                    <span>{art.readTime}</span>
                  </div>

                  <h3 className="text-lg font-bold font-title text-white group-hover:text-emerald-400 transition-colors leading-snug">
                    {art.title}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    {art.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-mono font-bold text-emerald-400 group-hover:text-emerald-300">
                  <span>Read Full Blueprint</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION: BEYOND SECURITY — ECOSYSTEM & SIDE PROJECTS */}
        <section className="space-y-6 pt-4">
          <div className="space-y-1">
            <div className="text-[11px] font-mono text-slate-400 font-bold uppercase tracking-wider">
              08 / Independent work
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-title text-white">
              Other projects
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Side 1: CyberKarma */}
            <TiltWrapper tiltDeg={3}>
              <a 
                href="https://cyberkarma.me"
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-[24px] bg-slate-900 border border-amber-500/20 hover:border-amber-500/50 transition-all duration-300 flex flex-col justify-between h-full group hover:shadow-xl hover:shadow-amber-950/30 overflow-hidden cursor-pointer"
              >
                <div className="relative w-full h-44 overflow-hidden bg-slate-950">
                  <img 
                    src="/cyberkarma_banner.jpg" 
                    alt="CyberKarma - Play Free Quizzes, Feed Street Dogs" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-black/60 backdrop-blur-md text-amber-300 border border-amber-500/30">
                    Social Impact &bull; Animal Welfare
                  </span>
                </div>
                <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold font-title text-white group-hover:text-amber-400 transition-colors">
                        CyberKarma &mdash; Free Rice Charity Game
                      </h3>
                      <span className="text-[11px] font-mono text-slate-400 font-bold">cyberkarma.me</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Gamified cybersecurity and trivia education platform where correct answers generate ethical ad revenue to feed real street animals in Patna.
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {["Next.js", "Free Rice Model", "Gamified Learning", "Ethical Ads", "Direct Charity"].map((t, i) => (
                        <span key={i} className="px-2 py-0.5 rounded-md text-[9px] font-mono font-bold bg-slate-950 border border-slate-800 text-amber-400/80">
                          #{t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                    <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-emerald-400 group-hover:text-emerald-300 bg-[#FF4B32]/10 group-hover:bg-[#FF4B32]/20 px-3 py-1.5 rounded-xl border border-emerald-500/30 transition-all">
                      <span>Play &amp; Feed Animals</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </div>
                    <div className="text-[11px] font-mono font-bold text-amber-400 group-hover:text-amber-300">
                      cyberkarma.me &rarr;
                    </div>
                  </div>
                </div>
              </a>
            </TiltWrapper>

            {/* Side 2: JumpStreet */}
            <TiltWrapper tiltDeg={3}>
              <a 
                href="https://jumpstreet.tech"
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-[24px] bg-slate-900 border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300 flex flex-col justify-between h-full group hover:shadow-xl hover:shadow-purple-950/30 overflow-hidden cursor-pointer"
              >
                <div className="relative w-full h-44 overflow-hidden bg-slate-950">
                  <img 
                    src="/jumpstreet_banner.jpg" 
                    alt="JumpStreet - High-Frequency Quantitative Trading & Orca6 Bot" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-black/60 backdrop-blur-md text-purple-300 border border-purple-500/30">
                    Quantitative &bull; High Frequency
                  </span>
                </div>
                <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold font-title text-white group-hover:text-purple-400 transition-colors">
                        JumpStreet Quant Platform (Orca6)
                      </h3>
                      <span className="text-[11px] font-mono text-slate-400 font-bold">jumpstreet.tech</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Statistical arbitrage quantitative trading architecture with real-time market data streaming, automated risk parameter execution, and embedded high-speed Orca6 VT100 terminal.
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {["TypeScript", "Algorithmic Arbitrage", "Orca6 Engine", "WebSocket Streaming", "Risk Controls"].map((t, i) => (
                        <span key={i} className="px-2 py-0.5 rounded-md text-[9px] font-mono font-bold bg-slate-950 border border-slate-800 text-purple-400/80">
                          #{t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                    <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-purple-400 group-hover:text-purple-300 bg-purple-500/10 group-hover:bg-purple-500/20 px-3 py-1.5 rounded-xl border border-purple-500/30 transition-all">
                      <span>Visit jumpstreet.tech</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </div>
                    <div className="text-[11px] font-mono font-bold text-purple-400 group-hover:text-purple-300">
                      jumpstreet.tech &rarr;
                    </div>
                  </div>
                </div>
              </a>
            </TiltWrapper>
          </div>
        </section>

        {/* SECTION: ABOUT PROFILE */}
        <section id="about" className="space-y-8 pt-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider">
              <Shield className="w-3.5 h-3.5" />
              <span>09 / About</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-title text-white">
              Professional background
            </h2>
          </div>

          <div className="p-8 rounded-[24px] bg-slate-900/60 border border-emerald-500/15 backdrop-blur-xl space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
            <p>
              <strong>At Ebix Technologies</strong>, I supported NIC by configuring default-deny firewall policies (Palo Alto, Check Point, Fortinet) and managing SentinelOne, Deep Security, and Wazuh deployments across 750+ regional government endpoints.
            </p>
            <p>
              <strong>I coordinated incident response</strong> for CERT-In cases. My work included Active Directory attack-path analysis (Kerberoasting, AS-REP Roasting, DCSync, Pass-the-Hash, Delegation Abuse), web &amp; infrastructure VAPT, and digital forensics.
            </p>
            <p>
              <strong>At the Nuclear Fuel Complex (DAE)</strong>, I investigated threats and analyzed malware in a 24-hour security operations centre. After I tuned SIEM correlation rules, the true-positive rate rose by 35%.
            </p>
            <p>
              I earned my B.Tech in computer science and engineering at Manipal University Jaipur and am pursuing an <strong>MBA in Cybersecurity at Chitkara University</strong>. I hold the Fortinet FCA and EC-Council SOC credentials. My study plans include eJPT, CEH v13, CISSP and OSCP.
            </p>
          </div>

          <details className="availability">
            <summary>Availability, relocation and languages</summary>
            <p>My notice period is 60 days, negotiable. I’m based in Noida, India.</p>
            <p>I’m open to Delhi NCR, Bengaluru, Chennai, Hyderabad, Pune, Mumbai and Jaipur, as well as the UAE, Singapore, UK, Germany, other EU countries and the US.</p>
            <p>Hindi (native) · English (professional)</p>
          </details>
        </section>

        {/* SECTION: CONTACT & RECRUITER REACH */}
        <section id="contact" className="space-y-8 pt-6">
          <div className="p-8 sm:p-12 rounded-3xl border border-emerald-500/25 bg-gradient-to-r from-emerald-950/40 via-slate-900/80 to-cyan-950/40 backdrop-blur-2xl space-y-8 shadow-2xl">
            <div className="space-y-2 text-center max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold bg-[#FF4B32]/10 border border-emerald-500/20 text-emerald-400">
                <Mail className="w-3.5 h-3.5" />
                <span>10 / Contact</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold font-title text-white">Get in touch</h2>
              <p className="text-sm sm:text-base text-slate-300">
                I’m open to roles in security engineering, purple teaming and SOC leadership.
              </p>
              <div className="pt-2 text-xs font-mono font-bold text-emerald-400 flex items-center justify-center gap-2">
                <MapPin className="w-3.5 h-3.5" />
                <span>Open to relocation: India (Delhi NCR/Blr/Hyd/Pune/Mum/Jaipur) &bull; UAE &bull; Singapore &bull; UK &bull; Germany (EU Blue Card) &bull; EU &bull; US</span>
              </div>
            </div>

            {/* Direct Channels */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
              <a
                href="mailto:contact@adityasec32.systems"
                className="p-5 rounded-2xl bg-slate-950/80 border border-emerald-500/20 hover:border-emerald-500/50 hover:bg-slate-900 transition-all flex flex-col items-center text-center space-y-2 group min-h-[44px]"
              >
                <Mail className="w-6 h-6 text-emerald-400 group-hover:scale-110 transition-transform" />
                <div className="text-xs font-mono font-bold text-white">Direct Email</div>
                <div className="text-[11px] font-mono text-slate-400">contact@adityasec32.systems</div>
              </a>

              <a
                href="https://www.linkedin.com/in/ajainx1/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-slate-950/80 border border-cyan-500/20 hover:border-cyan-500/50 hover:bg-slate-900 transition-all flex flex-col items-center text-center space-y-2 group min-h-[44px]"
              >
                <Globe className="w-6 h-6 text-cyan-400 group-hover:scale-110 transition-transform" />
                <div className="text-xs font-mono font-bold text-white">LinkedIn Profile</div>
                <div className="text-[11px] font-mono text-slate-400">in/ajainx1</div>
              </a>

              <a
                href="https://github.com/ajainx1"
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-slate-950/80 border border-purple-500/20 hover:border-purple-500/50 hover:bg-slate-900 transition-all flex flex-col items-center text-center space-y-2 group min-h-[44px]"
              >
                <Code2 className="w-6 h-6 text-purple-400 group-hover:scale-110 transition-transform" />
                <div className="text-xs font-mono font-bold text-white">GitHub Code</div>
                <div className="text-[11px] font-mono text-slate-400">github.com/ajainx1</div>
              </a>
            </div>

            <div className="social">
              <a href="https://www.youtube.com/@ajainx1">YouTube <span>@ajainx1</span><ArrowUpRight size={16}/></a>
              <a href="https://www.instagram.com/ajainx1/">Instagram <span>@ajainx1</span><ArrowUpRight size={16}/></a>
            </div>

            {/* Quick Contact Form */}
            <form onSubmit={handleQuickContact} className="max-w-xl mx-auto space-y-3 pt-2">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder="Drop a quick message, role invite, or question..."
                  className="flex-1 px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 min-h-[44px]"
                />
                <button
                  type="submit"
                  className="px-5 py-3 rounded-xl bg-[#FF4B32] text-slate-950 font-mono font-bold text-xs hover:bg-emerald-400 transition-all flex items-center gap-1.5 min-h-[44px] cursor-pointer"
                >
                  <span>Send</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
              {contactSent && (
                <div className="text-xs font-mono text-emerald-400 text-center">
                  Redirecting to your default email client...
                </div>
              )}
            </form>

            {/* Bottom Download Resume */}
            <div className="text-center pt-6 border-t border-slate-800">
              <CyberResumeButton variant="bottom" />
            </div>

            {/* PGP & Security Disclosure */}
            <div className="pt-6 text-center space-y-2 text-[11px] font-mono text-slate-400">
              <div className="flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={copyPgpKey}
                  className="flex items-center gap-1.5 text-slate-400 hover:text-emerald-300 transition-colors cursor-pointer"
                >
                  <KeyRound className="w-3.5 h-3.5 text-emerald-400" />
                  <span>PGP: 4A8B 92C1 3E7F 8902 B5D4 1A9C 77E0 63F8</span>
                  {copiedPgp ? <span className="text-emerald-400 font-bold ml-1">(Copied!)</span> : null}
                </button>
                <span>&bull;</span>
                <a href="/.well-known/security.txt" className="text-emerald-400 hover:underline">
                  security.txt Policy
                </a>
              </div>
            </div>

          </div>
        </section>

      </main>

      {/* EXECUTIVE ENTERPRISE FOOTER */}
      <footer className="w-full border-t border-slate-800/80 bg-slate-950/90 text-slate-400 font-sans text-xs relative z-20 backdrop-blur-2xl mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            
            {/* Col 1 & 2: Brand & Mission */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl overflow-hidden shadow-md shadow-emerald-500/20 border border-emerald-500/30 flex items-center justify-center bg-slate-950">
                  <img src="/favicon.svg" alt="AdityaSec Logo" className="w-full h-full object-cover" />
                </div>
                <span className="text-white text-lg font-black tracking-tight font-title">
                  Aditya<span className="text-emerald-400">Sec</span> Systems
                </span>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
                Cybersecurity engineering, vulnerability management and incident response in Noida, India.
              </p>
              <div className="flex items-center gap-2 pt-1 font-mono text-[11px] text-emerald-400">
                <span className="relative flex h-2 w-2">
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
                </span>
                <span>Noida, India</span>
              </div>
            </div>

            {/* Col 3: Navigation */}
            <div className="space-y-3 font-mono">
              <div className="text-[11px] font-bold uppercase tracking-widest text-white">Navigation</div>
              <ul className="space-y-2 text-xs text-slate-400">
                <li><a href="#home" className="hover:text-emerald-400 transition-colors">Home</a></li>
                <li><a href="#skills" className="hover:text-emerald-400 transition-colors">Skills &amp; Toolchains</a></li>
                <li><a href="#projects" className="hover:text-emerald-400 transition-colors">CNI Projects &amp; Dossiers</a></li>
                <li><a href="#experience" className="hover:text-emerald-400 transition-colors">Enterprise Experience</a></li>
                <li><a href="#writeups" className="hover:text-emerald-400 transition-colors">Technical writing</a></li>
                <li><a href="#contact" className="hover:text-emerald-400 transition-colors">Contact</a></li>
              </ul>
            </div>

            {/* Col 4: Legal & Policies */}
            <div className="space-y-3 font-mono">
              <div className="text-[11px] font-bold uppercase tracking-widest text-white">Compliance &amp; Legal</div>
              <ul className="space-y-2 text-xs text-slate-400">
                <li><Link href="/privacy" className="hover:text-emerald-400 transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-emerald-400 transition-colors">Terms of Service</Link></li>
                <li><a href="/.well-known/security.txt" className="hover:text-emerald-400 transition-colors">security.txt Policy</a></li>
                <li><span className="text-slate-500">Sanitized CNI Clearance</span></li>
                <li><span className="text-slate-500">PGP Fingerprint Verified</span></li>
              </ul>
            </div>

            {/* Col 5: Ecosystem */}
            <div className="space-y-3 font-mono">
              <div className="text-[11px] font-bold uppercase tracking-widest text-white">Ecosystem Portals</div>
              <ul className="space-y-2 text-xs text-slate-400">
                <li><a href="https://cyberkarma.me" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">🐾 CyberKarma (Free Rice)</a></li>
                <li><a href="https://jumpstreet.tech" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition-colors">⚡ Jumpstreet Platform</a></li>
                <li><a href="https://github.com/ajainx1" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">💻 GitHub Codebase</a></li>
                <li><a href="https://www.linkedin.com/in/ajainx1/" target="_blank" rel="noopener noreferrer" className="hover:text-sky-400 transition-colors">👔 LinkedIn Executive</a></li>
              </ul>
            </div>

          </div>

          {/* Bottom Sub-Bar */}
          <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-slate-500">
            <div>
              &copy; {new Date().getFullYear()} Aditya Jain &bull; All Rights Reserved.
            </div>
            <div className="flex items-center gap-4 flex-wrap">
              <a href="https://www.youtube.com/@ajainx1">YouTube</a>
              <a href="https://www.instagram.com/ajainx1/">Instagram</a>
              <a href="#about">About</a>
              <a href="https://adityasec32.systems">AdityaSec</a>
              <a href="https://cyberkarma.me/privacy.html">CyberKarma privacy</a>
              <a href="#home" className="text-emerald-400 hover:underline">Back to top &uarr;</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Technical Write-Up Deep Dive Reader Modal */}
      <AnimatePresence>
        {selectedWriteUp && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedWriteUp(null);
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="w-full max-w-3xl max-h-[85vh] overflow-y-auto bg-slate-900 border border-emerald-500/30 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl font-sans text-slate-200 scrollbar-thin"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
                <div className="space-y-1">
                  <span className="px-3 py-0.5 rounded-full text-xs font-mono font-bold bg-[#FF4B32]/10 text-emerald-400 border border-emerald-500/20">
                    {selectedWriteUp.category}
                  </span>
                  <h3 className="text-2xl font-bold font-title text-white mt-2">
                    {selectedWriteUp.title}
                  </h3>
                  <div className="text-xs font-mono text-slate-400 flex items-center gap-4">
                    <span>{selectedWriteUp.date}</span>
                    <span>&bull;</span>
                    <span>{selectedWriteUp.readTime}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedWriteUp(null)}
                  className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
                  aria-label="Close Blueprint"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Tab Navigation */}
              <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-3">
                {[
                  { id: "overview", label: "Executive Overview" },
                  { id: "methodology", label: "Methodology & Steps" },
                  { id: "takeaways", label: "Defensive Mitigations" },
                  ...(selectedWriteUp.content.codeSnippet ? [{ id: "code", label: "Code / CLI Payload" }] : [])
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveWriteUpTab(tab.id as any)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                      activeWriteUpTab === tab.id
                        ? "bg-[#FF4B32] text-slate-950 shadow-md shadow-emerald-500/30"
                        : "bg-slate-950 border border-slate-800 text-slate-400 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
                {activeWriteUpTab === "overview" && (
                  <div className="space-y-3">
                    <p className="text-base text-slate-200 leading-relaxed font-sans">{selectedWriteUp.content.overview}</p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {selectedWriteUp.tags.map((t, i) => (
                        <span key={i} className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-slate-950 border border-slate-800 text-emerald-400">
                          #{t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {activeWriteUpTab === "methodology" && (
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400 mb-2">Technical Execution Phases:</h4>
                    <ul className="space-y-3 pl-2">
                      {selectedWriteUp.content.methodology.map((m, i) => (
                        <li key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-950/80 border border-slate-800/80">
                          <span className="w-5 h-5 rounded-full bg-[#FF4B32]/20 text-emerald-400 flex items-center justify-center text-xs font-mono font-bold shrink-0 mt-0.5">
                            {i + 1}
                          </span>
                          <span className="text-xs sm:text-sm text-slate-200">{m}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeWriteUpTab === "takeaways" && (
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400 mb-2">Defensive Playbook &amp; Controls:</h4>
                    <div className="space-y-2.5">
                      {selectedWriteUp.content.takeaways.map((t, i) => (
                        <div key={i} className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-950 border border-emerald-500/20 text-xs sm:text-sm font-mono text-slate-200">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                          <span>{t}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeWriteUpTab === "code" && selectedWriteUp.content.codeSnippet && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                      <span>Executable Commands &amp; Rule Syntax:</span>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(selectedWriteUp.content.codeSnippet || "");
                        }}
                        className="px-2 py-1 rounded bg-slate-800 text-emerald-400 hover:text-emerald-300 text-xs font-mono flex items-center gap-1 cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Code</span>
                      </button>
                    </div>
                    <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-emerald-300 font-mono text-xs overflow-x-auto leading-relaxed">
                      <code>{selectedWriteUp.content.codeSnippet}</code>
                    </pre>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="pt-4 border-t border-slate-800 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedWriteUp(null)}
                  className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-mono font-bold text-white transition-colors min-h-[44px] cursor-pointer"
                >
                  Close Blueprint
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Case Study Modal */}
      <AnimatePresence>
        {caseStudyModal && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
            onClick={(e) => {
              if (e.target === e.currentTarget) setCaseStudyModal(false);
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="w-full max-w-2xl bg-slate-900 border border-emerald-500/30 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl font-sans text-slate-200"
            >
              <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <span className="px-3 py-0.5 rounded-full text-xs font-mono font-bold bg-[#FF4B32]/10 text-emerald-400 border border-emerald-500/20">
                    Architecture Blueprint (Sanitized)
                  </span>
                  <h3 className="text-xl font-bold font-title text-white mt-2">
                    CDAC / CERT-In Compliance Automation Engine &amp; LAN Asset Portal
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setCaseStudyModal(false)}
                  className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
                  aria-label="Close Case Study"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
                <p>
                  <strong>Challenge:</strong> 750+ government endpoints distributed across 38 regional districts required quarterly compliance auditing against 120+ mandatory CERT-In and NIST guidelines. Manual auditing took over 14 business days.
                </p>
                <p>
                  <strong>Architecture:</strong> Designed a zero-dependency PowerShell core packaged for silent orchestration via KACE UEM. Telemetry was aggregated into a central dashboard that triggered automated remediation GPO scripts for non-compliant endpoints.
                </p>
                <p>
                  <strong>LAN Asset Management:</strong> Integrated DHCP/PXE-based automated OS deployment and secure internal file distribution to ensure uniform endpoint configurations across the state.
                </p>
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 font-mono text-xs text-emerald-300">
                  <div>✓ 60% reduction in manual engineer audit cycles across 750+ endpoints</div>
                  <div>✓ 100% visibility over unauthorized USB peripherals and dormant local admins</div>
                  <div>✓ Automated SHA-256 evidence logging directly mapped to ISO 27001 &amp; CERT-In</div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-end">
                <button
                  type="button"
                  onClick={() => setCaseStudyModal(false)}
                  className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-mono font-bold text-white transition-colors min-h-[44px] cursor-pointer"
                >
                  Close Blueprint
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Universal Dynamic Project Case Study Modal */}
      <AnimatePresence>
        {selectedProjectModal && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedProjectModal(null);
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="w-full max-w-3xl bg-slate-900 border border-emerald-500/30 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl font-sans text-slate-200 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-3 py-0.5 rounded-full text-xs font-mono font-bold bg-[#FF4B32]/10 text-emerald-400 border border-emerald-500/20">
                      Sanitized Technical Dossier
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      {selectedProjectModal.orbitTag}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold font-title text-white mt-2">
                    {selectedProjectModal.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProjectModal(null)}
                  className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer flex-shrink-0"
                  aria-label="Close Case Study"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
                <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs font-mono text-emerald-300">
                  <strong className="text-emerald-400">Reported results:</strong> {selectedProjectModal.impactHighlight}
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">Operational Context &amp; Architecture</h4>
                  <p>{selectedProjectModal.description}</p>
                </div>

                {selectedProjectModal.modalDetails && (
                  <div className="space-y-4 pt-2">
                    <div className="space-y-1.5">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">Challenge</h4>
                      <p className="text-xs text-slate-300">{selectedProjectModal.modalDetails.challenge}</p>
                    </div>

                    <div className="space-y-1.5">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">Engineered Solution</h4>
                      <p className="text-xs text-slate-300">{selectedProjectModal.modalDetails.architecture}</p>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">Key Verification Deliverables</h4>
                      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 font-mono text-xs text-emerald-300">
                        {selectedProjectModal.modalDetails.keyDeliverables.map((item, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <span className="text-emerald-400 flex-shrink-0">✓</span>
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {selectedProjectModal.tags.map((tag, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-md text-[10px] font-mono font-bold bg-slate-950 border border-slate-800 text-cyan-400">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-3 flex-wrap">
                {selectedProjectModal.link && (
                  <a
                    href={selectedProjectModal.link}
                    target={selectedProjectModal.link.startsWith("http") || selectedProjectModal.link.endsWith(".pdf") ? "_blank" : "_self"}
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 text-xs font-mono font-bold transition-all cursor-pointer"
                  >
                    {selectedProjectModal.link.endsWith(".pdf") ? <Download className="w-4 h-4" /> : <ExternalLink className="w-4 h-4" />}
                    <span>Open {selectedProjectModal.link.endsWith(".pdf") ? "Watermarked Blueprint (PDF)" : "Live Application"}</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedProjectModal(null)}
                  className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-mono font-bold text-white transition-colors min-h-[44px] cursor-pointer ml-auto"
                >
                  Close Blueprint
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
