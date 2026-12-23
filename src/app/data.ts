// All editable profile facts, links, project evidence, and credentials live here.
export const me = {
  name: 'Ravi Kumar Verma',
  role: 'Java Full Stack Developer',
  job: 'Senior Systems Engineer at Infosys',
  location: 'From Varanasi, based in Pune, India.',
  intro:
    'I build scalable backend services and modern web applications using Java, Spring Boot and Angular.',
  email: 'ravi.verma10299@gmail.com',
  github: 'https://github.com/ravi10299',
  linkedin: 'https://www.linkedin.com/in/ravi-verma10299',
  leetcode: 'https://leetcode.com/u/Raviverma10299/',
  resume: 'ravi_verma_resume_2026 (2).pdf',
  // Use a trusted server URL or a relative endpoint. Never put secrets here.
  contactEndpoint: '',
  story: [
    'I grew up in Varanasi, where I studied mathematics and physics before moving into computer science. I started building software professionally at Hindsol and later moved to Pune to join Infosys.',
    'I like solving problems where the details matter. When a shop sells its last bulb, the bill, the stock count and the next cashier’s screen all need to agree.',
    'That’s what keeps me working across the stack. I build REST APIs in Java and Spring Boot, work with MySQL and Oracle, and design interfaces in Angular and React. I keep the rules in small, testable services so they’re easier to change as the application grows.',
  ],
  streak: 400,
  hindsolLogo: '',
};
export const navigation = [
  'Home',
  'About',
  'Experience',
  'Skills',
  'Projects',
  'Achievements',
  'Contact',
];
export const socials = [
  { name: 'GitHub', url: me.github, icon: 'github' },
  { name: 'LinkedIn', url: me.linkedin, icon: 'linkedin' },
  { name: 'LeetCode', url: me.leetcode, icon: 'leetcode' },
  { name: 'Email', url: 'mailto:' + me.email, icon: 'mail' },
];
export const jobs = [
  {
    company: 'Infosys Limited',
    title: 'Senior Systems Engineer',
    dates: 'August 2026 – Present',
    place: 'Pune, Maharashtra',
    logo: 'assets/tech/infosys.svg',
    body: 'My focus is Java application development, REST API design and the Angular interfaces that consume those services.',
    stack: 'Java, Spring Boot, Angular',
  },
  {
    company: 'Hindsol Software Pvt. Ltd.',
    title: 'Software Development Engineer II',
    dates: 'December 2025 – July 2026',
    place: 'Varanasi, Uttar Pradesh',
    logo: me.hindsolLogo,
    body: 'I worked across Spring Boot services and Angular and React features. My work included JWT authentication and authorization, maintaining database integrations, debugging and reviewing changes on GitHub.',
    stack: 'Spring Security, JPA, Hibernate, MySQL, Oracle',
  },
  {
    company: 'Hindsol Software Pvt. Ltd.',
    title: 'Software Development Engineer I',
    dates: 'November 2023 – December 2025',
    place: 'Varanasi, Uttar Pradesh',
    logo: me.hindsolLogo,
    body: 'I built and maintained web application features, implemented REST endpoints and tested request and response behavior in Postman. I worked with the team in Git to trace issues across the frontend and backend.',
    stack: 'Java, Spring MVC, Spring Boot, React, Angular, Git',
  },
];
export const education = [
  {
    degree: 'Bachelor of Technology',
    major: 'Computer Science and Engineering',
    school: 'Kashi Institute of Technology, Varanasi · AKTU',
    years: '2020 – 2023',
  },
  {
    degree: 'Bachelor of Science',
    major: 'Mathematics and Physics',
    school: 'Jagatpur PG College, Varanasi',
    years: '2017 – 2020',
  },
];
export const certifications: { title: string; issuer: string; url: string }[] = [];
export const skills = [
  {
    name: 'Backend development',
    icon: 'server',
    items: [
      'Java 8, 17 & 21|java',
      'Spring Boot|spring',
      'Spring MVC|spring',
      'Spring Data JPA|spring',
      'Hibernate|hibernate',
      'JDBC|java',
      'REST APIs',
    ],
  },
  {
    name: 'Frontend development',
    icon: 'window',
    items: [
      'Angular 21|angular',
      'React.js|react',
      'TypeScript|typescript',
      'JavaScript|javascript',
      'HTML5|html5',
      'CSS3|css3',
      'Bootstrap|bootstrap',
      'Tailwind CSS|tailwindcss',
    ],
  },
  {
    name: 'Databases',
    icon: 'database',
    items: ['MySQL|mysql', 'Oracle|oracle', 'SQL', 'Flyway|flyway'],
  },
  {
    name: 'Security',
    icon: 'shield',
    items: ['Spring Security|springsecurity', 'JWT|jsonwebtokens', 'BCrypt'],
  },
  {
    name: 'Architecture',
    icon: 'layers',
    items: ['Microservices fundamentals', 'MVC architecture', 'Design patterns', 'SOLID principles'],
  },
  {
    name: 'Tools & technologies',
    icon: 'tools',
    items: [
      'Git|git',
      'GitHub|github',
      'Maven|maven',
      'Postman|postman',
      'IntelliJ IDEA|intellij',
      'VS Code|vscode',
      'JUnit|junit',
      'Azure fundamentals|azure',
    ],
  },
].map((cat) => ({
  ...cat,
  items: cat.items.map((s) => {
    const [title, icon] = s.split('|');
    return { title, icon };
  }),
}));
export type Project = {
  id: string;
  name: string;
  category: string;
  brief: string;
  stack: string[];
  features: string[];
  challenge: string;
  solution: string;
  repo: string;
  live: string;
  tint: string;
  images: { src: string; label: string; mobile?: string }[];
};
export const projects: Project[] = [
  {
    id: 'electromart',
    name: 'ElectroMart',
    category: 'Electrical shop management system',
    tint: '#c2d4e3',
    brief:
      'A workspace for electrical retailers to manage purchases, stock levels and sales at the billing counter.',
    stack: ['Java 21', 'Spring Boot', 'Angular', 'MySQL', 'JPA', 'Flyway'],
    features: [
      'Purchase and inventory records',
      'Role-based access for shop staff',
      'Billing and low-stock notifications',
    ],
    challenge:
      'A stock correction and a sale can both reduce the quantity on a shelf. Staff need to know which change took place and who could make it.',
    solution:
      'The inventory service records signed changes for stock movements. Angular uses the employee’s role to present the right workflows, while JPA handles persistence and Flyway tracks schema changes.',
    live: 'https://electromart-vxon.onrender.com/login',
    repo: me.github + '/ElectroMart',
    images: [
      {
        src: 'electromart-phase27.png',
        mobile: 'electromart-phase27-mobile.png',
        label: 'Business dashboard',
      },
      {
        src: 'electromart-phase28.png',
        mobile: 'electromart-phase28-mobile.png',
        label: 'Inventory notifications',
      },
    ],
  },
  {
    id: 'buynest',
    name: 'BuyNest',
    category: 'Full stack e-commerce application',
    tint: '#e5c5ac',
    brief:
      'A shopping experience with a guest cart and a separate workspace where sellers maintain their catalog.',
    stack: ['Angular 21', 'TypeScript', 'RxJS', 'JSON Server'],
    features: [
      'Product search and suggestions',
      'Guest and signed-in carts',
      'Seller listing management',
    ],
    challenge:
      'The cart total and header count need to stay consistent as shoppers move between pages and sign in.',
    solution:
      'I used an RxJS service for shared cart updates, stored guest selections locally and connected signed-in activity to a JSON Server API. Angular route guards separate seller and shopper flows.',
    live: 'https://buy-nest-orcin.vercel.app/home',
    repo: me.github + '/BuyNest',
    images: [{ src: 'buynest.webp', label: 'Seller registration' }],
  },
  {
    id: 'reviewer',
    name: 'AI Resume Reviewer',
    category: 'AI-powered resume analysis',
    tint: '#d6cee7',
    brief:
      'A PDF review workflow that extracts resume text and returns feedback to a candidate in the browser.',
    stack: ['Spring Boot', 'Spring AI', 'PDFBox', 'Angular'],
    features: ['Resume upload', 'PDF text extraction', 'AI-assisted feedback'],
    challenge: 'A PDF is a binary document. The model needs readable text and a clear review task.',
    solution:
      'Angular submits the file. Spring Boot uses PDFBox to extract the text, then passes it to a review prompt through Spring AI’s ChatClient. The browser displays the returned feedback.',
    live: '',
    repo: '',
    images: [],
  },
  {
    id: 'chat',
    name: 'Real-Time Chat',
    category: 'Real-time messaging application',
    tint: '#bdd8d2',
    brief: 'A group conversation that updates across connected browsers without refreshing the page.',
    stack: ['Java', 'Spring Boot', 'WebSocket', 'STOMP', 'SockJS', 'Bootstrap'],
    features: ['Multi-user messaging', 'Live updates', 'Automatic scrolling'],
    challenge:
      'Every connected browser needs a new message as soon as it is sent, without repeatedly polling a REST endpoint.',
    solution:
      'A Spring Boot server publishes messages to a STOMP topic. Clients subscribe over WebSocket using SockJS and append each message to the conversation as it arrives.',
    live: '',
    repo: me.github + '/Real-Time-Chat-Application',
    images: [{ src: 'chat.png', label: 'Two connected chat clients' }],
  },
  {
    id: 'link2pdf',
    name: 'Link2PDF',
    category: 'Web page to PDF conversion',
    tint: '#e9d8b5',
    brief: 'A utility for turning a web page into a downloadable PDF from a single URL.',
    stack: ['Spring Boot', 'Angular', 'Playwright'],
    features: ['URL entry', 'Browser-based rendering', 'Downloadable PDF output'],
    challenge:
      'Saving the page source misses content created by JavaScript and can discard the visual layout.',
    solution:
      'The Angular client sends a URL to the PDF generation endpoint. The Spring Boot service renders the page in Playwright and returns the PDF bytes. Angular handles the response as a downloadable blob.',
    live: '',
    repo: '',
    images: [],
  },
  {
    id: 'banking',
    name: 'Banking Application',
    category: 'Account management and transactions',
    tint: '#b6cbd7',
    brief: 'An account management project with deposits, withdrawals and balance updates.',
    stack: ['Java', 'Spring Boot', 'REST APIs', 'MySQL'],
    features: ['Account management', 'Deposit and withdrawal requests', 'Balance lookup'],
    challenge:
      'Account details and balance changes need different operations. The interface has to show the result of each transaction clearly.',
    solution:
      'Spring Boot exposes account operations through REST endpoints backed by MySQL. The client sends a transaction for a selected account and displays the resulting balance.',
    live: '',
    repo: '',
    images: [],
  },
];
