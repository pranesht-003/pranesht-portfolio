(() => {
const links = {
  email: 'mailto:pranesht.2003@gmail.com',
  whatsapp: 'https://wa.me/919789266281',
  github: 'https://github.com/teachpranesh2003',
  linkedin: 'https://www.linkedin.com/in/pranesh-t-05aa51211/',
  resume: 'Assets/pdf/PraneshT_Resume.pdf',
};

const projects = [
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

const roles = [
  ['2023', 'Aug 2023 – Jul 2024', 'Software Intern', 'Verified till-loan and settlement flows. Created a file-based EDI regression suite for testers.'],
  ['2024', 'Aug 2024 – Mar 2026', 'Associate Software Engineer', 'Developed seven Spring Boot microservices for retail transactions and POS devices. Integrated RabbitMQ messaging and built bulk data transfers to Amazon S3.'],
  ['2026', 'Apr 2026 – present', 'Software Engineer', 'Develop the BackOffice checkout flow, including discount and tax logic, multiple payments, completion audits and receipt printing. Use Claude to draft changes against approved specifications, verify them with JUnit and review SonarQube findings before release.'],
];

const stack = ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'REST APIs', 'RabbitMQ', 'MySQL', 'MongoDB', 'Amazon S3', 'Docker', 'JUnit', 'GitLab CI'];
const notes = [
  ['Spring AI & LLM integration', 'I use Spring AI to connect Java services to large language models. The service builds the prompt, calls the model and handles its response.'],
  ['Spec-driven development with Claude', 'On BackOffice, I define expected inputs, responses and failure cases, review the code and tests that Claude proposes, then verify them against the API specification.'],
  ['Load balancing & latency', 'Stateless API instances can share traffic behind a load balancer. Before adding capacity, I check p95 latency and database connection wait time to locate the bottleneck.'],
  ['Distributed systems', 'RabbitMQ decouples producers from consumers. I design consumers around redelivery, especially when a database write succeeds before the message is acknowledged.'],
  ['SOLID in practice', 'An EDI parser reads the file, a validator checks each record, and a repository persists it. Depending on a storage interface lets me test the import without connecting to S3.'],
];
const awards = [
  ['POS Team Award', 'October 2024', 'POS-Award.jpeg', 'Certificate presented to Pranesh by the POS team'],
  ['Award presentation', 'Toshiba Software India', 'pos-award-01.jpeg', 'Pranesh receiving his framed award at Toshiba'],
  ['Toshiba MD Award 24B', 'April 2025', 'Performance-Award .jpeg', 'Plaque awarded to Pranesh T of the TSIP ELERA POS & Device Broker Team'],
  ['Across & Beyond Award', 'April 2026', 'HR-Intern-Award.jpeg', 'Across & Beyond Award plaque for the Global Resource Hiring Team'],
];


const launcher = document.querySelector('#ask-launcher');
const panel = document.querySelector('#ask-panel');
const log = panel.querySelector('[role="log"]');
const input = panel.querySelector('input');
const projectNames = projects.map(project => project.name).join(' and ');
let lastProject;

function experienceSummary(today = new Date()) {
  const months = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
  const current = today.getFullYear() * 12 + today.getMonth();
  function monthIndex(label) {
    const [month, year] = label.trim().split(/\s+/);
    return Number(year) * 12 + months.indexOf(month);
  }
  const worked = new Set();
  for (const [, dates] of roles) {
    const [start, end] = dates.split(/\s+[-\u2013\u2014]\s+/);
    const until = end.toLowerCase() === 'present' ? current : Math.min(current, monthIndex(end) + 1);
    for (let month = monthIndex(start); month < until; month++) worked.add(month);
  }
  const years = Math.floor(worked.size / 12);
  const remainder = worked.size % 12;
  return [years && years + (years === 1 ? ' year' : ' years'), remainder && remainder + (remainder === 1 ? ' month' : ' months')].filter(Boolean).join(' and ') || 'less than a month';
}
const noticePeriod = '60 days';

const employer = 'Toshiba Software India';
const currentRole = roles.find(([, dates]) => /present/i.test(dates));
const ignoredWords = new Set('a an the is are of he his him pranesh what which did does do and or was were how who to me tell about that this work with for in on has have it any can you'.split(' '));
function terms(text) {
  return new Set((text.toLowerCase().match(/[a-z0-9]+/g) || [])
    .filter(word => word.length > 2 && !ignoredWords.has(word))
    .map(word => word.replace(/s$/, '')));
}

// Rank factual passages when a question does not match a guided topic.
function findPassage(question) {
  const passages = projects.flatMap(project => project.modules.map(([title, detail]) => ({
    heading: title, text: detail, label: 'View projects', href: '#work', project
  }))).concat(roles.map(([, dates, title, detail]) => ({
    heading: title, text: title + ' at ' + employer + ' (' + dates + '). ' + detail,
    label: 'See experience', href: '#experience'
  })));
  const query = terms(question);
  const ranked = passages.map(passage => {
    const heading = terms(passage.heading);
    const body = terms(passage.text);
    let score = 0;
    for (const word of query) score += heading.has(word) ? 3 : Number(body.has(word));
    return {passage, score};
  }).sort((a, b) => b.score - a.score);
  if (!ranked.length || ranked[0].score < 2 || ranked[0].score === ranked[1]?.score) return;
  const {passage} = ranked[0];
  if (passage.project) lastProject = passage.project;
  return {text: passage.text, href: passage.href, label: passage.label};
}

function answer(question) {
  const q = question.toLowerCase().replace(/back[ -]office/g, 'backoffice').replace(/cloud[ -]pos/g, 'cloudpos');
  const named = projects.filter((project, i) => (i === 0 ? /backoffice/ : /cloudpos|alpen/).test(q));
  const project = named.length === 1 ? named[0] : undefined;
  const topics = [
    [/\b(edi.*test\w*|test\w*.*edi|regression|testers?)\b/, 1, 3],
    [/\b(business.day|jst|japan.*time|automatic|open.*close)\b/, 1, 0],
    [/\b(tills?|cash|settlement|voids?|returns?)\b/, 1, 1],
    [/\b(edi|data interchange|file transfers?)\b/, 1, 2],
    [/\b(tax\w*|percentage rates?)\b/, 0, 1],
    [/\b(receipts?|print\w*|bills?|audit\w*|ftl|summaries)\b/, 0, 2],
    [/\b(transactions?|checkout|orders?|discounts?|items?|payments?)\b/, 0, 0],
    [/\b(price reservation|scheduled pric\w*|pricing)\b/, 0, 3],
    [/\b(jwt|security|authentication|tokens?)\b/, 0, 4],
    [/\b(claude|spec.driven|agentic|totalizers?|node configuration)\b/, 0, 5],
  ];
  const match = topics.find(([pattern, index]) => pattern.test(q) && (!project || projects[index] === project));
  const result = (text, label, href) => ({text, label, href});
  if (/\b(notice|joining time|join(?:ing)? date|when can (?:he|pranesh|you) (?:join|start)|how soon.*(?:join|start))\b/.test(q)) return result('His notice period is ' + noticePeriod + '.', 'Contact Pranesh', '#contact');
  const wantsOverview = /\b(brief|briefly|summary|summari[sz]e|overview|introduction|introduce|background|tell me about)\b/.test(q);
  const asksEmployer = /\b(employer|company|organi[sz]ation|employed by|works? for|working for|workplace)\b/.test(q) ||
    /\bwhere\b.*\b(work|works|working|employed)\b/.test(q);
  const asksCurrentPosition = /\b(current|latest|recent|present)\b.*\b(role|position|title|job)\b/.test(q);
  if (currentRole && (asksEmployer || asksCurrentPosition) && !project && !match && !wantsOverview &&
      !/\b(salary|pay|location|address|previous|before|former|why|next|future|want|leave|switch|looking|target)\b/.test(q)) {
    const since = currentRole[1].split(/\s+[-\u2013\u2014]\s+/)[0];
    return result('Pranesh currently works at ' + employer + ' as a ' + currentRole[2] + '. He has held this role since ' + since + '.', 'See experience', '#experience');
  }
  if (wantsOverview && !project && !match && /\b(pranesh|his work|his experience|candidate|him)\b/.test(q)) {
    return result('Pranesh T is a Java backend engineer with ' + experienceSummary() + ' at Toshiba Software India, including his internship. On Retail BackOffice, he developed Spring Boot APIs for the full checkout flow, from adding items and calculating tax to taking payments and printing receipts. On CloudPOS Alpen, he developed till cash-management APIs and automated 300+ EDI regression cases, cutting the run from 48 hours to 2 hours.', 'See experience', '#experience');
  }
  if (/\b(experience|career|roles?|intern|history|years|tenure)\b/.test(q) && !project && (!match || /\b(total|overall|how (?:many|long|much))\b/.test(q))) return result('Pranesh has ' + experienceSummary() + ' of overall experience at Toshiba Software India, including his internship. ' + roles.map(r => r[2] + ' (' + r[1] + ')').join('; ') + '.', 'See experience', '#experience');
  if (project) lastProject = project;
  if (/^(hi|hey|hello)[!. ]*$/.test(q)) return result("Hi! Want to explore Pranesh's work? I can walk you through a project or his experience at Toshiba.", 'About Pranesh', '#about');
  if (lastProject && /^(tell me more|go on|what did he do|what was his role|what did he own)[?.! ]*$/.test(q)) {
    const detail = lastProject === projects[0] ? 'Pranesh developed checkout from order creation to receipt printing, plus scheduled pricing and JWT authentication. Would you like to explore taxes or order completion?' : 'Pranesh developed till and cash-management APIs. He also created file-based EDI regression tests for testers. Which workflow interests you?';
    return result(detail, 'View projects', '#work');
  }
  if (match) {
    const [, index, module] = match;
    lastProject = projects[index];
    const detail = lastProject.modules[module][1].replace('My price reservation API', 'The price reservation API').replace('For each change, I define', 'For each change, Pranesh defines').replace(', review the implementation', ', reviews the implementation').replace(' and test the result', ' and tests the result');
    return result(lastProject.name + ' — ' + detail, 'View projects', '#work');
  }
  if (named.length > 1) return result('BackOffice covers checkout from order creation to receipt printing. CloudPOS Alpen handles EDI file transfers, till loans and settlement.', 'View projects', '#work');
  if (/\b(stack|technolog\w*|tools?|skills?|java|spring|docker|aws|databases?|rabbitmq|mysql|mongodb)\b/.test(q)) {
    const focus = project || (/^(tech stack|what stack|which stack|stack)[?.! ]*$/.test(q) ? lastProject : undefined) || (/\b(it|its|that project)\b/.test(q) ? lastProject : undefined);
    return focus ? result(focus.name + ' uses ' + focus.stack.split('  /  ').join(', ') + '.', 'View projects', '#work')
      : result('The backend stack includes ' + stack.join(', ') + '. Pranesh also uses Spring AI for LLM integration and Claude for specification-driven development.', 'Explore skills', '#skills');
  }
  if (project) {
    lastProject = project;
    return result(project.intro.replace('I developed', 'Pranesh developed').replace('My Alpen work', 'His Alpen work') + ' ' + project.metric + ' ' + project.unit + '. Topics include ' + project.modules.map(m => m[0].toLowerCase()).join(', ') + '.', 'View projects', '#work');
  }
  if (/\b(projects?|work samples|both)\b/.test(q)) return result('The two featured projects are ' + projectNames + '. BackOffice handles checkout from order creation to receipt printing. CloudPOS Alpen handles bulk data exchange and store cash management.', 'View projects', '#work');
  if (/\b(awards?|recognition|achievements?)\b/.test(q)) return result(awards.filter(a => /award/i.test(a[0]) && a[0] !== 'Award presentation').map(a => a[0] + ' (' + a[1] + ')').join(' · '), 'See awards', '#awards');
  if (/\b(resume|résumé|cv)\b/.test(q)) return result('The résumé covers Pranesh’s roles, backend projects and technical skills.', 'Open résumé', links.resume);
  if (/\b(contact|email|whatsapp|hire|reach|connect)\b/.test(q)) return result('You can reach Pranesh by email or WhatsApp from the contact section.', 'Contact Pranesh', '#contact');

  if (/\b(portfolio|website|site|animation)\b/.test(q)) return result('This portfolio presents Pranesh’s Java backend work. The opening animation shows his technology stack. Browse the two retail projects, skills, career history and awards below.', 'Explore the work', '#work');
  if (/^(?:who (?:is pranesh|are you)|tell (?:me|us) about (?:pranesh|yourself|him)|about (?:pranesh|you)|introduce (?:pranesh|yourself)|bio|introduction|pranesh)[?!. ]*$/.test(q)) return result('Pranesh T is a Java backend engineer at Toshiba Software India. He developed end-to-end checkout APIs, daily till operations and JWT authentication for 500+ users.', 'About Pranesh', '#about');
  const passage = findPassage(q);
  if (passage) return passage;
  return result('I don’t have that detail in the portfolio. Try “What is CloudPOS Alpen?” or ask about Pranesh’s experience, skills or awards.', 'Contact Pranesh', '#contact');
}

function setOpen(open) {
  panel.hidden = !open;
  launcher.setAttribute('aria-expanded', String(open));
  if (open) {
    input.focus();
    void startAI();
  } else launcher.focus();
}
launcher.addEventListener('click', () => setOpen(panel.hidden));
panel.querySelector('[data-close]').addEventListener('click', () => setOpen(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !panel.hidden) setOpen(false);
});
function message(text, author) {
  const line = document.createElement('p');
  line.className = 'ask-' + author;
  line.setAttribute('aria-label', author === 'visitor' ? 'Your question' : 'Guide response');
  line.textContent = text;
  log.append(line);
  return line;
}
const model = globalThis.LanguageModel;
const language = {expectedInputs: [{type: 'text', languages: ['en']}], expectedOutputs: [{type: 'text', languages: ['en']}]};
let session;
let generating = false;
let checkedModel = false;

async function startAI() {
  if (checkedModel || !model || !globalThis.isSecureContext) return;
  checkedModel = true;
  try {
    if (await model.availability(language) !== 'available') return;
    session = await model.create({...language, initialPrompts: [{role: 'system', content:
      'You are the personal portfolio assistant for Pranesh T, a Java backend engineer at Toshiba Software India. Answer in English using only the public portfolio facts below. Speak warmly in third person. Answer the specific question in two or three sentences. Resolve follow-ups using the conversation. For a recruiter introduction, combine the current role, overall tenure including internship, and concrete contributions from BackOffice and Alpen. If a detail is missing, say so. First-person project notes describe Pranesh. ' +
      JSON.stringify({employer, currentRole, projects, roles, overallExperienceIncludingInternship: experienceSummary(), noticePeriod, stack, awards: awards.map(a => a.slice(0, 2)), contact: 'Email and WhatsApp are in Contact.'})
    }, ...recentTurns]});
  } catch {
    // Portfolio answers stay available when a local session cannot start.
  }
}

const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
const promptButtons = [...panel.querySelectorAll('[data-question]')];
const recentTurns = [];

function suggestions(labels) {
  promptButtons.forEach((button, index) => { button.textContent = labels[index]; });
}

async function ask(question) {
  const text = question.trim();
  if (!text || generating) return;
  generating = true;
  const controls = [...promptButtons, panel.querySelector('[type="submit"]')];
  controls.forEach(button => { button.disabled = true; });
  input.value = '';
  message(text, 'visitor');
  const response = answer(text);
  const line = message('Typing', 'reply');
  line.classList.add('ask-typing');
  log.setAttribute('aria-busy', 'true');
  log.scrollTop = log.scrollHeight;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cue = pause(reduced ? 0 : 1000);
  let output = '';
  function paint(value) {
    const follow = log.scrollHeight - log.scrollTop - log.clientHeight < 55;
    line.classList.remove('ask-typing');
    line.textContent = value;
    if (follow) log.scrollTop = log.scrollHeight;
  }
  try {
    if (session) {
      try {
        const stream = session.promptStreaming(text, {signal: AbortSignal.timeout(30000)});
        for await (const chunk of stream) {
          await cue;
          output += chunk;
          if (!reduced) paint(output);
        }
        if (output.trim()) paint(output);
      } catch {
        output = '';
        session.destroy();
        session = undefined;
      }
    }
    if (!output.trim()) {
      await cue;
      output = response.text;
      if (reduced) paint(output);
      else {
        const words = output.match(/\S+\s*/g) || [];
        let visible = '';
        for (let i = 0; i < words.length; i += 3) {
          visible += words.slice(i, i + 3).join('');
          paint(visible);
          if (i + 3 < words.length) await pause(26);
        }
      }
    }
    recentTurns.push({role:'user', content:text}, {role:'assistant', content:output});
    if (recentTurns.length > 6) recentTurns.splice(0, 2);
    const link = document.createElement('a');
    link.textContent = response.label;
    link.href = response.href;
    if (response.href.startsWith('#')) link.addEventListener('click', () => {
      setOpen(false);
      const section = document.querySelector(response.href);
      if (section) { section.tabIndex = -1; section.focus({preventScroll:true}); }
    });
    line.append(link);
    suggestions(response.href === '#work' && lastProject
      ? (lastProject === projects[0] ? ['Tax calculations', 'Receipt printing', 'CloudPOS Alpen'] : ['Business day', 'EDI regression', 'BackOffice'])
      : ['BackOffice', 'CloudPOS Alpen', 'How can I reach him?']);
  } finally {
    generating = false;
    log.setAttribute('aria-busy', 'false');
    controls.forEach(button => { button.disabled = false; });
  }
}
panel.querySelector('form').addEventListener('submit', event => { event.preventDefault(); ask(input.value); });
panel.querySelectorAll('[data-question]').forEach(button => button.addEventListener('click', () => ask(button.textContent)));
launcher.hidden = false;


})();
