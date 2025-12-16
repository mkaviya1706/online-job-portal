// backend/controllers/interviewController.js

// Expanded mapping of job roles to deep-topic interview notes
// Style: Paragraph + Key Points (bullets) + Examples
// Each entry: { topic: string, notes: `...` } where notes contain paragraphs, Key Points, and Examples
const roleQuestions = {
  "Software Engineer": [
    {
      topic: "JavaScript vs Node.js",
      notes: `
JavaScript is a high-level programming language primarily used for building interactive behavior in browsers. **Node.js** is a runtime environment that uses the V8 engine to run JavaScript outside the browser, enabling server-side development and scripting.

Key Points:
• **JavaScript**: language, used in browsers, DOM manipulation.  
• **Node.js**: runtime + standard library for file system, networking, etc.  
• **Important:** Node.js brings asynchronous, event-driven I/O to JS on the server.

Examples:
• Building a dynamic front-end with React → JavaScript in browser.  
• Creating an API server with Express → Node.js on the backend.
      `,
    },
    {
      topic: "REST API Principles",
      notes: `
A REST (Representational State Transfer) API follows architectural constraints: statelessness, uniform interface, resource-based URIs, and use of standard HTTP verbs. The idea is to treat server-side entities as resources accessed via consistent endpoints.

Key Points:
• Use **GET/POST/PUT/PATCH/DELETE** for CRUD.  
• **Stateless**: each request contains all needed info.  
• Use proper status codes (200, 201, 204, 400, 401, 404, 500).  
• **Important:** Design resources (nouns) not actions (verbs).

Examples:
• GET /users/123 — fetch user.  
• POST /orders — create order with body payload.
      `,
    },
    {
      topic: "State management in React",
      notes: `
React manages UI state locally in components. For complex apps, combine local hooks (useState/useReducer), Context for light global state, and an external store (Redux, Zustand) for predictable centralized state and middleware.

Key Points:
• **useState** for local, simple state.  
• **useReducer** for complex local state transitions.  
• **Context** for passing values down component tree.  
• **Important:** choose tool by scale — don't prematurely add Redux.

Examples:
• Form input states → useState.  
• Auth + user data shared across app → Context or Redux.
      `,
    },
    {
      topic: "Closures in JavaScript",
      notes: `
A closure is a function that retains access to variables from its lexical (outer) scope even when that outer function has finished execution. Closures enable private variables and function factories.

Key Points:
• Closures capture lexical environment.  
• Useful for data privacy, memoization, and callbacks.  
• **Important:** can cause memory retention if large scopes are kept.

Examples:
• function makeCounter() { let count = 0; return () => ++count; }  
• Event handlers accessing outer variables.
      `,
    },
    {
      topic: "Node.js Event Loop",
      notes: `
The event loop is the mechanism Node.js uses to handle non-blocking asynchronous I/O. It processes callbacks, promises, timers, and I/O in phases, enabling concurrency on a single thread by delegating blocking operations to the OS or thread pool.

Key Points:
• Event loop phases: timers, pending callbacks, idle/prepare, poll, check, close.  
• **Important:** long CPU-bound work blocks the loop — use workers.  
• Use asynchronous APIs (callbacks/promises/async-await) to keep loop unblocked.

Examples:
• setTimeout callbacks (timers), network I/O callbacks, fs.readFile (async).
      `,
    },
    {
      topic: "React Lifecycle (Class vs Hooks)",
      notes: `
Class components have lifecycle methods (componentDidMount, componentDidUpdate, componentWillUnmount). Hooks replicate these behaviors: useEffect can run on mount, on update, and during cleanup.

Key Points:
• componentDidMount → useEffect(..., []) for mount.  
• componentDidUpdate → useEffect with dependencies.  
• componentWillUnmount → return cleanup function in useEffect.  
• **Important:** prefer hooks for new code; lifecycle names differ.

Examples:
• Fetching data on mount → useEffect(() => { fetch... }, []).
      `,
    },
    {
      topic: "Promises & async/await",
      notes: `
Promises represent values that may be available now, later, or never. async/await is syntactic sugar over promises enabling clearer asynchronous code. Proper error handling with try/catch and avoiding unhandled rejections is crucial.

Key Points:
• Promise states: pending, fulfilled, rejected.  
• async/await makes code linear; always handle errors.  
• **Important:** avoid mixing callbacks and promises carelessly to prevent callback hell.

Examples:
• const data = await fetch(url).then(r => r.json());  
• Using Promise.all to run parallel async tasks.
      `,
    },
    {
      topic: "Virtual DOM and Reconciliation",
      notes: `
React's Virtual DOM is an in-memory representation of the real DOM. When state changes, React computes a diff between previous and current virtual DOM trees and applies minimal updates to the real DOM via reconciliation.

Key Points:
• Minimizes expensive DOM operations.  
• Reconciliation uses keys in lists for stable identity.  
• **Important:** keys should be stable and unique to avoid re-renders.

Examples:
• Rendering a list with map() and key={item.id} for reconciliation.
      `,
    },
    {
      topic: "Equality Operators: == vs ===",
      notes: `
== performs type coercion before comparison while === checks both type and value without coercion. Use === to avoid unexpected coercion bugs.

Key Points:
• Use **===** for predictable checks.  
• == can produce surprising true values due to coercion rules.  
• **Important:** prefer strict equality in most codebases.

Examples:
• 0 == '0' → true, but 0 === '0' → false.
      `,
    },
    {
      topic: "Higher-order Functions",
      notes: `
Higher-order functions accept other functions as arguments or return them as results. They are central to functional patterns, enabling composition, currying, and code reuse.

Key Points:
• Examples: map, filter, reduce — accept callbacks.  
• Use for abstraction and reusable behavior.  
• **Important:** keep callbacks pure for predictable results.

Examples:
• arr.map(x => x * 2), function compose(f, g) { return x => f(g(x)); }
      `,
    },
    {
      topic: "Designing for Performance (Frontend)",
      notes: `
Performance involves optimizing network payloads, rendering, and computation. Techniques include code-splitting, lazy-loading, memoization, and debouncing/throttling.

Key Points:
• Code-splitting & lazy-loading reduce initial bundle size.  
• Avoid unnecessary re-renders via memoization (React.memo, useMemo).  
• **Important:** measure with profiling tools before optimizing.

Examples:
• Lazy load routes, memoize expensive derived values.
      `,
    },
    {
      topic: "Testing Strategies (Unit, Integration, E2E)",
      notes: `
Testing pyramid: many unit tests, fewer integration tests, and a small set of end-to-end tests. Unit tests cover functions/components; integration tests check module interactions; E2E tests validate full flows.

Key Points:
• Use Jest/RTL for unit & component tests; Cypress or Playwright for E2E.  
• **Important:** keep tests deterministic and fast.  
• Mock external services to isolate failures.

Examples:
• Component unit test with React Testing Library; login flow E2E with Cypress.
      `,
    },
  ],

  "Data Scientist": [
    {
      topic: "Supervised vs Unsupervised Learning",
      notes: `
Supervised learning trains models on labeled data where the desired output is known (classification, regression). Unsupervised learning finds structure in unlabeled data (clustering, dimensionality reduction).

Key Points:
• Supervised → predicts target labels; needs labeled dataset.  
• Unsupervised → finds patterns/structure without labels.  
• **Important:** labeling cost vs exploratory insights from unsupervised methods.

Examples:
• Spam detection → supervised classification.  
• Customer segmentation → unsupervised clustering.
      `,
    },
    {
      topic: "Regression vs Classification",
      notes: `
Regression predicts continuous numeric values; classification predicts discrete categories. Choice of model, loss function, and evaluation metrics differ accordingly.

Key Points:
• Regression metrics: RMSE, MAE, R².  
• Classification metrics: accuracy, precision, recall, F1, ROC-AUC.  
• **Important:** choose metric aligned with business objective (e.g., recall for fraud detection).

Examples:
• House price prediction → regression.  
• Email spam detection → classification.
      `,
    },
    {
      topic: "Overfitting & Regularization",
      notes: `
Overfitting occurs when a model captures noise and learns the training set too well, performing poorly on new data. Regularization (L1/L2), dropout, early stopping, and simpler models help reduce overfitting.

Key Points:
• L1 encourages sparsity; L2 penalizes large weights.  
• Cross-validation helps detect overfitting.  
• **Important:** more complex model isn't always better.

Examples:
• Ridge regression (L2) on high-dimensional data; dropout in neural nets.
      `,
    },
    {
      topic: "Cross-Validation Techniques",
      notes: `
Cross-validation splits data into training and validation folds to estimate generalization. K-fold CV, stratified CV for imbalanced classes, and time-series CV (rolling windows) are common techniques.

Key Points:
• Use **stratified** folds for imbalanced classification.  
• For time-series, preserve temporal order.  
• **Important:** avoid data leakage between folds.

Examples:
• 5-fold CV for general tasks; time-series walk-forward for forecasting.
      `,
    },
    {
      topic: "Feature Engineering",
      notes: `
Feature engineering transforms raw data into inputs that improve model performance: scaling, encoding categorical variables, creating interaction terms, and domain-specific transformations.

Key Points:
• Use one-hot or target encoding for categoricals.  
• Scale numeric features for distance-based models.  
• **Important:** capture domain knowledge via features, but validate impact.

Examples:
• Extracting day-of-week from timestamps; log-transform skewed features.
      `,
    },
    {
      topic: "Dimensionality Reduction & PCA",
      notes: `
Dimensionality reduction reduces feature count to mitigate curse of dimensionality and improve model speed/interpretability. PCA finds orthogonal components capturing variance, but components may lack direct interpretability.

Key Points:
• PCA is unsupervised — preserves variance, not class separation.  
• Use t-SNE or UMAP for visualization, not necessarily for modeling.  
• **Important:** scale data before PCA.

Examples:
• Reduce TF-IDF features via PCA before clustering; visualize embeddings with t-SNE.
      `,
    },
    {
      topic: "Model Evaluation & Metrics",
      notes: `
Selecting the correct evaluation metric is crucial. For imbalanced datasets, accuracy can be misleading — use precision/recall, F1, or AUC. For regression, use RMSE or MAE depending on outlier sensitivity.

Key Points:
• Align metric with business cost (false positives vs false negatives).  
• Use confusion matrix to inspect model errors.  
• **Important:** report multiple metrics for full picture.

Examples:
• Use recall for disease screening (missed cases costly), precision for spam.
      `,
    },
    {
      topic: "Confusion Matrix & Derived Metrics",
      notes: `
Confusion matrix summarizes TP, TN, FP, FN. From it derive precision, recall, specificity, and F1-score. These provide nuanced insights beyond accuracy.

Key Points:
• Precision = TP / (TP+FP).  
• Recall = TP / (TP+FN).  
• **Important:** F1 balances precision and recall for uneven class importance.

Examples:
• Evaluate fraud detection with precision/recall tradeoff.
      `,
    },
    {
      topic: "Neural Networks Basics",
      notes: `
Neural networks are layered models that learn hierarchical representations. Key components: layers, activations, loss functions, and optimizers. They excel at complex pattern recognition but require careful tuning and data.

Key Points:
• Activation functions: ReLU, Sigmoid, Softmax.  
• Optimizers: SGD, Adam.  
• **Important:** scale inputs, use regularization and sufficient data.

Examples:
• CNNs for images, RNNs/Transformers for sequences and language.
      `,
    },
    {
      topic: "Evaluation for Imbalanced Data",
      notes: `
Imbalanced classes require special handling: resampling (oversample minority, undersample majority), synthetic generation (SMOTE), proper metrics (precision/recall), and threshold tuning.

Key Points:
• Stratified sampling preserves class proportions.  
• Threshold selection impacts precision/recall tradeoff.  
• **Important:** validation must reflect production distribution.

Examples:
• Using ROC-curves and precision-recall curves to pick thresholds.
      `,
    },
    {
      topic: "Feature Selection & Importance",
      notes: `
Feature selection reduces irrelevant or redundant features to improve performance and interpretability. Methods: filter (correlation), wrapper (recursive feature elimination), and embedded (tree-based importance).

Key Points:
• Use domain knowledge + statistical methods.  
• Tree-based models give feature importance heuristics.  
• **Important:** validate that removing features doesn't hurt generalization.

Examples:
• RFE with cross-validation to select top-k features.
      `,
    },
    {
      topic: "Time Series Forecasting Basics",
      notes: `
Time series forecasting deals with temporally ordered data where autocorrelation matters. Approaches: classical (ARIMA, Exponential Smoothing) and ML-based (XGBoost with lag features, LSTM, Transformers).

Key Points:
• Preserve temporal order in validation (no random shuffles).  
• Decompose into trend, seasonality, residuals.  
• **Important:** stationarity may be required for certain models.

Examples:
• ARIMA for short-term stable series; Prophet for business forecasting.
      `,
    },
    {
      topic: "Productionizing ML Models",
      notes: `
Moving models to production requires packaging, versioning, monitoring, and reproducibility. Consider model serving (REST/gRPC), A/B testing, drift detection, and retraining pipelines.

Key Points:
• Use CI/CD for model and data pipelines.  
• Monitor performance and data distribution (data drift).  
• **Important:** log inputs/outputs for debugging & compliance.

Examples:
• Serve model via Flask/FastAPI or use managed endpoints (SageMaker, Vertex AI).
      `,
    },
    {
      topic: "Bias, Fairness & Ethics",
      notes: `
ML systems can perpetuate or amplify bias if trained on biased data. Evaluate fairness across groups, mitigate bias in features or labels, and ensure transparency for stakeholders.

Key Points:
• Measure disparate impact and group metrics.  
• Consider explainability tools (SHAP, LIME).  
• **Important:** regulatory and ethical considerations in sensitive domains.

Examples:
• Auditing a hiring model for demographic bias and adjusting features.
      `,
    },
  ],

  "HR Manager": [
    {
      topic: "Conflict Resolution Between Employees",
      notes: `
Handling employee conflicts requires active listening, neutrality, and structured mediation. The goal is to understand root causes, facilitate communication, and agree on actionable solutions.

Key Points:
• Investigate facts, listen to both sides.  
• Use private, structured mediation sessions.  
• **Important:** document outcomes and follow up.

Examples:
• Mediated one-on-one sessions with agreed improvement steps and timelines.
      `,
    },
    {
      topic: "Structured Hiring Strategies",
      notes: `
Structured hiring involves standardized interview rubrics, skills assessments, and scoring to reduce bias and improve quality of hire. Use role-specific tests and calibrated interviewers.

Key Points:
• Use competency-based questions and scorecards.  
• Combine technical assessments with cultural-fit evaluation.  
• **Important:** train interviewers to reduce unconscious bias.

Examples:
• Pair coding for developers, work-sample tests for designers.
      `,
    },
    {
      topic: "Employee Onboarding Best Practices",
      notes: `
A strong onboarding program accelerates new hire productivity and retention. Include orientation, role clarity, mentorship, and early check-ins.

Key Points:
• Provide clear goals and access to systems.  
• Assign buddies or mentors.  
• **Important:** onboarding extends beyond first week—design 30/60/90-day plans.

Examples:
• 30/60/90-day objectives, regular feedback checkpoints.
      `,
    },
    {
      topic: "Measuring Employee Satisfaction",
      notes: `
Employee satisfaction can be measured via surveys (eNPS, engagement surveys), one-on-one conversations, and performance indicators like retention and internal mobility.

Key Points:
• Use anonymous surveys and pulse checks.  
• Follow up on survey findings with action plans.  
• **Important:** measure both sentiment and behavioral indicators.

Examples:
• Quarterly engagement survey + action items from leadership.
      `,
    },
    {
      topic: "Managing Underperformance",
      notes: `
Address underperformance by diagnosing causes, giving clear feedback, setting measurable improvement plans, offering training, and tracking progress. If no improvement, follow fair performance management procedures.

Key Points:
• Use documented performance improvement plans (PIP).  
• Provide coaching and skill-building opportunities.  
• **Important:** fairness, documentation, and consistency.

Examples:
• PIP with SMART goals and weekly reviews.
      `,
    },
    {
      topic: "Diversity, Equity & Inclusion (DEI)",
      notes: `
DEI involves creating policies and practices that ensure fair treatment and representation. Initiatives include bias-free hiring, inclusive policies, mentoring, and measuring outcomes.

Key Points:
• Inclusive job descriptions and diverse interview panels.  
• Measure representation and retention by group.  
• **Important:** DEI is continuous — requires leadership buy-in.

Examples:
• Unconscious bias training and diverse candidate slates.
      `,
    },
    {
      topic: "Employee Retention Strategies",
      notes: `
Retain employees with career development, recognition programs, competitive compensation, and supportive culture. Understand reasons for leaving via exit interviews and act on feedback.

Key Points:
• Provide career paths and learning budgets.  
• Use recognition programs to reinforce behaviors.  
• **Important:** compensation + meaningful work + manager quality drive retention.

Examples:
• Internal mobility programs and learning stipends.
      `,
    },
    {
      topic: "Labor Law Compliance",
      notes: `
HR must stay updated on local labor laws, contracts, leave policies, and termination procedures. Regular audits and legal counsel reduce compliance risk.

Key Points:
• Keep employee handbook updated.  
• Conduct periodic policy audits.  
• **Important:** consult legal counsel for layoffs or complex disputes.

Examples:
• Ensuring statutory benefits and accurate payroll deductions.
      `,
    },
    {
      topic: "Performance Management Systems",
      notes: `
Modern performance management focuses on continuous feedback, objective goal setting (OKRs), and development conversations rather than annual ratings only.

Key Points:
• Use frequent check-ins and objective KPIs.  
• Link development plans to performance reviews.  
• **Important:** transparency and coaching mindset improve outcomes.

Examples:
• Quarterly OKR reviews and monthly 1:1s.
      `,
    },
    {
      topic: "Handling Layoffs with Empathy",
      notes: `
When layoffs are necessary, communicate transparently, provide support (severance, outplacement), and treat affected employees with dignity while balancing business needs.

Key Points:
• Clear, compassionate messaging to affected and remaining staff.  
• Offer support services and fair severance.  
• **Important:** maintain legal compliance and document decisions.

Examples:
• Organized FAQs for impacted employees and manager scripts.
      `,
    },
    {
      topic: "Onboarding Remote Employees",
      notes: `
Remote onboarding should include equipment provisioning, clear technical setup guides, virtual buddy programs, and scheduled check-ins to build relationships despite distance.

Key Points:
• Provide digital access and equipment early.  
• Schedule relationship-building meetings.  
• **Important:** create an inclusive remote culture intentionally.

Examples:
• Virtual welcome sessions and paired shadowing.
      `,
    },
    {
      topic: "HR Analytics & People Insights",
      notes: `
Use HR analytics to inform hiring, retention, and engagement strategies. Key metrics: time-to-hire, turnover rate, engagement scores, and internal mobility rates.

Key Points:
• Base decisions on data, not only anecdotes.  
• Visualize trends and correlate with business outcomes.  
• **Important:** ensure privacy and ethical use of people data.

Examples:
• Using dashboards to track attrition hotspots and skill gaps.
      `,
    },
  ],

  "Product Manager": [
    {
      topic: "Prioritizing Product Features (RICE, MoSCoW)",
      notes: `
Feature prioritization frameworks (RICE, MoSCoW) help balance impact, effort, and strategic alignment. RICE scores features by Reach, Impact, Confidence, and Effort to compute priority.

Key Points:
• RICE: quantitative prioritization.  
• MoSCoW: Must/Should/Could/Won’t for scope decisions.  
• **Important:** combine data, user feedback, and strategy.

Examples:
• Using RICE to rank growth experiments vs reliability work.
      `,
    },
    {
      topic: "Defining Product Success & KPIs",
      notes: `
Define measurable KPIs aligned with business and user outcomes: retention, activation, conversion, revenue, and NPS. Successful definitions include baseline and target values.

Key Points:
• Choose leading (activation) and lagging (revenue) indicators.  
• Track cohort metrics to understand retention.  
• **Important:** align KPIs with company objectives.

Examples:
• DAU/MAU ratio, 30-day retention, conversion funnel rates.
      `,
    },
    {
      topic: "Roadmap Planning",
      notes: `
Roadmaps translate strategy into time-bound plans with prioritized initiatives. Keep them outcome-focused, update based on feedback and metrics, and communicate trade-offs clearly.

Key Points:
• Focus on outcomes, not features.  
• Iterate roadmap regularly with stakeholders.  
• **Important:** be transparent about assumptions and dependencies.

Examples:
• Quarterly themes like “Improve onboarding” with measurable targets.
      `,
    },
    {
      topic: "MVP (Minimum Viable Product)",
      notes: `
An MVP delivers the smallest set of features that provide value and enable learning. The goal is to validate hypotheses quickly with minimal investment.

Key Points:
• Build to learn, not to be perfect.  
• **Important:** define success criteria before launching MVP.  
• Use qualitative and quantitative feedback to iterate.

Examples:
• A landing page + signup to validate demand before full product build.
      `,
    },
    {
      topic: "Handling Scope Creep",
      notes: `
Control scope creep by maintaining a prioritized backlog, enforcing change control, and ensuring new work aligns to OKRs or roadmap priorities.

Key Points:
• Use a product owner to gate changes.  
• Communicate cost of added scope to stakeholders.  
• **Important:** document decisions and trade-offs.

Examples:
• Freezing features for a release and scheduling new requests to next sprint.
      `,
    },
    {
      topic: "Working with Engineering Teams",
      notes: `
Collaboration requires clear user stories, acceptance criteria, and prioritization. Regular ceremonies (standups, sprint planning) and an understanding of technical constraints build trust.

Key Points:
• Write crisp user stories with clear definitions of done.  
• Respect engineering estimates and capacity.  
• **Important:** balance product needs with technical debt management.

Examples:
• Pairing product manager and tech lead to scope an epic.
      `,
    },
    {
      topic: "Collecting Customer Feedback",
      notes: `
Gather feedback through interviews, surveys, analytics, support tickets, and usability testing. Triangulate signals to prioritize actionable user problems.

Key Points:
• Use both qualitative and quantitative inputs.  
• Validate hypotheses with experiments when possible.  
• **Important:** route feedback to the backlog with context.

Examples:
• Running usability sessions on new onboarding flow.
      `,
    },
    {
      topic: "Roadmap Metrics & Tracking",
      notes: `
Track progress against roadmap through leading indicators (feature adoption) and business metrics. Use dashboards to show impact of shipped work and inform future prioritization.

Key Points:
• Measure adoption, satisfaction, and retention post-launch.  
• **Important:** iterate based on metric-driven insights.

Examples:
• A/B testing an onboarding change and measuring 7-day retention lift.
      `,
    },
    {
      topic: "Writing Effective Product Requirements",
      notes: `
Good requirements are user-centered, concise, and include acceptance criteria and success metrics. Avoid overly prescriptive technical instructions unless necessary.

Key Points:
• Focus on user problems and outcomes.  
• Include clear acceptance tests for QA.  
• **Important:** keep requirements collaborative with engineering & design.

Examples:
• User story: “As a user, I want X so that Y” with test cases.
      `,
    },
    {
      topic: "Balancing Business vs Customer Needs",
      notes: `
Align product strategy by weighing customer value against business viability. Use OKRs to reconcile competing priorities and set clear success measures.

Key Points:
• Map features to business outcomes and user value.  
• Make trade-offs explicit with stakeholders.  
• **Important:** short-term revenue should not permanently harm product experience.

Examples:
• Choosing between a monetization feature and a retention fix based on ROI and risk.
      `,
    },
    {
      topic: "Go-to-Market Strategy",
      notes: `
A GTM strategy includes target segments, distribution channels, pricing, and launch plan. Coordinate marketing, sales, and customer success to ensure adoption.

Key Points:
• Define target audience and value proposition.  
• Prepare enablement materials and metrics.  
• **Important:** align launch timing with capacity to support demand.

Examples:
• Beta launch to power users before broad release.
      `,
    },
    {
      topic: "Experimentation & A/B Testing",
      notes: `
A/B testing validates product changes using randomized experiments measured by statistical metrics. Proper sample sizes, clear metrics, and guardrails against peeking are essential.

Key Points:
• Define primary metric and guardrail metrics.  
• Ensure sufficient sample size and test duration.  
• **Important:** avoid false positives by using correct statistical methods.

Examples:
• Testing a new CTA copy and measuring conversion lift.
      `,
    },
  ],

  "DevOps Engineer": [
    {
      topic: "CI/CD Fundamentals",
      notes: `
CI/CD automates building, testing, and deploying code. Continuous Integration ensures code changes are regularly integrated and tested; Continuous Delivery/Deployment automates release to environments.

Key Points:
• Automate builds and tests on every commit.  
• Use pipelines with stages: build → test → deploy.  
• **Important:** fast feedback loops reduce integration risk.

Examples:
• GitHub Actions or Jenkins pipeline running unit tests and deployments.
      `,
    },
    {
      topic: "Infrastructure as Code (IaC)",
      notes: `
IaC describes infrastructure using declarative code (Terraform, CloudFormation) enabling versioning, review, and reproducibility. Treat infra as software with the same best practices.

Key Points:
• Use modules for reuse and state management for tracking.  
• **Important:** plan changes and review diffs before apply.  
• Keep secrets out of code (use vaults/secret managers).

Examples:
• Terraform for provisioning VPCs, subnets, and managed databases.
      `,
    },
    {
      topic: "Containers vs Orchestration (Docker & Kubernetes)",
      notes: `
Docker packages apps into lightweight containers. Kubernetes orchestrates container deployment, scaling, and management across clusters, providing services like rolling updates and self-healing.

Key Points:
• Containers provide consistent runtime environments.  
• Kubernetes provides orchestration, service discovery, and scaling.  
• **Important:** design apps as stateless where possible for resilience.

Examples:
• Dockerizing a microservice; deploying with Helm charts on Kubernetes.
      `,
    },
    {
      topic: "High Availability & Fault Tolerance",
      notes: `
Design systems with redundancy, failover strategies, and health checks. Use load balancers, multi-zone deployments, and automatic recovery to minimize downtime.

Key Points:
• Use replication and health probes.  
• Design for graceful degradation.  
• **Important:** practice failover procedures (chaos engineering).

Examples:
• Multi-AZ deployments with active-load balancing and backup strategies.
      `,
    },
    {
      topic: "Monitoring, Logging & Alerting",
      notes: `
Observability combines metrics, logs, and traces to diagnose issues and monitor system health. Use alerting thresholds and runbooks to respond quickly to incidents.

Key Points:
• Use Prometheus/Grafana for metrics, ELK/Fluentd for logs, Jaeger for traces.  
• Define SLOs and SLIs to align expectations.  
• **Important:** alerts should be actionable with clear escalation.

Examples:
• Alert when error rate > threshold and auto-create incident with context.
      `,
    },
    {
      topic: "Blue-Green & Canary Deployments",
      notes: `
Safe deployment strategies minimize risk: blue-green switches traffic between environments, canary releases roll out to a subset of users while monitoring impact.

Key Points:
• Canary allows progressive rollouts and quick rollback.  
• Blue-Green enables zero-downtime replacements.  
• **Important:** telemetry drives rollout decisions.

Examples:
• Deploy new version to 5% of users; monitor metrics before full rollout.
      `,
    },
    {
      topic: "Git Strategies: Merge vs Rebase",
      notes: `
Merging preserves branch history by creating merge commits; rebasing rewrites commits to produce a linear history. Choose strategy based on team workflows and collaboration needs.

Key Points:
• Merge is safe for shared branches.  
• Rebase creates clean history for feature branches (avoid after shared push).  
• **Important:** communicate and document chosen workflow.

Examples:
• Feature branch rebased onto main before merge to keep history linear.
      `,
    },
    {
      topic: "Configuration Management & Secrets",
      notes: `
Manage configuration separately from code and use secret stores (Vault, AWS Secrets Manager). Avoid secrets in repos and provide secure access control.

Key Points:
• Use environment variables or secret managers at runtime.  
• Rotate secrets and audit access.  
• **Important:** treat secrets as privileged assets.

Examples:
• Storing DB credentials in AWS Secrets Manager and injecting at deploy.
      `,
    },
    {
      topic: "Automated Backups & Disaster Recovery",
      notes: `
Implement regular backups, test restores, and define recovery time/objectives (RTO/RPO). Plan for infrastructure and data recovery across failure scenarios.

Key Points:
• Automate backup schedules and retention policies.  
• Test restore procedures periodically.  
• **Important:** include DR plans as part of incident response.

Examples:
• Nightly DB snapshots and weekly restore drills.
      `,
    },
    {
      topic: "Security Best Practices for DevOps",
      notes: `
Integrate security into the pipeline (DevSecOps): static analysis, dependency scanning, container image scanning, and runtime protections help reduce vulnerabilities.

Key Points:
• Shift-left security: scans during CI.  
• Keep dependencies up to date and scan for CVEs.  
• **Important:** RBAC and least privilege for infrastructure access.

Examples:
• Automated SAST checks and SBOM generation in CI.
      `,
    },
    {
      topic: "Scaling Strategies",
      notes: `
Scale horizontally (more instances) or vertically (bigger instances) depending on application architecture. Use autoscaling, caching, and database sharding where appropriate.

Key Points:
• Horizontal scaling is preferred for stateless services.  
• Use caching layers (Redis, CDN) for performance.  
• **Important:** identify bottlenecks before scaling.

Examples:
• Autoscale web tier on CPU/memory metrics; cache frequent queries.
      `,
    },
    {
      topic: "CI/CD Observability & Rollbacks",
      notes: `
Observe deployments using rollout metrics and have automated rollbacks or quick manual rollback processes based on health checks and error rates.

Key Points:
• Define rollback criteria and automate when possible.  
• Keep previous artifacts available for rollback.  
• **Important:** never deploy without monitoring in place.

Examples:
• Automated rollback when error rate spikes post-deploy.
      `,
    },
  ],

  "UI/UX Designer": [
    {
      topic: "UX vs UI — Core Differences",
      notes: `
UX (User Experience) focuses on the entire experience a user has with a product: usability, flows, and satisfaction. UI (User Interface) focuses on visual design, interaction details, and visual consistency.

Key Points:
• UX = research, flows, wireframes; UI = visual design, components.  
• Both must collaborate to create usable and delightful products.  
• **Important:** good UI without UX will still frustrate users.

Examples:
• UX: user journey mapping; UI: designing a consistent button system.
      `,
    },
    {
      topic: "Design Tools & Workflow",
      notes: `
Common design tools include Figma, Sketch, Adobe XD. Workflows typically follow research → wireframes → prototypes → usability testing → Handoff to devs.

Key Points:
• Use components and design systems for consistency.  
• Prototype early to validate interactions.  
• **Important:** document interaction specs for developers.

Examples:
• Building interactive prototypes in Figma to test onboarding flows.
      `,
    },
    {
      topic: "Conducting User Research",
      notes: `
User research methods: interviews, surveys, contextual inquiry, and usability testing. Research validates hypotheses and surfaces pain points before design investment.

Key Points:
• Choose methods that fit stage: generative vs evaluative research.  
• Synthesize findings into personas and jobs-to-be-done.  
• **Important:** recruit representative users for validity.

Examples:
• Conducting 5–8 moderated usability tests for early prototypes.
      `,
    },
    {
      topic: "Wireframing and Prototyping",
      notes: `
Wireframes provide low-fidelity structure, while prototypes simulate interactions. Start with low-fidelity to iterate quickly and increase fidelity as requirements solidify.

Key Points:
• Use grayscale wireframes to focus on layout and flow.  
• Prototypes allow testing flows and micro-interactions.  
• **Important:** validate assumptions with real users.

Examples:
• Clickable prototype of checkout to test drop-off points.
      `,
    },
    {
      topic: "Usability Testing",
      notes: `
Usability testing identifies friction by watching real users complete tasks. Tests can be moderated or unmoderated and provide actionable insights to prioritize fixes.

Key Points:
• Define clear tasks and success metrics.  
• Observe behavior rather than rely solely on verbal explanations.  
• **Important:** iterate and retest after changes.

Examples:
• Measuring task completion rate for sign-up flow and iterating to reduce steps.
      `,
    },
    {
      topic: "Accessibility & WCAG",
      notes: `
Accessibility ensures products are usable by people with disabilities. Follow WCAG guidelines: color contrast, keyboard navigation, ARIA attributes, and semantic HTML.

Key Points:
• Use semantic HTML and provide alternative text for images.  
• Ensure color contrast and keyboard accessibility.  
• **Important:** accessibility improves UX for all users.

Examples:
• Running accessibility audits and fixing ARIA roles and focus order.
      `,
    },
    {
      topic: "Design Systems & Component Libraries",
      notes: `
Design systems are collections of UI components and guidelines for consistent product design. They reduce duplication, speed up development, and ensure brand consistency.

Key Points:
• Include tokens (colors, spacing), components, and usage guidelines.  
• Maintain versioning and governance for the system.  
• **Important:** involve engineering for shared ownership.

Examples:
• Building a Figma library and a matching component library in code.
      `,
    },
    {
      topic: "Interaction Design Principles",
      notes: `
Interaction design focuses on how users interact with interfaces: affordances, feedback, and usability heuristics. Aim to make interactions discoverable and predictable.

Key Points:
• Provide immediate feedback on user actions.  
• Use consistent affordances and clear affordances for clickable elements.  
• **Important:** micro-interactions enhance perceived quality.

Examples:
• Button state changes and subtle animations on success/failure.
      `,
    },
    {
      topic: "Measuring Design Impact",
      notes: `
Use metrics like task completion, time-on-task, conversion, and NPS to measure design success. Combine qualitative insights from tests with quantitative analytics.

Key Points:
• Define metrics tied to business goals.  
• A/B test design variations when feasible.  
• **Important:** iterate design based on both data and user feedback.

Examples:
• Tracking conversion lift after simplifying form fields.
      `,
    },
    {
      topic: "Collaborating with Developers",
      notes: `
Handoff requires clear specs, assets, and communication. Provide tokens, spacing rules, and behavior descriptions; participate in implementation reviews to ensure fidelity.

Key Points:
• Use inspect tools and exportable assets.  
• Provide acceptance criteria and edge-case behavior.  
• **Important:** maintain open feedback loops during development.

Examples:
• Shared Figma prototypes with annotated interactions for dev handoff.
      `,
    },
    {
      topic: "Mobile-first & Responsive Design",
      notes: `
Design mobile-first to prioritize essential content and then scale up for larger screens. Consider touch targets, performance, and progressive enhancement.

Key Points:
• Prioritize content hierarchy for small screens.  
• Ensure breakpoints and fluid layouts for responsiveness.  
• **Important:** test on real devices for accuracy.

Examples:
• Designing a responsive navbar that collapses into a hamburger menu on mobile.
      `,
    },
    {
      topic: "Storytelling & UX Writing",
      notes: `
Microcopy and content shape user perception and reduce friction. Clear error messages, helpful CTAs, and consistent tone improve UX.

Key Points:
• Write concise, action-oriented microcopy.  
• Use user-centered language and reduce jargon.  
• **Important:** align copy with brand voice and accessibility.

Examples:
• Clear error text that explains how to fix input problems.
      `,
    },
  ],
};

// 👉 GET /api/interview/questions/:role
export const getInterviewQuestions = async (req, res) => {
  try {
    const { role } = req.params;

    // Case-insensitive match
    const roleKey = Object.keys(roleQuestions).find(
      (key) => key.toLowerCase() === (role || "").toLowerCase()
    );

    const questions = roleKey
      ? roleQuestions[roleKey]
      : [
          {
            topic: "Tell me about yourself",
            notes: `
Use a concise pitch that covers your background, strongest skills, recent achievements, and what you want next in your career.

Key Points:
• Keep it to ~60-90 seconds.  
• Emphasize outcomes and measurable achievements.  
• **Important:** tailor to the role you're interviewing for.

Examples:
• "I'm a software engineer with 4 years building scalable APIs; recently reduced response times by 40%..."
            `,
          },
          {
            topic: "Why should we hire you?",
            notes: `
Tie your unique strengths to the company's needs: show impact, cultural fit, and eagerness to contribute.

Key Points:
• Highlight specific accomplishments.  
• Show research into the company's problems/needs.  
• **Important:** end with enthusiasm and clear value.

Examples:
• "My combined experience in X and Y will help accelerate your migration to Z..."
            `,
          },
        ];

    res.status(200).json({
      success: true,
      role: role || "Unknown",
      questions,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
