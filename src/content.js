export const links = {
  email: 'mailto:pranesht.2003@gmail.com',
  whatsapp: 'https://wa.me/919789266281',
  github: 'https://github.com/teachpranesh2003',
  linkedin: 'https://www.linkedin.com/in/pranesh-t-05aa51211/',
  resume: 'Assets/pdf/PraneshT_Resume.pdf',
};

export const projects = [
  {
    "name": "Retail BackOffice",
    "domain": "Order to receipt",
    "metric": "20+",
    "unit": "REST APIs",
    "stack": "Java  /  Spring Boot  /  Spring Security",
    "intro": "For a retail platform serving 100+ stores in Japan, I developed the Spring Boot APIs behind a complete POS transaction, from the first item on an order to the printed receipt.",
    "modules": [
      [
        "Orders and payments",
        "The transaction APIs add items to new or existing orders, apply item-level or order-level discounts, accept multiple payments and complete the sale."
      ],
      [
        "Tax calculation",
        "Adding an item or applying a discount triggers the applicable tax logic. The implementation covers 15 tax calculations with different percentage rates."
      ],
      [
        "Completion and receipts",
        "The completion API writes audit logs. Business rules determine which summaries are published to FTL tables. Receipt formatting produces printer-ready output, and separate APIs connect, disconnect and print."
      ],
      [
        "Price reservation",
        "Stores can schedule when a new price takes effect through the price reservation API."
      ],
      [
        "Spring Security and JWT",
        "A dedicated Spring Security module validates JWTs for 500+ users across protected endpoints."
      ],
      [
        "Other retail modules",
        "The wider API surface includes totalizers, summaries, pricing and node configuration. BackOffice changes follow an approved API contract, with Claude-assisted implementation and tests."
      ]
    ]
  },
  {
    "name": "CloudPOS Alpen",
    "domain": "Till operations and data exchange",
    "metric": "1M+",
    "unit": "EDI records",
    "stack": "Spring Boot  /  Amazon S3  /  CSV & TXT",
    "intro": "I developed the APIs that manage a store till throughout the Japanese business day. My Alpen work also included EDI file transfers and a separate regression suite for testers.",
    "modules": [
      [
        "Business-day automation",
        "The till APIs support automatic opening and closing for each business day in Japan Standard Time. Automation invokes the deployed endpoints."
      ],
      [
        "Cash movement",
        "Till-loan and settlement APIs support daily cash operations. Order-based updates add or subtract cash according to whether the order is a sale, return or void."
      ],
      [
        "External Data Interchange",
        "EDI import and export jobs move more than one million records between store databases and Amazon S3 in CSV and TXT files."
      ],
      [
        "EDI regression testing",
        "Developed a full EDI regression suite that automated 300+ test cases and cut regression time from 48 hours to 2 hours."
      ]
    ]
  }
];

export const roles = [
  ['2023', 'Aug 2023 – Jul 2024', 'Software Intern', 'Verified till-loan and settlement flows. Created a file-based EDI regression suite for testers.'],
  ['2024', 'Aug 2024 – Mar 2026', 'Associate Software Engineer', 'Developed seven Spring Boot microservices for retail transactions and POS devices. Integrated RabbitMQ messaging and built bulk data transfers to Amazon S3.'],
  ['2026', 'Apr 2026 – present', 'Software Engineer', 'Develop the BackOffice checkout flow, including discount and tax logic, multiple payments, completion audits and receipt printing. Use Claude to draft changes against approved specifications, verify them with JUnit and review SonarQube findings before release.'],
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
