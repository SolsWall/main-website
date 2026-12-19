/**
 * Only real, publishable projects. Add outcomes only once they are verified.
 */
export type Project = {
  slug: string;
  name: string;
  category: string;
  relationship: string;
  summary: string;
  url: string;
  urlLabel: string;
  image?: { src: string; width: number; height: number; alt: string; caption: string };
  /** Present only when there is enough verified detail for a case study page. */
  caseStudy?: {
    overview: string;
    challenge: string;
    approach: { title: string; text: string }[];
    solution: string;
    platforms: string[];
    modules: { title: string; points: string[] }[];
    unpublished: string;
  };
};

export const projects: Project[] = [
  {
    slug: "orgvia",
    name: "Orgvia",
    category: "HR management system",
    relationship: "Solswall product",
    summary: "One connected system for employee records, attendance and payroll.",
    url: "https://orgvia.rishabh.codes",
    urlLabel: "orgvia.rishabh.codes",
    image: {
      src: "/images/work/orgvia-dashboard.png",
      width: 1672,
      height: 941,
      alt: "Orgvia dashboard with employee, attendance, leave and payroll summary cards, a weekly attendance chart, recent activity and an employee table",
      caption: "Orgvia dashboard. Shown with demonstration data.",
    },
    caseStudy: {
      overview:
        "Orgvia is a human resource management system designed, engineered and maintained by Solswall. It brings employee records, attendance and payroll into a single product, used on the web by HR teams and managers and on mobile by employees.",
      challenge:
        "In many organisations, people data lives in spreadsheets, attendance is tracked in a separate tool and payroll is prepared by hand from both. Every handoff between them is a chance for errors that directly affect people's pay.",
      approach: [
        {
          title: "One source of truth",
          text: "Employee records, attendance and payroll share one back end, so information is entered once and used everywhere.",
        },
        {
          title: "Attendance that feeds payroll",
          text: "Payroll runs draw directly on attendance and leave records instead of re-keyed figures.",
        },
        {
          title: "Access by role",
          text: "HR, managers and employees each see and do only what their role allows.",
        },
      ],
      solution:
        "A web application for HR and managers and a mobile application for employees, both running on a shared back end with role-based access.",
      platforms: ["Web application for HR and managers", "Mobile application for employees", "Shared back end with role-based access"],
      modules: [
        {
          title: "Employee management",
          points: ["Searchable employee directory", "Organisation chart", "Employee profiles and documents"],
        },
        {
          title: "Attendance",
          points: ["Mobile clock-in and clock-out", "GPS geofencing", "Server-side timestamps", "Review and correction trail"],
        },
        {
          title: "Payroll",
          points: ["Payroll runs from attendance and leave", "Statutory deductions", "Payslips"],
        },
      ],
      unpublished:
        "We don't publish customer numbers, usage figures or results for Orgvia because none have been independently verified.",
    },
  },
  {
    slug: "hunnar-tech",
    name: "Hunnar.tech",
    category: "Mobile application",
    relationship: "Client project",
    summary: "A mobile application developed for a client.",
    url: "https://hunnar.tech",
    urlLabel: "hunnar.tech",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const caseStudies = projects.filter((p) => p.caseStudy);
