// Shared service content: used by index.html (menu, cards, form) and service.html (detail pages).
// CATEGORIES: id, name, icon, blurb. SERVICES: id, cat, name, short, title, intro,
// offers [title, text], uses [title, text], steps [title, text], tech [], techLabel (optional).
const ICONS = {
  cloud:'<path d="M7 18a4 4 0 0 1-.6-7.95A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9Z"/>',
  support:'<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/><path d="M19 20a3 3 0 0 1-3 2h-3"/>',
  data:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
  ai:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4M10 10h4v4h-4z"/>'
};

const CATEGORIES = [
  {id:'cloud-it', name:'Cloud & IT Services', icon:'cloud', blurb:'Plan, build, run and secure your cloud, from first strategy to 24×7 operations.'},
  {id:'supportive', name:'Supportive Services', icon:'support', blurb:'The expert people and operations that keep your IT running and your projects moving.'},
  {id:'app-data', name:'Application & Data Management', icon:'data', blurb:'Modern applications and well-run data platforms that turn information into decisions.'},
  {id:'ai', name:'AI Solutions', icon:'ai', blurb:'Practical AI, from strategy and machine learning to agents working in production.'}
];

const SERVICES = [
// ---- Cloud & IT Services
{ id:'cloud-consulting', cat:'cloud-it', name:'Cloud Consulting Services',
  short:'Strategy, readiness assessments and roadmaps for getting real value from cloud.',
  title:'Clear cloud decisions, backed by your own numbers.',
  intro:'Before you move or spend, we assess your applications, costs and risks, then give you a practical roadmap: which workloads go where, in what order, and what it will cost.',
  offers:[
    ['Cloud readiness assessment','Application inventory, dependency mapping and a readiness score for every workload.'],
    ['TCO & business case','The cost of staying versus moving, side by side, including licences, people and exit costs.'],
    ['Strategy & roadmap','Target architecture, provider choice and a phased plan with clear milestones.'],
    ['Governance & operating model','The roles, policies, cost controls and skills you need to run cloud well.']],
  uses:[
    ['The board wants a cloud strategy','Get a costed, defensible plan rather than a vendor pitch.'],
    ['The cloud bill keeps growing','Find where spend has drifted from value and fix it.'],
    ['Choosing between providers','Compare options against your workloads, skills and contracts.']],
  steps:[['Discover','Interview teams, inventory systems'],['Analyse','Model cost, risk and readiness'],['Recommend','Target architecture and roadmap'],['Hand over','Present, prioritise and support delivery']],
  tech:['AWS','Microsoft Azure','Google Cloud','Oracle Cloud','VMware','Kubernetes','FinOps tooling'] },

{ id:'cloud-migration', cat:'cloud-it', name:'Cloud Migration & Modernization Services',
  short:'Move applications to the cloud safely, and modernize them on the way.',
  title:'Move to the cloud without stopping the business.',
  intro:'We migrate servers, databases and applications in planned waves, using the right approach for each (rehost, replatform or refactor), with testing and a rollback plan at every step.',
  offers:[
    ['Migration planning','Wave plans, cut-over windows and rollback steps for every application.'],
    ['Rehost (lift and shift)','Move virtual machines quickly with minimal change when speed matters most.'],
    ['Replatform & refactor','Adopt managed databases, containers or serverless to cut running cost and effort.'],
    ['Data & database migration','Move large data sets and live databases with minimal downtime.']],
  uses:[
    ['Exiting a data center','Move out before a lease ends, without a risky big-bang weekend.'],
    ['End-of-life hardware or software','Avoid an expensive refresh by moving workloads instead.'],
    ['An app that can\'t scale','Re-platform it so it grows with demand.']],
  steps:[['Assess','Map apps and dependencies'],['Plan waves','Group, sequence and schedule'],['Migrate','Move, test, cut over'],['Optimize','Right-size and modernize further']],
  tech:['AWS Migration Hub','Azure Migrate','Google Cloud Migration Center','VMware HCX','Docker','Kubernetes','Terraform'] },

{ id:'cloud-managed', cat:'cloud-it', name:'Cloud Managed Services',
  short:'24×7 operation of your cloud: monitoring, patching, backups and cost control.',
  title:'Your cloud, run for you around the clock.',
  intro:'We take on the day-to-day running of your cloud environments: monitoring, patching, backup, security and cost optimization, under clear service levels, so your team can focus on building.',
  offers:[
    ['24×7 monitoring & support','Alerts handled by engineers day and night, with agreed response times.'],
    ['Patch & configuration management','Operating systems and services kept current on a predictable schedule.'],
    ['Backup & availability','Backups, failover and health checks managed and tested for you.'],
    ['Cost optimization (FinOps)','Monthly reviews, right-sizing and commitment planning to keep spend in check.']],
  uses:[
    ['A small team with a growing cloud','Get round-the-clock cover without hiring an operations team.'],
    ['Multi-cloud sprawl','One team and one set of reports across every provider.'],
    ['Unpredictable bills','Turn cloud spend into a forecastable monthly figure.']],
  steps:[['Onboard','Connect tools, agree service levels'],['Stabilize','Fix urgent risks and gaps'],['Operate','Monitor, patch and support 24×7'],['Improve','Monthly reviews and roadmap']],
  tech:['Amazon CloudWatch','Azure Monitor','Google Cloud Operations','Datadog','Grafana','PagerDuty','ServiceNow'] },

{ id:'cloud-implementation', cat:'cloud-it', name:'Cloud Implementation',
  short:'Build new cloud environments and landing zones correctly from day one.',
  title:'Cloud foundations, built right the first time.',
  intro:'We design and build secure, scalable cloud environments, including accounts, networks, identity, security controls and automation, all defined as code, so they are repeatable and auditable.',
  offers:[
    ['Landing zones','Multi-account structures with guardrails, central logging and identity built in.'],
    ['Network & identity','Virtual networks, hybrid connectivity, single sign-on and role-based access.'],
    ['Infrastructure as code','Every resource in version-controlled templates, deployable in minutes.'],
    ['Platform services','Kubernetes clusters, managed databases and storage configured for production.']],
  uses:[
    ['Your first production workloads','Start on foundations that will not need rebuilding later.'],
    ['Expanding to a new region','Replicate a proven setup quickly and consistently.'],
    ['Standardizing team accounts','Replace ad-hoc accounts with one governed structure.']],
  steps:[['Design','Agree architecture and standards'],['Build','Deploy everything as code'],['Validate','Security and performance checks'],['Hand over','Documentation and training']],
  tech:['Terraform','AWS Control Tower','Azure Landing Zones','Google Cloud Foundation','Kubernetes','Ansible','GitHub Actions'] },

{ id:'cloud-security', cat:'cloud-it', name:'Cloud Security',
  short:'Protect cloud workloads, identities and data with continuous controls.',
  title:'Security that keeps pace with your cloud.',
  intro:'We secure cloud environments end to end, covering identity, network, workloads and data, and keep watching them, so misconfigurations and threats are caught before they become incidents.',
  offers:[
    ['Security posture management','Continuous checks for misconfigurations against recognised benchmarks.'],
    ['Identity & access','Least-privilege roles, multi-factor authentication and privileged-access controls.'],
    ['Workload & data protection','Encryption, key management, vulnerability scanning and container security.'],
    ['Threat detection & response','Cloud-native logging, SIEM integration and 24×7 response.']],
  uses:[
    ['Preparing for an audit','Evidence and controls for standards such as ISO 27001, SOC 2 and PCI DSS.'],
    ['After a security incident','Find the root cause, close the gaps and harden the environment.'],
    ['Fast-moving development teams','Build security checks into pipelines without slowing releases.']],
  steps:[['Assess','Review posture and risks'],['Remediate','Fix high-risk findings first'],['Monitor','Detect and respond 24×7'],['Report','Compliance and risk reporting']],
  tech:['CSPM','CNAPP','IAM','KMS / HSM','SIEM','Web application firewall','Zero trust'] },

{ id:'disaster-recovery', cat:'cloud-it', name:'Disaster Recovery',
  short:'Tested recovery plans and replicated environments that bring you back fast.',
  title:'When something fails, be back in minutes, not days.',
  intro:'We design and run disaster recovery matched to what each system is worth to you, with agreed recovery targets, replicated environments and regular drills that prove it works.',
  offers:[
    ['Business impact analysis','Set recovery-time and recovery-point targets for each application.'],
    ['DR as a service','Replicate workloads to the cloud or a secondary site, paying mainly when you need it.'],
    ['Immutable backups','Ransomware-resistant copies kept off-site and isolated from your network.'],
    ['Testing & runbooks','Scheduled drills, step-by-step runbooks and reports for auditors.']],
  uses:[
    ['Ransomware','Restore clean systems quickly without paying a ransom.'],
    ['Regulatory requirements','Show regulators a documented, tested recovery capability.'],
    ['A single point of failure','Protect a business that runs from one site or one region.']],
  steps:[['Analyze','Agree recovery targets'],['Design','Choose replication and backup'],['Replicate','Set up and verify'],['Test','Drill, document, improve']],
  tech:['Veeam','Zerto','Azure Site Recovery','AWS Elastic Disaster Recovery','Commvault','Immutable object storage'] },

{ id:'devops', cat:'cloud-it', name:'DevOps',
  short:'CI/CD, automation and platform engineering to ship faster and safer.',
  title:'Ship faster, break less.',
  intro:'We build the pipelines, automation and platforms that let developers release often and confidently, with testing, security and monitoring built into every step.',
  offers:[
    ['CI/CD pipelines','Automated build, test, security scan and deploy for every change.'],
    ['Infrastructure as code','Environments created and changed through reviewed code, never by hand.'],
    ['Containers & Kubernetes','Package apps once and run them consistently everywhere.'],
    ['Observability & SRE','Metrics, logs, traces and service-level objectives that show real user impact.']],
  uses:[
    ['Releases take weeks','Move to small, frequent, low-risk releases.'],
    ['Environments drift apart','Make test, staging and production identical by design.'],
    ['Deploys cause incidents','Catch problems in the pipeline, not in production.']],
  steps:[['Assess','Measure current delivery flow'],['Automate','Pipelines and infrastructure as code'],['Enable','Train teams, hand over platforms'],['Measure','Track deployment frequency and failure rate']],
  tech:['GitHub Actions','GitLab CI','Jenkins','Argo CD','Terraform','Kubernetes','Helm','Prometheus'] },

// ---- Supportive Services
{ id:'it-consulting', cat:'supportive', name:'IT Consulting Services',
  short:'Independent advice on IT strategy, architecture, vendors and spending.',
  title:'Technology decisions that serve the business.',
  intro:'Our consultants help leaders align IT with business goals: reviewing architecture, vendors, costs and risks, then setting out a roadmap your team can actually deliver.',
  offers:[
    ['IT strategy & roadmap','A multi-year plan linking technology investment to business outcomes.'],
    ['Architecture review','An independent look at how your systems fit together and where they will break.'],
    ['Vendor & licence optimization','Rationalize contracts and licences, and negotiate from a position of knowledge.'],
    ['Risk & compliance advisory','Identify technology risks and the controls that address them.']],
  uses:[
    ['A new IT leader\'s first 100 days','Get an objective baseline and early priorities.'],
    ['IT costs rising faster than the business','Find duplication and waste across tools and contracts.'],
    ['Integrating after a merger','Plan how two IT estates become one.']],
  steps:[['Interview','Understand goals and constraints'],['Assess','Review systems, costs and risks'],['Recommend','Prioritised, costed roadmap'],['Support','Help delivery get started']],
  techLabel:'Frameworks we use',
  tech:['ITIL 4','TOGAF','ISO 27001','COBIT','NIST Cybersecurity Framework'] },

{ id:'it-infrastructure', cat:'supportive', name:'IT Infrastructure Management',
  short:'Servers, storage, networks and end-user IT, managed with clear service levels.',
  title:'Infrastructure that just works, every day.',
  intro:'We manage your servers, storage, networks and end-user devices (on-premises, in colocation or in the cloud) with proactive monitoring, maintenance and a single service desk.',
  offers:[
    ['Server & storage management','Health monitoring, capacity planning, patching and firmware updates.'],
    ['Network management','Switches, firewalls, Wi-Fi and WAN links configured, monitored and kept secure.'],
    ['Service desk & end-user support','One place for staff to get help, with tracked tickets and agreed response times.'],
    ['Asset & lifecycle management','Know what you own, when warranties end and when to refresh.']],
  uses:[
    ['A lean IT team','Free your people from routine work so they can focus on projects.'],
    ['Many offices or sites','Consistent support and standards across every location.'],
    ['Ageing hardware','Plan refreshes before failures force them.']],
  steps:[['Onboard','Discover assets and agree service levels'],['Baseline','Fix risks, standardize configurations'],['Manage','Monitor, maintain and support'],['Review','Monthly reports and improvement plan']],
  tech:['VMware','Microsoft Hyper-V','Windows Server','Linux','Cisco','Fortinet','Microsoft Intune','ServiceNow'] },

{ id:'remote-infrastructure', cat:'supportive', name:'Remote Infrastructure Management',
  short:'Monitor and manage your infrastructure remotely, 24×7, from our operations center.',
  title:'Expert eyes on your infrastructure, around the clock.',
  intro:'From our remote operations center we monitor, maintain and troubleshoot your infrastructure wherever it lives, cutting downtime and on-site costs without adding headcount.',
  offers:[
    ['24×7 NOC monitoring','Continuous monitoring of servers, networks, storage and applications.'],
    ['Remote administration','Operating system, database and middleware administration handled remotely.'],
    ['Incident & problem management','ITIL-aligned processes that fix issues and stop them coming back.'],
    ['Automation & self-healing','Scripted fixes for common faults, resolved before anyone notices.']],
  uses:[
    ['Distributed or remote sites','Manage branches and edge locations without local IT staff.'],
    ['Out-of-hours cover','Nights, weekends and holidays covered by a trained team.'],
    ['Reducing site visits','Resolve most issues remotely and save travel time and cost.']],
  steps:[['Connect','Secure remote access and tooling'],['Baseline','Thresholds, runbooks and escalation paths'],['Monitor','Watch and respond 24×7'],['Improve','Automate recurring fixes']],
  tech:['Zabbix','Nagios','SolarWinds','Datadog','Ansible','ServiceNow','PagerDuty'] },

{ id:'hyperscaler', cat:'supportive', name:'Hyperscaler Services',
  short:'Set up, run and optimize AWS, Azure and Google Cloud through one team.',
  title:'One team for every major cloud.',
  intro:'We help you set up, run and optimize services on the major hyperscale clouds, with consolidated billing, expert support and architecture guidance across providers.',
  offers:[
    ['Account & billing management','Set up accounts, consolidate billing and keep spend visible by team or project.'],
    ['Architecture reviews','Check workloads against each provider\'s best-practice frameworks.'],
    ['Commitment & discount planning','Decide what to reserve or commit to, based on actual usage.'],
    ['Multi-cloud support','One support line for questions and issues across providers.']],
  uses:[
    ['Too many separate accounts','Bring them under one structure with clear ownership.'],
    ['Unsure about commitments','Buy reserved capacity with confidence, not guesswork.'],
    ['Choosing the right services','Get guidance on which managed services fit each workload.']],
  steps:[['Review','Current accounts, usage and spend'],['Set up','Structure, billing and access'],['Optimize','Right-size and plan commitments'],['Support','Ongoing help and reviews']],
  tech:['AWS','Microsoft Azure','Google Cloud','Oracle Cloud Infrastructure'] },

{ id:'staff-augmentation', cat:'supportive', name:'Staff Augmentation',
  short:'Skilled cloud, data and AI engineers who join your team when you need them.',
  title:'The right engineers, exactly when you need them.',
  intro:'Extend your team with vetted cloud architects, DevOps engineers, data specialists and AI developers, for weeks or years, full-time or part-time, working your way.',
  offers:[
    ['Cloud & DevOps engineers','Architects and engineers who can design, build and run cloud platforms.'],
    ['Data & AI specialists','Data engineers, analysts and ML engineers for data and AI projects.'],
    ['Dedicated teams','A ready-formed team with a lead, working as an extension of yours.'],
    ['Flexible engagement','Scale up or down as projects change, with simple monthly terms.']],
  uses:[
    ['A deadline you can\'t miss','Add capacity quickly without long hiring cycles.'],
    ['A missing skill','Bring in specialist expertise for a specific phase.'],
    ['A hiring freeze','Keep projects moving while headcount is on hold.']],
  steps:[['Brief','Understand roles and skills needed'],['Shortlist','Share vetted profiles to interview'],['Onboard','Start in your tools and processes'],['Support','Regular check-ins and replacements if needed']],
  techLabel:'Roles we provide',
  tech:['Cloud architects','DevOps / SRE engineers','Data engineers','ML engineers','Security analysts','Full-stack developers','Database administrators'] },

// ---- Application & Data Management
{ id:'app-modernization', cat:'app-data', name:'Application Modernization & Data Management',
  short:'Modernize legacy applications and the data behind them.',
  title:'Give legacy applications a modern future.',
  intro:'We modernize ageing applications by re-architecting, containerizing or rebuilding them, and modernize the data they depend on, so systems become faster to change and cheaper to run.',
  offers:[
    ['Application assessment','Score each application on business value, technical health and modernization options.'],
    ['Re-architecture & containerization','Break monoliths into services and move them onto containers.'],
    ['Data modernization','Move from legacy databases and warehouses to modern, scalable platforms.'],
    ['Data governance & quality','Ownership, definitions and quality checks so data stays trustworthy.']],
  uses:[
    ['A critical legacy application','Reduce risk on a system few people still understand.'],
    ['Siloed data','Bring data out of separate systems into one governed platform.'],
    ['Slow change','Cut the time it takes to ship a new feature.']],
  steps:[['Assess','Portfolio and data review'],['Prioritize','Pick the highest-value candidates'],['Modernize','Rebuild in safe increments'],['Run','Operate and keep improving']],
  tech:['Kubernetes','Docker','Java Spring','.NET','PostgreSQL','Snowflake','Databricks','Kafka'] },

{ id:'custom-software', cat:'app-data', name:'Custom Software & Application Development',
  short:'Web, mobile and enterprise applications built around your business.',
  title:'Software built around how you work.',
  intro:'Our product teams design, build and support custom web, mobile and enterprise applications: cloud-native from the start, secure by design and delivered in short, visible iterations.',
  offers:[
    ['Web applications','Fast, accessible web apps and customer portals.'],
    ['Mobile apps','Cross-platform iOS and Android apps from one codebase.'],
    ['Enterprise apps & integrations','Internal systems that connect with your ERP, CRM and other tools.'],
    ['UX & UI design','Research-led design that people find easy to use.']],
  uses:[
    ['Processes stuck in spreadsheets','Turn them into a proper, secure application.'],
    ['A customer portal','Let customers self-serve orders, tickets and documents.'],
    ['Internal tools','Build exactly what your teams need, not a compromise.']],
  steps:[['Discover','Goals, users and requirements'],['Design','Prototypes tested with users'],['Build','Two-week sprints with demos'],['Support','Hosting, maintenance and new features']],
  tech:['React','Next.js','Node.js','Python','.NET','Java','Flutter','PostgreSQL'] },

{ id:'database-management', cat:'app-data', name:'Database Management Services',
  short:'Administration, tuning and high availability for every major database.',
  title:'Databases that stay fast, safe and available.',
  intro:'Our database administrators manage your databases end to end: installation, tuning, patching, backup, replication and migration, across on-premises and cloud platforms.',
  offers:[
    ['Database administration','Day-to-day care: users, patching, backups, capacity and health checks.'],
    ['Performance tuning','Find and fix slow queries, indexes and configuration.'],
    ['High availability & replication','Clustering and replicas so a failure doesn\'t mean downtime.'],
    ['Database migration','Move between versions, platforms or clouds with minimal downtime.']],
  uses:[
    ['Slow applications','Often the database is the bottleneck. We find out.'],
    ['No in-house DBA','Get expert cover without a full-time hire.'],
    ['High licence costs','Plan a move to open-source or managed databases.']],
  steps:[['Health check','Review performance and risk'],['Stabilize','Fix urgent issues'],['Manage','Ongoing administration'],['Optimize','Tune and plan capacity']],
  tech:['Oracle','Microsoft SQL Server','PostgreSQL','MySQL','MongoDB','Redis','Amazon RDS','Azure SQL'] },

{ id:'data-analytics', cat:'app-data', name:'Data Analytics Services',
  short:'Turn data into dashboards, insight and decisions.',
  title:'From scattered data to decisions you can trust.',
  intro:'We bring your data together in a modern platform, model it, and build dashboards and reports that answer real business questions, with governance so everyone trusts the numbers.',
  offers:[
    ['Data platforms & warehousing','A central, scalable home for your data in the cloud.'],
    ['Data engineering & pipelines','Reliable, automated pipelines from every source system.'],
    ['BI & dashboards','Clear, interactive dashboards for every team.'],
    ['Advanced analytics','Forecasting, segmentation and statistical analysis.']],
  uses:[
    ['Monthly reports built by hand','Automate them and free up days of effort.'],
    ['Different numbers in every meeting','One agreed definition for every metric.'],
    ['Understanding customers','See who buys, what, and why.']],
  steps:[['Discover','Questions, sources and users'],['Build','Platform and pipelines'],['Visualize','Dashboards and reports'],['Adopt','Training and data ownership']],
  tech:['Snowflake','Databricks','Google BigQuery','Azure Synapse','dbt','Apache Airflow','Power BI','Tableau'] },

// ---- AI Solutions
{ id:'artificial-intelligence', cat:'ai', name:'Artificial Intelligence',
  short:'AI strategy, use-case discovery and production-ready AI solutions.',
  title:'AI that solves real business problems.',
  intro:'We help you find where AI creates real value, then build and run solutions, from generative AI assistants to prediction and vision, on secure, governed infrastructure.',
  offers:[
    ['AI strategy & use-case discovery','Workshops that find and rank use cases by value and feasibility.'],
    ['Generative AI solutions','Assistants, content and document tools grounded in your own data.'],
    ['Computer vision & language AI','Image recognition, document understanding and text analysis.'],
    ['Responsible AI & governance','Policies, guardrails and oversight for safe, compliant AI.']],
  uses:[
    ['A knowledge assistant','Staff get answers from policies and manuals in seconds.'],
    ['Document processing','Extract data from invoices, forms and contracts automatically.'],
    ['Visual quality inspection','Spot defects from camera images in real time.']],
  steps:[['Discover','Find high-value use cases'],['Prototype','Prove it on real data'],['Productionize','Secure, scale, integrate'],['Operate','Monitor quality and cost']],
  tech:['Large language models','PyTorch','Hugging Face','LangChain','Vector databases','NVIDIA GPUs'] },

{ id:'ai-agents', cat:'ai', name:'AI Agent Development Services',
  short:'AI agents that complete multi-step tasks across your systems.',
  title:'AI agents that get work done, not just answer questions.',
  intro:'We design and build AI agents that plan, use your tools and systems, and complete multi-step tasks, with human approval where it matters, full audit trails and clear limits.',
  offers:[
    ['Agent design & workflows','Map the task, decisions and hand-offs the agent will handle.'],
    ['Tool & system integration','Connect agents securely to your applications, data and APIs.'],
    ['Guardrails & human approval','Permissions, limits and sign-off steps for sensitive actions.'],
    ['Evaluation & monitoring','Test agents before launch and track their accuracy and cost after.']],
  uses:[
    ['Customer support','Resolve common requests end to end, escalating the rest.'],
    ['IT helpdesk','Reset access, triage tickets and run routine fixes.'],
    ['Back-office operations','Handle order updates, reconciliations and data entry.']],
  steps:[['Identify','Choose a well-bounded task'],['Design','Workflow, tools and guardrails'],['Build & test','Evaluate against real cases'],['Deploy & monitor','Launch, measure, improve']],
  tech:['LLM APIs','Model Context Protocol (MCP)','LangGraph','Function calling','Vector databases','Evaluation frameworks'] },

{ id:'ai-integration', cat:'ai', name:'AI Integration Services',
  short:'Add AI capabilities to the applications and workflows you already use.',
  title:'Bring AI into the systems you already use.',
  intro:'We connect AI models to your existing applications, data and workflows (CRM, ERP, service desk and documents) so people get AI help where they already work, securely.',
  offers:[
    ['AI in business applications','Summaries, drafting and recommendations inside your existing tools.'],
    ['Retrieval over your data (RAG)','Answers grounded in your own documents, with sources shown.'],
    ['APIs & middleware','Secure connectors between AI services and your systems.'],
    ['Security & access control','AI respects the same permissions your users already have.']],
  uses:[
    ['Sales teams','Call summaries and next steps written into the CRM automatically.'],
    ['Company knowledge','Search every policy and document in plain language.'],
    ['Service desks','Classify and route tickets as they arrive.']],
  steps:[['Map','Where AI helps in current workflows'],['Connect','Integrate data and systems'],['Pilot','Test with a real team'],['Scale','Roll out and measure impact']],
  tech:['REST APIs','RAG','Vector databases','Microsoft 365','Salesforce','ServiceNow','SAP'] },

{ id:'machine-learning', cat:'ai', name:'Machine Learning',
  short:'Custom ML models and MLOps for prediction, classification and optimization.',
  title:'Models that learn from your data and keep improving.',
  intro:'We build, deploy and maintain machine learning models for forecasting, classification, recommendation and anomaly detection, with MLOps so models stay accurate in production.',
  offers:[
    ['Data preparation & features','Clean, join and engineer the data your models learn from.'],
    ['Model development','Choose, train and validate the right model for the problem.'],
    ['MLOps & deployment','Reproducible pipelines that put models into production reliably.'],
    ['Monitoring & retraining','Watch for drift and retrain before accuracy slips.']],
  uses:[
    ['Demand forecasting','Plan stock, staff and capacity with better predictions.'],
    ['Fraud and anomaly detection','Flag unusual transactions or behaviour as it happens.'],
    ['Predictive maintenance','Fix equipment before it fails.']],
  steps:[['Frame','Define the decision and success measure'],['Prepare','Collect and clean data'],['Train','Build and validate models'],['Deploy','Serve, monitor and retrain']],
  tech:['Python','scikit-learn','XGBoost','PyTorch','TensorFlow','MLflow','Kubeflow','Amazon SageMaker','Vertex AI'] }
];

// Technology partners (partner.html#id). items: [offering, related service id, description]; why: [title, text].
const PARTNERS = [
  {id:'aws', name:'AWS', color:'#ff9900',
   title:'Build, migrate and run on AWS with confidence.',
   intro:'Our AWS-skilled engineers help you plan, migrate, run and optimize workloads on Amazon Web Services, from a first proof of concept to large, regulated estates.',
   items:[
    ['AWS Cloud Consulting','cloud-consulting','Assess workloads, model costs and design your target architecture on AWS.'],
    ['Expert AWS Solutions','hyperscaler','Solution design using the right AWS services for each workload, from compute to analytics.'],
    ['AWS Migration Services','cloud-migration','Plan and run migrations in waves using AWS migration tooling, with tested cut-overs.'],
    ['AWS Managed Services','cloud-managed','24×7 monitoring, patching, backup and cost management for your AWS accounts.'],
    ['AWS DevOps Consulting Services','devops','CI/CD pipelines, infrastructure as code and container platforms on AWS.'],
    ['AWS AI Services','artificial-intelligence','Generative AI and machine learning with Amazon Bedrock, SageMaker and AWS AI services.'],
    ['AWS Storage Solutions','disaster-recovery','S3, EBS, EFS and backup designs balanced for performance, durability and cost.'],
    ['AWS Solutions for SMB','cloud-implementation','Right-sized, cost-aware AWS setups for small and growing businesses.'],
    ['AWS CloudOps Solutions','cloud-managed','Monitoring, automation, governance and incident response for day-to-day AWS operations.'],
    ['AWS Well-Architected','hyperscaler','Reviews against the six pillars of the AWS Well-Architected Framework, with a prioritized fix plan.']],
   why:[['One team, end to end','From assessment to 24×7 operations, with no hand-offs between vendors.'],
        ['Cost-aware by default','Every design comes with a cost model, and spend is reviewed regularly.'],
        ['Best practice built in','Security, reliability and performance checked against AWS guidance.']]},
  {id:'google', name:'Google', color:'#4285f4',
   title:'Google Cloud and Workspace, set up for how your teams work.',
   intro:'We help organizations build on Google Cloud and roll out Google Workspace, from data and AI platforms to email, collaboration and security for every employee.',
   items:[
    ['Google Cloud Platform','hyperscaler','Architecture, migration and operations on Google Cloud, including BigQuery and Vertex AI.'],
    ['Google Workspace Solutions','it-infrastructure','Migration from other email platforms, setup, security policies and training for Gmail, Drive and Meet.']],
   why:[['Data and AI strengths','Build analytics and AI on BigQuery and Vertex AI.'],
        ['Smooth Workspace moves','Migrate mail, files and calendars with minimal disruption.'],
        ['Security from day one','Identity, device and data policies configured before go-live.']]},
  {id:'azure', name:'Microsoft Azure', color:'#0089d6',
   title:'Get more from Microsoft Azure and Microsoft 365.',
   intro:'For organizations invested in Microsoft, we design, migrate and manage Azure environments and Microsoft 365, connected to the identity, licensing and tools you already use.',
   items:[
    ['Azure Cloud Consulting Services','cloud-consulting','Readiness assessments, cost modelling and landing zone design on Azure.'],
    ['Azure Migration Services','cloud-migration','Move servers, databases and apps to Azure with Azure Migrate and tested cut-overs.'],
    ['Azure Managed Services','cloud-managed','24×7 operations, patching, backup and cost control for your Azure subscriptions.'],
    ['Azure DevOps Consulting Services','devops','Pipelines, boards and infrastructure as code with Azure DevOps and GitHub.'],
    ['Microsoft Azure Services','hyperscaler','Architecture and implementation across Azure compute, data, AI and security services.'],
    ['Microsoft 365 Solutions','it-infrastructure','Microsoft 365 migration, Teams, SharePoint, Intune device management and security setup.']],
   why:[['Built on your Microsoft estate','Works with Entra ID, your licences and the tools you already use.'],
        ['Hybrid-ready','Connect on-premises and Azure workloads cleanly.'],
        ['Licensing know-how','Make the most of your existing Microsoft agreements.']]},
  {id:'ibm', name:'IBM', color:'#8fb3ff',
   title:'Smarter IT operations with IBM AIOps.',
   intro:'We implement and run IBM AIOps solutions that use AI to correlate alerts, find root causes faster and automate fixes across complex hybrid environments.',
   items:[
    ['IBM AIOps Services','remote-infrastructure','Deployment, integration with your monitoring tools and ongoing tuning, to cut alert noise and time to resolve.']],
   why:[['Less alert noise','Related alerts grouped into a handful of real incidents.'],
        ['Faster root cause','AI-assisted analysis points engineers to the likely cause.'],
        ['Automated fixes','Runbooks that resolve known problems without waiting for a person.']]}
];
const partnerMenu = () => PARTNERS.map(p => `<li><a href="partner.html#${p.id}">${esc(p.name)}</a></li>`).join('');

// Self-check: every partner link points at a real service page.
for (const p of PARTNERS) for (const [n, id] of p.items) console.assert(SERVICES.some(s => s.id === id), `Partner link ${n} -> missing service ${id}`);

// Shared renderers for both pages.
// Photos come in two sets: img/ suits dark mode, img/light/ suits light mode
const photo = n => `img/${document.documentElement.dataset.mode === 'light' ? 'light/' : ''}${n}.jpg`;
const swapPhotos = () => document.querySelectorAll('img[data-photo]').forEach(i => { i.src = photo(i.dataset.photo); });
addEventListener('modechange', swapPhotos);
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const catOf = s => CATEGORIES.find(c => c.id === s.cat);
const megaMenu = () => CATEGORIES.map(c => `<div><b>${esc(c.name)}</b>${
  SERVICES.filter(s => s.cat === c.id).map(s => `<a href="service.html#${s.id}">${esc(s.name)}</a>`).join('')}</div>`).join('');

// Light/dark toggle, shared by every page: saves the choice and tells the page (e.g. the globe) to redraw.
{
  const root = document.documentElement, btn = document.getElementById('mode');
  const SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/></svg>';
  const show = m => {
    btn.innerHTML = m === 'dark' ? SUN : MOON;
    btn.setAttribute('aria-label', `Switch to ${m === 'dark' ? 'light' : 'dark'} mode`);
  };
  if (btn) {
    show(root.dataset.mode || 'dark');
    btn.addEventListener('click', () => {
      const m = root.dataset.mode === 'light' ? 'dark' : 'light';
      root.dataset.mode = m; show(m);
      try { localStorage.setItem('mode', m); } catch {}
      dispatchEvent(new Event('modechange'));
    });
  }
}

// Solutions menu button, shared by every page: tap or click toggles it, Escape or a click elsewhere closes it
{
  const close = () => document.querySelectorAll('nav li.open').forEach(li => {
    li.classList.remove('open'); li.querySelector('.nav-btn').setAttribute('aria-expanded', 'false');
  });
  document.addEventListener('click', e => {
    const b = e.target.closest('.nav-btn');
    if (b) { const o = !b.parentElement.classList.contains('open'); close(); b.parentElement.classList.toggle('open', o); b.setAttribute('aria-expanded', o); return; }
    if (!e.target.closest('nav li.open .sub') || e.target.closest('a')) close();
    if (e.target.closest('nav a')) { document.getElementById('nav')?.classList.remove('open'); document.getElementById('menu')?.setAttribute('aria-expanded', 'false'); }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}

// Shared footer: built here so every page gets the same one (plain divs: header styles target nav)
{
  const f = document.querySelector('footer'), brand = document.querySelector('header .brand');
  const cols = [
    ['Solutions', CATEGORIES.map(c => [c.name, `service.html#${SERVICES.find(s => s.cat === c.id).id}`])],
    ['Partners', PARTNERS.map(p => [p.name, `partner.html#${p.id}`])],
    ['Company', [['About us', 'index.html#about'], ['Industries', 'index.html#industries'], ['Careers', 'index.html#careers'], ['Contact', 'index.html#contact']]]
  ];
  if (f) f.innerHTML = `<div class="wrap foot">
    <div class="foot-brand"><a class="brand" href="index.html#home">${brand ? brand.innerHTML : 'PandaCorp'}</a>
      <p>Cloud, data and AI infrastructure for businesses that need it to just work.</p>
      <p class="foot-contact"><a href="mailto:hello@pandacorp.example">hello@pandacorp.example</a><a href="tel:+15550102030">+1 555 010 2030</a></p></div>
    ${cols.map(([h, ls]) => `<div><h3>${h}</h3><ul>${ls.map(([n, u]) => `<li><a href="${u}">${esc(n)}</a></li>`).join('')}</ul></div>`).join('')}
  </div>
  <div class="wrap foot-bar"><span>© <span id="yr">${new Date().getFullYear()}</span> PandaCorp. All rights reserved.</span><span>Offices in Mumbai, Bengaluru, Dubai and Singapore</span></div>`;
}

swapPhotos();
