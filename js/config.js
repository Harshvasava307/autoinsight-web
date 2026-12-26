/**
 * Centralized configuration and data for the AutoInsight AI static website.
 * Edit GitHub links, feature statuses, roadmap stages, architecture layers,
 * and documentation content here without modifying HTML structure.
 */

window.AUTOINSIGHT_CONFIG = {
  site: {
    projectName: 'AutoInsight AI',
    version: '1.0.0',
    description:
      'AutoInsight AI is a Python-based desktop application designed to automate data understanding, statistical analysis, interactive visualization, machine learning, and reporting.',
    // Replace placeholder URLs with your real repository before publishing.
    githubUrl: 'https://github.com/Harshvasava307/autoinsight-web',
    isGithubPlaceholder: false,
    contactUrl: 'https://github.com/Harshvasava307/autoinsight-web/issues',
    isContactPlaceholder: false,
    documentationUrl: 'documentation.html',
    canonicalBaseUrl: '',
  },

  workflowSteps: [
    {
      id: 'import',
      step: 'Step 1',
      title: 'Import Dataset',
      status: 'Available',
      module: 'core/data_loader.py',
      summary:
        'Load local CSV files or multi-worksheet Excel (.xlsx, .xls) workbooks. Each worksheet becomes an independently selectable dataset in the workspace.',
    },
    {
      id: 'understand',
      step: 'Step 2',
      title: 'Understand Data',
      status: 'Available',
      module: 'core/data_profiler.py · core/schema_detector.py',
      summary:
        'Profile dimensions, missingness, duplicates, and numeric quartiles; infer logical types, semantic roles, primary-key candidates, dataset category, and candidate cross-table relationships.',
    },
    {
      id: 'prepare',
      step: 'Step 3',
      title: 'Prepare Data',
      status: 'Available',
      module: 'core/memory_optimizer.py · engines/ml_preprocessor.py',
      summary:
        'Downcast integer dtypes safely to reduce memory usage and apply leakage-free imputation, scaling, one-hot encoding, and datetime expansion when running ML pipelines.',
    },
    {
      id: 'analyze',
      step: 'Step 4',
      title: 'Analyze Data',
      status: 'Available',
      module: 'engines/analysis_engine.py · engines/ml_pipeline.py',
      summary:
        'Run six statistical/analytical engines (statistics, aggregations, distributions, outliers, correlations, cross-analysis) plus optional Auto-ML regression, classification, or clustering.',
    },
    {
      id: 'insights',
      step: 'Step 5',
      title: 'Generate Insights',
      status: 'Available',
      module: 'engines/insights_engine.py · engines/qa_engine.py',
      summary:
        'Synthesize anomalies and computed metrics into prioritized plain-English insights, executive briefings, and interactive natural-language Q&A.',
    },
    {
      id: 'review',
      step: 'Step 6',
      title: 'Review Results',
      status: 'Available',
      module: 'visualization/* · reporting/*',
      summary:
        'Inspect interactive offline Plotly dashboards in Chart Studio and export formatted PDF or multi-sheet Excel BI reports.',
    },
  ],

  featureSections: [
    {
      id: 'data-import',
      category: '1. Data Import and Accessibility',
      summary:
        'Local-first ingestion for tabular business files, with planned expansion toward database connectors.',
      features: [
        {
          title: 'CSV & Multi-Sheet Excel Ingestion',
          explanation:
            'Imports CSV files and splits every worksheet inside .xlsx and .xls workbooks into named datasets for inspection.',
          useCase:
            'Load a multi-tab monthly workbook (Orders, Customers, Products) in one action without manual file splitting.',
          status: 'Available',
          moduleRef: 'core/data_loader.py',
        },
        {
          title: 'Background Workflow Execution & Cancellation',
          explanation:
            'Executes memory optimization, schema detection, statistical engines, optional Auto-ML, and insights off the UI thread via QThread.',
          useCase:
            'Analyze tens of thousands of rows while keeping the desktop interface responsive with progress updates and cancellation.',
          status: 'Available',
          moduleRef: 'app/workers.py · core/workflow_engine.py',
        },
        {
          title: 'Direct SQL & Cloud Database Connectors',
          explanation:
            'Connect directly to external relational databases (e.g., PostgreSQL, MySQL) without exporting flat CSVs first.',
          useCase: 'Query staging analytics tables directly from a local desktop workspace.',
          status: 'Planned',
          moduleRef: 'Roadmap Extension',
        },
      ],
    },
    {
      id: 'relational-support',
      category: '2. Relational Dataset Support',
      summary:
        'Detects candidate keys and cross-table relationships across imported sheets, while full automated multi-table joining remains future work.',
      features: [
        {
          title: 'Primary-Key Candidate Flagging',
          explanation:
            'Evaluates column uniqueness and missingness during schema detection to surface likely key columns.',
          useCase:
            'Quickly identify whether customer_id or order_id behaves as a unique identifier in an unfamiliar export.',
          status: 'Available',
          moduleRef: 'core/schema_detector.py',
        },
        {
          title: 'Cross-Dataset Relationship Detection',
          explanation:
            'Compares same-named columns across loaded datasets (sampling up to 20,000 non-null values) to estimate overlap and candidate cardinality.',
          useCase:
            'Surface one-to-many or many-to-one key candidates between an Orders sheet and a Customers sheet.',
          status: 'Available',
          moduleRef: 'core/relationship_detector.py',
        },
        {
          title: 'Automated Multi-Table Joins & Query Planning',
          explanation:
            'Automatically merge related tables across different column names and plan cross-table analytical queries.',
          useCase:
            'Combine Orders and Customers into a single unified analytical view after validating relationship keys.',
          status: 'Planned',
          moduleRef: 'Documented Future Work (README Phase 2 Notes)',
        },
      ],
    },
    {
      id: 'denormalized-support',
      category: '3. Denormalized Dataset Support',
      summary:
        'Full end-to-end profiling, analytics, visualization, ML, and reporting for single flat tables.',
      features: [
        {
          title: 'Single-Table End-to-End Pipeline',
          explanation:
            'Runs profiling, semantic typing, statistical summaries, outlier checks, visualizations, and insights directly on flat datasets.',
          useCase:
            'Analyze a single exported CRM, sales ledger, or survey CSV from raw upload to executive PDF in minutes.',
          status: 'Available',
          moduleRef: 'core/workflow_engine.py',
        },
        {
          title: 'Memory Optimization for Larger Flat Tables',
          explanation:
            'Safely downcasts integer dtypes (with optional categorical conversion) and reports before/after memory usage.',
          useCase:
            'Reduce RAM footprint on 50k+ row flat datasets before running statistical and ML pipelines.',
          status: 'Available',
          moduleRef: 'core/memory_optimizer.py',
        },
      ],
    },
    {
      id: 'data-understanding',
      category: '4. Data Understanding',
      summary: 'Automated schema inference, semantic labeling, and statistical profiling.',
      features: [
        {
          title: 'Dataset Dimension & Quality Profiler',
          explanation:
            'Reports row/column counts, physical types, missing counts, duplicate rows, unique counts, quartiles, IQR, and top frequent values.',
          useCase: 'Spot duplicate records and sparse columns immediately after importing a raw file.',
          status: 'Available',
          moduleRef: 'core/data_profiler.py',
        },
        {
          title: 'Logical Type, Semantic Role & Dataset Classifier',
          explanation:
            'Infers logical types (numeric, numeric-text, categorical, datetime, boolean, text, empty), semantic roles, and dataset category (transaction, customer, product, inventory, reference, analytical).',
          useCase:
            'Distinguish revenue, price, quantity, date, and identifier columns automatically to guide downstream charts.',
          status: 'Available',
          moduleRef: 'core/schema_detector.py',
        },
      ],
    },
    {
      id: 'data-preparation',
      category: '5. Data Preparation',
      summary: 'Automated preprocessing for modeling, plus planned interactive cleaning controls.',
      features: [
        {
          title: 'Leakage-Free ML Preprocessing Pipeline',
          explanation:
            'Builds a scikit-learn ColumnTransformer with median/mode imputation, numeric scaling, one-hot encoding, and datetime feature expansion.',
          useCase:
            'Prepare mixed numeric, categorical, and date columns for regression or classification without target leakage.',
          status: 'Available',
          moduleRef: 'engines/ml_preprocessor.py',
        },
        {
          title: 'Interactive Data Cleaning & Transformation Editor',
          explanation:
            'GUI controls for users to manually drop columns, filter rows, rename fields, or save cleaned dataset copies.',
          useCase:
            'Interactively resolve formatting anomalies or filter out test records before running an analysis.',
          status: 'Planned',
          moduleRef: 'Planned UI Enhancement',
        },
      ],
    },
    {
      id: 'automated-analysis',
      category: '6. Automated Analysis',
      summary: 'Six specialized analytical engines unified under a single orchestrator.',
      features: [
        {
          title: 'Descriptive Statistics, Distributions & Outliers',
          explanation:
            'Computes central tendency, variance, skewness, kurtosis, P1–P99 percentiles, frequency histograms, and IQR / Z-score anomalies.',
          useCase:
            'Inspect skewed revenue distributions and isolate extreme invoice outliers with contextual row samples.',
          status: 'Available',
          moduleRef: 'engines/statistics_engine.py · distribution_engine.py · outlier_engine.py',
        },
        {
          title: 'Aggregations, Correlations & Cross-Tabulations',
          explanation:
            'Generates schema-aware grouped business summaries, monthly trends, Pearson/Spearman matrices with p-values, and automated pivot tables.',
          useCase: 'Compare monthly revenue growth and examine numeric correlations across categories.',
          status: 'Available',
          moduleRef: 'engines/aggregation_engine.py · correlation_engine.py · cross_analysis_engine.py',
        },
      ],
    },
    {
      id: 'ml-capabilities',
      category: '7. Machine Learning Capabilities',
      summary: 'Guided predictive experimentation powered by scikit-learn with validation caveats.',
      features: [
        {
          title: 'ML Opportunity Detection & Task Framing',
          explanation:
            'Inspects schema and data characteristics to suggest regression, classification, or clustering targets while excluding identifiers and flagging small or imbalanced datasets.',
          useCase:
            'Identify feasible predictive targets automatically without writing boilerplate scikit-learn code.',
          status: 'Available',
          moduleRef: 'engines/ml_opportunity_detector.py',
        },
        {
          title: 'Multi-Model Training, Evaluation & Feature Importance',
          explanation:
            'Trains Linear/Ridge/Tree/Forest/Boosting regressors and classifiers plus K-Means/Ward clustering with hold-out & CV validation, overfitting warnings, and aggregated feature importances.',
          useCase:
            'Compare baseline models using R², RMSE, MAE, F1, or Silhouette score before interpreting key drivers.',
          status: 'Available',
          moduleRef: 'engines/ml_pipeline.py · model_evaluator.py · feature_importance.py',
        },
      ],
    },
    {
      id: 'insight-generation',
      category: '8. Insight Generation',
      summary: 'Deterministic metric-grounded narratives and plain-English dataset Q&A.',
      features: [
        {
          title: 'Prioritized Insights & Anomaly Briefing',
          explanation:
            'Synthesizes statistical, outlier, concentration, missingness, and ML findings into Critical/High/Medium/Low priorities with evidence strings and correlation-vs-causation caveats.',
          useCase:
            'Surface month-over-month drops, high missingness columns, or dominant customer segments in plain language.',
          status: 'Available',
          moduleRef: 'engines/insights_engine.py · engines/anomaly_engine.py',
        },
        {
          title: 'Natural-Language Dataset Q&A ("Ask Your Data")',
          explanation:
            'Answers plain-English questions about top/bottom performers, averages, trends, correlations, outliers, and ML drivers with supporting tables and honest fallbacks.',
          useCase:
            'Ask "What are the top categories by revenue?" directly inside the AI Insights tab.',
          status: 'Available',
          moduleRef: 'engines/qa_engine.py · app/components/insights_panel.py',
        },
      ],
    },
    {
      id: 'reporting-results',
      category: '9. Reporting and Results',
      summary: 'Interactive offline dashboards plus one-click executive PDF and multi-sheet Excel exports.',
      features: [
        {
          title: 'Interactive Plotly Dashboard & Chart Studio',
          explanation:
            'Renders an embedded executive dashboard with KPI cards, up to 6 auto-selected charts, live filters, and a customizable Chart Studio with HTML export (plus PNG/SVG/PDF with optional Kaleido).',
          useCase:
            'Explore distributions and category breakdowns interactively or export a standalone offline HTML dashboard.',
          status: 'Available',
          moduleRef: 'visualization/dashboard_generator.py · chart_generator.py',
        },
        {
          title: 'Automated PDF & Multi-Sheet Excel Reports',
          explanation:
            'Builds 4 report templates (Full BI, Executive Summary, Sales & Revenue Performance, Technical & ML Analytics) via ReportLab PDF and OpenPyXL workbooks with native charts.',
          useCase:
            'Export a formatted executive PDF and structured multi-sheet Excel workbook for stakeholder review.',
          status: 'Available',
          moduleRef: 'reporting/report_builder.py · pdf_generator.py · excel_generator.py',
        },
        {
          title: 'Project & Session History UI Integration',
          explanation:
            'Expose the existing SQLite HistoryManager backend directly in the desktop interface for browsing past sessions and saved exports.',
          useCase:
            'Reopen previous analysis runs and compare historical report exports from inside the application window.',
          status: 'In Development',
          moduleRef: 'database/history.py (Backend Implemented · UI Integration Pending)',
        },
      ],
    },
  ],

  architectureLayers: [
    {
      id: 'ui-layer',
      layerNumber: '01',
      title: 'User Interface Layer',
      status: 'Verified Implementation',
      modules: ['main.py', 'app/main_window.py', 'app/workers.py', 'app/components/*'],
      summary:
        'PySide6 desktop workspace featuring 9 primary tabs, responsive QThread background execution, progress tracking, cancellation, and an embedded QWebEngineView for interactive dashboards.',
      responsibilities: [
        'Dataset selection and multi-tab inspection (Preview, Profile, Schema, Classification, Relationships, Analytics, Dashboard, AI Insights, Reports)',
        'Non-blocking WorkflowWorker execution off the main Qt event loop',
        'User preferences binding (themes, palettes, report defaults)',
      ],
    },
    {
      id: 'input-layer',
      layerNumber: '02',
      title: 'Dataset Input & Ingestion Layer',
      status: 'Verified Implementation',
      modules: ['core/data_loader.py'],
      summary:
        'Reads local CSV files and every worksheet inside .xlsx / .xls Excel workbooks into isolated pandas DataFrames with deduplicated dataset display names.',
      responsibilities: [
        'Format validation for .csv, .xlsx, and .xls files',
        'Independent loading of each Excel worksheet for sheet-level profiling',
        'Unique display naming across multiple imported files',
      ],
    },
    {
      id: 'processing-layer',
      layerNumber: '03',
      title: 'Data Processing, Schema & Relationship Layer',
      status: 'Verified Implementation',
      modules: [
        'core/memory_optimizer.py',
        'core/data_profiler.py',
        'core/schema_detector.py',
        'core/relationship_detector.py',
      ],
      summary:
        'Optimizes integer memory footprint, profiles column distributions and missingness, infers logical types and semantic roles, classifies dataset type, and surfaces candidate join keys.',
      responsibilities: [
        'Safe integer downcasting with before/after memory telemetry',
        'Semantic role detection (identifier, date, revenue, price, quantity, location, category)',
        'Cross-dataset overlap sampling (up to 20,000 values per column) for candidate relationships',
      ],
    },
    {
      id: 'analysis-layer',
      layerNumber: '04',
      title: 'Statistical & Analytical Engine',
      status: 'Verified Implementation',
      modules: [
        'engines/analysis_engine.py',
        'engines/statistics_engine.py',
        'engines/aggregation_engine.py',
        'engines/distribution_engine.py',
        'engines/outlier_engine.py',
        'engines/correlation_engine.py',
        'engines/cross_analysis_engine.py',
      ],
      summary:
        'Executes six domain-specific analytical engines orchestrated by run_full_analysis() and packages outputs into a structured AnalysisResult dataclass.',
      responsibilities: [
        'Descriptive statistics (mean, median, IQR, skewness, kurtosis, CV)',
        'Schema-aware grouped aggregations, monthly trends, and top performers',
        'Pearson/Spearman correlations, IQR/Z-score anomaly detection, and pivot summaries',
      ],
    },
    {
      id: 'ml-layer',
      layerNumber: '05',
      title: 'Machine Learning & Insights Layer',
      status: 'Verified Implementation',
      modules: [
        'engines/ml_opportunity_detector.py',
        'engines/ml_preprocessor.py',
        'engines/regression_engine.py',
        'engines/classification_engine.py',
        'engines/clustering_engine.py',
        'engines/model_evaluator.py',
        'engines/feature_importance.py',
        'engines/ml_pipeline.py',
        'engines/anomaly_engine.py',
        'engines/insights_engine.py',
        'engines/qa_engine.py',
      ],
      summary:
        'Detects feasible ML tasks, builds leakage-free scikit-learn preprocessing pipelines, evaluates candidate models, and synthesizes metric-grounded insights plus plain-English Q&A.',
      responsibilities: [
        'Automated opportunity detection and small/imbalanced sample warnings',
        'Regression, Classification, and Clustering model evaluation with hold-out & CV validation',
        'Prioritized insight generation and natural-language Q&A strictly backed by computed data',
      ],
    },
    {
      id: 'output-layer',
      layerNumber: '06',
      title: 'Results, Visualization, Reporting & Persistence Layer',
      status: 'Verified Implementation',
      modules: [
        'visualization/chart_generator.py',
        'visualization/dashboard_generator.py',
        'reporting/report_builder.py',
        'reporting/pdf_generator.py',
        'reporting/excel_generator.py',
        'core/config.py',
        'database/history.py',
      ],
      summary:
        'Renders interactive offline Plotly dashboards, compiles executive PDFs (ReportLab) and multi-sheet Excel BI workbooks (OpenPyXL), and stores local config/logs/SQLite history.',
      responsibilities: [
        'Single-bundle offline HTML dashboards and Chart Studio exports',
        '4 executive report templates across PDF and multi-sheet Excel formats',
        'Local configuration (config.json), rotating logs, and SQLite session tracking (autoinsight.db)',
      ],
    },
  ],

  roadmapStages: [
    {
      stage: 'Stage 1',
      title: 'Data Ingestion & Profiling',
      status: 'Completed',
      description:
        'Foundation for loading CSV files and multi-worksheet Excel workbooks with immediate table previews and column-level data quality profiling.',
      deliverables: [
        'CSV and .xlsx / .xls multi-sheet loader (core/data_loader.py)',
        'Dataset dimensions, missingness, duplicate count, and quartile profiler',
        'PySide6 Data Preview and Data Profile tabs',
      ],
    },
    {
      stage: 'Stage 2',
      title: 'Intelligent Schema & Relationship Detection',
      status: 'Completed',
      description:
        'Automated inference of logical column types, semantic business roles, primary-key candidates, dataset classification, and cross-table join candidates.',
      deliverables: [
        'Logical type & semantic role inference (core/schema_detector.py)',
        'Heuristic dataset classification (transaction, customer, product, inventory, reference, analytical)',
        'Cross-dataset same-name column overlap & cardinality detection (up to 20,000 sampled values)',
      ],
    },
    {
      stage: 'Stage 3',
      title: 'Statistical & Analytical Engine',
      status: 'Completed',
      description:
        'Modular analytical core providing descriptive statistics, business aggregations, distributions, anomaly detection, correlations, and pivot tables.',
      deliverables: [
        'Statistics, Aggregation, Distribution, Outlier, Correlation, and Cross-Analysis engines',
        'Unified AnalysisResult orchestrator (engines/analysis_engine.py)',
        'Dedicated Analytics workspace tab with 7 sub-views',
      ],
    },
    {
      stage: 'Stage 4',
      title: 'Data Visualization & Interactive Dashboard',
      status: 'Completed',
      description:
        'Offline-ready interactive Plotly dashboards and customizable Chart Studio embedded inside the desktop window via QWebEngineView.',
      deliverables: [
        'Auto-selected and custom Plotly charts (column, bar, line, area, pie, donut, histogram, box, scatter, heatmap)',
        'Offline Executive Dashboard HTML bundle with KPI cards and live equality filters',
        'HTML export and optional Kaleido static image export (PNG, SVG, PDF)',
      ],
    },
    {
      stage: 'Stage 5',
      title: 'Machine Learning & Predictive Analytics',
      status: 'Completed',
      description:
        'Automated ML task discovery, leakage-free preprocessing, multi-model comparison, validation metrics, and feature importance reporting.',
      deliverables: [
        'ML Opportunity Detector & leakage-free ColumnTransformer preprocessor',
        'Regression, Classification, and Clustering engines (scikit-learn)',
        'Hold-out/CV model evaluation, overfitting checks, and correlation-vs-causation caveats',
      ],
    },
    {
      stage: 'Stage 6',
      title: 'Business Intelligence & Automated Reporting',
      status: 'Completed',
      description:
        'Template-driven executive reporting exporting branded PDFs and multi-sheet Excel workbooks with native charts.',
      deliverables: [
        '4 built-in report templates (Full BI, Executive Summary, Sales & Revenue, Technical & ML)',
        'ReportLab executive PDF generator with KPI cards and native vector charts',
        'OpenPyXL multi-sheet workbook generator with conditional formatting',
      ],
    },
    {
      stage: 'Stage 7',
      title: 'AI-Powered Insights & Natural-Language Q&A',
      status: 'Completed',
      description:
        'Deterministic anomaly detection, prioritized plain-English insights, and an interactive "Ask your data" interface grounded strictly in computed metrics.',
      deliverables: [
        'Anomaly & prioritized Insights Engine (0–100 scoring, Critical/High/Medium/Low)',
        'Natural-language Q&A engine with supporting tables and honest fallback responses',
        'AI Insights tab with priority and category filtering',
      ],
    },
    {
      stage: 'Stage 8',
      title: 'Automation, Optimization & v1.0.0 Desktop Packaging',
      status: 'Completed',
      description:
        'Async background execution, memory optimization, persistent JSON config, crash logging, automated test suites, and Windows packaging scripts.',
      deliverables: [
        'QThread background workflow runner with progress bar and cancellation',
        'Safe integer memory downcasting and rotating logs under %APPDATA%\\AutoInsightAI',
        'Pytest suite (tests/test_phase2–8.py), benchmark script, PyInstaller spec, and Inno Setup script',
      ],
    },
    {
      stage: 'Post-v1.0',
      title: 'Session History UI & Multi-Table Relational Joins',
      status: 'In Progress',
      description:
        'Connecting the SQLite session history module to the desktop UI and expanding Phase 2 relationship detection toward guided multi-table joining.',
      deliverables: [
        'Expose HistoryManager (database/history.py) project & session browser in MainWindow',
        'Cross-name key matching beyond identical column names',
        'User-confirmed relational join builder and multi-table query planning',
      ],
    },
    {
      stage: 'Planned',
      title: 'Interactive Data Cleaning & External Connectors',
      status: 'Planned',
      description:
        'Expanding ingestion sources and giving users in-app controls to transform or export cleaned datasets.',
      deliverables: [
        'Interactive column/row filtering and data cleaning controls',
        'Read-only SQL database connectors (PostgreSQL, MySQL, SQLite files)',
        'Export of cleaned/transformed CSV and Parquet datasets',
      ],
    },
    {
      stage: 'Future',
      title: 'Cross-Platform Packaging & Extensible Plugins',
      status: 'Future Possibilities',
      description:
        'Long-term exploration areas dependent on community feedback and architectural evolution.',
      deliverables: [
        'macOS and Linux desktop packaging alongside Windows installer',
        'Custom Python analytical plugin hooks',
        'Optional local LLM integration for extended narrative customization',
      ],
    },
  ],

  docCategories: [
    {
      category: 'Getting Started',
      items: [
        { id: 'introduction', title: 'Introduction' },
        { id: 'system-requirements', title: 'System Requirements' },
        { id: 'installation', title: 'Installation' },
        { id: 'initial-setup', title: 'Initial Setup' },
        { id: 'first-analysis', title: 'First Analysis' },
      ],
    },
    {
      category: 'User Guide',
      items: [
        { id: 'application-overview', title: 'Application Overview' },
        { id: 'importing-relational', title: 'Importing Relational Data' },
        { id: 'importing-denormalized', title: 'Importing Denormalized Data' },
        { id: 'understanding-results', title: 'Understanding Analysis Results' },
        { id: 'exporting-results', title: 'Exporting Results' },
      ],
    },
    {
      category: 'Technical Documentation',
      items: [
        { id: 'project-structure', title: 'Project Structure' },
        { id: 'tech-architecture', title: 'Architecture' },
        { id: 'modules-responsibilities', title: 'Modules & Responsibilities' },
        { id: 'dependencies', title: 'Dependencies' },
        { id: 'configuration', title: 'Configuration' },
        { id: 'error-handling', title: 'Error Handling' },
      ],
    },
    {
      category: 'Developer Guide',
      items: [
        { id: 'dev-environment', title: 'Development Environment' },
        { id: 'running-app', title: 'Running the Application' },
        { id: 'code-structure', title: 'Code Structure & Tests' },
        { id: 'contributing', title: 'Contributing' },
        { id: 'troubleshooting', title: 'Troubleshooting' },
      ],
    },
  ],

  docPages: {
    introduction: {
      title: 'Introduction',
      category: 'Getting Started',
      lead: 'AutoInsight AI (v1.0.0) is an offline-first Python desktop application for automated data understanding, statistical analysis, interactive visualization, machine learning, and reporting.',
      blocks: [
        {
          type: 'p',
          text: 'Built with PySide6, pandas, Plotly, scikit-learn, ReportLab, and OpenPyXL, AutoInsight AI runs locally on your machine without sending uploaded datasets to external cloud APIs.',
        },
        {
          type: 'note',
          text: 'This documentation reflects verified behavior in AutoInsight AI v1.0.0 (README.md, docs/USER_GUIDE.md, and source modules). Where external repository URLs or future capabilities are not yet published, placeholders are clearly noted.',
        },
        {
          type: 'list',
          title: 'Core capabilities in v1.0.0',
          items: [
            'CSV and multi-worksheet Excel (.xlsx, .xls) import and profiling',
            'Schema inference, semantic roles, dataset classification, and candidate join key detection',
            'Six statistical and analytical engines (statistics, aggregations, distributions, outliers, correlations, cross-analysis)',
            'Offline Plotly Executive Dashboard and Chart Studio',
            'Automated ML opportunity detection, regression, classification, and clustering',
            'One-click branded PDF and multi-sheet Excel BI exports, plus evidence-grounded AI Insights & Q&A',
          ],
        },
      ],
    },
    'system-requirements': {
      title: 'System Requirements',
      category: 'Getting Started',
      lead: 'Verified runtime and packaging requirements from README.md and docs/USER_GUIDE.md.',
      blocks: [
        {
          type: 'table',
          headers: ['Requirement', 'Verified Specification', 'Notes'],
          rows: [
            ['Operating System', 'Windows (Primary documented target)', 'Packaging scripts target Windows (PyInstaller + Inno Setup 6). Cross-platform Qt/Python usage is unverified on macOS/Linux.'],
            ['Python Version', 'Python 3.10 or newer', 'Required when running or building from source.'],
            ['Core Runtime Libraries', 'PySide6 >= 6.7, pandas >= 2.2, scikit-learn >= 1.5, plotly >= 5.24', 'Installed via requirements.txt.'],
            ['Optional Image Export', 'kaleido (optional)', 'Needed only for static PNG/SVG/PDF export directly from Chart Studio.'],
            ['Local Storage', '%APPDATA%\\AutoInsightAI', 'Stores config.json, autoinsight.db, and rotating logs.'],
          ],
        },
      ],
    },
    installation: {
      title: 'Installation',
      category: 'Getting Started',
      lead: 'Set up AutoInsight AI locally from source using Python virtual environments on Windows.',
      blocks: [
        {
          type: 'p',
          text: 'Clone or download the AutoInsight AI repository (replace the placeholder below once your GitHub remote is configured) and install the dependencies.',
        },
        {
          type: 'code',
          language: 'powershell',
          label: 'Windows Source Installation',
          code: `# 1. Clone the repository (replace placeholder with your repository URL)
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd AutoInsightAI

# 2. Create and activate a virtual environment
python -m venv .venv
.venv\\Scripts\\activate

# 3. Install runtime dependencies
pip install -r requirements.txt`,
        },
        {
          type: 'note',
          text: 'When running a packaged Windows distribution, launch AutoInsightAI.exe from the build folder or via the Inno Setup installer (AutoInsightAI_Setup_1.0.0.exe).',
        },
      ],
    },
    'initial-setup': {
      title: 'Initial Setup',
      category: 'Getting Started',
      lead: 'Verify the installation and understand where AutoInsight AI stores configuration and logs.',
      blocks: [
        {
          type: 'code',
          language: 'powershell',
          label: 'Launch Application',
          code: `python main.py`,
        },
        {
          type: 'p',
          text: 'On startup, main.py initializes rotating logs via core/logging_config.py, installs a global exception hook, loads user preferences from %APPDATA%\\AutoInsightAI\\config.json (falling back to defaults if absent), and opens MainWindow.',
        },
        {
          type: 'list',
          title: 'Local data locations on Windows',
          items: [
            'Configuration: %APPDATA%\\AutoInsightAI\\config.json',
            'Session history SQLite database: %APPDATA%\\AutoInsightAI\\autoinsight.db',
            'Application logs: %APPDATA%\\AutoInsightAI\\logs\\autoinsight.log',
          ],
        },
      ],
    },
    'first-analysis': {
      title: 'First Analysis',
      category: 'Getting Started',
      lead: 'Run your first end-to-end automated analysis in four steps.',
      blocks: [
        {
          type: 'list',
          title: 'Step-by-step walkthrough',
          items: [
            'Launch AutoInsight AI (python main.py or AutoInsightAI.exe).',
            'Click "+ Import CSV / Excel" and choose one or more .csv, .xlsx, or .xls files.',
            'Select the target dataset from the "Active dataset" dropdown.',
            'Click "Run Full Workflow" to execute memory optimization, schema detection, statistical analysis, optional Auto-ML, and insight generation in the background.',
          ],
        },
      ],
    },
    'application-overview': {
      title: 'Application Overview',
      category: 'User Guide',
      lead: 'Nine dedicated workspace tabs organize the complete analytical lifecycle.',
      blocks: [
        {
          type: 'table',
          headers: ['Tab Name', 'Primary Purpose'],
          rows: [
            ['Data preview', 'Inspect the first N rows of the active dataset (default max_preview_rows: 200).'],
            ['Data profile', 'Review dimensions, duplicates, memory footprint, missingness, quartiles, IQR, and top values.'],
            ['Schema & roles', 'Examine inferred logical types, semantic roles, uniqueness, and primary-key candidates.'],
            ['Dataset classification', 'View the heuristic dataset classification (Transaction, Customer, Product, Inventory, Analytical, Reference) and reasoning.'],
            ['Relationships', 'Inspect candidate join columns across imported datasets with sampled overlap and cardinality hints.'],
            ['Analytics', 'Browse 7 sub-tabs: Highlights, Statistics, Aggregations & trends, Distributions, Outliers, Correlations, Cross analysis.'],
            ['Dashboard', 'Explore the offline Plotly Executive dashboard (KPIs + up to 6 charts + live filters) or customize plots in Chart studio.'],
            ['AI Insights', 'Review prioritized insights and recommendations, or query the dataset in plain English via Ask your data.'],
            ['Reports', 'Select a template and export branded PDF or multi-sheet Excel BI workbooks.'],
          ],
        },
      ],
    },
    'importing-relational': {
      title: 'Importing Relational Data',
      category: 'User Guide',
      lead: 'How AutoInsight AI handles multi-table CSV sets and multi-worksheet Excel workbooks.',
      blocks: [
        {
          type: 'p',
          text: 'When you import an Excel workbook with multiple worksheets—or select multiple CSV files at once—core/data_loader.py loads each worksheet or CSV file as its own named dataset.',
        },
        {
          type: 'p',
          text: 'core/relationship_detector.py compares same-named columns across dataset pairs, sampling up to 20,000 non-null normalized values per column to surface containment percentages, confidence scores, and cardinality candidates.',
        },
        {
          type: 'note',
          text: 'Important limitation (README.md Phase 2 notes): Relationship suggestions are not automatic joins. Different column names for the same business key may not be detected yet, and automated multi-table joining/query planning is future work.',
        },
      ],
    },
    'importing-denormalized': {
      title: 'Importing Denormalized Data',
      category: 'User Guide',
      lead: 'Analyzing flat, single-table datasets across the full automated pipeline.',
      blocks: [
        {
          type: 'p',
          text: 'Flat CSV files or single-sheet Excel exports work directly with every stage of run_automated_workflow(). Because all attributes live in a single table, schema inference, grouped aggregations, correlations, ML opportunity detection, and dashboard generation run without cross-table joins.',
        },
      ],
    },
    'understanding-results': {
      title: 'Understanding Analysis Results',
      category: 'User Guide',
      lead: 'Interpreting statistical metrics, ML scores, and AI insights responsibly.',
      blocks: [
        {
          type: 'list',
          title: 'Key interpretation guidelines (docs/USER_GUIDE.md)',
          items: [
            'Correlation is not causation: High Pearson/Spearman correlation or ML feature importance indicates statistical association, not causal proof.',
            'Validate ML experiments first: Review hold-out test metrics, cross-validation scores, and small-sample or class-imbalance warnings before trusting predictions.',
            'Verify candidate relationships: Confirm business meaning and key uniqueness before joining external tables based on Relationships tab hints.',
            'Check Q&A fallbacks: The Ask your data engine returns honest fallback messages when a question cannot be grounded in the active dataset.',
          ],
        },
      ],
    },
    'exporting-results': {
      title: 'Exporting Results',
      category: 'User Guide',
      lead: 'Export interactive HTML dashboards, static chart images, branded PDF reports, and Excel BI workbooks.',
      blocks: [
        {
          type: 'list',
          title: 'Supported export formats',
          items: [
            'Interactive HTML Dashboard: Standalone offline HTML file using a single shared plotly.js bundle.',
            'Chart Studio Images: Export HTML directly, or install optional kaleido (pip install kaleido) for PNG, SVG, and PDF chart exports.',
            'Executive PDF Report: ReportLab document with KPI cards, tables, native vector charts, ML summaries, and validation caveats.',
            'Multi-Sheet Excel Workbook: OpenPyXL workbook containing Executive Summary, Business Performance, Monthly Trends, Statistics & Schema, Outliers, Correlations, Cross Analysis, ML Results, and optional Raw Data.',
          ],
        },
      ],
    },
    'project-structure': {
      title: 'Project Structure',
      category: 'Technical Documentation',
      lead: 'Directory layout verified from the AutoInsight AI repository.',
      blocks: [
        {
          type: 'code',
          language: 'text',
          label: 'AutoInsightAI Directory Tree',
          code: `AutoInsightAI/
├── main.py                  # Desktop entry point & logging initialization
├── requirements.txt         # Runtime Python dependencies
├── requirements-dev.txt     # pytest & pyinstaller
├── app/                     # PySide6 UI window, styles, QThread workers, panels
├── core/                    # Config, loader, profiler, schema, relationships, workflow
├── engines/                 # Statistical, ML, anomaly, insights, and Q&A engines
├── visualization/           # Plotly chart & offline dashboard generators
├── reporting/               # Report builder, ReportLab PDF & OpenPyXL Excel exporters
├── database/                # SQLite HistoryManager (projects & analysis sessions)
├── packaging/               # PyInstaller spec, Windows build script, Inno Setup script
├── benchmarks/              # Performance benchmark script (1k / 10k / 50k rows)
├── docs/                    # USER_GUIDE.md
└── tests/                   # Automated pytest suites (test_data_profiler, test_phase2..8)`,
        },
      ],
    },
    'tech-architecture': {
      title: 'Architecture',
      category: 'Technical Documentation',
      lead: 'Modular separation between Qt presentation, core ingestion/profiling, analytical engines, and output generators.',
      blocks: [
        {
          type: 'p',
          text: 'core/workflow_engine.py coordinates run_automated_workflow() sequentially across memory optimization, schema detection & classification, run_full_analysis(), optional run_auto_ml(), and generate_insights(), emitting percentage progress and checking a threading.Event for user cancellation.',
        },
        {
          type: 'p',
          text: 'Open architecture.html for the interactive six-layer diagram and module mapping.',
        },
      ],
    },
    'modules-responsibilities': {
      title: 'Modules & Responsibilities',
      category: 'Technical Documentation',
      lead: 'Key packages and their verified responsibilities in AutoInsight AI v1.0.0.',
      blocks: [
        {
          type: 'table',
          headers: ['Package / File', 'Responsibility'],
          rows: [
            ['main.py', 'Initializes logging, global exception hook, QApplication, and MainWindow.'],
            ['app/main_window.py & app/workers.py', '9-tab PySide6 desktop GUI and QThread background WorkflowWorker.'],
            ['core/data_loader.py & data_profiler.py', 'CSV/Excel file ingestion and dimension/quality/numeric summary profiling.'],
            ['core/schema_detector.py & relationship_detector.py', 'Logical type inference, semantic roles, dataset classification, and cross-table key overlap.'],
            ['engines/analysis_engine.py', 'Orchestrates statistics, aggregations, distributions, outliers, correlations, and cross-analysis.'],
            ['engines/ml_pipeline.py', 'Coordinates opportunity detection, preprocessing, regression/classification/clustering, and evaluation.'],
            ['engines/insights_engine.py & qa_engine.py', 'Generates prioritized metric-grounded briefings and natural-language dataset Q&A.'],
            ['visualization/', 'Builds customizable Plotly charts and offline HTML executive dashboards.'],
            ['reporting/', 'Compiles 4 report templates into ReportLab PDFs and OpenPyXL Excel workbooks.'],
            ['database/history.py', 'SQLite backend for storing project metadata and analysis session records.'],
          ],
        },
      ],
    },
    dependencies: {
      title: 'Dependencies',
      category: 'Technical Documentation',
      lead: 'Exact runtime and development package requirements from requirements.txt and requirements-dev.txt.',
      blocks: [
        {
          type: 'code',
          language: 'ini',
          label: 'requirements.txt',
          code: `PySide6>=6.7
pandas>=2.2
numpy>=1.26
openpyxl>=3.1
scipy>=1.13
xlrd>=2.0
python-dateutil>=2.9
plotly>=5.24
scikit-learn>=1.5
reportlab>=4.2`,
        },
        {
          type: 'code',
          language: 'ini',
          label: 'requirements-dev.txt',
          code: `pytest>=8.0
pyinstaller>=6.10`,
        },
      ],
    },
    configuration: {
      title: 'Configuration',
      category: 'Technical Documentation',
      lead: 'Persistent JSON preferences managed by core/config.py.',
      blocks: [
        {
          type: 'p',
          text: 'AppConfig stores user-configurable defaults under %APPDATA%\\AutoInsightAI\\config.json (or $XDG_CONFIG_HOME/AutoInsightAI/config.json on POSIX systems).',
        },
        {
          type: 'code',
          language: 'python',
          label: 'Default AppConfig Fields (core/config.py)',
          code: `default_theme: str = "plotly_white"
default_palette: str = "AutoInsight Blue"
default_report_template: str = "full_bi"
author_name: str = "AutoInsight AI"
organization: str = ""
optimize_memory: bool = True
auto_run_ml: bool = False
iqr_multiplier: float = 1.5
z_threshold: float = 3.0
max_preview_rows: int = 200
include_raw_in_excel: bool = True`,
        },
      ],
    },
    'error-handling': {
      title: 'Error Handling',
      category: 'Technical Documentation',
      lead: 'Logging, background failure capture, and global crash safety.',
      blocks: [
        {
          type: 'list',
          title: 'Verified safety mechanisms',
          items: [
            'Global exception hook installed in main.py via install_exception_hook(logger).',
            'Rotating log files persisted under %APPDATA%\\AutoInsightAI\\logs\\autoinsight.log.',
            'Background WorkflowWorker catches WorkflowCancelled and general exceptions, emitting dedicated cancelled or failed signals cleanly to the UI.',
            'load_config() falls back safely to default AppConfig values if config.json is missing or invalid.',
          ],
        },
      ],
    },
    'dev-environment': {
      title: 'Development Environment',
      category: 'Developer Guide',
      lead: 'Install runtime plus dev dependencies to run tests, benchmarks, and Windows builds.',
      blocks: [
        {
          type: 'code',
          language: 'powershell',
          label: 'Setup Virtual Environment & Dev Tools',
          code: `python -m venv .venv
.venv\\Scripts\\activate
pip install -r requirements.txt
pip install -r requirements-dev.txt`,
        },
      ],
    },
    'running-app': {
      title: 'Running the Application',
      category: 'Developer Guide',
      lead: 'Commands for running the desktop GUI, automated test suite, benchmarks, and Windows packaging.',
      blocks: [
        {
          type: 'code',
          language: 'powershell',
          label: 'Run, Test, Benchmark & Package (README.md)',
          code: `# Launch the desktop app
python main.py

# Run full automated test suite
.\\.venv\\Scripts\\python.exe -m pytest

# Run performance benchmarks (1k / 10k / 50k rows)
.\\.venv\\Scripts\\python.exe benchmarks\\benchmark.py

# Package standalone Windows executable
.\\packaging\\build_windows.ps1`,
        },
      ],
    },
    'code-structure': {
      title: 'Code Structure & Tests',
      category: 'Developer Guide',
      lead: 'Phase-aligned test modules ensure each engine can be verified independently.',
      blocks: [
        {
          type: 'p',
          text: 'The tests/ folder mirrors the project phases: test_data_profiler.py and test_phase2.py through test_phase8.py. New analytical or reporting features should include unit tests against edge-case DataFrames (empty tables, high missingness, small samples).',
        },
      ],
    },
    contributing: {
      title: 'Contributing',
      category: 'Developer Guide',
      lead: 'Guidelines for contributing code, bug fixes, or documentation improvements.',
      blocks: [
        {
          type: 'note',
          text: 'Placeholder: Once the official GitHub repository URL and branch/PR guidelines are finalized, update js/config.js with your repository links.',
        },
        {
          type: 'list',
          title: 'Recommended contributor workflow',
          items: [
            'Keep analytical engines deterministic and independent of Qt UI widgets so they remain testable via pytest.',
            'Preserve correlation-vs-causation and sample-size validation caveats on any new ML or insights outputs.',
            'Verify all existing phase tests pass before opening a pull request.',
          ],
        },
      ],
    },
    troubleshooting: {
      title: 'Troubleshooting',
      category: 'Developer Guide',
      lead: 'Common setup and runtime checks documented in docs/USER_GUIDE.md.',
      blocks: [
        {
          type: 'list',
          title: 'Quick fixes',
          items: [
            'Static chart export (PNG/SVG/PDF) unavailable in Chart Studio: install optional Kaleido via pip install kaleido, or use Export HTML / the Plotly toolbar camera icon.',
            'Inspecting runtime exceptions: review %APPDATA%\\AutoInsightAI\\logs\\autoinsight.log.',
            'Resetting user preferences: close the app and remove or edit %APPDATA%\\AutoInsightAI\\config.json.',
          ],
        },
      ],
    },
  },
};
