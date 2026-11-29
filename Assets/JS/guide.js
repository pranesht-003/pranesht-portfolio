(() => {
const links = {
  email: 'mailto:pranesht.2003@gmail.com',
  whatsapp: 'https://wa.me/919789266281',
  github: 'https://github.com/teachpranesh2003',
  linkedin: 'https://www.linkedin.com/in/pranesh-t-05aa51211/',
  resume: 'Assets/pdf/PraneshT_Resume.pdf',
};

const projects = [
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

const roles = [
  ['2023', 'Aug 2023 – Jul 2024', 'Software Intern', 'Verified till-loan and settlement flows, then automated regression coverage for EDI file transfers.'],
  ['2024', 'Aug 2024 – Mar 2026', 'Associate Software Engineer', 'Developed seven Spring Boot microservices for retail transactions and POS devices. Integrated RabbitMQ messaging and built bulk data transfers to Amazon S3.'],
  ['2026', 'Apr 2026 – present', 'Software Engineer', 'Translate retail requirements into API designs, then deliver catalog, pricing, order and payment endpoints. Use Claude to draft changes against approved specifications, verify them with JUnit and review SonarQube findings before release.'],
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

function answer(question) {
  const q = question.toLowerCase().replace(/back[ -]office/g, 'backoffice').replace(/cloud[ -]pos/g, 'cloudpos');
  const named = projects.filter((project, i) => (i === 0 ? /backoffice/ : /cloudpos|alpen/).test(q));
  const project = named.length === 1 ? named[0] : undefined;
  const topics = [
    [/\b(price reservation|scheduled pric\w*|pricing)\b/, 0, 0],
    [/\b(jwt|security|authentication|tokens?)\b/, 0, 1],
    [/\b(claude|spec.driven|agentic)\b/, 0, 2],
    [/\b(edi|data interchange|file transfers?)\b/, 1, 0],
    [/\b(tills?|cash|settlement)\b/, 1, 1],
    [/\b(regression|automation)\b/, 1, 2],
  ];
  const match = topics.find(([pattern, index]) => pattern.test(q) && (!project || projects[index] === project));
  const result = (text, label, href) => ({text, label, href});
  if (project) lastProject = project;
  if (/^(hi|hey|hello)[!. ]*$/.test(q)) return result("Hi! Want to explore Pranesh's work? I can walk you through a project or his experience at Toshiba.", 'About Pranesh', '#about');
  if (lastProject && /^(tell me more|go on|what did he do|what was his role|what did he own)[?.! ]*$/.test(q)) {
    const detail = lastProject === projects[0] ? 'Pranesh owns scheduled pricing and JWT authentication in BackOffice. Which part would you like to explore?' : 'On Alpen, Pranesh worked on EDI transfers and till settlement. Would you like the data flow or the regression results?';
    return result(detail, 'View projects', '#work');
  }
  if (match) {
    const [, index, module] = match;
    lastProject = projects[index];
    const detail = lastProject.modules[module][1].replace('My price reservation API', 'The price reservation API').replace('For each change, I define', 'For each change, Pranesh defines').replace(', review the implementation', ', reviews the implementation').replace(' and test the result', ' and tests the result');
    return result(lastProject.name + ' — ' + detail, 'View projects', '#work');
  }
  if (named.length > 1) return result('BackOffice covers retail operations and scheduled pricing. CloudPOS Alpen handles EDI file transfers, till loans and settlement.', 'View projects', '#work');
  if (/\b(stack|technolog\w*|tools?|skills?|java|spring|docker|aws|databases?|rabbitmq|mysql|mongodb)\b/.test(q)) {
    const focus = project || (/^(tech stack|what stack|which stack|stack)[?.! ]*$/.test(q) ? lastProject : undefined) || (/\b(it|its|that project)\b/.test(q) ? lastProject : undefined);
    return focus ? result(focus.name + ' uses ' + focus.stack.split('  /  ').join(', ') + '.', 'View projects', '#work')
      : result('The backend stack includes ' + stack.join(', ') + '. Pranesh also uses Spring AI for LLM integration and Claude for specification-driven development.', 'Explore skills', '#skills');
  }
  if (project) {
    lastProject = project;
    return result(project.intro + ' ' + project.metric + ' ' + project.unit + '. Topics include ' + project.modules.map(m => m[0].toLowerCase()).join(', ') + '.', 'View projects', '#work');
  }
  if (/\b(projects?|work samples|both)\b/.test(q)) return result('The two featured projects are ' + projectNames + '. BackOffice handles retail operations and scheduled pricing. CloudPOS Alpen handles bulk data exchange and store cash management.', 'View projects', '#work');
  if (/\b(awards?|recognition|achievements?)\b/.test(q)) return result(awards.filter(a => /award/i.test(a[0]) && a[0] !== 'Award presentation').map(a => a[0] + ' (' + a[1] + ')').join(' · '), 'See awards', '#awards');
  if (/\b(resume|résumé|cv)\b/.test(q)) return result('The résumé covers Pranesh’s roles, backend projects and technical skills.', 'Open résumé', links.resume);
  if (/\b(contact|email|whatsapp|hire|reach|connect)\b/.test(q)) return result('You can reach Pranesh by email or WhatsApp from the contact section.', 'Contact Pranesh', '#contact');
  if (/\b(experience|career|roles?|intern|history|years)\b/.test(q)) return result('At Toshiba Software India: ' + roles.map(r => r[2] + ' (' + r[1] + ')').join('; ') + '.', 'See experience', '#experience');
  if (/\b(portfolio|website|site|animation)\b/.test(q)) return result('This portfolio presents Pranesh’s Java backend work. The opening animation shows his technology stack. Browse the two retail projects, skills, career history and awards below.', 'Explore the work', '#work');
  if (/^(?:who (?:is pranesh|are you)|tell (?:me|us) about (?:pranesh|yourself|him)|about (?:pranesh|you)|introduce (?:pranesh|yourself)|bio|introduction|pranesh)[?!. ]*$/.test(q)) return result('Pranesh T is a Java backend engineer at Toshiba Software India. He works on Spring Boot retail APIs, scheduled pricing and JWT authentication for 500+ users.', 'About Pranesh', '#about');
  return result('I don’t have that detail in the portfolio. Try “What is CloudPOS Alpen?” or ask about Pranesh’s experience, skills or awards.', 'Contact Pranesh', '#contact');
}

function setOpen(open) {
  panel.hidden = !open;
  launcher.setAttribute('aria-expanded', String(open));
  if (open) {
    input.focus();
    if (modelReady && !session && !enable.disabled) void startAI();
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
const mode = panel.querySelector('[data-mode]');
const enable = panel.querySelector('[data-enable-ai]');
const model = globalThis.LanguageModel;
const language = {expectedInputs: [{type: 'text', languages: ['en']}], expectedOutputs: [{type: 'text', languages: ['en']}]};
let session;
let generating = false;
let modelReady = false;

async function startAI() {
  enable.disabled = true;
  mode.textContent = 'Preparing on-device AI. Portfolio answers are available.';
  try {
    session = await model.create({...language, initialPrompts: [{role: 'system', content:
      'You are the personal portfolio assistant for Pranesh T, a Java backend engineer at Toshiba Software India. Answer in English using only the public portfolio facts below. Speak warmly in third person. Answer the specific question in two or three sentences. Resolve follow-ups using the conversation. Use concrete examples where relevant. If a detail is missing, say so. First-person project notes describe Pranesh. ' +
      JSON.stringify({projects, roles, stack, awards: awards.map(a => a.slice(0, 2)), contact: 'Email and WhatsApp are in Contact.'})
    }, ...recentTurns]});
    mode.textContent = 'On-device AI ready';
    enable.hidden = true;
  } catch {
    enable.disabled = false;
    mode.textContent = 'AI could not start. Portfolio answers are available.';
  }
}
enable.addEventListener('click', startAI);
async function checkAI() {
  try {
    if (!model || !globalThis.isSecureContext) return;
    const availability = await model.availability(language);
    if (availability === 'unavailable') return;
    modelReady = availability === 'available';
    if (modelReady && !panel.hidden && !session && !enable.disabled) void startAI();
    enable.hidden = false;
    enable.textContent = availability === 'available' ? 'Enable AI' : 'Download on-device AI';
    mode.textContent = 'Portfolio answers ready';
  } catch { /* The instant guide remains available. */ }
}
void checkAI();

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
        enable.disabled = false;
        enable.hidden = false;
        mode.textContent = 'Portfolio guide';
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
      ? (lastProject === projects[0] ? ['Scheduled pricing', 'JWT security', 'CloudPOS Alpen'] : ['EDI transfers', 'Regression results', 'BackOffice'])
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
