export interface VisualizationExample {
  id: string
  name: string
  description: string
  detailedDescription?: string
  type: string
  previewImage?: string
  code: string
  category: 'flowchart' | 'mindmap' | 'sequence' | 'class' | 'gantt' | 'piechart' | 'erddiagram' | 'architecture' | 'statediagram' | 'journey' | 'gitgraph' | 'quadrantchart' | 'requirement' | 'c4diagram' | 'timeline' | 'process'
}

export const visualizationExamples: VisualizationExample[] = [
  // Flowchart Examples
  {
    id: 'flowchart-decision-tree',
    name: 'Decision Tree - Simple',
    description: 'Simple bug troubleshooting decision tree',
    detailedDescription: 'This flowchart demonstrates a basic debugging workflow used in software development. The process begins when a developer encounters a potential bug or issue. The central decision point asks "Is it working?" - if yes, the solution is documented for future reference and the process ends. If no, the flow enters a diagnostic cycle: running diagnostic tools or tests, then testing again to verify if the issue is resolved. This creates a feedback loop that continues until the problem is fixed. The diagram uses color coding to distinguish between different types of nodes: purple for start/end points, orange for decision points, blue for action steps, and green for successful outcomes. This pattern is commonly used in troubleshooting guides, quality assurance processes, and debugging workflows.',
    type: 'flowchart',
    category: 'flowchart',
    code: `flowchart TD
    %% --- STYLING ---
    classDef startEnd fill:#8b5cf6,stroke:#6d28d9,color:#fff,stroke-width:2px;
    classDef decision fill:#f59e0b,stroke:#d97706,color:#fff,stroke-width:2px;
    classDef action fill:#3b82f6,stroke:#2563eb,color:#fff,stroke-width:2px;
    classDef success fill:#10b981,stroke:#059669,color:#fff,stroke-width:2px;

    %% --- FLOW ---
    A([Start Debug]):::startEnd --> B{Is it working?}:::decision
    B -->|Yes| C[Document Solution]:::success
    B -->|No| D[Run Diagnostics]:::action
    D --> E[Test Again]:::action
    E --> B
    C --> F([End]):::startEnd`
  },
  {
    id: 'flowchart-user-login',
    name: 'E-commerce Order Flow - Complex',
    description: 'Complete e-commerce order processing workflow',
    detailedDescription: 'This comprehensive flowchart maps the entire lifecycle of an e-commerce order from placement to closure. It begins with customer order placement, followed by payment and stock validation. The flow branches based on payment success or failure. Successful orders proceed through order generation, confirmation emails, and warehouse processing. Multiple decision points handle stock availability, delivery confirmation, and customer feedback. The diagram includes error handling paths for payment failures, out-of-stock items, and delivery issues. Color coding helps distinguish between different stages: green for start/end points, blue for processing steps, yellow for decisions, and red for cancellation/error states. This pattern is essential for e-commerce platforms, order management systems, and fulfillment workflows.',
    type: 'flowchart',
    category: 'flowchart',
    code: `flowchart TD
    %% --- STYLING ---
    classDef startEnd fill:#10b981,stroke:#059669,color:#fff,stroke-width:2px;
    classDef process fill:#3b82f6,stroke:#2563eb,color:#fff,stroke-width:2px;
    classDef decision fill:#f59e0b,stroke:#d97706,color:#fff,stroke-width:2px;
    classDef error fill:#ef4444,stroke:#dc2626,color:#fff,stroke-width:2px;

    %% --- FLOW ---
    A([Customer Places Order]):::startEnd --> B[Validate Payment & Stock]:::process

    B -->|Payment Failed| C([Order Cancelled]):::error
    B -->|Payment Success| D[Generate Order ID & Save to DB]:::process

    D --> E[Send Order Confirmation Email]:::process
    E --> F[Forward Order to Warehouse]:::process

    F --> G{Item In Stock?}:::decision
    G -->|No| H([Notify Customer: Out of Stock]):::error
    G -->|Yes| I[Pick, Pack & Label Shipment]:::process

    I --> J[Ship Order via Courier]:::process
    J --> K{Delivered?}:::decision
    K -->|No| L[Track & Resolve Delivery Issue]:::process
    K -->|Yes| M([Order Delivered]):::startEnd

    M --> N[Request for Feedback/Review]:::process
    N --> O{Return/Refund Requested?}:::decision
    O -->|Yes| P[Process Return & Refund]:::process
    O -->|No| Q([Order Closed]):::startEnd

    P --> Q`
  },
  {
    id: 'flowchart-order-process',
    name: 'User Authentication - Simple',
    description: 'Basic user login and authentication flow',
    detailedDescription: 'This streamlined flowchart illustrates a standard user authentication process. Starting with user credentials submission, the flow validates the username and password against the database. If credentials are invalid, the user receives an error message and can retry. For valid credentials, the system checks if multi-factor authentication (MFA) is enabled. Users with MFA must complete the additional verification step before gaining access. The process concludes with either successful login (granting dashboard access) or authentication failure. This pattern is fundamental to web applications, mobile apps, and any system requiring secure user access. The color scheme uses purple for entry/exit, orange for decisions, blue for processing, and green for successful outcomes.',
    type: 'flowchart',
    category: 'flowchart',
    code: `flowchart TD
    %% --- STYLING ---
    classDef startEnd fill:#8b5cf6,stroke:#6d28d9,color:#fff,stroke-width:2px;
    classDef decision fill:#f59e0b,stroke:#d97706,color:#fff,stroke-width:2px;
    classDef process fill:#3b82f6,stroke:#2563eb,color:#fff,stroke-width:2px;
    classDef success fill:#10b981,stroke:#059669,color:#fff,stroke-width:2px;
    classDef error fill:#ef4444,stroke:#dc2626,color:#fff,stroke-width:2px;

    %% --- FLOW ---
    A([User Login]):::startEnd --> B[Enter Credentials]:::process
    B --> C{Valid Credentials?}:::decision
    C -->|No| D[Show Error Message]:::error
    D --> B
    C -->|Yes| E{MFA Enabled?}:::decision
    E -->|No| F[Grant Access]:::success
    E -->|Yes| G[Verify MFA Code]:::process
    G --> H{Code Valid?}:::decision
    H -->|No| D
    H -->|Yes| F
    F --> I([Access Dashboard]):::startEnd`
  },
  {
    id: 'flowchart-customer-support',
    name: 'Customer Support Flow - Complex',
    description: 'Comprehensive customer support ticket handling workflow',
    detailedDescription: 'This detailed flowchart represents a robust customer support ticketing system. Tickets are initially categorized by type (Technical, Billing, or General), with each category following a specialized path. Technical tickets are evaluated for quick resolution, with complex issues escalating to senior developers. Billing tickets route to the finance team for processing. General inquiries receive automated FAQ responses, with unsatisfied customers connecting to live agents. The workflow includes multiple feedback loops and escalation paths to ensure customer satisfaction. Color coding distinguishes between automated responses (cyan), escalations (pink), standard processes (blue), decisions (orange), and successful resolutions (green). This comprehensive approach is used by helpdesk systems, customer service platforms, and support ticketing tools.',
    type: 'flowchart',
    category: 'flowchart',
    code: `flowchart TD
    %% --- STYLING ---
    classDef startEnd fill:#8b5cf6,stroke:#6d28d9,color:#fff,stroke-width:2px;
    classDef decision fill:#f59e0b,stroke:#d97706,color:#fff,stroke-width:2px;
    classDef process fill:#3b82f6,stroke:#2563eb,color:#fff,stroke-width:2px;
    classDef success fill:#10b981,stroke:#059669,color:#fff,stroke-width:2px;
    classDef escalate fill:#ec4899,stroke:#db2777,color:#fff,stroke-width:2px;
    classDef automated fill:#06b6d4,stroke:#0891b2,color:#fff,stroke-width:2px;

    %% --- FLOW ---
    A([New Support Ticket]):::startEnd --> B{Ticket Type?}:::decision

    B -->|Technical| C[Assign to Tech Team]:::process
    B -->|Billing| D[Assign to Finance Team]:::process
    B -->|General| E[Auto-Response FAQ]:::automated

    C --> F{Can Resolve Quickly?}:::decision
    D --> G[Process Request]:::process
    E --> H{Customer Satisfied?}:::decision

    F -->|Yes| I[Provide Solution]:::process
    F -->|No| J[Escalate to Senior]:::escalate

    G --> M([Close Ticket]):::success

    H -->|Yes| M
    H -->|No| K[Assign to Agent]:::process

    I --> L{Solution Worked?}:::decision
    J --> N[Deep Investigation]:::process
    K --> O[Agent Response]:::process

    L -->|Yes| M
    L -->|No| J

    N --> M
    O --> M`
  },
  // Mind Map Examples
  {
    id: 'mindmap-project-plan',
    name: 'Project Launch - Mindmap',
    description: 'Complete project planning structure',
    detailedDescription: 'This mindmap visualizes the comprehensive structure of a software project launch. The central node represents the project, with four main branches: Planning (including requirements gathering, timeline creation, and budget allocation), Development (covering frontend, backend, and database implementation), Testing (encompassing unit tests, integration testing, and user acceptance testing), and Deployment (including staging environment, production release, and monitoring setup). Mindmaps are ideal for brainstorming sessions, project planning, knowledge organization, and visualizing hierarchical relationships. This structure helps teams understand the full scope of project phases and ensures no critical component is overlooked during planning.',
    type: 'mindmap',
    category: 'mindmap',
    code: `mindmap
  root((🚀 Project Launch))
    📋 Planning
      Requirements Analysis
      Project Timeline
      Budget Allocation
      Stakeholder Mapping
    💻 Development
      Frontend Development
        React/Vue/Angular
        UI/UX Design
      Backend Development
        API Development
        Business Logic
      Database
        Schema Design
        Data Migration
    🧪 Testing
      Unit Testing
      Integration Testing
      User Acceptance Testing
      Performance Testing
    🚀 Deployment
      Staging Environment
      Production Release
      Monitoring & Alerts
      Documentation`
  },
  {
    id: 'mindmap-learning',
    name: 'Web Development Learning - Mindmap',
    description: 'Comprehensive web development curriculum',
    detailedDescription: 'This mindmap outlines a complete learning path for aspiring web developers. Starting from the central concept of Web Development, it branches into three main areas: Frontend (covering HTML/CSS fundamentals, JavaScript and TypeScript, modern frameworks like React, and state management), Backend (including Node.js, Express framework, database technologies, and API design), and DevOps (featuring version control, CI/CD pipelines, containerization, and cloud deployment). Each branch further subdivides into specific technologies and concepts that learners should master. This visualization serves as a roadmap for self-taught developers, coding bootcamps, and educational platforms to structure their curriculum and track learning progress.',
    type: 'mindmap',
    category: 'mindmap',
    code: `mindmap
  root((🌐 Web Development))
    🎨 Frontend
      HTML & CSS
        Semantic HTML
        Flexbox & Grid
        Responsive Design
      JavaScript
        ES6+ Features
        TypeScript
        Async/Await
      Frameworks
        React
        Vue.js
        Next.js
      State Management
        Redux
        Context API
    ⚙️ Backend
      Node.js
        Express.js
        Nest.js
      Databases
        PostgreSQL
        MongoDB
        Redis
      APIs
        REST
        GraphQL
        WebSockets
    🔧 DevOps
      Version Control
        Git
        GitHub
      CI/CD
        GitHub Actions
        Jenkins
      Containers
        Docker
        Kubernetes
      Cloud
        AWS
        Vercel`
  },
  {
    id: 'mindmap-business-strategy',
    name: 'Business Strategy',
    description: 'Strategic business planning',
    type: 'mindmap',
    category: 'mindmap',
    code: `mindmap
  root((Business Strategy))
    Market Analysis
      Competitors
      Target Audience
      Market Trends
    Revenue Streams
      Products
      Services
      Subscriptions
    Marketing
      Digital Marketing
      Content Strategy
      Social Media
    Operations
      Supply Chain
      Team Structure
      Technology`
  },
  {
    id: 'mindmap-health-wellness',
    name: 'Health & Wellness',
    description: 'Personal wellness planning',
    type: 'mindmap',
    category: 'mindmap',
    code: `mindmap
  root((Wellness Plan))
    Physical Health
      Exercise
        Cardio
        Strength
      Nutrition
        Balanced Diet
        Hydration
    Mental Health
      Meditation
      Stress Management
      Sleep Quality
    Social
      Relationships
      Community
      Work-Life Balance`
  },

  // Sequence Diagram Examples
  {
    id: 'sequence-api-call',
    name: 'API Request Flow - Sequence',
    description: 'Client-server REST API interaction',
    detailedDescription: 'This sequence diagram illustrates the complete lifecycle of a REST API request in a modern web application. The interaction begins with a user action (button click) in the browser, which triggers the frontend to send a POST request to the API server. The API processes the request and queries the database for required data. The database returns the results to the API, which formats them as JSON and sends the response back to the frontend. Finally, the frontend updates the UI to display the data to the user. This pattern is fundamental to all web applications, mobile apps, and microservices architectures. Sequence diagrams excel at showing time-ordered interactions between different system components, making them ideal for documenting API flows, authentication sequences, and distributed system communications.',
    type: 'sequence',
    category: 'sequence',
    code: `%%{init: {'theme':'base', 'themeVariables': {'primaryColor':'#3b82f6','primaryTextColor':'#fff','primaryBorderColor':'#2563eb','lineColor':'#6b7280','secondaryColor':'#10b981','tertiaryColor':'#f59e0b','actorBkg':'#dbeafe','actorBorder':'#3b82f6','actorTextColor':'#1e3a8a','signalColor':'#f97316','signalTextColor':'#000','labelBoxBkgColor':'#fef3c7','labelBoxBorderColor':'#f59e0b','labelTextColor':'#78350f','noteBkgColor':'#d1fae5','noteBorderColor':'#10b981','noteTextColor':'#065f46'}}}%%
sequenceDiagram
    participant U as 🧑 User
    participant F as 💻 Frontend
    participant A as 🌐 API Server
    participant D as 🗄️ Database

    Note over U,F: User initiates request
    U->>+F: Click "Place Order"
    F->>+A: POST /orders (JSON)
    A->>+D: INSERT INTO orders
    D-->>-A: ✅ Order saved
    A-->>-F: 201 Created
    F-->>-U: 🎉 Confirmation`
  },
  {
    id: 'sequence-payment',
    name: 'Payment Processing',
    description: 'Payment gateway integration',
    type: 'sequence',
    category: 'sequence',
    code: `sequenceDiagram
    %% --- CLASS DEFINITIONS ---
    classDef startEnd fill:#8b5cf6,stroke:#6d28d9,color:#fff,stroke-width:2px;
    classDef decision fill:#f59e0b,stroke:#d97706,color:#fff,stroke-width:2px;
    classDef action fill:#3b82f6,stroke:#2563eb,color:#fff,stroke-width:2px;
    classDef success fill:#10b981,stroke:#059669,color:#fff,stroke-width:2px;

    participant User
    participant Debug as Debugger

    %% --- FLOW ---
    User->>Debug: Start Debug
    class Debug startEnd;

    Debug->>Debug: Is it working?
    class Debug decision;

    Debug-->>User: Yes
    class User success;

    Debug->>Debug: Document Solution
    class Debug success;

    Debug-->>User: No
    class User action;

    Debug->>Debug: Run Diagnostics
    class Debug action;

    Debug->>Debug: Test Again
    class Debug action;

    Debug->>Debug: Is it working? (loop)
    class Debug decision;

    Debug->>User: End
    class Debug startEnd;`
  },
  {
    id: 'sequence-user-auth',
    name: 'User Authentication',
    description: 'Login and authentication flow',
    type: 'sequence',
    category: 'sequence',
    code: `sequenceDiagram
    participant User
    participant UI
    participant AuthService
    participant Database
    participant TokenService

    User->>UI: Enter Credentials
    UI->>AuthService: Login Request
    AuthService->>Database: Verify Credentials
    Database-->>AuthService: User Data
    AuthService->>TokenService: Generate JWT
    TokenService-->>AuthService: Access Token
    AuthService-->>UI: Auth Success + Token
    UI-->>User: Redirect to Dashboard`
  },
  {
    id: 'sequence-file-upload',
    name: 'File Upload Process',
    description: 'File upload with validation',
    type: 'sequence',
    category: 'sequence',
    code: `sequenceDiagram
    participant User
    participant Frontend
    participant API
    participant Storage
    participant Database

    User->>Frontend: Select File
    Frontend->>API: Upload Request
    API->>API: Validate File
    API->>Storage: Store File
    Storage-->>API: File URL
    API->>Database: Save Metadata
    Database-->>API: Confirmation
    API-->>Frontend: Upload Success
    Frontend-->>User: Show Preview`
  },

  // Class Diagram Examples
  {
    id: 'class-ecommerce',
    name: 'E-commerce System',
    description: 'Shopping system class structure',
    type: 'class',
    category: 'class',
    code: `classDiagram
    class User {
        +String username
        +String email
        +login()
        +logout()
    }
    class Product {
        +String name
        +Float price
        +Int stock
        +updatePrice()
    }
    class Order {
        +String orderId
        +Date orderDate
        +Float total
        +calculateTotal()
    }
    class Cart {
        +addItem()
        +removeItem()
        +checkout()
    }

    User "1" --> "1" Cart
    Cart "1" --> "*" Product
    User "1" --> "*" Order
    Order "*" --> "*" Product`
  },

  // Gantt Chart Examples
  {
    id: 'gantt-project-timeline',
    name: 'Project Timeline',
    description: 'Software development schedule',
    type: 'gantt',
    category: 'gantt',
    code: `gantt
    title Project Development Timeline
    dateFormat YYYY-MM-DD

    section Planning
    Requirements Gathering    :2024-01-01, 14d
    Design Mockups           :2024-01-10, 10d

    section Development
    Setup Environment        :2024-01-15, 5d
    Frontend Development     :2024-01-20, 30d
    Backend Development      :2024-01-25, 35d

    section Testing
    Unit Testing            :2024-02-20, 10d
    Integration Testing     :2024-03-01, 7d

    section Deployment
    Staging Deploy          :2024-03-05, 3d
    Production Deploy       :2024-03-08, 2d`
  },

  // Pie Chart Examples
  {
    id: 'piechart-budget',
    name: 'Budget Distribution',
    description: 'Monthly expense breakdown',
    type: 'pie',
    category: 'piechart',
    code: `pie title Budget Distribution
    "Rent" : 40
    "Food" : 20
    "Transport" : 10
    "Entertainment" : 10
    "Savings" : 20`
  },
  {
    id: 'piechart-market-share',
    name: 'Market Share',
    description: 'Product market distribution',
    type: 'pie',
    category: 'piechart',
    code: `pie title Market Share Analysis
    "Product A" : 35
    "Product B" : 25
    "Product C" : 20
    "Product D" : 15
    "Others" : 5`
  },
  {
    id: 'piechart-survey',
    name: 'Survey Results',
    description: 'Customer satisfaction breakdown',
    type: 'pie',
    category: 'piechart',
    code: `pie title Customer Satisfaction Survey
    "Very Satisfied" : 45
    "Satisfied" : 30
    "Neutral" : 15
    "Unsatisfied" : 7
    "Very Unsatisfied" : 3`
  },
  {
    id: 'piechart-traffic-sources',
    name: 'Traffic Sources',
    description: 'Website traffic by source',
    type: 'pie',
    category: 'piechart',
    code: `pie title Website Traffic Sources
    "Organic Search" : 42
    "Direct" : 28
    "Social Media" : 18
    "Paid Ads" : 8
    "Referral" : 4`
  },

  // ER Diagram Examples
  {
    id: 'erdiagram-blog',
    name: 'Blog Database',
    description: 'Blog system entity relationships',
    type: 'erDiagram',
    category: 'erddiagram',
    code: `erDiagram
    USER ||--o{ POST : creates
    USER {
        int id PK
        string username
        string email
        datetime created_at
    }
    POST ||--o{ COMMENT : has
    POST {
        int id PK
        int user_id FK
        string title
        text content
        datetime published_at
    }
    COMMENT {
        int id PK
        int post_id FK
        int user_id FK
        text content
        datetime created_at
    }
    USER ||--o{ COMMENT : writes`
  },

  // Architecture Diagram Examples
  {
    id: 'architecture-microservices',
    name: 'Microservices Architecture',
    description: 'Cloud-native application structure',
    type: 'architecture',
    category: 'architecture',
    code: `graph TB
    subgraph Client Layer
        Web[Web App]
        Mobile[Mobile App]
    end

    subgraph API Gateway
        Gateway[API Gateway]
    end

    subgraph Services
        Auth[Auth Service]
        User[User Service]
        Product[Product Service]
        Order[Order Service]
    end

    subgraph Data Layer
        UserDB[(User DB)]
        ProductDB[(Product DB)]
        OrderDB[(Order DB)]
    end

    Web --> Gateway
    Mobile --> Gateway
    Gateway --> Auth
    Gateway --> User
    Gateway --> Product
    Gateway --> Order
    User --> UserDB
    Product --> ProductDB
    Order --> OrderDB`
  },

  // State Diagram Examples
  {
    id: 'statediagram-order',
    name: 'Order State Machine',
    description: 'Order lifecycle state transitions',
    type: 'stateDiagram',
    category: 'statediagram',
    code: `stateDiagram-v2
    [*] --> Draft
    Draft --> Submitted: Submit Order
    Submitted --> Processing: Validate Payment
    Processing --> Shipped: Ship Order
    Processing --> Cancelled: Payment Failed
    Shipped --> Delivered: Confirm Delivery
    Delivered --> [*]
    Cancelled --> [*]

    Draft --> Cancelled: Cancel
    Submitted --> Cancelled: Cancel`
  },
  {
    id: 'statediagram-user-session',
    name: 'User Session States',
    description: 'Authentication state flow',
    type: 'stateDiagram',
    category: 'statediagram',
    code: `stateDiagram-v2
    [*] --> LoggedOut
    LoggedOut --> LoggingIn: Enter Credentials
    LoggingIn --> LoggedIn: Success
    LoggingIn --> LoggedOut: Failed
    LoggedIn --> Active: Activity Detected
    Active --> Idle: No Activity
    Idle --> Active: Activity Detected
    Idle --> LoggedOut: Timeout
    LoggedIn --> LoggedOut: Logout`
  },

  // User Journey Examples
  {
    id: 'journey-customer-support',
    name: 'Customer Support Journey',
    description: 'Customer service experience map',
    type: 'journey',
    category: 'journey',
    code: `journey
    title Customer Support Experience
    section Contact
      Find support page: 5: Customer
      Submit ticket: 3: Customer
      Receive confirmation: 4: Customer
    section Resolution
      Agent responds: 5: Agent
      Troubleshooting: 3: Customer, Agent
      Issue resolved: 5: Customer
    section Follow-up
      Satisfaction survey: 4: Customer
      Close ticket: 5: Agent`
  },
  {
    id: 'journey-onboarding',
    name: 'User Onboarding Journey',
    description: 'New user experience flow',
    type: 'journey',
    category: 'journey',
    code: `journey
    title New User Onboarding
    section Discovery
      Visit website: 5: User
      Browse features: 4: User
      Sign up: 5: User
    section Setup
      Email verification: 3: User
      Profile setup: 4: User
      Connect integrations: 3: User
    section First Use
      Watch tutorial: 5: User
      Create first project: 5: User
      Invite team: 4: User`
  },

  // Git Graph Examples
  {
    id: 'gitgraph-feature-workflow',
    name: 'Feature Branch Workflow',
    description: 'Git branching strategy',
    type: 'gitGraph',
    category: 'gitgraph',
    code: `gitGraph
    commit
    commit
    branch develop
    checkout develop
    commit
    commit
    branch feature-login
    checkout feature-login
    commit
    commit
    checkout develop
    merge feature-login
    checkout main
    merge develop
    commit`
  },
  {
    id: 'gitgraph-release',
    name: 'Release Workflow',
    description: 'Git release management',
    type: 'gitGraph',
    category: 'gitgraph',
    code: `gitGraph
    commit
    commit
    branch release/v1.0
    checkout release/v1.0
    commit
    checkout main
    merge release/v1.0 tag: "v1.0.0"
    branch hotfix
    checkout hotfix
    commit
    checkout main
    merge hotfix tag: "v1.0.1"`
  },

  // Quadrant Chart Examples
  {
    id: 'quadrantchart-priority',
    name: 'Priority Matrix',
    description: 'Task prioritization quadrant',
    type: 'quadrantChart',
    category: 'quadrantchart',
    code: `quadrantChart
    title Task Priority Matrix
    x-axis Low Effort --> High Effort
    y-axis Low Impact --> High Impact
    quadrant-1 Quick Wins
    quadrant-2 Major Projects
    quadrant-3 Fill Ins
    quadrant-4 Time Wasters
    Bug fixes: [0.3, 0.8]
    New feature: [0.7, 0.9]
    Documentation: [0.2, 0.3]
    Refactoring: [0.6, 0.4]
    UI polish: [0.4, 0.6]`
  },
  {
    id: 'quadrantchart-skills',
    name: 'Skills Assessment',
    description: 'Team skills evaluation',
    type: 'quadrantChart',
    category: 'quadrantchart',
    code: `quadrantChart
    title Team Skills Assessment
    x-axis Low Proficiency --> High Proficiency
    y-axis Low Interest --> High Interest
    quadrant-1 Develop
    quadrant-2 Strengths
    quadrant-3 Delegate
    quadrant-4 Maintain
    React: [0.8, 0.9]
    Python: [0.6, 0.7]
    DevOps: [0.4, 0.8]
    Design: [0.3, 0.4]
    Testing: [0.5, 0.5]`
  },

  // Requirement Diagram Examples
  {
    id: 'requirement-system',
    name: 'System Requirements',
    description: 'Software requirements specification',
    type: 'requirement',
    category: 'requirement',
    code: `requirementDiagram
    requirement user_auth {
        id: 1
        text: Users must authenticate
        risk: high
        verifymethod: test
    }

    requirement data_encryption {
        id: 2
        text: Data must be encrypted
        risk: high
        verifymethod: inspection
    }

    requirement performance {
        id: 3
        text: Response time < 200ms
        risk: medium
        verifymethod: test
    }

    element auth_service {
        type: service
    }

    auth_service - satisfies -> user_auth
    auth_service - satisfies -> data_encryption`
  },

  // C4 Diagram Examples
  {
    id: 'c4diagram-context',
    name: 'System Context',
    description: 'C4 model system context',
    type: 'c4Context',
    category: 'c4diagram',
    code: `C4Context
    title System Context - Online Banking

    Person(customer, "Customer", "Banking customer")
    System(banking, "Banking System", "Allows customers to manage accounts")
    System_Ext(email, "Email System", "Sends emails")
    System_Ext(mainframe, "Mainframe", "Stores customer data")

    Rel(customer, banking, "Uses")
    Rel(banking, email, "Sends emails using")
    Rel(banking, mainframe, "Gets data from")`
  },

  // Timeline Examples
  {
    id: 'timeline-company-history',
    name: 'Company History',
    description: 'Company milestone timeline',
    type: 'timeline',
    category: 'timeline',
    code: `timeline
    title Company History
    2020 : Company founded
         : First product launch
    2021 : Series A funding
         : Reached 1000 users
    2022 : Expanded to Europe
         : Acquired competitor
    2023 : IPO
         : 100,000 users
    2024 : Global presence
         : AI integration`
  },
  {
    id: 'timeline-product-roadmap',
    name: 'Product Roadmap',
    description: 'Feature release timeline',
    type: 'timeline',
    category: 'timeline',
    code: `timeline
    title Product Roadmap 2024
    Q1 : User authentication
       : Dark mode
       : Mobile app beta
    Q2 : API v2 release
       : Advanced analytics
    Q3 : Team collaboration
       : Integrations marketplace
    Q4 : AI features
       : Performance optimization
       : Year-end review`
  },

  // Process Diagram Examples
  {
    id: 'process-manufacturing',
    name: 'Manufacturing Process',
    description: 'Production workflow',
    type: 'flowchart',
    category: 'process',
    code: `graph LR
    A[Raw Materials] --> B[Quality Check]
    B -->|Pass| C[Assembly]
    B -->|Fail| D[Return to Supplier]
    C --> E[Testing]
    E -->|Pass| F[Packaging]
    E -->|Fail| G[Repair/Rework]
    G --> E
    F --> H[Shipping]
    H --> I[Customer]`
  },
  {
    id: 'process-hiring',
    name: 'Hiring Process',
    description: 'Recruitment workflow',
    type: 'flowchart',
    category: 'process',
    code: `graph TD
    A[Job Posted] --> B[Receive Applications]
    B --> C[Screen Resumes]
    C --> D{Qualified?}
    D -->|No| E[Reject]
    D -->|Yes| F[Phone Screen]
    F --> G{Pass?}
    G -->|No| E
    G -->|Yes| H[Technical Interview]
    H --> I{Pass?}
    I -->|No| E
    I -->|Yes| J[Final Interview]
    J --> K{Offer?}
    K -->|Yes| L[Send Offer]
    K -->|No| E
    L --> M[Onboarding]`
  },

  // Additional Gantt Chart Examples
  {
    id: 'gantt-marketing',
    name: 'Marketing Campaign',
    description: 'Campaign execution timeline',
    type: 'gantt',
    category: 'gantt',
    code: `gantt
    title Marketing Campaign Timeline
    dateFormat YYYY-MM-DD

    section Research
    Market Research       :2024-01-01, 10d
    Competitor Analysis   :2024-01-08, 7d

    section Creative
    Content Creation      :2024-01-15, 14d
    Design Assets        :2024-01-20, 10d

    section Execution
    Social Media Launch   :2024-02-01, 30d
    Email Campaign       :2024-02-05, 25d
    Paid Advertising     :2024-02-10, 20d

    section Analysis
    Performance Review    :2024-03-01, 7d`
  },
  {
    id: 'gantt-product-launch',
    name: 'Product Launch',
    description: 'New product release schedule',
    type: 'gantt',
    category: 'gantt',
    code: `gantt
    title Product Launch Schedule
    dateFormat YYYY-MM-DD

    section Development
    Feature Development  :2024-01-01, 45d
    Beta Testing        :2024-02-15, 20d

    section Marketing
    Marketing Materials  :2024-02-01, 30d
    PR Campaign         :2024-02-20, 25d

    section Launch
    Soft Launch         :2024-03-10, 7d
    Public Release      :2024-03-17, 1d
    Post-Launch Support :2024-03-18, 30d`
  },
  {
    id: 'gantt-construction',
    name: 'Construction Project',
    description: 'Building construction timeline',
    type: 'gantt',
    category: 'gantt',
    code: `gantt
    title Construction Timeline
    dateFormat YYYY-MM-DD

    section Planning
    Site Survey          :2024-01-01, 14d
    Permits & Approvals  :2024-01-15, 30d

    section Foundation
    Excavation          :2024-02-15, 10d
    Foundation Pour     :2024-02-25, 5d

    section Structure
    Framing             :2024-03-01, 30d
    Roofing             :2024-03-20, 15d

    section Finishing
    Interior Work       :2024-04-05, 45d
    Final Inspection    :2024-05-20, 3d`
  },

  // Additional Class Diagram Examples
  {
    id: 'class-library',
    name: 'Library Management',
    description: 'Library system structure',
    type: 'class',
    category: 'class',
    code: `classDiagram
    class Member {
        +String memberId
        +String name
        +String email
        +borrowBook()
        +returnBook()
    }
    class Book {
        +String isbn
        +String title
        +String author
        +Boolean available
        +checkAvailability()
    }
    class Loan {
        +String loanId
        +Date borrowDate
        +Date dueDate
        +calculateFine()
    }
    class Librarian {
        +String staffId
        +manageInventory()
        +processLoan()
    }

    Member "1" --> "*" Loan
    Book "1" --> "*" Loan
    Librarian "1" --> "*" Loan`
  },
  {
    id: 'class-social-media',
    name: 'Social Media Platform',
    description: 'Social network class design',
    type: 'class',
    category: 'class',
    code: `classDiagram
    class User {
        +String userId
        +String username
        +createPost()
        +addFriend()
    }
    class Post {
        +String postId
        +String content
        +Date timestamp
        +like()
        +share()
    }
    class Comment {
        +String commentId
        +String text
        +Date createdAt
    }
    class Like {
        +String likeId
        +Date timestamp
    }

    User "1" --> "*" Post
    Post "1" --> "*" Comment
    User "1" --> "*" Comment
    User "1" --> "*" Like
    Post "1" --> "*" Like`
  },
  {
    id: 'class-hotel',
    name: 'Hotel Booking System',
    description: 'Hotel reservation structure',
    type: 'class',
    category: 'class',
    code: `classDiagram
    class Guest {
        +String guestId
        +String name
        +String phone
        +makeReservation()
    }
    class Room {
        +String roomNumber
        +String type
        +Float price
        +Boolean available
    }
    class Reservation {
        +String reservationId
        +Date checkIn
        +Date checkOut
        +calculateTotal()
    }
    class Payment {
        +String paymentId
        +Float amount
        +String method
        +processPayment()
    }

    Guest "1" --> "*" Reservation
    Room "1" --> "*" Reservation
    Reservation "1" --> "1" Payment`
  },

  // Additional ER Diagram Examples
  {
    id: 'erdiagram-ecommerce',
    name: 'E-commerce Database',
    description: 'Online store data model',
    type: 'erDiagram',
    category: 'erddiagram',
    code: `erDiagram
    CUSTOMER ||--o{ ORDER : places
    CUSTOMER {
        int customer_id PK
        string name
        string email
        string address
    }
    ORDER ||--|{ ORDER_ITEM : contains
    ORDER {
        int order_id PK
        int customer_id FK
        date order_date
        float total
    }
    PRODUCT ||--o{ ORDER_ITEM : includes
    PRODUCT {
        int product_id PK
        string name
        float price
        int stock
    }
    ORDER_ITEM {
        int order_id FK
        int product_id FK
        int quantity
        float subtotal
    }`
  },
  {
    id: 'erdiagram-school',
    name: 'School Management',
    description: 'Educational institution database',
    type: 'erDiagram',
    category: 'erddiagram',
    code: `erDiagram
    STUDENT ||--o{ ENROLLMENT : has
    STUDENT {
        int student_id PK
        string name
        date dob
        string grade
    }
    COURSE ||--o{ ENROLLMENT : includes
    COURSE {
        int course_id PK
        string name
        int credits
    }
    TEACHER ||--o{ COURSE : teaches
    TEACHER {
        int teacher_id PK
        string name
        string subject
    }
    ENROLLMENT {
        int student_id FK
        int course_id FK
        string semester
        float grade
    }`
  },
  {
    id: 'erdiagram-hospital',
    name: 'Hospital System',
    description: 'Healthcare management database',
    type: 'erDiagram',
    category: 'erddiagram',
    code: `erDiagram
    PATIENT ||--o{ APPOINTMENT : books
    PATIENT {
        int patient_id PK
        string name
        date dob
        string blood_type
    }
    DOCTOR ||--o{ APPOINTMENT : attends
    DOCTOR {
        int doctor_id PK
        string name
        string specialty
    }
    APPOINTMENT ||--o{ PRESCRIPTION : generates
    APPOINTMENT {
        int appointment_id PK
        int patient_id FK
        int doctor_id FK
        datetime appointment_time
    }
    PRESCRIPTION {
        int prescription_id PK
        int appointment_id FK
        string medication
        string dosage
    }`
  },

  // Additional Architecture Examples
  {
    id: 'architecture-serverless',
    name: 'Serverless Architecture',
    description: 'Cloud-native serverless design',
    type: 'architecture',
    category: 'architecture',
    code: `graph TB
    subgraph Client
        Web[Web App]
        Mobile[Mobile App]
    end

    subgraph AWS
        API[API Gateway]
        Lambda1[Lambda: Auth]
        Lambda2[Lambda: Data]
        Lambda3[Lambda: Process]
        S3[S3 Storage]
        DynamoDB[(DynamoDB)]
        SNS[SNS Notifications]
    end

    Web --> API
    Mobile --> API
    API --> Lambda1
    API --> Lambda2
    API --> Lambda3
    Lambda1 --> DynamoDB
    Lambda2 --> DynamoDB
    Lambda3 --> S3
    Lambda3 --> SNS`
  },
  {
    id: 'architecture-eventdriven',
    name: 'Event-Driven Architecture',
    description: 'Message-based system design',
    type: 'architecture',
    category: 'architecture',
    code: `graph LR
    UI[User Interface] --> EventBus[Event Bus]

    EventBus --> Service1[Order Service]
    EventBus --> Service2[Inventory Service]
    EventBus --> Service3[Notification Service]
    EventBus --> Service4[Analytics Service]

    Service1 --> DB1[(Orders DB)]
    Service2 --> DB2[(Inventory DB)]
    Service3 --> Email[Email System]
    Service4 --> Analytics[(Analytics DB)]`
  },
  {
    id: 'architecture-layered',
    name: 'Layered Architecture',
    description: 'Traditional N-tier architecture',
    type: 'architecture',
    category: 'architecture',
    code: `graph TB
    subgraph Presentation Layer
        Web[Web Interface]
        Mobile[Mobile Interface]
        API[REST API]
    end

    subgraph Business Logic Layer
        Auth[Authentication]
        Business[Business Logic]
        Validation[Validation]
    end

    subgraph Data Access Layer
        ORM[ORM Layer]
        Repository[Repository Pattern]
    end

    subgraph Database Layer
        SQL[(SQL Database)]
        Cache[(Redis Cache)]
    end

    Web --> API
    Mobile --> API
    API --> Auth
    API --> Business
    Business --> Validation
    Validation --> Repository
    Repository --> ORM
    ORM --> SQL
    ORM --> Cache`
  },

  // Additional C4 Diagram Examples
  {
    id: 'c4diagram-container',
    name: 'Container Diagram',
    description: 'Application container view',
    type: 'c4Container',
    category: 'c4diagram',
    code: `C4Container
    title Container Diagram - E-commerce System

    Person(customer, "Customer", "Online shopper")

    System_Boundary(ecommerce, "E-commerce System") {
        Container(web, "Web Application", "React", "Provides shopping interface")
        Container(api, "API Gateway", "Node.js", "REST API endpoints")
        Container(auth, "Auth Service", "OAuth 2.0", "Handles authentication")
        ContainerDb(db, "Database", "PostgreSQL", "Stores user and product data")
        Container(payment, "Payment Service", "Stripe API", "Processes payments")
    }

    Rel(customer, web, "Uses")
    Rel(web, api, "Makes API calls")
    Rel(api, auth, "Validates tokens")
    Rel(api, db, "Reads/Writes")
    Rel(api, payment, "Processes payments")`
  },
  {
    id: 'c4diagram-component',
    name: 'Component Diagram',
    description: 'Component-level architecture',
    type: 'c4Component',
    category: 'c4diagram',
    code: `C4Component
    title Component Diagram - API Service

    Container_Boundary(api, "API Service") {
        Component(controller, "API Controller", "Express", "Handles HTTP requests")
        Component(auth, "Auth Middleware", "JWT", "Validates tokens")
        Component(business, "Business Logic", "TypeScript", "Core logic")
        Component(data, "Data Access", "TypeORM", "Database operations")
    }

    ContainerDb(db, "Database", "PostgreSQL")

    Rel(controller, auth, "Uses")
    Rel(controller, business, "Calls")
    Rel(business, data, "Uses")
    Rel(data, db, "Reads/Writes")`
  },
  {
    id: 'c4diagram-deployment',
    name: 'Deployment Diagram',
    description: 'Infrastructure deployment view',
    type: 'c4Deployment',
    category: 'c4diagram',
    code: `C4Deployment
    title Deployment Diagram - Production

    Deployment_Node(aws, "AWS Cloud", "Cloud Provider") {
        Deployment_Node(vpc, "VPC", "Network") {
            Deployment_Node(eks, "EKS Cluster", "Kubernetes") {
                Container(web, "Web App", "Container")
                Container(api, "API Service", "Container")
            }
            Deployment_Node(rds, "RDS", "Database Service") {
                ContainerDb(db, "Database", "PostgreSQL")
            }
        }
        Deployment_Node(s3, "S3", "Storage") {
            Container(assets, "Static Assets", "Files")
        }
    }

    Rel(web, api, "HTTPS")
    Rel(api, db, "TCP/5432")
    Rel(web, assets, "HTTPS")`
  },

  // Additional Requirement Examples
  {
    id: 'requirement-mobile-app',
    name: 'Mobile App Requirements',
    description: 'Mobile application specifications',
    type: 'requirement',
    category: 'requirement',
    code: `requirementDiagram
    requirement offline_mode {
        id: 1
        text: App must work offline
        risk: high
        verifymethod: test
    }

    requirement push_notifications {
        id: 2
        text: Support push notifications
        risk: medium
        verifymethod: demonstration
    }

    requirement biometric_auth {
        id: 3
        text: Biometric authentication
        risk: high
        verifymethod: test
    }

    requirement responsive_ui {
        id: 4
        text: Responsive UI design
        risk: low
        verifymethod: inspection
    }

    element mobile_app {
        type: application
    }

    mobile_app - satisfies -> offline_mode
    mobile_app - satisfies -> push_notifications
    mobile_app - satisfies -> biometric_auth
    mobile_app - satisfies -> responsive_ui`
  },
  {
    id: 'requirement-api',
    name: 'API Requirements',
    description: 'REST API specifications',
    type: 'requirement',
    category: 'requirement',
    code: `requirementDiagram
    requirement rest_compliance {
        id: 1
        text: RESTful design principles
        risk: medium
        verifymethod: inspection
    }

    requirement rate_limiting {
        id: 2
        text: Rate limiting protection
        risk: high
        verifymethod: test
    }

    requirement versioning {
        id: 3
        text: API versioning support
        risk: medium
        verifymethod: demonstration
    }

    requirement documentation {
        id: 4
        text: OpenAPI documentation
        risk: low
        verifymethod: inspection
    }

    element api_service {
        type: service
    }

    api_service - satisfies -> rest_compliance
    api_service - satisfies -> rate_limiting
    api_service - satisfies -> versioning
    api_service - satisfies -> documentation`
  },
  {
    id: 'requirement-security',
    name: 'Security Requirements',
    description: 'Application security specs',
    type: 'requirement',
    category: 'requirement',
    code: `requirementDiagram
    requirement encryption {
        id: 1
        text: Data encryption at rest
        risk: high
        verifymethod: test
    }

    requirement https {
        id: 2
        text: HTTPS only communication
        risk: high
        verifymethod: inspection
    }

    requirement authentication {
        id: 3
        text: Multi-factor authentication
        risk: high
        verifymethod: test
    }

    requirement audit_logs {
        id: 4
        text: Comprehensive audit logging
        risk: medium
        verifymethod: analysis
    }

    element security_system {
        type: system
    }

    security_system - satisfies -> encryption
    security_system - satisfies -> https
    security_system - satisfies -> authentication
    security_system - satisfies -> audit_logs`
  }
]

// Helper function to get examples by category
export function getExamplesByCategory(category: string): VisualizationExample[] {
  return visualizationExamples.filter(example => example.category === category)
}

// Helper function to get all categories
export function getAllCategories(): string[] {
  return Array.from(new Set(visualizationExamples.map(example => example.category)))
}

// Helper function to get example by id
export function getExampleById(id: string): VisualizationExample | undefined {
  return visualizationExamples.find(example => example.id === id)
}
