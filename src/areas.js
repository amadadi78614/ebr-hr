// HR EBR, laid out like the F&A and Fixed Assets EBR: HR and Payroll first, then Transformation, Analytics and AI.
import HR from './data.js'

const tab = id => HR.tabs.find(t => t.id === id)
const MOVED = ['analytics', 'ai', 'aistrategy', 'next']
const DANI = { name: 'Dani Viljoen', role: 'Capgemini Analytics' }

const HRP = {
  ...HR, key: 'hr', domain: 'HR & Payroll',
  tabs: HR.tabs.filter(t => !MOVED.includes(t.id)).map(t => ({
    ...t,
    blocks: t.blocks.map(b => b.type === 'agenda' ? { ...b, items: b.items.filter(x => !MOVED.includes(x.tab)) } : b),
  })),
}

const ANALYTICS = {
  id: 'analytics', label: '6 months in review', owner: DANI, title: '6 months in review: building a more reliable workforce decision layer',
  blocks: [
    {
      type: 'cards', span: 4, cols: 1, list: true, title: 'Completed · click for detail',
      items: [
        { icon: 'UserSearch', name: 'HR talent dashboard', line: 'Deep insight into talent planning and succession', status: 'live', statusText: 'Completed',
          detail: { text: 'Provides demographic and succession insight to identify workforce risks, critical-role coverage and successor readiness.' } },
        { icon: 'GraduationCap', name: 'B-BBEE skills development', line: 'Control of compliance, no surprises', status: 'live', statusText: 'Completed',
          detail: { text: 'Tracks training spend and participation against Skills Development targets to identify gaps early and protect scorecard performance.' } },
      ],
    },
    {
      type: 'cards', span: 4, cols: 1, list: true, title: 'In progress · click for detail',
      items: [
        { icon: 'Users', name: 'HR headcount report', line: 'Fast-track reporting cycles', status: 'progress',
          detail: { text: 'Automates the CoE headcount report to replace manual compilation with a repeatable view by business unit, grade and employment type.' } },
      ],
    },
    {
      type: 'cards', span: 4, cols: 1, list: true, title: 'Maintained · protecting the analytical backbone',
      items: [
        { icon: 'HeartPulse', name: 'Pensioners medical aid', line: 'Status and history in SharePoint', status: 'complete', statusText: 'Maintained',
          detail: { text: 'Centralises current status and change history in SharePoint, improving query resolution, auditability and compliance.' } },
        { icon: 'CalendarDays', name: 'Leave liability (LPA)', line: 'Accrued leave and its value', status: 'complete', statusText: 'Maintained',
          detail: { text: 'Tracks accrued leave balances and their financial value to support month-end provisioning and proactive leave management.' } },
        { icon: 'Mail', name: 'HRO mailbox monitoring', line: 'Volumes, response times, backlog', status: 'complete', statusText: 'Maintained',
          detail: { text: 'Monitors query volumes, response times and outstanding items to expose backlogs and improve employee service accountability.' } },
      ],
    },
  ],
}

const MATURITY = {
  id: 'maturity', label: 'Data maturity', owner: DANI, title: 'What we are focusing on next: the next frontier of data analytics',
  blocks: [
    {
      type: 'maturity', span: 12, title: 'Progressing the data maturity curve within Telkom, as a trusted implementation partner', split: 3, bands: ['Data', 'Data + Artificial Intelligence'],
      items: [
        { name: 'Descriptive', q: 'What happened?', pct: 100, text: 'Data provides hindsight', tools: ['Reports', 'Dashboards'] },
        { name: 'Diagnostic', q: 'Why did it happen?', pct: 100, text: 'Analysis provides insight', tools: ['Reports', 'Dashboards'] },
        { name: 'Predictive', q: 'What will happen?', pct: 100, text: 'Models provide foresight', tools: ['Reports', 'Dashboards', 'AI / ML'] },
        { name: 'Prescriptive', q: 'What should we do about it?', pct: 20, text: 'Intelligence framework provides rapid insight, recommendations and decisions', tools: ['Reports', 'Dashboards', 'AI / ML', 'Scenario tools', 'Agentic framework'] },
        { name: 'Cognitive', q: 'Controlled execution', pct: 5, text: 'Intelligence framework provides controlled execution autonomy through agentic layers', tools: ['Agentic framework'] },
      ],
    },
  ],
}

const AI_LEARNED = {
  id: 'learned', label: 'What we learned', owner: { name: 'Mohamed Nomani · Dani Viljoen', role: 'Capgemini Transformation and Analytics' }, title: 'What we learned: enterprise value comes from shared AI, not individual helpers',
  blocks: [
    { type: 'image', span: 8, title: 'Two ways AI shows up at work', src: '/ai-two-ways.png', alt: 'Individual AI assistant compared with a shared AI agent in an AI harness' },
    {
      type: 'cards', span: 4, cols: 1, list: true, title: 'What we learned since June',
      items: [
        { icon: 'KeyRound', name: 'Enterprise AI needs the right tools', line: 'Telkom AI licences not yet broadly provisioned', status: 'confirm', statusText: 'Ask',
          detail: { text: 'Delivery teams cannot reach advanced capabilities, which limits experimentation and workflow integration at scale.', rows: [['Ask', 'Microsoft enterprise AI access for Shared Services']] } },
        { icon: 'Workflow', name: 'Value comes from the workflow', line: 'Personal productivity does not scale on its own', status: 'live', statusText: 'Learned',
          detail: { text: 'About 80% report better individual productivity, but only 7% scale AI across the enterprise (McKinsey, Deloitte). Value comes from embedding intelligence in real, governed workflows.' } },
        { icon: 'Scale', name: 'Invest per use case', line: 'Defined case, measurable value, then infrastructure', status: 'planned', statusText: 'Proposed',
          detail: { text: 'Tie investment to defined business use cases and evidence of value. Where a case needs more than the standard AI framework, evaluate contained AI infrastructure.' } },
      ],
    },
  ],
}

const AI_POC = {
  id: 'poc', label: 'Enablement', owner: { name: 'Mohamed Nomani · Dani Viljoen', role: 'Capgemini Transformation and Analytics' }, title: 'The capability has been demonstrated. The next challenge is enterprise enablement.',
  blocks: [
    {
      type: 'arch', span: 8, rows: 7, title: 'From business problem to embedded intelligence, on Microsoft enterprise AI · click an outcome',
      sources: [
        { icon: 'Database', name: 'Enterprise data', sub: 'Data, knowledge' },
        { icon: 'Workflow', name: 'Processes', sub: 'Existing workflows' },
        { icon: 'ShieldCheck', name: 'Business rules', sub: 'Controls' },
      ],
      core: { kicker: 'Microsoft enterprise AI', name: 'Enterprise AI capability', icon: 'BrainCircuit', sub: 'Built by Capgemini on Microsoft · governed · integrated', status: 'progress', statusText: 'With Microsoft' },
      outputs: [
        { icon: 'Sparkles', name: 'Intelligent outputs', metric: 'Context-specific', detail: { text: 'Results grounded in enterprise information and business rules, not generic answers.' } },
        { icon: 'Repeat', name: 'Workflow enablement', metric: 'Repeatable tasks', detail: { text: 'AI embedded in existing workflows to carry out specific, repeatable business tasks.' } },
        { icon: 'UserCheck', name: 'Decision support', metric: 'Human oversight', detail: { text: 'People stay in control: AI prepares and recommends, people review and act.' } },
      ],
    },
    {
      type: 'cards', span: 4, rows: 7, cols: 1, list: true, title: 'Where we are',
      items: [
        { icon: 'CheckCircle2', name: 'What we have demonstrated', line: 'Enterprise information and business logic on repeatable tasks', status: 'live', statusText: 'Done',
          detail: { text: 'Practical AI development has shown the potential to apply enterprise information and business logic to specific, repeatable business tasks, moving beyond conventional personal AI productivity.' } },
        { icon: 'Lightbulb', name: 'What we have learned', line: 'Adoption is paced by people, data and governance', status: 'complete', statusText: 'Learned',
          detail: { text: 'AI capability is advancing rapidly, but meaningful enterprise adoption is paced by stakeholder involvement, information dependencies, governance and workflow integration.' } },
        { icon: 'KeyRound', name: 'The hurdle we are clearing', line: 'Licences, approved environments, infrastructure', status: 'confirm', statusText: 'Hurdle',
          detail: { text: 'Securing appropriate enterprise AI licensing, approved environments and fit-for-purpose infrastructure to move demonstrated capabilities towards operational deployment.', rows: [['Under way', 'Licence motivations · working directly with Microsoft · other routes to the right architecture']] } },
        { icon: 'Building2', name: 'Working directly with Microsoft', line: 'Enterprise AI access and an approved environment', status: 'progress', statusText: 'In progress',
          detail: { text: 'One of several angles we are pursuing to put the right architecture in place for the practical AI projects across Shared Services, alongside licence motivations.', rows: [['With Microsoft', 'Enterprise AI tools and licences · an approved environment to prove capability safely'], ['Other routes', 'Hybrid or enterprise-contained where a use case needs it']] } },
      ],
    },
    {
      type: 'tiles', span: 12, rows: 2, cols: 4, title: 'The value potential demonstrated',
      items: [
        { label: 'Less time on manual, repeatable work', value: 'Reduced manual effort', tone: 'grey' },
        { label: 'The same rules applied every time', value: 'Consistent execution', tone: 'grey' },
        { label: 'Intelligence inside the existing workflow', value: 'Workflow intelligence', tone: 'grey' },
        { label: 'A shared capability, not one person\'s helper', value: 'Scalable team productivity', tone: 'grey' },
      ],
    },
  ],
}

const AI_PATH = {
  id: 'path', label: 'Path to value', owner: { name: 'Mohamed Nomani · Dani Viljoen', role: 'Capgemini Transformation and Analytics' }, title: 'The path towards unlocking value within Shared Services',
  blocks: [
    { type: 'image', span: 8, title: 'How we propose to progress · executive sponsorship requested', src: '/ai-path.png', alt: 'Path from business problem to measured outcome, with the two sponsorship asks' },
    {
      type: 'cards', span: 4, cols: 1, list: true, title: 'HR AI propositions · SAP first, payroll safe',
      items: [
        { icon: 'ShieldCheck', name: 'Payroll Control Center rules', line: 'Foundation · automated payroll checks', status: 'planned', statusText: 'With EC/ECP',
          detail: { text: 'Rules, alerts and controls on every payroll run, going live with EC and ECP on 1 March 2027.' } },
        { icon: 'MessageSquare', name: 'SAP Joule for HR', line: 'Near-term · generative help inside SAP', status: 'planned', statusText: 'Near-term',
          detail: { text: 'Generative assistance in SuccessFactors once EC is live, inside the controls Telkom already has.' } },
        { icon: 'BookOpen', name: 'HR policy advisor', line: 'Answers from Telkom policy, with sources', status: 'proposed', statusText: 'Use case',
          detail: { text: 'Employees and HR agents ask policy questions and get cited answers; a person handles anything sensitive.' } },
        { icon: 'Bot', name: 'SAP agents', line: 'Explore · only after controls are proven', status: 'planned', statusText: 'Explore',
          detail: { text: 'Agents for routine HR transactions, explored only after the permissions audit and readiness gates.' } },
      ],
    },
  ],
}

const area = (key, domain, tabs) => ({ key, domain, period: 'H1 FY27', accent: '#0070AD', accent2: '#009FE3', source: 'Capgemini ' + domain + ' · H1 FY27', tabs })

const OVERVIEW = area('overview', 'Overview', [{
  id: 'agenda', label: 'Overview', title: 'HR and Payroll · H1 FY27 Executive Business Review',
  blocks: [
    tab('summary').blocks.find(b => b.type === 'hero'),
    {
      type: 'agenda', span: 12, rows: 5, items: [
        { label: 'HR & Payroll', icon: 'Users', tab: 'hr/agenda', line: 'Executive summary, H1 highlights, FY27 focus areas' },
        { label: 'Transformation', icon: 'Sparkles', tab: 'transformation/ai', line: 'Org Design platform, how it works and the HR transformation portfolio', who: 'Mohamed Nomani' },
        { label: 'Analytics', icon: 'BarChart3', tab: 'analytics/analytics', line: '6 months in review and the data maturity curve', who: 'Dani Viljoen' },
        { label: 'AI', icon: 'BrainCircuit', tab: 'ai/learned', line: 'What we learned, enablement, path to value, governance and decisions', who: 'Mohamed and Dani' },
      ],
    },
  ],
}])

export const DOMAINS = [
  OVERVIEW,
  HRP,
  area('transformation', 'Transformation', [tab('ai')]),
  area('analytics', 'Analytics', [ANALYTICS, MATURITY]),
  area('ai', 'AI', [AI_LEARNED, AI_POC, AI_PATH, { ...tab('next'), owner: { name: 'Mohamed Nomani · Dani Viljoen', role: 'Capgemini Transformation and Analytics' } }]),
]
