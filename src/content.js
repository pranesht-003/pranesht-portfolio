export const links = {
  email: 'mailto:pranesht.2003@gmail.com',
  whatsapp: 'https://wa.me/919789266281',
  github: 'https://github.com/teachpranesh2003',
  linkedin: 'https://www.linkedin.com/in/pranesh-t-05aa51211/',
  resume: 'Assets/pdf/PraneshT_Resume.pdf',
};

export const projects = [
  { name: 'BackOffice', domain: 'Retail operations', metric: '20+', unit: 'REST APIs', stack: 'Java  /  Spring Boot  /  Spring Security',
    intro: 'BackOffice manages retail operations across 100+ stores in Japan.',
    modules: [
      ['Price reservation', 'My price reservation API lets stores schedule when a new price takes effect.'],
      ['Spring Security & JWT', 'The Spring Security module authenticates 500+ users and validates JWTs on protected endpoints.'],
      ['AI-assisted, spec-driven development', 'For each change, I define the API contract, review Claude’s proposed implementation and test the result against the acceptance criteria.'],
      ['Retail operations', 'The API surface covers transactions, payments, orders, totalizers, summaries, pricing and node configuration.'],
    ] },
  { name: 'CloudPOS Alpen', domain: 'Store cash flow & data exchange', metric: '1M+', unit: 'EDI records', stack: 'Spring Boot  /  Amazon S3  /  CSV & TXT',
    intro: 'Alpen supports two store workflows: external data interchange (EDI) and till cash management.',
    modules: [
      ['External Data Interchange', 'EDI jobs transfer more than one million records between store databases and Amazon S3 using CSV and TXT files.'],
      ['Till loans & settlement', 'Till-loan and settlement APIs track cash entering and leaving each till.'],
      ['Regression automation', 'Automating 300+ EDI regression cases cut a full run from 48 hours to 2 hours.'],
    ] },
];

export const roles = [
  ['2023', 'Aug 2023 – Jul 2024', 'Software Intern', 'Verified till-loan and settlement flows, then automated regression coverage for EDI file transfers.'],
  ['2024', 'Aug 2024 – Mar 2026', 'Associate Software Engineer', 'Developed seven Spring Boot microservices for retail transactions and POS devices. Integrated RabbitMQ messaging and built bulk data transfers to Amazon S3.'],
  ['2026', 'Apr 2026 – present', 'Software Engineer', 'Translate retail requirements into API designs, then deliver catalog, pricing, order and payment endpoints. Use Claude to draft changes against approved specifications, verify them with JUnit and review SonarQube findings before release.'],
];

export const stack = ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'REST APIs', 'RabbitMQ', 'MySQL', 'MongoDB', 'Amazon S3', 'Docker', 'JUnit', 'GitLab CI'];
export const notes = [
  ['Spring AI & LLM integration', 'I use Spring AI to connect Java services to large language models. The service builds the prompt, calls the model and handles its response.'],
  ['Spec-driven development with Claude', 'On BackOffice, I define expected inputs, responses and failure cases, review the code and tests that Claude proposes, then verify them against the API specification.'],
  ['Load balancing & latency', 'Stateless API instances can share traffic behind a load balancer. Before adding capacity, I check p95 latency and database connection wait time to locate the bottleneck.'],
  ['Distributed systems', 'RabbitMQ decouples producers from consumers. I design consumers around redelivery, especially when a database write succeeds before the message is acknowledged.'],
  ['SOLID in practice', 'An EDI parser reads the file, a validator checks each record, and a repository persists it. Depending on a storage interface lets me test the import without connecting to S3.'],
];
export const awards = [
  ['POS Team Award', 'October 2024', 'POS-Award.jpeg', 'Certificate presented to Pranesh by the POS team'],
  ['Award presentation', 'Toshiba Software India', 'pos-award-01.jpeg', 'Pranesh receiving his framed award at Toshiba'],
  ['Toshiba MD Award 24B', 'April 2025', 'Performance-Award .jpeg', 'Plaque awarded to Pranesh T of the TSIP ELERA POS & Device Broker Team'],
  ['Across & Beyond Award', 'April 2026', 'HR-Intern-Award.jpeg', 'Across & Beyond Award plaque for the Global Resource Hiring Team'],
];
