import { 
  Github, Linkedin, Mail
} from 'lucide-react';

export const personalInfo = {
  name: "Sreya M",
  role: "Electronics and Communication Engineering Student",
  tagline: "Passionate ECE student interested in embedded systems, IoT, digital electronics, FPGA design, and innovative hardware solutions.",
  bio: "A motivated Electronics and Communication Engineering student with hands-on experience in embedded systems, FPGA prototyping, IoT, and digital circuit design. Interested in developing efficient hardware-software solutions and exploring emerging technologies.",
  objective: "To obtain a challenging position in the field of Electronics Engineering where I can apply my technical knowledge, problem-solving skills, and passion for innovation while contributing to the growth of the organization.",
  email: "sreyaamohann54@gmail.com",
  phone: "+91-9400919554",
  location: "Palakkad, Kerala",
  college: "NSS College of Engineering, Palakkad",
  degree: "B.Tech ECE (2023 - Present)",
  cgpa: "8.60",
  socials: [
    { icon: Linkedin, url: "https://linkedin.com/", name: "LinkedIn" },
    { icon: Github, url: "https://github.com/", name: "Portfolio" }, 
    { icon: Mail, url: "mailto:sreyaamohann54@gmail.com", name: "Email" },
  ],
  languages: ["English", "Malayalam", "Hindi", "Tamil"],
  strengths: [
    "Analytical problem solving",
    "Quick learner",
    "Adaptability",
    "Time management",
    "Detail oriented",
    "Communication skills"
  ]
};

export const education = [
  {
    id: 1,
    degree: "B.Tech Electronics and Communication Engineering",
    institution: "NSS College of Engineering, Palakkad",
    period: "2023 - Present",
    score: "CGPA: 8.60",
    description: ""
  },
  {
    id: 2,
    degree: "Higher Secondary",
    institution: "Kerala Board",
    period: "2022",
    score: "Percentage: 96%",
    description: ""
  },
  {
    id: 3,
    degree: "Secondary",
    institution: "Kerala Board",
    period: "2020",
    score: "Percentage: 99%",
    description: ""
  }
];

export const skills = [
  { 
    category: "Programming", 
    items: ["C", "Python", "8051 Assembly", "Verilog"] 
  },
  { 
    category: "Hardware", 
    items: ["Analog Circuits", "Breadboard Prototyping", "Digital Electronics"] 
  },
  { 
    category: "Tools", 
    items: ["Xilinx Vivado", "Arduino IDE", "Proteus", "LT Spice", "KiCad", "Google Colab", "Linux", "Windows", "LaTeX"] 
  },
  { 
    category: "Libraries", 
    items: ["NumPy", "SciPy", "Matplotlib"] 
  }
];

export const projects = [
  {
    id: 1,
    title: "Automatic Power Factor Correction System",
    date: "Jan 2026",
    description: "Arduino-based automatic power factor correction system that monitors power factor and automatically switches capacitor banks using relay modules based on load conditions. Includes voltage/current sensing for real-time monitoring and improves energy efficiency.",
    image: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?auto=format&fit=crop&q=80&w=1000",
    tags: ["Embedded", "Hardware"],
    tech: ["Arduino", "Current Sensor", "Voltage Sensor", "Relay Module", "Capacitor Bank"],
    githubUrl: "#",
    liveUrl: "#"
  },
  {
    id: 2,
    title: "Bi-directional Digital Visitor Counter and Light Controller",
    date: "July 2025",
    description: "Energy-efficient automation system using IR sensors and digital circuits to count room occupancy and automatically control lighting based on people presence.",
    image: "https://images.unsplash.com/photo-1558346490-a72e53ae872b?auto=format&fit=crop&q=80&w=1000",
    tags: ["Digital Design", "Hardware"],
    tech: ["IR Sensor", "LM358 Op-Amp", "CD4029 Counter", "Relay Interfacing", "Circuit Design"],
    githubUrl: "#",
    liveUrl: "#"
  },
  {
    id: 3,
    title: "Automatic Car Wiper Using 8051 Microcontroller",
    date: "Jan 2025",
    description: "Rain detection based automatic wiper system using 8051 microcontroller with sensor interfacing and motor control.",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1000",
    tags: ["Embedded"],
    tech: ["8051", "Embedded C", "Rain Sensor", "Motor Driver"],
    githubUrl: "#",
    liveUrl: "#"
  },
  {
    id: 4,
    title: "Electronic Voting Machine Using Logic Gates",
    date: "July 2024",
    description: "Digital voting machine implemented using combinational logic circuits without microcontrollers for secure vote counting.",
    image: "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&q=80&w=1000",
    tags: ["Digital Design"],
    tech: ["Logic Gates", "Digital Electronics", "Combinational Circuits"],
    githubUrl: "#",
    liveUrl: "#"
  }
];

export const internships = [
  {
    id: 1,
    role: "Digital System Prototyping using FPGA",
    company: "Internship / Workshop",
    period: "June 2025",
    points: [
      "FPGA prototyping using Basys3 and Arty A7 boards",
      "Xilinx Vivado simulation and synthesis",
      "Debugging using ILA and VIO tools"
    ],
    projectsCompleted: [
      "Image loading on FPGA",
      "FIFO implementation",
      "Matrix multiplication hardware",
      "FIR filter design",
      "UART communication protocol"
    ]
  }
];

export const certifications = [
  {
    id: 1,
    title: "NPTEL: Introduction to Internet of Things",
    issuer: "NPTEL"
  },
  {
    id: 2,
    title: "Bosch Training Program: Automotive Basics & Vehicle Diagnostics",
    issuer: "Bosch"
  },
  {
    id: 3,
    title: "Autonex Automotive Conclave",
    issuer: "ISRO Talk Session"
  },
  {
    id: 4,
    title: "IoT Workshop",
    issuer: "IIT Palakkad"
  }
];
