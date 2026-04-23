const studyData = [
  // ===== OPERATING SYSTEMS =====
  {
    intent: "operating_system",
    keywords: ["operating system", "os", "system software", "os definition", "what is os"],
    responses: {
      short: "An OS manages hardware and software resources and provides services for computer programs.",
      detailed: "An Operating System (OS) is essential system software that acts as an intermediary between computer hardware and the user. It manages all hardware resources — CPU, memory, storage, and I/O devices — and provides a stable, consistent environment for application software to run. The OS is responsible for process scheduling (deciding which programs run when), memory management (allocating RAM to processes), file system management (organizing data on disks), device management (communicating with hardware via drivers), and security (protecting resources from unauthorized access). Modern OSes like Windows, Linux, and macOS use complex algorithms to ensure multitasking works seamlessly, giving each process the illusion of having its own dedicated processor and memory. Without an OS, every application would need to manage hardware directly, making software development nearly impossible.",
      points: [
        "1. Manages hardware resources (CPU, RAM, Disk, I/O)",
        "2. Provides a user interface (CLI or GUI)",
        "3. Handles process and thread scheduling",
        "4. Manages memory allocation and deallocation",
        "5. Provides file system management",
        "6. Ensures security and access control",
        "7. Acts as intermediary between hardware and software"
      ],
      bullets: [
        "Process management",
        "Memory management",
        "File system management",
        "Device management",
        "Security and protection",
        "User interface provision",
        "Resource allocation"
      ],
      examples: ["Windows 11", "Linux (Ubuntu, Fedora)", "macOS Ventura", "Android", "iOS"]
    }
  },
  {
    intent: "process",
    keywords: ["process", "program execution", "running program", "process vs program", "what is process"],
    responses: {
      short: "A process is a program in execution with its own memory space, state, and resources.",
      detailed: "A process is an active instance of a program that is currently being executed by the CPU. Unlike a program (which is static code stored on disk), a process is dynamic — it has a program counter, a stack, heap memory, data segment, and current state. The OS maintains a Process Control Block (PCB) for each process, storing its PID, state, CPU registers, memory limits, and open file descriptors. Processes can exist in five states: New, Ready, Running, Waiting/Blocked, and Terminated. The OS scheduler determines which process runs on the CPU at any given time using scheduling algorithms like FCFS, SJF, and Round Robin. Multiple processes can run concurrently through context switching, where the CPU rapidly alternates between processes, saving and restoring their state.",
      points: [
        "1. A process is a program under execution",
        "2. Each process has a unique Process ID (PID)",
        "3. Process states: New → Ready → Running → Waiting → Terminated",
        "4. OS stores process info in a Process Control Block (PCB)",
        "5. Processes communicate via IPC (pipes, signals, shared memory)",
        "6. A process can create child processes via fork()"
      ],
      bullets: [
        "Has its own address space",
        "Contains code, data, stack, and heap segments",
        "Managed by the OS scheduler",
        "Can be in multiple states",
        "Isolated from other processes"
      ],
      examples: ["Running Chrome browser = a process", "Each terminal window = a process", "A Python script being run = a process"]
    }
  },
  {
    intent: "thread",
    keywords: ["thread", "multithreading", "thread vs process", "lightweight process", "threads"],
    responses: {
      short: "A thread is the smallest unit of CPU execution within a process, sharing its memory and resources.",
      detailed: "A thread is often called a 'lightweight process' because it is the smallest unit of CPU scheduling. Threads exist within a process and share the process's code segment, data segment, and open files, but each thread has its own stack, registers, and program counter. This shared memory model makes inter-thread communication faster than inter-process communication, but also introduces risks like race conditions and deadlocks. Multithreading allows a single application to perform multiple tasks concurrently — for example, a web browser can render a page on one thread while downloading content on another. The OS kernel manages threads using thread control blocks (TCBs). There are two models: user-level threads (managed by a user library) and kernel-level threads (managed by the OS directly).",
      points: [
        "1. Smallest unit of CPU execution",
        "2. Exists within a process — shares its memory",
        "3. Each thread has its own stack and registers",
        "4. Threads of same process share code and data",
        "5. Faster communication than between processes",
        "6. Risk of race conditions when sharing data",
        "7. Types: User-level threads, Kernel-level threads"
      ],
      bullets: [
        "Shares process memory (faster communication)",
        "Has own stack and program counter",
        "Enables concurrent execution",
        "Can cause race conditions",
        "More efficient than multiple processes"
      ],
      examples: ["Web browser: UI thread + network thread", "Game: rendering thread + physics thread", "Java: Thread class", "Python: threading module"]
    }
  },
  {
    intent: "cpu_scheduling",
    keywords: ["cpu scheduling", "scheduling", "scheduler", "process scheduling", "fcfs", "round robin", "sjf", "scheduling algorithm"],
    responses: {
      short: "CPU scheduling decides which process runs on the CPU and for how long, using algorithms like FCFS, SJF, and Round Robin.",
      detailed: "CPU scheduling is the mechanism by which the OS decides which process from the ready queue gets to use the CPU. Since CPUs can typically run only one process at a time (per core), scheduling is crucial for efficiency and responsiveness. The scheduler evaluates processes based on criteria like arrival time, burst time, priority, and deadlines. Key scheduling algorithms include: FCFS (First Come First Served) — simplest, non-preemptive, can cause convoy effect; SJF (Shortest Job First) — minimizes average waiting time, can cause starvation; Round Robin — each process gets a time quantum (like 10ms) cyclically, best for time-sharing systems; Priority Scheduling — higher priority processes run first; Multilevel Queue — processes grouped into queues by type (system, interactive, batch). Metrics to evaluate schedulers include CPU utilization, throughput (processes/time), turnaround time, waiting time, and response time.",
      points: [
        "1. FCFS: First to arrive runs first (non-preemptive)",
        "2. SJF: Shortest burst time runs first (optimal avg wait time)",
        "3. Round Robin: Each process gets equal time slice (quantum)",
        "4. Priority Scheduling: Higher priority = earlier execution",
        "5. Multilevel Feedback Queue: Most flexible, used in modern OSes",
        "6. Preemptive vs Non-preemptive scheduling",
        "7. Goals: Max CPU utilization, Min waiting time"
      ],
      bullets: [
        "FCFS – simple but can cause convoy effect",
        "SJF – optimal but requires knowing burst time",
        "Round Robin – fair for time-sharing",
        "Priority – risk of starvation",
        "MLFQ – adapts to process behavior"
      ],
      examples: ["Round Robin with quantum=4ms", "Linux uses Completely Fair Scheduler (CFS)", "Windows uses preemptive priority scheduling"]
    }
  },
  {
    intent: "memory_management",
    keywords: ["memory management", "memory", "ram management", "virtual memory", "paging", "segmentation"],
    responses: {
      short: "Memory management allocates and manages RAM for processes using techniques like paging and segmentation.",
      detailed: "Memory management is the OS function responsible for managing the computer's primary memory (RAM). Its goals are to maximize memory utilization, ensure each process has enough memory to execute, and protect processes from accessing each other's memory. Key techniques include: Contiguous Allocation (each process gets a single contiguous block — simple but leads to fragmentation); Paging (memory divided into fixed-size frames; process divided into same-size pages — eliminates external fragmentation); Segmentation (memory divided into variable-size segments based on logical divisions like code, data, stack); Virtual Memory (allows processes to use more memory than physically available using a page file/swap space on disk). The OS uses a page table to map virtual addresses to physical addresses. When a needed page is not in RAM, a page fault occurs and the OS fetches it from disk (demand paging). Replacement algorithms like LRU (Least Recently Used), FIFO, and Optimal decide which page to evict.",
      points: [
        "1. Allocates memory to processes at runtime",
        "2. Paging: divides memory into fixed-size pages/frames",
        "3. Segmentation: divides by logical units (code, stack, data)",
        "4. Virtual memory: extends RAM using disk space",
        "5. Page table maps virtual to physical addresses",
        "6. Page fault: requested page not in RAM, loaded from disk",
        "7. Replacement algorithms: LRU, FIFO, Optimal"
      ],
      bullets: [
        "Paging eliminates external fragmentation",
        "Virtual memory allows larger address spaces",
        "Page tables manage address translation",
        "TLB (Translation Lookaside Buffer) speeds up translation",
        "Thrashing occurs when too much paging happens"
      ],
      examples: ["Windows uses page file (pagefile.sys)", "Linux uses swap partition", "32-bit OS: 4GB virtual address space per process"]
    }
  },
  {
    intent: "deadlock",
    keywords: ["deadlock", "dead lock", "deadlock prevention", "deadlock conditions", "deadlock avoidance", "bankers algorithm"],
    responses: {
      short: "A deadlock is a situation where processes block each other waiting for resources, causing all of them to halt permanently.",
      detailed: "A deadlock is a system state where a set of processes are each waiting for a resource held by another process in the set, forming a circular wait that can never resolve. All four Coffman conditions must hold simultaneously for deadlock: Mutual Exclusion (resource can be held by only one process), Hold and Wait (process holds one resource while waiting for another), No Preemption (resources cannot be forcibly taken from a process), and Circular Wait (a cycle of processes each waiting for a resource held by the next). Deadlocks are handled via: Prevention (eliminate one Coffman condition — e.g., require all resources upfront), Avoidance (use algorithms like Banker's Algorithm to ensure system stays in safe state), Detection and Recovery (let deadlocks form, detect them via resource allocation graphs, then recover by killing processes or preempting resources), and Ignorance (Ostrich Algorithm — assume deadlocks are rare and ignore them, used in some OSes).",
      points: [
        "1. Four necessary conditions: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait",
        "2. Prevention: Eliminate at least one condition",
        "3. Avoidance: Banker's Algorithm keeps system in safe state",
        "4. Detection: Resource Allocation Graph (RAG)",
        "5. Recovery: Kill process or preempt resources",
        "6. Ostrich Algorithm: Ignore deadlocks (used in Windows/Linux for some cases)",
        "7. Livelock: processes keep changing state but make no progress"
      ],
      bullets: [
        "Needs all 4 Coffman conditions",
        "Banker's Algorithm prevents deadlocks",
        "RAG detects deadlocks",
        "Recovery kills or rolls back processes",
        "Thrashing ≠ Deadlock (common confusion)"
      ],
      examples: ["Two trains (processes) blocking each other on the same track", "Two people deadlocked: A has fork, needs knife; B has knife, needs fork"]
    }
  },
  {
    intent: "file_system",
    keywords: ["file system", "filesystem", "file management", "directory", "inode", "fat", "ntfs"],
    responses: {
      short: "A file system organizes and manages how data is stored, accessed, and retrieved on storage devices.",
      detailed: "A file system is the mechanism the OS uses to organize, store, and retrieve data on storage devices. It defines how files are named, stored, and accessed. Common file systems include FAT32 (simple, supports all OSes), NTFS (Windows — supports large files, permissions, journaling), ext4 (Linux — journaling, large volumes), and APFS (Apple). Files are organized in hierarchical directories (folders). The OS uses inodes (index nodes) in Unix-based systems to store file metadata: permissions, owner, size, timestamps, and pointers to data blocks. File allocation methods include Contiguous Allocation (fast access, fragmentation), Linked Allocation (no fragmentation, slow sequential access), and Indexed Allocation (uses an index block — best balance). Directory structures include single-level, two-level, tree-structured, and acyclic-graph directories.",
      points: [
        "1. Organizes files into directories/folders",
        "2. Inode stores file metadata (Unix systems)",
        "3. Allocation: Contiguous, Linked, Indexed",
        "4. Common: FAT32, NTFS, ext4, APFS",
        "5. Supports access control (read/write/execute permissions)",
        "6. Journaling prevents corruption on crashes",
        "7. Path types: Absolute vs Relative"
      ],
      bullets: [
        "FAT32 – universal but 4GB file size limit",
        "NTFS – Windows default, supports large files",
        "ext4 – Linux default, journaling support",
        "Inodes store metadata, not file name",
        "Hard links vs Soft (symbolic) links"
      ],
      examples: ["C:\\Users\\Documents (Windows NTFS)", "/home/user/file.txt (Linux ext4)", "inode 12345 → points to data blocks on disk"]
    }
  },

  // ===== DBMS =====
  {
    intent: "dbms",
    keywords: ["dbms", "database management system", "database", "db", "what is dbms"],
    responses: {
      short: "DBMS is software that manages databases — it stores, retrieves, and organizes data efficiently and securely.",
      detailed: "A Database Management System (DBMS) is software that enables users and applications to create, read, update, and delete data in a structured, efficient, and secure manner. Unlike flat-file storage (e.g., spreadsheets), a DBMS provides a layer of abstraction that isolates the physical storage details from the logical view of data. Key features of a DBMS include: Data independence (physical and logical); Multi-user access with concurrency control; ACID transactions ensuring data consistency; Query language support (SQL for relational DBMSes); Backup, recovery, and logging capabilities; View mechanism for data security. DBMS types include Relational (RDBMS — MySQL, PostgreSQL, Oracle), NoSQL (MongoDB, Cassandra), Hierarchical, Network, and Object-Oriented. The ANSI/SPARC architecture divides DBMS into three levels: External (user views), Conceptual (logical schema), and Internal (physical storage).",
      points: [
        "1. Manages structured data efficiently",
        "2. Provides ACID transaction guarantees",
        "3. Supports SQL for data querying",
        "4. Enables multi-user concurrent access",
        "5. Provides data independence (physical & logical)",
        "6. Types: RDBMS, NoSQL, Hierarchical, Object-Oriented",
        "7. Key components: Query Processor, Storage Manager, Transaction Manager"
      ],
      bullets: [
        "Eliminates data redundancy",
        "Ensures data integrity and consistency",
        "Provides access control and security",
        "Supports concurrent multi-user access",
        "Facilitates backup and recovery"
      ],
      examples: ["MySQL – most popular open-source RDBMS", "PostgreSQL – advanced open-source RDBMS", "Oracle – enterprise DBMS", "MongoDB – popular NoSQL database"]
    }
  },
  {
    intent: "normalization",
    keywords: ["normalization", "normalisation", "1nf", "2nf", "3nf", "bcnf", "normal form", "database normalization"],
    responses: {
      short: "Normalization organizes a database to reduce redundancy and improve integrity using normal forms (1NF, 2NF, 3NF, BCNF).",
      detailed: "Database normalization is the process of organizing a relational database schema to minimize data redundancy and improve data integrity. It involves decomposing tables into smaller, well-structured tables and defining relationships between them. Normal forms are hierarchical rules: 1NF (First Normal Form) — each column must be atomic (no multi-valued or composite attributes), each row must be unique. 2NF (Second Normal Form) — must be in 1NF, and every non-key attribute must be fully functionally dependent on the entire primary key (no partial dependencies). 3NF (Third Normal Form) — must be in 2NF, and no non-key attribute should depend on another non-key attribute (no transitive dependencies). BCNF (Boyce-Codd Normal Form) — stricter version of 3NF: for every non-trivial functional dependency X→Y, X must be a superkey. 4NF handles multi-valued dependencies; 5NF (Project-Join NF) deals with join dependencies. Normalization reduces update anomalies (insertion, deletion, modification).",
      points: [
        "1. 1NF: Atomic values, no repeating groups, unique rows",
        "2. 2NF: Full functional dependency on the whole primary key",
        "3. 3NF: No transitive dependency (non-key → non-key)",
        "4. BCNF: Every determinant must be a superkey",
        "5. Goal: Reduce redundancy + eliminate update anomalies",
        "6. Denormalization: Intentional reversal for performance",
        "7. Functional Dependency: A uniquely determines B (A→B)"
      ],
      bullets: [
        "Reduces data redundancy",
        "Prevents insertion/deletion/update anomalies",
        "1NF → 2NF → 3NF → BCNF progressively stricter",
        "BCNF is usually sufficient for most databases",
        "Denormalization sacrifices form for query speed"
      ],
      examples: ["Student table: StudentID → Name, Age (functional dependency)", "If CourseID → CourseName (and CourseID is non-key) → violates 3NF"]
    }
  },
  {
    intent: "sql",
    keywords: ["sql", "structured query language", "select statement", "sql query", "sql commands", "ddl", "dml", "dcl"],
    responses: {
      short: "SQL is the standard language for querying and managing relational databases.",
      detailed: "SQL (Structured Query Language) is the standard language used to interact with relational databases. It is declarative — you describe what you want, not how to get it. SQL is divided into sub-languages: DDL (Data Definition Language) — CREATE, ALTER, DROP, TRUNCATE for schema definition; DML (Data Manipulation Language) — SELECT, INSERT, UPDATE, DELETE for data operations; DCL (Data Control Language) — GRANT, REVOKE for access permissions; TCL (Transaction Control Language) — COMMIT, ROLLBACK, SAVEPOINT for transaction management. A SELECT query has standard clauses: SELECT (columns), FROM (table), WHERE (filter rows), GROUP BY (aggregate), HAVING (filter groups), ORDER BY (sort), LIMIT (restrict results). SQL supports JOIN operations: INNER JOIN, LEFT JOIN, RIGHT JOIN, FULL OUTER JOIN, CROSS JOIN, and SELF JOIN. Subqueries, views, stored procedures, triggers, and indexes are advanced features.",
      points: [
        "1. DDL: CREATE, ALTER, DROP, TRUNCATE",
        "2. DML: SELECT, INSERT, UPDATE, DELETE",
        "3. DCL: GRANT, REVOKE",
        "4. TCL: COMMIT, ROLLBACK, SAVEPOINT",
        "5. JOIN types: INNER, LEFT, RIGHT, FULL, CROSS, SELF",
        "6. Clauses: WHERE, GROUP BY, HAVING, ORDER BY",
        "7. Aggregate functions: COUNT, SUM, AVG, MAX, MIN"
      ],
      bullets: [
        "SELECT is most commonly used command",
        "JOINs combine data from multiple tables",
        "Indexes speed up SELECT queries",
        "Views are virtual tables",
        "Triggers run automatically on events"
      ],
      examples: [
        "SELECT * FROM students WHERE age > 18;",
        "INSERT INTO users (name, email) VALUES ('Alice', 'alice@mail.com');",
        "SELECT dept, AVG(salary) FROM emp GROUP BY dept HAVING AVG(salary) > 50000;"
      ]
    }
  },
  {
    intent: "keys",
    keywords: ["primary key", "foreign key", "candidate key", "super key", "keys in dbms", "composite key", "unique key"],
    responses: {
      short: "Keys in DBMS uniquely identify records: Primary Key is the main identifier; Foreign Key links two tables.",
      detailed: "Keys in a DBMS are attributes (or sets of attributes) used to identify records and establish relationships between tables. Super Key: any set of columns that uniquely identifies a row (can have redundant columns). Candidate Key: a minimal super key — no redundant columns. Primary Key: the chosen candidate key for the table — must be unique, NOT NULL, and stable. Alternate Key: a candidate key not chosen as primary key. Composite Key: a primary key made of two or more columns. Foreign Key: an attribute in one table that references the primary key of another table — enforces referential integrity. Unique Key: like primary key but allows one NULL. Surrogate Key: system-generated key (like auto-increment ID), not derived from data. Natural Key: a key derived from real-world data (like SSN, email). Understanding key types is fundamental to database design and normalization.",
      points: [
        "1. Super Key: Set of attributes that uniquely identify a row",
        "2. Candidate Key: Minimal super key (no unnecessary attributes)",
        "3. Primary Key: Selected candidate key — NOT NULL, UNIQUE",
        "4. Foreign Key: References primary key of another table",
        "5. Composite Key: Primary key with multiple columns",
        "6. Alternate Key: Candidate key not selected as PK",
        "7. Surrogate Key: System-generated (auto-increment ID)"
      ],
      bullets: [
        "Primary Key → unique + not null",
        "Foreign Key → referential integrity",
        "Candidate Key → minimal super key",
        "Composite Key → multi-column key",
        "Natural vs Surrogate keys"
      ],
      examples: [
        "Students table: StudentID (Primary Key)",
        "Orders table: CustomerID (Foreign Key → Customers.CustomerID)",
        "Movie_Actor table: (MovieID, ActorID) as Composite Primary Key"
      ]
    }
  },
  {
    intent: "transactions",
    keywords: ["transaction", "acid", "commit", "rollback", "atomicity", "consistency", "isolation", "durability", "acid properties"],
    responses: {
      short: "A transaction is a sequence of database operations that must execute completely or not at all (ACID properties).",
      detailed: "A database transaction is a unit of work that contains one or more SQL operations treated as a single logical operation. Transactions must satisfy the ACID properties: Atomicity — the transaction is all-or-nothing; if any part fails, all changes are rolled back. Consistency — the transaction brings the database from one valid state to another; all integrity constraints must hold. Isolation — concurrent transactions behave as if they run serially; one transaction's intermediate states are invisible to others. Durability — once a transaction is committed, changes are permanent, even in case of system failure (achieved via write-ahead logging). Transactions begin with BEGIN/START TRANSACTION, end with COMMIT (save changes) or ROLLBACK (undo changes). Isolation levels (from least to most strict): Read Uncommitted, Read Committed, Repeatable Read, Serializable. Higher isolation prevents anomalies like dirty reads, non-repeatable reads, and phantom reads but reduces concurrency.",
      points: [
        "1. Atomicity: All-or-nothing execution",
        "2. Consistency: Database remains in valid state",
        "3. Isolation: Concurrent transactions don't interfere",
        "4. Durability: Committed data persists through failures",
        "5. Isolation Levels: Read Uncommitted, Read Committed, Repeatable Read, Serializable",
        "6. Concurrency problems: Dirty Read, Non-Repeatable Read, Phantom Read",
        "7. Two-Phase Locking (2PL) ensures serializability"
      ],
      bullets: [
        "ACID ensures data integrity",
        "COMMIT saves, ROLLBACK undoes",
        "Isolation levels control concurrency",
        "Write-ahead logging ensures durability",
        "Deadlocks can occur in concurrent transactions"
      ],
      examples: [
        "Bank transfer: Debit A, Credit B → must both succeed or both fail (Atomicity)",
        "BEGIN; UPDATE account SET balance = balance - 100 WHERE id=1; COMMIT;"
      ]
    }
  },
  {
    intent: "er_diagram",
    keywords: ["er diagram", "entity relationship", "erd", "entity", "attribute", "relationship", "er model"],
    responses: {
      short: "An ER diagram is a visual blueprint of a database showing entities, their attributes, and relationships.",
      detailed: "An Entity-Relationship (ER) diagram is a conceptual data model that graphically represents the structure of a database before implementation. Key components: Entity — a real-world object or concept (e.g., Student, Course) represented by rectangles. Attributes — properties of an entity (e.g., StudentID, Name) represented by ovals. Types: Simple, Composite, Multi-valued (double oval), Derived (dashed oval), and Key attributes (underlined). Relationships — associations between entities represented by diamonds (e.g., 'Student ENROLLS IN Course'). Cardinality specifies how many instances of one entity relate to another: One-to-One (1:1), One-to-Many (1:N), Many-to-Many (M:N). Participation: Total (double line) or Partial (single line). Weak entities (double rectangle) depend on a strong entity and use a discriminator key. ER diagrams are converted to relational tables using mapping rules.",
      points: [
        "1. Entity: Real-world object (rectangle)",
        "2. Attribute: Property of an entity (oval)",
        "3. Relationship: Association between entities (diamond)",
        "4. Cardinality: 1:1, 1:N, M:N",
        "5. Weak Entity: Depends on strong entity (double rectangle)",
        "6. Key Attribute: Uniquely identifies entity (underlined)",
        "7. Participation: Total (mandatory) or Partial (optional)"
      ],
      bullets: [
        "Entities → tables in relational model",
        "Attributes → columns",
        "M:N relationships → junction table",
        "Weak entity → composite key",
        "ER → Relational mapping is systematic"
      ],
      examples: [
        "Student (StudentID, Name, Age) — Course (CourseID, Title) — Relationship: Enrolls (M:N)",
        "Employee works FOR Department (M:1 relationship)"
      ]
    }
  },

  // ===== COMPUTER NETWORKS =====
  {
    intent: "computer_networks",
    keywords: ["computer network", "networking", "network", "what is network", "cn basics"],
    responses: {
      short: "A computer network connects devices to share resources and data using communication protocols.",
      detailed: "A computer network is a system of interconnected computing devices (computers, servers, routers, switches) that communicate and share resources (files, printers, internet access) using defined protocols. Networks are classified by geographic scope: LAN (Local Area Network — same building), MAN (Metropolitan Area Network — city), WAN (Wide Area Network — countries/worldwide, e.g., the Internet), and PAN (Personal Area Network — personal devices). Network topologies describe physical/logical layout: Bus, Star, Ring, Mesh, Tree, and Hybrid. Data travels through networks in packets. The Internet is the largest WAN. Key components: NIC (Network Interface Card — connects device to network), Router (routes packets between networks), Switch (connects devices within LAN), Hub (broadcasts to all devices), Modem (modulates/demodulates signals for ISP). Networks operate on standardized protocol stacks like TCP/IP and the OSI model.",
      points: [
        "1. Connects devices for resource and data sharing",
        "2. Types: LAN, MAN, WAN, PAN",
        "3. Topologies: Bus, Star, Ring, Mesh, Hybrid",
        "4. Devices: Router, Switch, Hub, Modem, NIC",
        "5. Uses protocols (TCP/IP, HTTP, FTP, etc.)",
        "6. Data travels as packets",
        "7. Internet = world's largest WAN"
      ],
      bullets: [
        "LAN – local, fast, private",
        "WAN – wide area, the Internet",
        "Router connects different networks",
        "Switch connects devices in same LAN",
        "Protocols enable standardized communication"
      ],
      examples: ["Home WiFi network (LAN)", "The Internet (WAN)", "Bluetooth connection (PAN)", "City ISP network (MAN)"]
    }
  },
  {
    intent: "osi_model",
    keywords: ["osi model", "osi", "7 layers", "seven layers", "osi layers", "network layers", "osi reference model"],
    responses: {
      short: "The OSI model has 7 layers: Physical, Data Link, Network, Transport, Session, Presentation, Application — each handling specific networking tasks.",
      detailed: "The OSI (Open Systems Interconnection) model is a conceptual framework developed by ISO that standardizes network communication functions into 7 distinct layers. This abstraction allows different systems and technologies to communicate. Layer 7 – Application: Provides network services to applications (HTTP, FTP, SMTP, DNS). Layer 6 – Presentation: Translates data formats, encryption/decryption (SSL/TLS, JPEG). Layer 5 – Session: Manages communication sessions, synchronization (NetBIOS, RPC). Layer 4 – Transport: End-to-end communication, flow control, error recovery (TCP, UDP). Layer 3 – Network: Logical addressing and routing between networks (IP, ICMP, routers). Layer 2 – Data Link: Node-to-node delivery, MAC addressing, error detection (Ethernet, Wi-Fi, switches). Layer 1 – Physical: Actual bit transmission over physical medium (cables, radio waves, hubs). Data encapsulation adds headers at each layer as data goes down; headers are removed as data goes up (decapsulation). Mnemonic: 'All People Seem To Need Data Processing' (top to bottom).",
      points: [
        "1. Physical (L1): Bits, cables, hubs, NICs",
        "2. Data Link (L2): Frames, MAC address, Ethernet, switches",
        "3. Network (L3): Packets, IP address, routers",
        "4. Transport (L4): Segments, TCP/UDP, ports",
        "5. Session (L5): Session establishment (NetBIOS)",
        "6. Presentation (L6): Encryption, compression (SSL/TLS)",
        "7. Application (L7): HTTP, FTP, DNS, SMTP"
      ],
      bullets: [
        "Please Do Not Throw Sausage Pizza Away (L1→L7 mnemonic)",
        "TCP/IP model has only 4 layers",
        "Encapsulation adds headers going down",
        "Decapsulation removes headers going up",
        "Each layer serves the layer above it"
      ],
      examples: [
        "Browsing a website: App(HTTP) → Transport(TCP) → Network(IP) → Data Link(Ethernet) → Physical(cable)",
        "SSL/TLS encryption works at Presentation layer",
        "Routers work at Network layer (Layer 3)"
      ]
    }
  },
  {
    intent: "tcp_ip",
    keywords: ["tcp", "ip", "tcp/ip", "tcp ip model", "transmission control protocol", "internet protocol"],
    responses: {
      short: "TCP/IP is the foundational internet protocol suite: TCP ensures reliable delivery; IP handles addressing and routing.",
      detailed: "TCP/IP (Transmission Control Protocol/Internet Protocol) is the fundamental protocol suite that powers the Internet. The TCP/IP model has 4 layers (compared to OSI's 7): Application Layer (HTTP, FTP, SMTP, DNS — user-facing protocols), Transport Layer (TCP or UDP — end-to-end communication), Internet Layer (IP, ICMP, ARP — routing and addressing), and Network Access/Link Layer (Ethernet, Wi-Fi — physical transmission). TCP provides: reliable, ordered, error-checked delivery; connection-oriented (3-way handshake: SYN → SYN-ACK → ACK); flow control (sliding window); congestion control. TCP is used for web browsing (HTTP/HTTPS), email (SMTP), and file transfer (FTP). UDP provides: fast, connectionless, unreliable delivery with no guarantee of order or delivery; used for video streaming, gaming, DNS, VoIP where speed matters more than reliability. IP provides logical addressing (IPv4: 32-bit like 192.168.1.1; IPv6: 128-bit) and routing between networks.",
      points: [
        "1. TCP/IP model: 4 layers (vs OSI's 7)",
        "2. TCP: Reliable, connection-oriented, ordered delivery",
        "3. UDP: Fast, connectionless, unreliable (no guarantee)",
        "4. IP: Logical addressing (IPv4/IPv6) + routing",
        "5. TCP 3-way handshake: SYN → SYN-ACK → ACK",
        "6. IPv4: 32-bit (4 billion addresses); IPv6: 128-bit",
        "7. Ports: TCP 80=HTTP, 443=HTTPS, 21=FTP, 25=SMTP"
      ],
      bullets: [
        "TCP – reliable, ordered (HTTP, FTP, SMTP)",
        "UDP – fast, streaming (Video, DNS, Gaming)",
        "IP – addressing and routing",
        "3-way handshake establishes TCP connection",
        "IPv6 solves IPv4 address exhaustion"
      ],
      examples: [
        "HTTP uses TCP port 80",
        "HTTPS uses TCP port 443",
        "DNS uses UDP port 53",
        "Video call (Zoom) uses UDP for speed"
      ]
    }
  },
  {
    intent: "http_https",
    keywords: ["http", "https", "hypertext transfer protocol", "http methods", "get post", "ssl tls"],
    responses: {
      short: "HTTP is the protocol for web communication; HTTPS is its secure version using SSL/TLS encryption.",
      detailed: "HTTP (HyperText Transfer Protocol) is the application-layer protocol used for communication between web browsers and web servers. It is a stateless, request-response protocol — the client sends a request; the server sends back a response. HTTP Methods: GET (retrieve data), POST (send data to server), PUT (update entire resource), PATCH (partial update), DELETE (remove resource), HEAD (get headers only), OPTIONS (discover allowed methods). HTTP Status Codes: 1xx (Informational), 2xx (Success — 200 OK, 201 Created), 3xx (Redirection — 301 Moved Permanently), 4xx (Client Error — 400 Bad Request, 401 Unauthorized, 404 Not Found), 5xx (Server Error — 500 Internal Server Error). HTTPS (HTTP Secure) adds SSL/TLS encryption over HTTP, ensuring: Confidentiality (data encrypted), Integrity (data not tampered), Authentication (server identity verified via digital certificates). HTTPS runs on port 443, HTTP on port 80. Modern websites use HTTPS for security.",
      points: [
        "1. HTTP: Stateless request-response protocol",
        "2. Methods: GET, POST, PUT, PATCH, DELETE",
        "3. Status codes: 200=OK, 404=Not Found, 500=Server Error",
        "4. HTTPS: HTTP + SSL/TLS encryption",
        "5. HTTPS port: 443; HTTP port: 80",
        "6. SSL/TLS provides confidentiality + integrity + authentication",
        "7. Cookies maintain state across stateless HTTP"
      ],
      bullets: [
        "GET – retrieve (no body)",
        "POST – create/send data (has body)",
        "HTTPS encrypts all data in transit",
        "Status 2xx = success, 4xx = client error, 5xx = server error",
        "HTTP/2 and HTTP/3 improve performance"
      ],
      examples: [
        "GET /search?q=hello HTTP/1.1",
        "POST /login with body: {username, password}",
        "200 OK – successful request",
        "404 Not Found – page doesn't exist"
      ]
    }
  },
  {
    intent: "dns",
    keywords: ["dns", "domain name system", "domain name", "ip resolution", "dns resolution"],
    responses: {
      short: "DNS (Domain Name System) translates human-readable domain names like google.com into IP addresses.",
      detailed: "The Domain Name System (DNS) is the Internet's 'phone book' — it translates human-readable domain names (like www.google.com) into machine-readable IP addresses (like 142.250.80.46). When you type a URL in your browser: 1) Browser checks its cache. 2) OS checks local hosts file. 3) Query goes to the local DNS resolver (your ISP's DNS). 4) Resolver queries the Root Name Server which directs to TLD server (.com, .org). 5) TLD server points to authoritative name server for that domain. 6) Authoritative server returns the IP address. This is called iterative or recursive DNS resolution. DNS Records: A (IPv4 address), AAAA (IPv6), CNAME (alias), MX (mail server), TXT (text/verification), NS (name server), PTR (reverse DNS). DNS primarily uses UDP port 53 (fast) but falls back to TCP for large responses. DNS over HTTPS (DoH) and DNSSEC add security.",
      points: [
        "1. Translates domain names to IP addresses",
        "2. Hierarchical: Root → TLD (.com) → Authoritative server",
        "3. Resolution: Recursive (resolver does all work) or Iterative",
        "4. DNS Records: A, AAAA, CNAME, MX, TXT, PTR, NS",
        "5. Uses UDP port 53 (fast) or TCP port 53 (large responses)",
        "6. DNS cache speeds up repeated lookups",
        "7. DNSSEC and DoH protect DNS from attacks"
      ],
      bullets: [
        "A record → IPv4 address",
        "AAAA record → IPv6 address",
        "CNAME → domain alias",
        "MX → mail server",
        "Root servers are the top of DNS hierarchy"
      ],
      examples: [
        "google.com → 142.250.80.46 (DNS A record lookup)",
        "mail.example.com → MX record points to mail server",
        "8.8.8.8 = Google's public DNS server"
      ]
    }
  },

  // ===== PROGRAMMING BASICS =====
  {
    intent: "variables",
    keywords: ["variable", "variables", "data type", "int", "string", "float", "declare variable"],
    responses: {
      short: "A variable is a named storage location in memory that holds a value of a specific data type.",
      detailed: "A variable is a named container in a computer's memory that stores a value. Variables have three key properties: Name (identifier) following naming rules (no spaces, no keywords, case-sensitive in most languages), Data Type (what kind of value is stored), and Value (the actual data). Common data types include: Integer (int, long) for whole numbers, Float/Double for decimal numbers, Boolean (bool) for true/false, Character (char) for a single character, String for text (sequence of characters). Strongly typed languages (Java, C++) require explicit type declaration; weakly typed (Python, JavaScript) infer types automatically. Variable scope determines where a variable is accessible: local (inside a function), global (entire program), and block-scoped (within a block like {  } in JavaScript with let/const). Variables can be mutable or immutable. Constants are variables whose value cannot change (const in C++/JS, final in Java).",
      points: [
        "1. Named memory location that stores a value",
        "2. Has a Data Type: int, float, string, bool, char",
        "3. Must be declared before use (in most languages)",
        "4. Variable scope: local, global, block",
        "5. Strongly typed (Java) vs Dynamically typed (Python)",
        "6. Constants: value cannot change (const/final)",
        "7. Variable naming rules: no spaces, no keywords, meaningful names"
      ],
      bullets: [
        "int – whole numbers",
        "float/double – decimals",
        "bool – true or false",
        "string – text",
        "char – single character"
      ],
      examples: [
        "int age = 20;  // C++/Java",
        "name = 'Alice'  # Python (dynamic typing)",
        "const PI = 3.14159;  // JavaScript constant",
        "let isLoggedIn = true;  // Boolean variable"
      ]
    }
  },
  {
    intent: "loops",
    keywords: ["loop", "loops", "for loop", "while loop", "do while", "iteration", "iterate"],
    responses: {
      short: "Loops execute a block of code repeatedly until a condition is met. Types: for, while, do-while.",
      detailed: "A loop is a control structure that repeats a block of code multiple times based on a condition. The three primary loop types are: For Loop — used when the number of iterations is known; it has initialization, condition, and update in one line. While Loop — tests condition before each iteration; executes only if condition is true; count may be unknown. Do-While Loop — similar to while but executes at least once because condition is checked after the first iteration. Nested loops are loops inside other loops; the inner loop completes all iterations for each iteration of the outer loop. Loop control statements: break (exits loop immediately), continue (skips current iteration and moves to next), return (exits the entire function). Infinite loops run forever (while(true)) and can crash programs — use carefully. In Python, for loops iterate over sequences (for x in list). Best practice: avoid off-by-one errors, ensure loops eventually terminate.",
      points: [
        "1. For loop: Known number of iterations",
        "2. While loop: Runs while condition is true",
        "3. Do-while: Executes at least once",
        "4. break: Exit loop immediately",
        "5. continue: Skip current iteration",
        "6. Nested loops: Loop inside a loop",
        "7. Avoid infinite loops by ensuring termination condition"
      ],
      bullets: [
        "for – count-controlled",
        "while – condition-controlled",
        "do-while – runs at least once",
        "break – early exit",
        "continue – skip iteration"
      ],
      examples: [
        "for (int i=0; i<5; i++) { // C++ for loop }",
        "while (x > 0) { x--; }  // while loop",
        "for num in [1,2,3,4,5]:  # Python for loop",
        "do { ... } while (condition);  // do-while"
      ]
    }
  },
  {
    intent: "functions",
    keywords: ["function", "method", "def", "function definition", "return", "parameters", "arguments", "function call"],
    responses: {
      short: "A function is a named, reusable block of code that performs a specific task and can optionally return a value.",
      detailed: "A function (also called a method in OOP) is a reusable, self-contained block of code designed to perform a specific task. Functions promote code reusability, readability, and maintainability by encapsulating logic that can be called multiple times. A function has: Name (identifier), Parameters (input variables it accepts), Return Type (what type of value it returns), and Body (the code that executes). When a function is called, the program pauses, executes the function, and returns to where it was called. Parameters vs Arguments: Parameters are variables in the function definition; Arguments are actual values passed when calling. Types of functions: void functions (return nothing), value-returning functions, recursive functions (call themselves), lambda/anonymous functions, and higher-order functions (accept functions as arguments). Variable scope inside functions is local by default. Pass-by-value copies the argument; Pass-by-reference shares the actual memory location.",
      points: [
        "1. Reusable block of code with a defined purpose",
        "2. Has: Name, Parameters, Return type, Body",
        "3. Called by name, optionally passing arguments",
        "4. Parameters (definition) vs Arguments (call) distinction",
        "5. Void functions return nothing; others return values",
        "6. Recursive functions call themselves",
        "7. Pass-by-value vs Pass-by-reference"
      ],
      bullets: [
        "DRY principle: Don't Repeat Yourself",
        "Functions improve readability",
        "Recursive functions need a base case",
        "Lambda: anonymous single-expression function",
        "Higher-order: functions accepting/returning functions"
      ],
      examples: [
        "def add(a, b):  return a + b  # Python function",
        "int square(int n) { return n * n; }  // C function",
        "const greet = (name) => `Hello, ${name}!`;  // JS arrow function",
        "factorial(n) { return n==1 ? 1 : n * factorial(n-1); }  // Recursive"
      ]
    }
  },
  {
    intent: "oop",
    keywords: ["oop", "object oriented", "class", "object", "inheritance", "encapsulation", "polymorphism", "abstraction"],
    responses: {
      short: "OOP organizes code around objects and classes, with principles of Encapsulation, Inheritance, Polymorphism, and Abstraction.",
      detailed: "Object-Oriented Programming (OOP) is a programming paradigm that organizes software design around data (objects) rather than functions and logic. An object is an instance of a class. A class is a blueprint defining attributes (data) and methods (behaviors). The four pillars of OOP: Encapsulation — bundling data and methods together within a class; restricting direct access to some components using access modifiers (private, protected, public) to protect data integrity. Inheritance — a class (child/subclass) inherits attributes and methods from another class (parent/superclass), promoting code reuse. Polymorphism — one interface, many implementations; method overloading (same name, different parameters) and method overriding (same method, different behavior in subclass). Abstraction — hiding complex implementation details and showing only essential features; achieved via abstract classes and interfaces. OOP languages: Java, Python, C++, C#, Ruby. OOP advantages: modularity, reusability, scalability, easier debugging.",
      points: [
        "1. Encapsulation: Data hiding via access modifiers",
        "2. Inheritance: Child class inherits from parent class",
        "3. Polymorphism: One interface, many behaviors",
        "4. Abstraction: Hide complexity, show only essentials",
        "5. Class: Blueprint; Object: Instance of a class",
        "6. Method overriding: Redefine inherited method",
        "7. Method overloading: Same name, different parameters"
      ],
      bullets: [
        "Class = blueprint, Object = instance",
        "Encapsulation = data hiding",
        "Inheritance = code reuse",
        "Polymorphism = flexible interface",
        "Abstraction = simplified interface"
      ],
      examples: [
        "class Animal { void sound() {} } class Dog extends Animal { void sound() { bark(); } }  // Inheritance + Polymorphism",
        "class BankAccount { private double balance; }  // Encapsulation",
        "abstract class Shape { abstract double area(); }  // Abstraction"
      ]
    }
  },
  {
    intent: "arrays",
    keywords: ["array", "arrays", "list", "index", "array operations", "2d array"],
    responses: {
      short: "An array is a collection of elements of the same data type stored in contiguous memory locations, accessed via index.",
      detailed: "An array is a fundamental data structure that stores a fixed-size, ordered collection of elements of the same data type in contiguous memory. Elements are accessed using a zero-based index (first element at index 0). Arrays provide O(1) random access but O(n) insertion/deletion (elements must shift). Key properties: Fixed size (static arrays) or dynamic (dynamic arrays like ArrayList in Java, vectors in C++, or Python lists); All elements must be of the same type (in typed languages); Memory-efficient due to contiguous storage; Fast iteration. 1D array: arr[5] holds 5 elements. 2D array: arr[3][4] (3 rows, 4 columns) — used for matrices. Common operations: Traversal (iterate all elements), Searching (linear or binary search), Sorting (bubble, merge, quick sort), Insertion/Deletion. Python lists are dynamic arrays that can hold mixed types. Strings are essentially character arrays. Arrays are the foundation of many other data structures (stacks, queues, heaps).",
      points: [
        "1. Stores elements of same type in contiguous memory",
        "2. Zero-based indexing (first = index 0)",
        "3. Fixed size (static) or dynamic (ArrayList, vector)",
        "4. O(1) access, O(n) insertion/deletion",
        "5. 2D arrays represent matrices/grids",
        "6. Common operations: traverse, search, sort, insert, delete",
        "7. Strings are character arrays"
      ],
      bullets: [
        "O(1) random access via index",
        "O(n) insertion/deletion",
        "Zero-based indexing",
        "2D arrays for matrices",
        "Foundation of stacks, queues, heaps"
      ],
      examples: [
        "int arr[5] = {10, 20, 30, 40, 50};  // C array",
        "arr = [1, 2, 3, 4, 5]  # Python list",
        "arr[0] = 10 (first), arr[4] = 50 (last)",
        "int matrix[3][3] = {{1,2,3},{4,5,6},{7,8,9}};  // 2D array"
      ]
    }
  },
  {
    intent: "recursion",
    keywords: ["recursion", "recursive", "base case", "recursive function", "factorial recursion"],
    responses: {
      short: "Recursion is when a function calls itself to solve a smaller version of the same problem, with a base case to stop.",
      detailed: "Recursion is a programming technique where a function calls itself to break a complex problem into smaller, identical subproblems until reaching a base case. Every recursive solution has two parts: Base Case — the simplest version of the problem that can be solved directly without further recursion (prevents infinite recursion). Recursive Case — the function calls itself with a smaller/simpler input, moving toward the base case. The call stack stores each function call's state; deep recursion can cause stack overflow. Recursion vs Iteration: Recursion is more readable for some problems but uses more memory (stack frames); iteration is generally more efficient. Classic recursive problems: Factorial (n! = n × (n-1)!), Fibonacci sequence, Tower of Hanoi, Binary Search, Tree traversals (Inorder, Preorder, Postorder), Merge Sort, Quick Sort. Tail recursion can be optimized by compilers to avoid stack overhead.",
      points: [
        "1. Function calls itself with smaller input",
        "2. Must have a Base Case to prevent infinite recursion",
        "3. Recursive Case: problem broken into smaller subproblem",
        "4. Uses call stack — deep recursion causes stack overflow",
        "5. Elegant for tree traversal, dynamic programming",
        "6. Tail recursion: recursive call is the last operation",
        "7. Every recursion can be converted to iteration"
      ],
      bullets: [
        "Base case stops recursion",
        "Recursive case reduces problem",
        "Uses call stack memory",
        "Natural for trees and graphs",
        "Tail recursion is optimizable"
      ],
      examples: [
        "factorial(0)=1; factorial(n)=n*factorial(n-1)  // base+recursive case",
        "fibonacci(0)=0, fibonacci(1)=1, fibonacci(n)=fib(n-1)+fib(n-2)",
        "Binary search using recursion on sorted array"
      ]
    }
  },

  // ===== DATA STRUCTURES =====
  {
    intent: "stack",
    keywords: ["stack", "lifo", "push", "pop", "stack operations", "stack data structure"],
    responses: {
      short: "A stack is a LIFO (Last In, First Out) data structure where elements are added and removed from the same end (top).",
      detailed: "A stack is a linear data structure that follows the LIFO (Last In, First Out) principle — the last element inserted is the first to be removed, just like a stack of plates. Core operations: push() — add element to the top, pop() — remove element from top, peek()/top() — view top element without removing, isEmpty() — check if stack is empty, size() — number of elements. All operations are O(1). Stacks can be implemented using arrays or linked lists. Real-world applications: Function call stack (tracks function calls and return addresses), Undo/Redo functionality (each action is pushed; undo pops), Expression evaluation and conversion (infix → postfix using Shunting Yard algorithm), Browser history (back button pops from stack), Balanced parenthesis checking, DFS (Depth First Search) graph traversal. Stack overflow occurs when too many elements are pushed beyond capacity.",
      points: [
        "1. LIFO: Last In, First Out principle",
        "2. Operations: push, pop, peek, isEmpty (all O(1))",
        "3. Implemented via array or linked list",
        "4. Used in function call stack (recursion)",
        "5. Undo/Redo functionality uses stack",
        "6. Expression evaluation: infix to postfix",
        "7. DFS graph traversal uses stack"
      ],
      bullets: [
        "LIFO – Last In, First Out",
        "Push → add to top",
        "Pop → remove from top",
        "O(1) operations",
        "Used in function calls, undo operations"
      ],
      examples: [
        "Stack of plates: add/remove from top",
        "Browser back button (pops previous pages)",
        "Java: Stack<Integer> s = new Stack<>();  s.push(10);  s.pop();",
        "Checking balanced: { [ ( ) ] } using stack"
      ]
    }
  },
  {
    intent: "queue",
    keywords: ["queue", "fifo", "enqueue", "dequeue", "queue data structure", "priority queue"],
    responses: {
      short: "A queue is a FIFO (First In, First Out) data structure where elements are added at the rear and removed from the front.",
      detailed: "A queue is a linear data structure following the FIFO (First In, First Out) principle — the first element inserted is the first removed, like a real-world queue at a ticket counter. Core operations: enqueue() — add element to rear, dequeue() — remove element from front, front()/peek() — view front element, isEmpty() — check if queue is empty. All operations are O(1). Implementations: Array-based (circular queue to avoid wasted space), Linked list. Types: Simple Queue, Circular Queue (rear connects to front), Deque/Double-Ended Queue (insert/delete at both ends), Priority Queue (dequeue by priority, not order). Applications: CPU process scheduling (Round Robin), Printer spooling, BFS (Breadth-First Search) graph traversal, Buffer management in networking (packets queued), Restaurant order management, Message queues (Kafka, RabbitMQ).",
      points: [
        "1. FIFO: First In, First Out principle",
        "2. Operations: enqueue (rear), dequeue (front), peek (all O(1))",
        "3. Types: Simple, Circular, Deque, Priority Queue",
        "4. BFS graph traversal uses queue",
        "5. CPU scheduling uses queue (Round Robin)",
        "6. Printer and I/O request queuing",
        "7. Circular queue: efficient use of array space"
      ],
      bullets: [
        "FIFO – First In, First Out",
        "Enqueue → add to rear",
        "Dequeue → remove from front",
        "BFS uses queue",
        "Priority Queue → dequeue by priority"
      ],
      examples: [
        "People waiting in a bank line (queue)",
        "Print jobs queued for the printer",
        "BFS: queue = [A]; process A → enqueue B, C",
        "Queue<Integer> q = new LinkedList<>();  // Java"
      ]
    }
  },
  {
    intent: "linked_list",
    keywords: ["linked list", "linkedlist", "singly linked", "doubly linked", "node", "pointer linked"],
    responses: {
      short: "A linked list is a dynamic data structure where elements (nodes) are connected via pointers, allowing efficient insertions and deletions.",
      detailed: "A linked list is a linear data structure where elements (called nodes) are stored non-contiguously in memory, connected via pointers. Each node contains: Data (the value stored) and Pointer/Next (address of the next node). Types: Singly Linked List — each node points to next; traversal only forward. Doubly Linked List — each node has next and prev pointers; bidirectional traversal. Circular Linked List — last node points back to first node. Advantages over arrays: Dynamic size (no reallocation needed), O(1) insertion/deletion at head (just update pointers), No wasted space. Disadvantages: O(n) access (must traverse from head), Extra memory for pointers, No random access. Operations: Insertion at head O(1), Insertion at tail O(n) or O(1) with tail pointer, Deletion O(n) (find node), Search O(n). Linked lists are the foundation of stacks, queues, adjacency lists for graphs, and hash table chaining.",
      points: [
        "1. Nodes connected via pointers (not contiguous memory)",
        "2. Types: Singly, Doubly, Circular linked list",
        "3. O(1) insert/delete at head; O(n) for middle/tail",
        "4. O(n) search, O(n) access by index",
        "5. Dynamic size — grows and shrinks at runtime",
        "6. No random access (unlike arrays)",
        "7. Foundation of stacks, queues, and graphs"
      ],
      bullets: [
        "Dynamic size – no pre-allocation",
        "O(1) insertion at head",
        "O(n) traversal to access element",
        "Doubly linked – bidirectional",
        "Used in stacks, queues, hash tables"
      ],
      examples: [
        "Head → [10|next] → [20|next] → [30|null]  // Singly linked list",
        "null ← [10|prev|next] ↔ [20|prev|next] → null  // Doubly linked list",
        "Music playlist (next/previous song = doubly linked)"
      ]
    }
  },
  {
    intent: "sorting",
    keywords: ["sorting", "bubble sort", "merge sort", "quick sort", "insertion sort", "selection sort", "sort algorithm"],
    responses: {
      short: "Sorting algorithms arrange data in order. Common ones: Bubble (O(n²)), Merge Sort (O(n log n)), Quick Sort (O(n log n) avg).",
      detailed: "Sorting algorithms arrange elements in ascending or descending order. They differ in time complexity, space complexity, and whether they are stable (preserve order of equal elements) or in-place (use O(1) extra space). Bubble Sort: Simple, repeatedly swap adjacent elements if out of order. O(n²) time, O(1) space. Stable. Selection Sort: Find minimum and swap to current position. O(n²) time, O(1) space. Not stable. Insertion Sort: Insert each element into its correct position (like sorting playing cards). O(n²) worst, O(n) best. Stable. Merge Sort: Divide array in half, sort each half, merge. O(n log n) time always. O(n) space. Stable. Best for linked lists. Quick Sort: Pick pivot, partition around it, recurse. O(n log n) avg, O(n²) worst. O(log n) space. Not stable. Fastest in practice. Heap Sort: Build max-heap, repeatedly extract max. O(n log n) always. O(1) space. Not stable. Counting/Radix Sort: Non-comparison sorts for specific input — O(n+k) time.",
      points: [
        "1. Bubble Sort: O(n²) — simple swap adjacent",
        "2. Selection Sort: O(n²) — find min, place",
        "3. Insertion Sort: O(n²) worst, O(n) best",
        "4. Merge Sort: O(n log n) — divide and conquer",
        "5. Quick Sort: O(n log n) avg — pivot partition",
        "6. Heap Sort: O(n log n) — in-place via max-heap",
        "7. Stable sort: preserves order of equal elements"
      ],
      bullets: [
        "Bubble Sort – O(n²), simple",
        "Merge Sort – O(n log n), stable, extra space",
        "Quick Sort – O(n log n) avg, fastest in practice",
        "Heap Sort – O(n log n), in-place",
        "Counting Sort – O(n+k), for small integer ranges"
      ],
      examples: [
        "Merge Sort used in Python's sorted() and Java's Arrays.sort() (for objects)",
        "Quick Sort used in C's qsort() and Java's Arrays.sort() (for primitives)",
        "[5,3,1,4,2] → Bubble Sort → [1,2,3,4,5]"
      ]
    }
  },
  {
    intent: "binary_search",
    keywords: ["binary search", "binary search algorithm", "search algorithm", "searching"],
    responses: {
      short: "Binary search finds an element in a sorted array in O(log n) by repeatedly halving the search space.",
      detailed: "Binary search is an efficient algorithm for finding an element in a sorted array. Instead of checking every element (linear search = O(n)), it repeatedly cuts the search space in half. Algorithm: 1) Set low=0, high=n-1 and find mid=(low+high)/2. 2) If arr[mid]==target, return mid. 3) If target > arr[mid], search right half (low=mid+1). 4) If target < arr[mid], search left half (high=mid-1). 5) Repeat until found or low>high (not found). Time complexity: O(log n) — searching 1 million elements takes at most 20 comparisons (log₂(1,000,000) ≈ 20). Space: O(1) iterative, O(log n) recursive. Prerequisite: Array must be sorted. Binary search variations: Find first/last occurrence of a duplicate, Find floor/ceiling of a target, Search in rotated sorted array. Used in: Database index lookups, Git bisect (finding a bug), Game guessing (1-100 number guessing). Binary search trees generalize this to trees.",
      points: [
        "1. Requires sorted input",
        "2. O(log n) time complexity",
        "3. Cuts search space in half each step",
        "4. mid = (low + high) / 2",
        "5. Terminates when low > high (not found)",
        "6. O(1) space (iterative), O(log n) space (recursive)",
        "7. Variations: first/last occurrence, rotated array search"
      ],
      bullets: [
        "Requires sorted array",
        "O(log n) vs O(n) for linear search",
        "Halves search space each iteration",
        "Very efficient for large datasets",
        "Foundation of BST, database indexes"
      ],
      examples: [
        "Array: [1,3,5,7,9,11]; search 7 → mid=5, 7>5→right half, mid=7→found!",
        "Guessing 75 in range 1-100: guess 50→too low, 75→too low, 87→too high, 81→found",
        "Git bisect uses binary search to find commit that introduced a bug"
      ]
    }
  },
  {
    intent: "trees",
    keywords: ["tree", "binary tree", "bst", "binary search tree", "tree traversal", "tree data structure", "avl tree"],
    responses: {
      short: "A tree is a hierarchical data structure with a root node and child nodes. BST enables O(log n) search in sorted data.",
      detailed: "A tree is a non-linear hierarchical data structure consisting of nodes connected by edges, with no cycles. Terminology: Root (top node with no parent), Leaf (node with no children), Parent/Child/Sibling nodes, Height (longest path from root to leaf), Depth (distance from root to node), Degree (number of children). Binary Tree: Each node has at most 2 children (left and right). Types: Full BT (every node has 0 or 2 children), Complete BT (all levels full except last, filled left to right), Perfect BT (all leaves at same level). Binary Search Tree (BST): Left child < Parent < Right child. Enables O(log n) search, insert, delete (balanced). Traversals: Inorder (Left→Root→Right) — gives sorted output for BST; Preorder (Root→Left→Right) — for copying tree; Postorder (Left→Right→Root) — for deletion; Level Order — BFS. Balanced BSTs: AVL Tree (height-balanced, rotations), Red-Black Tree (used in Java TreeMap, Linux scheduling). Heaps are special complete binary trees.",
      points: [
        "1. Hierarchical structure: root, parent, child, leaf nodes",
        "2. Binary Tree: max 2 children per node",
        "3. BST property: left < parent < right",
        "4. Inorder traversal of BST gives sorted output",
        "5. Traversals: Inorder, Preorder, Postorder, Level-Order",
        "6. AVL and Red-Black trees are self-balancing BSTs",
        "7. Heap: special complete binary tree (max-heap/min-heap)"
      ],
      bullets: [
        "BST: O(log n) search when balanced",
        "Inorder traversal → sorted output",
        "AVL tree – self-balancing",
        "Heap – used in priority queues",
        "Trees model hierarchical data (filesystems, HTML DOM)"
      ],
      examples: [
        "File system (root→folders→files = tree)",
        "HTML DOM is a tree structure",
        "BST insert 5,3,7,1,4: root=5, left=3, right=7",
        "Java's TreeMap uses Red-Black Tree"
      ]
    }
  },

  // ===== SOFTWARE ENGINEERING =====
  {
    intent: "software_engineering",
    keywords: ["software engineering", "sdlc", "software development", "software lifecycle", "what is software engineering"],
    responses: {
      short: "Software engineering is the systematic design, development, testing, and maintenance of software using engineering principles.",
      detailed: "Software Engineering is the disciplined application of engineering principles to the design, development, testing, deployment, and maintenance of software systems. It goes beyond coding to include requirements analysis, system design, project management, quality assurance, and documentation. The Software Development Life Cycle (SDLC) defines stages: Planning (feasibility, resources, timeline), Requirements Analysis (functional and non-functional requirements), System Design (architecture, database, UI design), Implementation/Coding, Testing (unit, integration, system, acceptance), Deployment (release to production), and Maintenance (bug fixes, updates). SDLC Models: Waterfall (sequential, clear phases), Agile (iterative, sprints, user stories — most popular today), Scrum (Agile framework: sprints, daily standups, retrospectives), Kanban (continuous flow board), Spiral (risk-driven, iterative), V-Model (verification and validation), RAD (Rapid Application Development). Key principles: SOLID (OOP design), DRY, KISS, YAGNI.",
      points: [
        "1. Systematic approach to software development",
        "2. SDLC phases: Planning → Requirements → Design → Code → Test → Deploy → Maintain",
        "3. Models: Waterfall, Agile, Scrum, Spiral, V-Model",
        "4. Agile/Scrum: most popular modern approach",
        "5. Principles: SOLID, DRY, KISS, YAGNI",
        "6. Roles: Developer, Tester, Architect, PM, DevOps",
        "7. Quality: Functionality, Reliability, Maintainability, Efficiency"
      ],
      bullets: [
        "Waterfall – sequential, rigid",
        "Agile – iterative, flexible",
        "Scrum – sprints, backlog, daily standup",
        "SOLID – 5 OOP design principles",
        "DRY – Don't Repeat Yourself"
      ],
      examples: [
        "Agile Sprint: 2-week development cycle with user stories",
        "SOLID: S=Single Responsibility, O=Open/Closed, L=Liskov, I=Interface Segregation, D=Dependency Inversion",
        "Version Control (Git) is essential in software engineering"
      ]
    }
  },
  {
    intent: "agile",
    keywords: ["agile", "scrum", "sprint", "kanban", "agile methodology", "agile vs waterfall", "user story"],
    responses: {
      short: "Agile is an iterative software development methodology focusing on collaboration, flexibility, and delivering working software in short cycles (sprints).",
      detailed: "Agile is an iterative, incremental approach to software development guided by the Agile Manifesto (2001) which values: Individuals and interactions over processes and tools; Working software over comprehensive documentation; Customer collaboration over contract negotiation; Responding to change over following a plan. Agile develops software in short cycles called sprints/iterations (typically 2-4 weeks), delivering working software after each sprint. Scrum is the most popular Agile framework: Roles — Product Owner (maintains backlog), Scrum Master (facilitates process), Development Team. Ceremonies — Sprint Planning, Daily Standup (15-min meeting), Sprint Review, Sprint Retrospective. Artifacts — Product Backlog (all requirements as user stories), Sprint Backlog (selected for current sprint), Increment (working product piece). Agile vs Waterfall: Agile is flexible and iterative; Waterfall is sequential and rigid. Agile handles changing requirements well. Kanban: continuous flow board with columns (Todo, In Progress, Done, Review) with Work-In-Progress limits.",
      points: [
        "1. Iterative development in short sprints (2-4 weeks)",
        "2. Scrum Roles: Product Owner, Scrum Master, Dev Team",
        "3. Scrum Ceremonies: Planning, Daily Standup, Review, Retrospective",
        "4. User Story: 'As a [user], I want [feature] so that [benefit]'",
        "5. Product Backlog: prioritized list of all requirements",
        "6. Kanban: visual board with WIP limits",
        "7. Agile Manifesto: 4 values, 12 principles"
      ],
      bullets: [
        "Sprint – 2-4 week iteration",
        "Daily Standup – 15-min progress meeting",
        "Product Backlog – requirements list",
        "User Story – feature from user perspective",
        "Retrospective – improve the process"
      ],
      examples: [
        "User Story: 'As a student, I want to search topics so that I can study faster'",
        "Sprint Board: Todo → In Progress → Review → Done",
        "Companies using Agile: Spotify, Google, Amazon, Microsoft"
      ]
    }
  },
  {
    intent: "testing",
    keywords: ["testing", "unit testing", "integration testing", "software testing", "test case", "bug", "qa", "black box"],
    responses: {
      short: "Software testing verifies that code works correctly through unit testing, integration testing, system testing, and acceptance testing.",
      detailed: "Software testing is the process of evaluating and verifying that a software application does what it is supposed to do. The testing pyramid has layers: Unit Testing — test individual functions/modules in isolation (JUnit, PyTest, Jest); Integration Testing — test interactions between modules/services; System Testing — test the entire system against requirements; Acceptance Testing — verify system meets user/business requirements (UAT). Testing approaches: Black Box Testing (test only I/O without knowing internals), White Box Testing (test internal logic with code access), Grey Box (partial knowledge). Test-Driven Development (TDD): Write test first, then write code to pass it — promotes better design. Behavior-Driven Development (BDD): Tests in natural language (Given-When-Then with Cucumber/Gherkin). Key concepts: Test case (specific scenario), Test suite (collection of test cases), Bug/Defect, Regression testing (ensure new changes don't break existing functionality), Code coverage (% of code tested). CI/CD pipelines automate testing on every code commit.",
      points: [
        "1. Unit Testing: Test individual functions/modules",
        "2. Integration Testing: Test module interactions",
        "3. System Testing: Test complete system",
        "4. Acceptance Testing: Verify user requirements (UAT)",
        "5. Black Box: Test behavior (inputs/outputs only)",
        "6. White Box: Test internal logic (code knowledge needed)",
        "7. TDD: Write test first, then code to make it pass"
      ],
      bullets: [
        "Unit test – smallest testable piece",
        "Integration test – modules working together",
        "Black box – behavior testing",
        "TDD – test-first development",
        "CI/CD automates testing pipeline"
      ],
      examples: [
        "JUnit test: @Test void testAdd() { assertEquals(4, calc.add(2,2)); }",
        "TDD: Write a failing test → Write code → Refactor",
        "Tools: JUnit (Java), PyTest (Python), Jest (JavaScript)"
      ]
    }
  },

  // ===== ALGORITHMS =====
  {
    intent: "time_complexity",
    keywords: ["time complexity", "big o", "big o notation", "space complexity", "complexity", "o(n)", "o(log n)"],
    responses: {
      short: "Time complexity (Big O notation) measures how an algorithm's runtime grows relative to its input size.",
      detailed: "Time complexity describes how the running time of an algorithm grows as the input size (n) increases. Big O notation expresses the worst-case growth rate, ignoring constants and lower-order terms. Common complexities from best to worst: O(1) Constant — doesn't grow with input; always same time (array access, hash lookup). O(log n) Logarithmic — doubles input, adds one step; binary search, balanced BST. O(n) Linear — grows proportionally to input; linear search, one loop. O(n log n) Linearithmic — merge sort, quick sort, heap sort. O(n²) Quadratic — nested loops; bubble sort, insertion sort, selection sort. O(2ⁿ) Exponential — doubles with each additional input; recursive Fibonacci, subset generation. O(n!) Factorial — permutations; brute-force TSP. Space complexity measures memory usage with the same notation. Best Case (Ω), Average Case (Θ), Worst Case (O) are the three bounds. Amortized analysis considers average cost over a sequence of operations.",
      points: [
        "1. O(1): Constant — array index, hash lookup",
        "2. O(log n): Logarithmic — binary search",
        "3. O(n): Linear — single loop, linear search",
        "4. O(n log n): Merge sort, Quick sort (avg)",
        "5. O(n²): Quadratic — nested loops, bubble sort",
        "6. O(2ⁿ): Exponential — recursive subset problems",
        "7. Big O = worst case; Ω = best case; Θ = average case"
      ],
      bullets: [
        "O(1) – best (constant time)",
        "O(log n) – excellent (binary search)",
        "O(n) – good (linear scan)",
        "O(n²) – poor for large input",
        "O(2ⁿ) – terrible (avoid!)"
      ],
      examples: [
        "Array access: arr[5] → O(1)",
        "Binary search in 1M items: ~20 steps → O(log n)",
        "Two nested loops over n items → O(n²)",
        "Merge sort of 1000 items: ~10,000 ops → O(n log n)"
      ]
    }
  },
  {
    intent: "graph",
    keywords: ["graph", "graphs", "bfs", "dfs", "breadth first", "depth first", "graph traversal", "vertices", "edges"],
    responses: {
      short: "A graph is a data structure with vertices (nodes) and edges. BFS and DFS are the two primary traversal methods.",
      detailed: "A graph G = (V, E) consists of a set of Vertices (nodes) and Edges (connections between nodes). Types: Directed Graph (edges have direction, like one-way streets), Undirected Graph (edges are bidirectional), Weighted Graph (edges have weights/costs), Cyclic Graph (contains cycles), Acyclic Graph (no cycles — DAG: Directed Acyclic Graph). Graph representations: Adjacency Matrix (2D boolean array — O(V²) space), Adjacency List (list of neighbors per vertex — O(V+E) space, more efficient for sparse graphs). Traversals: BFS (Breadth-First Search) — explores all neighbors first using a queue; finds shortest path in unweighted graphs; used in social network friend-of-friend. DFS (Depth-First Search) — explores as deep as possible using a stack/recursion; used for cycle detection, topological sort, finding connected components. Famous graph algorithms: Dijkstra's (shortest path weighted), Bellman-Ford (handles negative weights), Floyd-Warshall (all-pairs shortest path), Kruskal's/Prim's (Minimum Spanning Tree).",
      points: [
        "1. Vertices (nodes) + Edges (connections)",
        "2. Types: Directed, Undirected, Weighted, DAG",
        "3. Representation: Adjacency Matrix (O(V²)) or List (O(V+E))",
        "4. BFS: Queue-based, finds shortest path in unweighted graph",
        "5. DFS: Stack/recursion-based, for cycle detection, topological sort",
        "6. Dijkstra: Shortest path in weighted graph (non-negative weights)",
        "7. MST: Kruskal's or Prim's algorithm"
      ],
      bullets: [
        "Undirected – bidirectional edges",
        "Directed – one-way edges",
        "BFS uses queue, shortest unweighted path",
        "DFS uses stack, explores deep first",
        "Dijkstra – weighted shortest path"
      ],
      examples: [
        "Social Networks: users=vertices, friendships=edges",
        "Google Maps: cities=vertices, roads=weighted edges",
        "BFS: Level-by-level traversal starting from source",
        "Topological Sort: course prerequisite ordering (DAG)"
      ]
    }
  },

  // ===== MORE CS TOPICS =====
  {
    intent: "hashing",
    keywords: ["hashing", "hash table", "hash map", "hash function", "collision", "chaining", "open addressing"],
    responses: {
      short: "Hashing maps data (keys) to fixed-size values (hash codes) enabling average O(1) lookup in hash tables.",
      detailed: "Hashing is a technique that maps data of arbitrary size to fixed-size values (hash codes) using a hash function. Hash Tables store key-value pairs and use hashing to compute the storage index (bucket) for each key. A good hash function: distributes keys uniformly, is deterministic (same input → same output), fast to compute. Collisions occur when two keys hash to the same bucket. Collision resolution: Chaining (each bucket is a linked list — easy but extra memory), Open Addressing (probe for next empty slot — Linear Probing, Quadratic Probing, Double Hashing). Performance: Average O(1) for insert, search, delete. Worst case O(n) if many collisions. Load Factor (n/m) measures how full the hash table is; rehashing expands table when load factor exceeds threshold (typically 0.75). Applications: HashMaps (Java), dictionaries (Python), symbol tables in compilers, database indexing, caching (like LRU cache), password storage (with cryptographic hash functions like SHA-256).",
      points: [
        "1. Hash function maps key to index (bucket)",
        "2. Average O(1) insert, search, delete",
        "3. Collision: two keys hash to same bucket",
        "4. Chaining: linked list at each bucket",
        "5. Open Addressing: find next empty slot",
        "6. Load Factor = n/m; rehash when > 0.75",
        "7. Applications: HashMap, dict, database index, caching"
      ],
      bullets: [
        "Average O(1) operations",
        "Chaining handles collisions with lists",
        "Open addressing probes for empty slots",
        "Load factor triggers rehashing",
        "Python dicts, Java HashMaps use hashing"
      ],
      examples: [
        "Python: phone = {'Alice': '123', 'Bob': '456'}  # hash table",
        "Java: HashMap<String, Integer> map = new HashMap<>();",
        "key 'Alice' → hash(Alice) = 42 → bucket[42]",
        "Password stored as SHA-256 hash"
      ]
    }
  },
  {
    intent: "ip_address",
    keywords: ["ip address", "ipv4", "ipv6", "subnet", "subnetting", "cidr", "private ip", "public ip"],
    responses: {
      short: "An IP address is a numerical label identifying devices on a network. IPv4 uses 32 bits; IPv6 uses 128 bits.",
      detailed: "An IP (Internet Protocol) address is a unique numerical identifier assigned to every device on a network, used for routing data between devices. IPv4: 32-bit address written as four 8-bit octets in decimal (e.g., 192.168.1.1). Total ~4.3 billion unique addresses (now exhausted). Private ranges (not routable on Internet): 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16. IPv6: 128-bit address written in hexadecimal groups (e.g., 2001:0db8:85a3::8a2e:0370:7334). Provides astronomical address space (340 undecillion addresses). Subnetting divides a network into smaller subnetworks using a Subnet Mask (255.255.255.0) or CIDR notation (/24 means 24 bits for network). CIDR (Classless Inter-Domain Routing): 192.168.1.0/24 = network address + 254 usable host addresses. NAT (Network Address Translation) allows multiple devices to share one public IP. DHCP dynamically assigns IP addresses to devices. Static IPs are manually configured; Dynamic IPs are assigned by DHCP.",
      points: [
        "1. IPv4: 32-bit, dotted decimal (192.168.1.1), ~4.3B addresses",
        "2. IPv6: 128-bit, hex, 340 undecillion addresses",
        "3. Private IPs: 192.168.x.x, 10.x.x.x (not internet-routable)",
        "4. Subnet mask /24 = 255.255.255.0 = 254 hosts",
        "5. DHCP: Dynamic assignment; Static: manually configured",
        "6. NAT: Multiple devices share one public IP",
        "7. CIDR notation: 192.168.0.0/16 (block of addresses)"
      ],
      bullets: [
        "IPv4: 32-bit (exhausted)",
        "IPv6: 128-bit (solution to exhaustion)",
        "Private IPs: 192.168.x.x, 10.x.x.x",
        "DHCP assigns IPs automatically",
        "NAT enables IP sharing"
      ],
      examples: [
        "Home router: 192.168.1.1 (private IP), assigns 192.168.1.x to devices",
        "My laptop: 192.168.1.105 (private), My router's public IP: 203.0.113.5",
        "IPv6: 2001:db8::1 (Google's anycast DNS: 2001:4860:4860::8888)"
      ]
    }
  },
  {
    intent: "compiler",
    keywords: ["compiler", "interpreter", "compilation", "assembler", "lexer", "parser", "compiler vs interpreter"],
    responses: {
      short: "A compiler translates entire source code to machine code before execution; an interpreter executes code line-by-line.",
      detailed: "A compiler is a program that translates high-level source code (like C++ or Java) into low-level machine code or intermediate code in one complete pass before execution. Compilation phases: Lexical Analysis (scanner/lexer — breaks code into tokens like keywords, identifiers, operators), Syntax Analysis (parser — builds parse tree from tokens based on grammar), Semantic Analysis (checks for type errors, undeclared variables), Intermediate Code Generation (platform-independent IR like three-address code), Optimization (improves efficiency), Code Generation (outputs machine code for target CPU). An Interpreter reads and executes source code line-by-line without producing machine code (Python, JavaScript, Ruby). Hybrid: Java compiles to bytecode (platform-independent) which is then interpreted by the JVM — 'compile once, run anywhere'. Just-In-Time (JIT) compilation compiles hot bytecode paths to native machine code at runtime (used in JVM, V8 engine). Compiled programs (C, C++) are faster; Interpreted programs (Python) are more flexible and portable.",
      points: [
        "1. Compiler: Translates entire program before execution",
        "2. Interpreter: Executes line-by-line at runtime",
        "3. Compilation phases: Lexical → Syntax → Semantic → IR → Optimize → Code Gen",
        "4. Java: Compile to bytecode → JVM interprets (hybrid)",
        "5. JIT: Compiles hot paths to native code at runtime",
        "6. Compiled: Faster execution (C, C++)",
        "7. Interpreted: Portable, flexible (Python, JavaScript)"
      ],
      bullets: [
        "Compiler – full translation before run",
        "Interpreter – line-by-line at runtime",
        "Lexer → Parser → Semantic → Code Gen",
        "Java uses both (bytecode + JVM)",
        "JIT – best of both worlds"
      ],
      examples: [
        "C/C++ → gcc compiles → machine code → fast execution",
        "Python: python script.py → interpreter runs line by line",
        "Java: javac → .class bytecode → java command → JVM runs it"
      ]
    }
  },
  {
    intent: "pointers",
    keywords: ["pointer", "pointers", "memory address", "null pointer", "pointer arithmetic", "reference"],
    responses: {
      short: "A pointer is a variable that stores the memory address of another variable, enabling direct memory manipulation.",
      detailed: "A pointer is a variable whose value is a memory address — it 'points to' the location of another variable in memory. Pointers are powerful and central to C/C++ but can be tricky. Declaration: int *p; declares p as a pointer to int. Address operator (&): &variable gives its memory address. Dereference operator (*): *p gives the value at the address p holds. Pointer arithmetic: p++ moves to the next int-sized memory location. NULL pointer: a pointer pointing to nothing (address 0); dereferencing it causes segmentation fault. Common pointer uses: Dynamic memory allocation (malloc/new), Arrays (array name is a pointer to first element), Passing by reference to functions (modify original variable), Implementing linked lists and trees, Function pointers. Dangling pointer: points to freed/deleted memory — undefined behavior. Memory leak: allocated memory never freed. Smart pointers (C++): unique_ptr, shared_ptr — automatic memory management. In higher-level languages like Python/Java, references work like safe pointers (no arithmetic, garbage collected).",
      points: [
        "1. Stores memory address of another variable",
        "2. int *p; — declaration; &var — address; *p — dereference",
        "3. NULL pointer points to address 0 — don't dereference",
        "4. Pointer arithmetic moves by size of the pointed type",
        "5. Dynamic allocation: malloc()/free() or new/delete",
        "6. Dangling pointer: points to freed memory (dangerous)",
        "7. Smart pointers (C++): unique_ptr, shared_ptr for safety"
      ],
      bullets: [
        "*p – dereference (value at address)",
        "&x – address of variable x",
        "NULL pointer – safe 'no address' value",
        "Dangling pointer – undefined behavior",
        "Smart pointers – safe automatic memory"
      ],
      examples: [
        "int x=10; int *p=&x; printf(*p); // prints 10",
        "int *arr = malloc(5 * sizeof(int)); // dynamic array",
        "void swap(int *a, int *b) { int t=*a; *a=*b; *b=t; } // pass by reference"
      ]
    }
  },

  // ===== GENERAL CS =====
  {
    intent: "algorithm",
    keywords: ["algorithm", "what is algorithm", "algorithm definition", "algorithm properties"],
    responses: {
      short: "An algorithm is a step-by-step procedure for solving a problem in a finite number of steps.",
      detailed: "An algorithm is a precise, step-by-step set of instructions designed to solve a specific problem or accomplish a task in finite time. Properties of a good algorithm (per Donald Knuth): Finiteness (must terminate after finite steps), Definiteness (each step clearly defined, no ambiguity), Input (zero or more well-defined inputs), Output (at least one well-defined output), Effectiveness (each step must be basic enough to be carried out). Algorithm design paradigms: Brute Force (try all possibilities), Divide and Conquer (split problem, solve parts, combine — merge sort), Dynamic Programming (solve overlapping subproblems and memorize results — Fibonacci DP, Knapsack), Greedy (make locally optimal choice at each step — Huffman coding, Dijkstra's), Backtracking (try options, undo if wrong — N-Queens, Sudoku), Branch and Bound (for optimization problems). Algorithms are analyzed by Time Complexity and Space Complexity using Big O notation. The field of Algorithms is fundamental to CS and engineering.",
      points: [
        "1. Finite set of instructions to solve a problem",
        "2. Properties: Finiteness, Definiteness, Input, Output, Effectiveness",
        "3. Design paradigms: Brute Force, Divide & Conquer, DP, Greedy",
        "4. Dynamic Programming: memorize overlapping subproblems",
        "5. Greedy: locally optimal choice at each step",
        "6. Backtracking: explore possibilities, undo if wrong",
        "7. Analyzed using Big O notation"
      ],
      bullets: [
        "Must be finite and unambiguous",
        "Divide & Conquer – split and merge",
        "DP – memoize subproblems",
        "Greedy – local optimum",
        "Backtracking – explore and undo"
      ],
      examples: [
        "Sorting algorithms (merge sort, quick sort)",
        "Shortest path: Dijkstra's algorithm",
        "DP: Computing Fibonacci with memoization vs naive recursion"
      ]
    }
  },
  {
    intent: "cybersecurity",
    keywords: ["cybersecurity", "security", "encryption", "firewall", "malware", "hacking", "vulnerability", "cyber security"],
    responses: {
      short: "Cybersecurity protects systems, networks, and programs from digital attacks, unauthorized access, and data theft.",
      detailed: "Cybersecurity encompasses the practices, technologies, and processes designed to protect computer systems, networks, and data from unauthorized access, damage, denial of service, or theft. Key areas: Network Security (firewalls, IDS/IPS, VPNs), Application Security (secure coding, OWASP Top 10 vulnerabilities), Information Security (data protection, encryption, access control), Operational Security (policies and procedures), Disaster Recovery and Business Continuity. Common threats: Malware (virus, worm, ransomware, trojan), Phishing (social engineering), SQL Injection, XSS (Cross-Site Scripting), CSRF, DDoS (Distributed Denial of Service), Man-in-the-Middle attack. Cryptography basics: Symmetric encryption (same key — AES, DES), Asymmetric encryption (public/private key pair — RSA, ECC), Hashing (SHA-256, MD5 — one-way), Digital Signatures (authenticate messages). Authentication: Password, MFA (Multi-Factor Authentication), Biometrics, OAuth/JWT. CIA Triad: Confidentiality (no unauthorized access), Integrity (data not tampered), Availability (systems up when needed).",
      points: [
        "1. CIA Triad: Confidentiality, Integrity, Availability",
        "2. Common threats: Malware, Phishing, SQL injection, XSS, DDoS",
        "3. Symmetric encryption: same key (AES) — fast",
        "4. Asymmetric encryption: public/private key (RSA) — secure key exchange",
        "5. Hashing: one-way (SHA-256) — passwords, integrity",
        "6. Firewall: filters network traffic by rules",
        "7. MFA: Multiple factors — something you know, have, are"
      ],
      bullets: [
        "CIA = Confidentiality, Integrity, Availability",
        "AES – symmetric, fast",
        "RSA – asymmetric, for key exchange",
        "SHA-256 – hashing passwords",
        "HTTPS = HTTP + TLS (encryption)"
      ],
      examples: [
        "HTTPS uses TLS (asymmetric for key exchange, symmetric for data)",
        "SQL Injection: ' OR '1'='1 bypassing login",
        "WannaCry: ransomware that encrypted and demanded Bitcoin",
        "Multi-Factor: password + OTP + fingerprint"
      ]
    }
  },
  {
    intent: "cloud_computing",
    keywords: ["cloud", "cloud computing", "aws", "azure", "gcp", "saas", "paas", "iaas", "cloud services"],
    responses: {
      short: "Cloud computing delivers IT resources (servers, storage, databases) over the internet on a pay-as-you-go model.",
      detailed: "Cloud computing is the delivery of computing services — including servers, storage, databases, networking, software, analytics, and intelligence — over the Internet (the cloud) to offer faster innovation, flexible resources, and economies of scale. Service Models: IaaS (Infrastructure as a Service) — provides virtualized compute, storage, and networking; users manage OS and up (AWS EC2, Azure VMs, Google Compute). PaaS (Platform as a Service) — provides platform for developing/deploying apps; manages infrastructure; developer focuses on code (Heroku, AWS Elastic Beanstalk, Google App Engine). SaaS (Software as a Service) — fully managed software delivered over browser; no installation (Gmail, Slack, Salesforce, Office 365). Deployment Models: Public Cloud (shared infrastructure — AWS, Azure, GCP), Private Cloud (dedicated infrastructure), Hybrid Cloud (mix of public and private). Key benefits: Scalability (scale up/down on demand), Cost efficiency (pay-as-you-go), High availability, Global reach, Managed security and compliance. Cloud technologies: Containers (Docker), Orchestration (Kubernetes), Serverless (AWS Lambda, Azure Functions).",
      points: [
        "1. IaaS: Raw compute/storage/networking (AWS EC2, VMs)",
        "2. PaaS: Platform to deploy apps (Heroku, App Engine)",
        "3. SaaS: Ready-to-use software (Gmail, Salesforce)",
        "4. Public, Private, Hybrid deployment models",
        "5. Benefits: Scalability, Cost savings, Global reach",
        "6. Docker containers + Kubernetes orchestration",
        "7. Serverless: run code without managing servers (AWS Lambda)"
      ],
      bullets: [
        "IaaS – manage your own OS",
        "PaaS – focus on code only",
        "SaaS – use the software as-is",
        "Public cloud – AWS, Azure, GCP",
        "Serverless – no server management"
      ],
      examples: [
        "Netflix → AWS (IaaS + PaaS for streaming)",
        "Gmail, Google Docs → SaaS",
        "Heroku → PaaS for deploying web apps",
        "AWS Lambda → run code triggered by events (serverless)"
      ]
    }
  },
  {
    intent: "machine_learning",
    keywords: ["machine learning", "ml", "artificial intelligence", "ai", "deep learning", "neural network", "supervised learning"],
    responses: {
      short: "Machine Learning enables computers to learn from data and improve performance on tasks without being explicitly programmed.",
      detailed: "Machine Learning (ML) is a subset of Artificial Intelligence (AI) where systems learn patterns from data to make predictions or decisions without explicit programming. Learning paradigms: Supervised Learning — model trained on labeled data (inputs + correct outputs); learns mapping function; algorithms: Linear/Logistic Regression, Decision Trees, Random Forest, SVM, Neural Networks. Used for classification and regression tasks. Unsupervised Learning — model finds hidden patterns in unlabeled data; algorithms: K-Means Clustering, PCA (dimensionality reduction), Autoencoders. Reinforcement Learning — agent learns by interacting with environment, getting rewards/penalties; used in game AI, robotics (AlphaGo, self-driving cars). Deep Learning: ML using multi-layer neural networks inspired by the brain; excellent for images (CNNs), text (RNNs, Transformers like BERT, GPT). ML Pipeline: Data Collection → Data Preprocessing → Feature Engineering → Model Training → Evaluation (accuracy, precision, recall, F1) → Deployment. Overfitting: model memorizes training data, fails on new data; Underfitting: model too simple. Regularization, cross-validation help.",
      points: [
        "1. Supervised: Labeled data → Classification/Regression",
        "2. Unsupervised: Unlabeled data → Clustering/Dimensionality reduction",
        "3. Reinforcement: Agent learns via rewards (game AI)",
        "4. Deep Learning: Multi-layer neural networks",
        "5. CNN: Best for image tasks; RNN/Transformer: for text",
        "6. Overfitting: Memorizes train data, fails on new data",
        "7. Tools: TensorFlow, PyTorch, scikit-learn"
      ],
      bullets: [
        "Supervised – labeled training data",
        "Unsupervised – find hidden patterns",
        "Reinforcement – learn from rewards",
        "CNN – images; Transformer – text/NLP",
        "scikit-learn, TensorFlow, PyTorch"
      ],
      examples: [
        "Gmail spam filter: Supervised classification (spam / not spam)",
        "Netflix recommendations: Unsupervised (collaborative filtering)",
        "AlphaGo: Reinforcement Learning defeats world Go champion",
        "GPT-4: Large Language Model (Transformer architecture)"
      ]
    }
  },
  {
    intent: "database_types",
    keywords: ["nosql", "mongodb", "redis", "relational vs nosql", "sql vs nosql", "document database", "key value store"],
    responses: {
      short: "SQL databases store structured data in tables; NoSQL databases store flexible, unstructured data in documents, key-value, column, or graph formats.",
      detailed: "Database types differ in data model, query language, and use cases. Relational (SQL) Databases: Store data in structured tables with predefined schema; use SQL for querying; support ACID transactions; great for complex queries and relationships; examples: MySQL, PostgreSQL, Oracle, SQL Server. NoSQL Databases: Flexible schemas, designed for scale and unstructured/semi-structured data; types include: Document Stores (MongoDB, CouchDB) — store JSON-like documents; flexible schema; great for content management; Key-Value Stores (Redis, DynamoDB) — simple key-value pairs; extremely fast; used for caching and sessions; Column-Family (Cassandra, HBase) — data in column families; great for time-series and analytics; Graph Databases (Neo4j) — store nodes and relationships; perfect for social networks and recommendation engines. When to use SQL: Complex queries, joinable data, ACID needed, financial systems. When to use NoSQL: Horizontal scaling, flexible schema, large volumes, real-time, big data.",
      points: [
        "1. SQL: Tabular, structured, ACID, complex queries",
        "2. NoSQL Document: JSON-like (MongoDB) — flexible",
        "3. NoSQL Key-Value: Redis, DynamoDB — ultra-fast caching",
        "4. NoSQL Column: Cassandra — time-series, analytics",
        "5. NoSQL Graph: Neo4j — social networks, recommendations",
        "6. SQL: Strong consistency; NoSQL: High scalability",
        "7. CAP Theorem: Consistency, Availability, Partition Tolerance"
      ],
      bullets: [
        "MySQL/PostgreSQL – relational SQL",
        "MongoDB – document (JSON)",
        "Redis – in-memory key-value cache",
        "Cassandra – wide column, big data",
        "Neo4j – graph relationships"
      ],
      examples: [
        "E-commerce orders: PostgreSQL (relational, ACID)",
        "Social media posts: MongoDB (flexible documents)",
        "Session storage: Redis (fast key-value)",
        "Friend recommendations: Neo4j (graph traversal)"
      ]
    }
  },
  {
    intent: "git",
    keywords: ["git", "version control", "github", "git commands", "commit", "branch", "merge", "pull request", "repository"],
    responses: {
      short: "Git is a distributed version control system that tracks code changes, enables collaboration, and manages different versions of software.",
      detailed: "Git is the world's most widely used distributed Version Control System (VCS), created by Linus Torvalds in 2005. It allows developers to track changes in source code, collaborate on projects, and manage different versions through branching. Key concepts: Repository (repo) — a project's complete history stored in a .git folder; can be local or remote. Commit — a snapshot of changes with a message and unique SHA hash. Branch — an independent line of development; main/master is the default branch; feature branches for new features. Merge — combining branches back together. Pull Request (PR)/Merge Request — code review process before merging. Clone — copy a remote repo locally. Push — send local commits to remote. Pull — fetch and merge remote changes. Fetch — download remote changes without merging. Essential commands: git init, git clone, git add, git commit, git push, git pull, git branch, git checkout/switch, git merge, git log, git status, git diff, git rebase, git stash. GitHub/GitLab/Bitbucket are remote hosting platforms. Git workflows: Gitflow, GitHub Flow, Trunk-Based Development.",
      points: [
        "1. Distributed VCS: Every developer has full history",
        "2. Commit: Snapshot of changes with SHA hash",
        "3. Branch: Isolated line of development",
        "4. Merge: Combine branches; Pull Request for review",
        "5. git add → git commit → git push workflow",
        "6. git clone (download), git pull (sync), git fetch (download only)",
        "7. GitHub/GitLab: remote repository hosting platforms"
      ],
      bullets: [
        "git init – create new repo",
        "git commit – save snapshot",
        "git branch / git checkout – branching",
        "git push/pull – sync with remote",
        "Pull Request – code review before merge"
      ],
      examples: [
        "git init → git add . → git commit -m 'Initial commit'",
        "git branch feature-login → git checkout feature-login → develop → git merge",
        "git log --oneline  # View commit history",
        "git stash  # Temporarily save uncommitted changes"
      ]
    }
  },
  {
    intent: "api",
    keywords: ["api", "rest api", "restful", "api design", "endpoint", "json api", "web api"],
    responses: {
      short: "An API (Application Programming Interface) defines how software components communicate. REST APIs use HTTP to expose resources as URLs.",
      detailed: "An API (Application Programming Interface) is a set of rules and protocols that allows different software applications to communicate with each other. REST (Representational State Transfer) is the most popular web API architectural style, using HTTP methods and URLs. REST principles: Stateless (server keeps no session state), Client-Server architecture, Cacheable responses, Uniform Interface (resources identified by URLs), Layered System. RESTful API design: Resources identified by URLs (endpoints): GET /users (list all users), GET /users/123 (get user 123), POST /users (create user), PUT /users/123 (update user 123), DELETE /users/123 (delete user 123). HTTP Status codes signal success/failure. Data exchanged as JSON or XML. Authentication: API keys, OAuth 2.0, JWT (JSON Web Tokens). API documentation: Swagger/OpenAPI specification. Other API types: GraphQL (query exactly what you need — used by Facebook), gRPC (high-performance binary protocol — Google), WebSockets (real-time bidirectional — chat apps). API versioning: /api/v1/, /api/v2/.",
      points: [
        "1. Interface defining how two systems communicate",
        "2. REST: Stateless, HTTP-based, resource-oriented",
        "3. HTTP Methods: GET (read), POST (create), PUT (update), DELETE",
        "4. Resources identified by URLs (endpoints)",
        "5. Data exchanged as JSON (usually)",
        "6. Auth: API Key, OAuth 2.0, JWT Bearer tokens",
        "7. Other types: GraphQL, gRPC, WebSockets"
      ],
      bullets: [
        "REST – most popular, HTTP-based",
        "GraphQL – query only what you need",
        "gRPC – fast binary protocol",
        "WebSockets – real-time bidirectional",
        "JSON – standard data format"
      ],
      examples: [
        "GET https://api.example.com/v1/students → returns list of students",
        "POST /api/login with {username, password} → returns JWT token",
        "Twitter API, Google Maps API, OpenWeatherMap API",
        "Authorization: Bearer eyJhbGciOiJIUz... (JWT token)"
      ]
    }
  },
  {
    intent: "virtualization",
    keywords: ["virtualization", "virtual machine", "vm", "hypervisor", "docker", "container", "containerization"],
    responses: {
      short: "Virtualization creates virtual versions of hardware. Containers (Docker) package apps with dependencies for consistent environments.",
      detailed: "Virtualization is the technology that creates virtual (logical) versions of physical resources — computers, storage, networks. Virtual Machines (VMs): A hypervisor (like VMware, VirtualBox, Hyper-V) runs on physical hardware and creates isolated VMs, each with its own OS kernel, memory, and virtual hardware. Type 1 hypervisor runs on bare metal (VMware ESXi, KVM — used in cloud servers). Type 2 runs on host OS (VirtualBox, VMware Workstation). VMs are heavyweight — each needs full OS (GBs of memory). Containers (Docker): Lightweight virtualization at the OS level — containers share the host OS kernel but isolate processes, filesystem, and networking via Linux namespaces and cgroups. Containers are fast to start (seconds vs minutes), use far less memory, and are portable ('works on my machine' solved). Docker: build images from Dockerfile, run containers, push to Docker Hub registry. Kubernetes (K8s): orchestrates running, scaling, and managing containers at scale. Docker vs VM: Docker = lightweight, fast, OS-sharing; VM = fully isolated, heavier, more secure. Microservices architecture commonly uses containers.",
      points: [
        "1. VMs: Full OS isolation via hypervisor (VMware, VirtualBox)",
        "2. Type 1 hypervisor: Bare metal (VMware ESXi, KVM)",
        "3. Type 2 hypervisor: Runs on host OS (VirtualBox)",
        "4. Docker containers: Share host OS kernel, lightweight",
        "5. Container advantages: Fast startup, small size, portable",
        "6. Dockerfile → build image → run container",
        "7. Kubernetes: Orchestrate, scale, manage containers"
      ],
      bullets: [
        "VM – full OS, heavy, strong isolation",
        "Container – shared kernel, lightweight, fast",
        "Docker – build, ship, run containers",
        "Kubernetes – manage container clusters",
        "Cloud runs on VMs (EC2, Azure VMs)"
      ],
      examples: [
        "docker build -t myapp . && docker run -p 3000:3000 myapp",
        "AWS EC2 instances are VMs running on physical servers",
        "Netflix runs thousands of Docker containers on Kubernetes",
        "VirtualBox: Run Ubuntu inside Windows (Type 2 VM)"
      ]
    }
  },

  // ===== OS – DEEPER TOPICS =====
  {
    intent: "semaphore",
    keywords: ["semaphore", "mutex", "mutual exclusion", "synchronization", "critical section", "race condition", "monitor"],
    responses: {
      short: "A semaphore is a synchronization primitive used to control access to shared resources and prevent race conditions.",
      detailed: "A semaphore is an integer variable used for process synchronization to solve the critical section problem. Invented by Dijkstra, a semaphore supports two atomic operations: wait(S) (also called P or down) which decrements S and blocks if S<0, and signal(S) (also called V or up) which increments S and wakes a blocked process. Binary Semaphore (0 or 1) acts like a mutex — allows only one process in the critical section. Counting Semaphore allows a fixed number of concurrent accesses (e.g., 5 threads accessing a pool of 5 DB connections). A Mutex (Mutual Exclusion Lock) is a binary semaphore with ownership — only the process that locked it can unlock it. A Monitor is a higher-level synchronization construct (used in Java with synchronized keyword) that bundles shared data, operations, and condition variables together. Race Condition: when two or more processes access shared data concurrently and the result depends on execution order — prevented by critical section protection. The critical section must satisfy: Mutual Exclusion, Progress, and Bounded Waiting.",
      points: [
        "1. Semaphore: Integer variable with wait(P) and signal(V) operations",
        "2. Binary semaphore: 0 or 1 — acts like a mutex",
        "3. Counting semaphore: allows N concurrent accesses",
        "4. Mutex: binary semaphore with ownership (only locker can unlock)",
        "5. Monitor: high-level sync mechanism (Java synchronized)",
        "6. Race Condition: result depends on thread execution order",
        "7. Critical section must satisfy: Mutual Exclusion, Progress, Bounded Wait"
      ],
      bullets: [
        "wait(P) – decrement, block if negative",
        "signal(V) – increment, wake blocked process",
        "Binary semaphore = mutex",
        "Monitor = Java synchronized blocks",
        "Critical section solves race conditions"
      ],
      examples: [
        "Semaphore mutex=1; wait(mutex); // critical section; signal(mutex);",
        "Java: synchronized(this) { // critical section }",
        "Counting semaphore for database connection pool of size 10",
        "Producer-Consumer problem solved using two semaphores: empty, full"
      ]
    }
  },
  {
    intent: "ipc",
    keywords: ["ipc", "inter process communication", "pipe", "message queue", "shared memory", "socket ipc", "signal"],
    responses: {
      short: "IPC (Inter-Process Communication) lets processes exchange data via pipes, message queues, shared memory, and sockets.",
      detailed: "Inter-Process Communication (IPC) is a set of mechanisms that allow processes to communicate and synchronize with each other. Since processes have separate address spaces, they cannot directly access each other's memory — IPC bridges this gap. IPC mechanisms: Pipes — unidirectional byte stream between related processes (parent-child). Named Pipes (FIFOs) — work between unrelated processes via file system names. Message Queues — processes send/receive structured messages through a queue managed by the OS kernel. Shared Memory — two or more processes map the same physical memory region; fastest IPC method but needs synchronization (semaphores). Sockets — bidirectional communication endpoint (works on same machine or across network). Signals — asynchronous notifications (SIGTERM, SIGKILL, SIGCHLD). Memory-Mapped Files — files mapped into process address space. IPC choice depends on: speed needed (shared memory = fastest), relationships (pipes = parent-child), network (sockets = cross-host), structure (message queues = structured data).",
      points: [
        "1. Pipes: Unidirectional, between parent-child processes",
        "2. Named Pipes (FIFO): Between unrelated processes",
        "3. Message Queues: Structured messages via OS kernel queue",
        "4. Shared Memory: Fastest IPC — map same physical RAM",
        "5. Sockets: Works locally or across network",
        "6. Signals: Async notifications (SIGTERM, SIGKILL)",
        "7. Shared memory needs semaphores for sync"
      ],
      bullets: [
        "Pipes – simple, unidirectional",
        "Shared memory – fastest IPC",
        "Message queues – structured data",
        "Sockets – network-capable IPC",
        "Signals – async event notification"
      ],
      examples: [
        "ls | grep .txt  (pipe between two processes in shell)",
        "shmget()/mmap() for shared memory in C",
        "TCP socket between client and server processes",
        "kill -9 PID sends SIGKILL signal"
      ]
    }
  },
  {
    intent: "disk_scheduling",
    keywords: ["disk scheduling", "disk management", "sstf", "scan", "c-scan", "fcfs disk", "disk access", "seek time"],
    responses: {
      short: "Disk scheduling algorithms optimize the order of disk read/write requests to minimize seek time.",
      detailed: "Disk scheduling determines the order in which disk I/O requests are serviced to minimize the total seek time (time for the disk head to move to the correct track). Key algorithms: FCFS (First Come First Served) — service in request order; simple but high seek time. SSTF (Shortest Seek Time First) — service closest track first; reduces seek time but can cause starvation. SCAN (Elevator Algorithm) — disk head moves in one direction servicing all requests, then reverses; like an elevator. C-SCAN (Circular SCAN) — head moves in one direction only, jumps to beginning after reaching the end; more uniform wait times. LOOK / C-LOOK — like SCAN/C-SCAN but head only goes as far as the last request in each direction (doesn't reach disk end). Performance metrics: Seek Time (head movement to correct track), Rotational Latency (waiting for sector to rotate under head), Transfer Time (actual data transfer). Modern SSDs have no moving parts so disk scheduling is less critical, but still relevant for HDDs.",
      points: [
        "1. Goal: Minimize seek time for disk I/O requests",
        "2. FCFS: Simple, follows request order",
        "3. SSTF: Shortest seek time first (risk of starvation)",
        "4. SCAN (Elevator): Head sweeps back and forth",
        "5. C-SCAN: One-directional sweep, jump to start",
        "6. LOOK/C-LOOK: Stop at last request, not disk end",
        "7. Access Time = Seek Time + Rotational Latency + Transfer Time"
      ],
      bullets: [
        "SSTF – greedy, good throughput",
        "SCAN – fair, elevator-like",
        "C-SCAN – uniform wait time",
        "LOOK – efficient version of SCAN",
        "SSDs don't need disk scheduling"
      ],
      examples: [
        "Requests: [95,180,34,119,11,123,62,64] Head at 50 → SSTF picks 62 next",
        "SCAN: head moves right (50→64→62→95→119→123→180) then reverses",
        "HDD: seek time ~3-15ms; SSD: ~0.1ms (no seek)"
      ]
    }
  },
  {
    intent: "page_replacement",
    keywords: ["page replacement", "lru", "fifo replacement", "optimal page", "page replacement algorithm", "belady anomaly"],
    responses: {
      short: "Page replacement algorithms decide which memory page to evict when RAM is full. LRU, FIFO, and Optimal are the key ones.",
      detailed: "When virtual memory is used and RAM is full, a page fault requires evicting (replacing) an existing page to load the needed one. Page replacement algorithms decide which page to evict. FIFO (First In First Out): Evict the oldest page loaded. Simple but suffers from Belady's Anomaly (adding more frames can increase page faults). Optimal (OPT/MIN): Evict the page that won't be used for the longest time in the future. Impossible to implement in practice (needs future knowledge) but used as a benchmark. LRU (Least Recently Used): Evict the page not used for the longest time in the past. Good approximation of Optimal. Implementable via counter or stack. LRU-K: Track last K accesses. Clock Algorithm (Second Chance): Uses a reference bit and a circular list; approximates LRU cheaply. MFU (Most Frequently Used) and LFU (Least Frequently Used) are other variants. Goal: Minimize page faults. Thrashing occurs when processes spend more time paging than executing — the OS must reduce the degree of multiprogramming.",
      points: [
        "1. FIFO: Evict oldest page (suffers Belady's Anomaly)",
        "2. Optimal: Evict furthest-future-used page (not practical)",
        "3. LRU: Evict least recently used — best practical choice",
        "4. Clock/Second Chance: Cheap approximation of LRU",
        "5. Thrashing: Too many page faults → system slows to crawl",
        "6. Working Set Model: Keep pages a process uses frequently",
        "7. Belady's Anomaly: More frames → MORE page faults (FIFO only)"
      ],
      bullets: [
        "FIFO – simple but Belady anomaly",
        "OPT – theoretical benchmark",
        "LRU – best practical algorithm",
        "Clock – hardware-efficient LRU approx",
        "Thrashing → reduce multiprogramming"
      ],
      examples: [
        "Frame size 3, References: 1,2,3,4,1,2,5,1,2,3,4,5",
        "FIFO: 9 page faults; LRU: 8 page faults; OPT: 6 page faults",
        "Linux uses a variant of the Clock algorithm for page replacement"
      ]
    }
  },

  // ===== DBMS – DEEPER TOPICS =====
  {
    intent: "sql_joins",
    keywords: ["join", "inner join", "left join", "right join", "full join", "cross join", "self join", "natural join", "sql join"],
    responses: {
      short: "SQL JOINs combine rows from two or more tables based on a related column. Types: INNER, LEFT, RIGHT, FULL, CROSS, SELF.",
      detailed: "SQL JOINs are used to retrieve data from multiple tables based on a relationship between columns. INNER JOIN: Returns only matching rows from both tables. Most commonly used. LEFT (OUTER) JOIN: Returns all rows from the left table and matching rows from the right; unmatched right rows show NULL. RIGHT (OUTER) JOIN: Returns all rows from the right table and matching rows from the left; unmatched left rows show NULL. FULL (OUTER) JOIN: Returns all rows from both tables; unmatched rows from either side show NULL. CROSS JOIN: Cartesian product — every row of the first table joined with every row of the second (m×n rows). SELF JOIN: A table joined with itself (used for hierarchical data like employees and their managers). NATURAL JOIN: Joins automatically on columns with the same name (use with caution — fragile). Non-Equi Join: Join on a condition other than equality (e.g., BETWEEN). Good understanding of joins is critical for complex SQL queries and database design.",
      points: [
        "1. INNER JOIN: Only matching rows from both tables",
        "2. LEFT JOIN: All left table rows + matching right (NULLs for no match)",
        "3. RIGHT JOIN: All right table rows + matching left (NULLs for no match)",
        "4. FULL OUTER JOIN: All rows from both tables",
        "5. CROSS JOIN: Cartesian product (m × n rows)",
        "6. SELF JOIN: Table joined with itself",
        "7. ON clause specifies join condition; USING for same-name columns"
      ],
      bullets: [
        "INNER JOIN – intersection of both tables",
        "LEFT JOIN – left table + matched right",
        "FULL OUTER JOIN – union of both",
        "CROSS JOIN – every combination (use carefully)",
        "SELF JOIN – manager-employee hierarchies"
      ],
      examples: [
        "SELECT e.name, d.name FROM employees e INNER JOIN departments d ON e.dept_id = d.id;",
        "LEFT JOIN: Shows all students even if not enrolled in a course",
        "SELF JOIN: SELECT a.name AS emp, b.name AS mgr FROM emp a, emp b WHERE a.mgr_id = b.id;"
      ]
    }
  },
  {
    intent: "stored_procedures",
    keywords: ["stored procedure", "procedure", "function in sql", "trigger", "view", "cursor", "stored proc"],
    responses: {
      short: "A stored procedure is a precompiled SQL code block stored in the database that can be executed by name with parameters.",
      detailed: "Database objects enhance the power of SQL beyond simple queries. Stored Procedures: Precompiled blocks of SQL and procedural code stored in the database. They accept parameters (in, out, inout), can execute complex logic, loops, and conditionals. Benefits: Faster execution (precompiled), reduced network traffic (called by name), code reuse, security (grant execute without table access). Created with CREATE PROCEDURE. Views: Virtual tables defined by a SELECT query. They simplify complex queries, provide data abstraction, and restrict access. Cannot generally be updated directly (with exceptions like updatable views). Created with CREATE VIEW. Triggers: Automatically executed in response to INSERT, UPDATE, or DELETE events on a table. Used for auditing, enforcing constraints, cascading updates. Created with CREATE TRIGGER. Functions: Similar to procedures but must return a value and can be used in SELECT statements. Cursors: Allow row-by-row processing of query results (useful but slow — prefer set operations). Indexes: Speed up SELECT by creating a sorted structure on columns.",
      points: [
        "1. Stored Procedure: Precompiled SQL logic block with parameters",
        "2. View: Virtual table from a SELECT query (abstraction layer)",
        "3. Trigger: Automatically fires on INSERT/UPDATE/DELETE",
        "4. Function: Returns a value, usable in SELECT",
        "5. Index: Speeds up queries on specified columns",
        "6. Cursor: Row-by-row result processing",
        "7. Benefits: Security, performance, code reuse"
      ],
      bullets: [
        "Stored procedure – reusable SQL code block",
        "View – virtual table, hide complexity",
        "Trigger – automatic event-driven code",
        "Index – B-tree structure for fast lookup",
        "Cursor – iterate result set row by row"
      ],
      examples: [
        "CREATE PROCEDURE GetStudent(IN sid INT) BEGIN SELECT * FROM students WHERE id=sid; END;",
        "CREATE VIEW active_users AS SELECT * FROM users WHERE status='active';",
        "CREATE TRIGGER log_delete AFTER DELETE ON orders FOR EACH ROW INSERT INTO audit_log...;"
      ]
    }
  },
  {
    intent: "indexing",
    keywords: ["index", "indexing", "b tree", "b+ tree", "clustered index", "non clustered index", "database index"],
    responses: {
      short: "A database index is a data structure (usually B+ tree) that speeds up data retrieval by avoiding full table scans.",
      detailed: "An index in a database is a data structure that stores pointers to rows in a table, organized to speed up SELECT queries. Without an index, the database performs a full table scan (O(n)); with an index, it can jump directly to relevant rows (O(log n)). Types: Clustered Index — physically sorts and stores table data in index order; only one per table (primary key auto-creates clustered index in MySQL InnoDB). Non-Clustered Index — separate structure pointing to row data; multiple allowed per table. Dense Index — one entry per data record. Sparse Index — one entry per block of records. Primary Index vs Secondary Index. Most databases use B+ Trees for indexes: All data pointers are in leaf nodes, leaf nodes are linked for range queries, balanced tree ensures O(log n) search/insert/delete. Hash Index: O(1) lookup but no range queries. Bitmap Index: for low-cardinality columns (e.g., gender). Covering Index: Index that includes all columns needed by a query. Trade-offs: Indexes speed up reads but slow down writes (index must be updated on insert/update/delete) and use disk space.",
      points: [
        "1. Index speeds up SELECT queries (O(log n) vs O(n))",
        "2. Clustered: Table physically sorted by index — one per table",
        "3. Non-Clustered: Separate structure — multiple per table",
        "4. B+ Tree: Most common index structure (balanced, linked leaves)",
        "5. Hash Index: O(1) equality lookup, no range queries",
        "6. Indexes slow INSERT/UPDATE/DELETE (must update index)",
        "7. Covering Index: Includes all query columns → no table lookup"
      ],
      bullets: [
        "B+ tree – standard database index",
        "Clustered – one per table, data sorted",
        "Non-clustered – pointer-based, multiple",
        "Index speeds reads, slows writes",
        "Bitmap index for low-cardinality columns"
      ],
      examples: [
        "CREATE INDEX idx_name ON students(last_name);",
        "Primary Key automatically creates clustered index in InnoDB",
        "EXPLAIN SELECT * FROM orders WHERE customer_id=5; — shows index usage",
        "B+ tree height of 3 can index 1 million records"
      ]
    }
  },
  {
    intent: "concurrency_control",
    keywords: ["concurrency control", "locking", "two phase locking", "2pl", "timestamp", "optimistic concurrency", "serializability"],
    responses: {
      short: "Concurrency control ensures that concurrent database transactions produce correct results as if executed serially.",
      detailed: "When multiple transactions execute concurrently in a DBMS, they can interfere and cause problems: Dirty Read (reading uncommitted data), Non-Repeatable Read (reading different values on two reads), Phantom Read (new rows appear between reads), Lost Update (two transactions overwrite each other's changes). Concurrency control protocols prevent these. Lock-Based: Shared Lock (S-lock) for reads (multiple allowed), Exclusive Lock (X-lock) for writes (one at a time). Two-Phase Locking (2PL): Growing phase (acquire locks), Shrinking phase (release locks) — guarantees serializability but can cause deadlocks. Strict 2PL: Release locks only after commit/abort (prevents cascading rollbacks). Timestamp-Based: Each transaction gets a timestamp; older transactions have priority. Optimistic Concurrency Control (OCC): Assume conflicts are rare; proceed without locks; validate at commit time; used in read-heavy workloads. MVCC (Multi-Version Concurrency Control): Readers never block writers; each transaction sees a snapshot; used in PostgreSQL, MySQL InnoDB.",
      points: [
        "1. Problems: Dirty Read, Non-Repeatable Read, Phantom Read, Lost Update",
        "2. S-Lock (Shared): Multiple readers OK; X-Lock (Exclusive): Writers only",
        "3. 2PL: Growing phase (acquire) then Shrinking phase (release)",
        "4. Strict 2PL: Hold locks until commit — prevents cascading abort",
        "5. MVCC: Readers see snapshot, writers create new versions",
        "6. OCC: Validate at commit, no locks needed (read-heavy systems)",
        "7. Serializability: Concurrent schedule equivalent to some serial order"
      ],
      bullets: [
        "S-Lock – shared for reads",
        "X-Lock – exclusive for writes",
        "2PL guarantees serializability",
        "MVCC – PostgreSQL, InnoDB approach",
        "OCC – optimistic, validate at commit"
      ],
      examples: [
        "Banking: SELECT balance (S-lock) → UPDATE balance (X-lock)",
        "2PL: T1 acquires lock on A then B; T2 acquires lock on B then A → deadlock!",
        "MVCC: PostgreSQL shows old version to readers while writer updates new version"
      ]
    }
  },

  // ===== COMPUTER NETWORKS – DEEPER =====
  {
    intent: "subnetting",
    keywords: ["subnetting", "subnet mask", "cidr", "subnet", "vlsm", "network address", "broadcast address"],
    responses: {
      short: "Subnetting divides a large network into smaller sub-networks using subnet masks, improving efficiency and security.",
      detailed: "Subnetting is the process of dividing a larger IP network into smaller, more efficient sub-networks (subnets). This reduces broadcast domain size, improves security, and makes better use of IP address space. Subnet Mask: A 32-bit number that distinguishes the network portion from the host portion of an IP address. Example: 255.255.255.0 means first 24 bits = network, last 8 bits = host. CIDR (Classless Inter-Domain Routing): Notation like /24 specifies the number of network bits. /24 = 256 total addresses, 254 usable hosts (first = network address, last = broadcast). /25 = two subnets of 126 hosts each. /30 = 4 addresses, 2 usable (for point-to-point links). Formula: Number of hosts = 2^(host bits) - 2. Formula for subnets: 2^(borrowed bits). VLSM (Variable Length Subnet Masking) allows different-sized subnets within the same network. Private IP ranges: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16. Classful addressing (Class A/B/C) is outdated — CIDR replaced it.",
      points: [
        "1. Subnet mask separates network bits from host bits",
        "2. /24 = 256 addresses, 254 usable hosts",
        "3. Host formula: 2^h - 2 (subtract network + broadcast)",
        "4. CIDR notation: 192.168.1.0/24",
        "5. VLSM: Variable-length masks for efficient allocation",
        "6. Private ranges: 10.x, 172.16-31.x, 192.168.x",
        "7. /30: Common for point-to-point links (2 usable hosts)"
      ],
      bullets: [
        "/24 → 254 hosts",
        "/25 → 126 hosts per subnet",
        "/30 → 2 hosts (point-to-point)",
        "Network addr = first, Broadcast = last",
        "VLSM allocates efficiently"
      ],
      examples: [
        "192.168.1.0/24: Network=192.168.1.0, Broadcast=192.168.1.255, Hosts: .1 to .254",
        "/25 splits 192.168.1.0/24 into two: 192.168.1.0/25 and 192.168.1.128/25",
        "Office A needs 50 hosts → use /26 (62 hosts); Office B needs 10 → use /28 (14 hosts)"
      ]
    }
  },
  {
    intent: "routing_protocols",
    keywords: ["routing", "routing protocol", "rip", "ospf", "bgp", "static routing", "dynamic routing", "router"],
    responses: {
      short: "Routing protocols determine the best path for data packets through a network. Key ones: RIP, OSPF (interior), BGP (exterior).",
      detailed: "Routing is the process of selecting the path for network packets from source to destination across interconnected networks. Static Routing: Manually configured paths — simple, no overhead, but doesn't adapt to failures. Dynamic Routing: Routers automatically discover paths and adapt to changes using routing protocols. Interior Gateway Protocols (IGP) operate within an Autonomous System (AS): RIP (Routing Information Protocol) — distance-vector protocol using hop count as metric (max 15 hops); simple but slow convergence and no support for large networks. OSPF (Open Shortest Path First) — link-state protocol; uses Dijkstra's algorithm; faster convergence; supports large networks; uses area hierarchy; most common in enterprise networks. EIGRP (Enhanced IGRP) — Cisco proprietary; hybrid of distance-vector and link-state. Exterior Gateway Protocols (EGP) operate between Autonomous Systems: BGP (Border Gateway Protocol) — the protocol of the Internet; path-vector; routes between ISPs and organizations; policy-based routing. Routing metrics: Hop count (RIP), Bandwidth (OSPF cost), Delay, Reliability. Convergence is the time for all routers to agree on routes after a topology change.",
      points: [
        "1. Static Routing: Manual configuration, no overhead",
        "2. RIP: Distance-vector, hop count metric, max 15 hops",
        "3. OSPF: Link-state, Dijkstra's algo, fast convergence",
        "4. BGP: Path-vector, Internet protocol, between ISPs",
        "5. IGP: Within AS (RIP, OSPF, EIGRP)",
        "6. EGP: Between AS (BGP)",
        "7. Convergence: Time for routers to agree after topology change"
      ],
      bullets: [
        "RIP – simple, max 15 hops",
        "OSPF – enterprise standard, fast",
        "BGP – Internet backbone routing",
        "Distance-vector vs Link-state protocols",
        "Static routing – no overhead, no adaptation"
      ],
      examples: [
        "OSPF Area 0 = backbone; other areas connect to it",
        "BGP routes between AT&T, Verizon, Comcast networks",
        "RIP broadcasts routing table every 30 seconds",
        "ip route 192.168.2.0 255.255.255.0 10.0.0.1  ← static route on Cisco router"
      ]
    }
  },
  {
    intent: "firewall",
    keywords: ["firewall", "packet filter", "stateful firewall", "nat", "proxy", "network security", "acl"],
    responses: {
      short: "A firewall controls incoming and outgoing network traffic based on security rules to protect a network from unauthorized access.",
      detailed: "A firewall is a network security device (hardware or software) that monitors and controls network traffic based on predefined security rules. It creates a barrier between a trusted internal network and untrusted external networks (like the Internet). Types: Packet Filtering Firewall (Layer 3/4): Inspects IP headers, port numbers, and protocol type. Fast but cannot inspect payload. Stateful Inspection Firewall: Tracks connection states (SYN, established, closing) and makes decisions based on connection context — more secure than packet filtering. Application-Layer Firewall (Proxy Firewall / WAF): Inspects full application-layer traffic (HTTP, FTP); can detect malicious payloads and enforce app policies. Next-Generation Firewall (NGFW): Combines stateful + deep packet inspection + IPS + application awareness + user identity. NAT (Network Address Translation): Translates private IPs to public IPs; a side effect is hiding internal IP addresses. ACLs (Access Control Lists): Rules on routers/firewalls specifying allowed/denied traffic. DMZ (Demilitarized Zone): Network segment between Internet and internal network where public-facing servers (web, mail) are placed.",
      points: [
        "1. Packet Filtering: Inspects IP/port headers (fast, basic)",
        "2. Stateful Inspection: Tracks connection states",
        "3. Application Firewall/WAF: Inspects full payload",
        "4. NGFW: Stateful + DPI + IPS + app-awareness",
        "5. NAT: Translates private to public IPs",
        "6. ACL: Rules list for allow/deny traffic",
        "7. DMZ: Isolated zone for public servers"
      ],
      bullets: [
        "Packet filter – fast, layer 3/4",
        "Stateful – tracks connection state",
        "WAF – protects web applications",
        "NGFW – modern full-featured firewall",
        "DMZ – isolates public servers"
      ],
      examples: [
        "Deny all inbound traffic on port 23 (Telnet) — only allow port 22 (SSH)",
        "NAT: 192.168.1.10 → 203.0.113.5 (public IP) for outgoing traffic",
        "AWS Security Groups act as stateful firewalls",
        "WAF blocks SQL injection in HTTP requests"
      ]
    }
  },
  {
    intent: "wireless_networking",
    keywords: ["wifi", "wireless", "802.11", "wlan", "bluetooth", "4g", "5g", "wireless network"],
    responses: {
      short: "Wireless networking transmits data over radio waves. Wi-Fi (802.11) is the standard for wireless LANs; 4G/5G for cellular mobile networks.",
      detailed: "Wireless networking allows devices to communicate without physical cables, using radio frequency (RF) signals. Wi-Fi (IEEE 802.11): The standard for Wireless LANs (WLANs). Operates in 2.4 GHz (longer range, more interference) and 5 GHz (shorter range, faster, less interference) bands. Standards: 802.11a/b/g/n/ac (Wi-Fi 5)/ax (Wi-Fi 6)/be (Wi-Fi 7). Wi-Fi 6 supports up to ~9.6 Gbps, uses OFDMA for multiple users simultaneously. Security: WEP (broken), WPA, WPA2 (AES/CCMP — current standard), WPA3. SSID: Network name broadcast by access point. Infrastructure mode (via AP) vs Ad-Hoc mode (device-to-device). Bluetooth (IEEE 802.15): Short-range (~10m), 2.4 GHz, PAN technology — for peripherals (headsets, keyboards). BLE (Bluetooth Low Energy) for IoT. Cellular Networks: 2G (GSM — voice/SMS), 3G (UMTS — basic data), 4G LTE (high-speed data, ~100 Mbps), 5G (ultra-fast ~10 Gbps, low latency <1ms, massive IoT). WiMAX: Long-range wireless (up to 50km) — IEEE 802.16.",
      points: [
        "1. Wi-Fi (802.11): WLAN standard, 2.4/5 GHz bands",
        "2. Wi-Fi 6 (802.11ax): Up to 9.6 Gbps, OFDMA",
        "3. WPA2 (AES): Current Wi-Fi security standard; WPA3 is newer",
        "4. Bluetooth: Short-range PAN (~10m), 2.4 GHz",
        "5. 4G LTE: ~100 Mbps mobile internet",
        "6. 5G: ~10 Gbps, <1ms latency, massive IoT support",
        "7. SSID: Wi-Fi network name; BSSID: AP's MAC address"
      ],
      bullets: [
        "802.11ax (Wi-Fi 6) – latest mainstream standard",
        "WPA3 – most secure Wi-Fi encryption",
        "2.4 GHz – longer range; 5 GHz – faster",
        "5G – ultra-fast, low latency, IoT",
        "BLE – low power for IoT devices"
      ],
      examples: [
        "Home router: 802.11ac (Wi-Fi 5) at 5 GHz → 1.3 Gbps max",
        "iPhone connected via Bluetooth to AirPods (BLE)",
        "5G in cities: sub-6GHz (coverage) + mmWave (extreme speed)",
        "WPA2-Personal: home networks; WPA2-Enterprise: corporate with RADIUS"
      ]
    }
  },

  // ===== PROGRAMMING – LANGUAGES =====
  {
    intent: "python",
    keywords: ["python", "python programming", "python language", "python syntax", "python basics", "python features"],
    responses: {
      short: "Python is a high-level, interpreted, dynamically-typed, multi-paradigm programming language known for simplicity and readability.",
      detailed: "Python is one of the world's most popular programming languages, created by Guido van Rossum in 1991. It emphasizes code readability with its clean syntax and significant whitespace. Key features: Interpreted (no compilation step — runs directly), Dynamically typed (no type declarations needed), Multi-paradigm (supports OOP, functional, and procedural programming), Garbage collected (automatic memory management), Extensive standard library ('batteries included'), and a massive ecosystem of third-party packages (PyPI). Python data types: int, float, complex, str, list (mutable ordered), tuple (immutable ordered), dict (key-value), set (unordered unique). Python is used in: Web development (Django, Flask, FastAPI), Data Science and ML (NumPy, Pandas, scikit-learn, TensorFlow, PyTorch), Automation/scripting, Cybersecurity, DevOps, Academic research. Python 3 is the current version (Python 2 reached end-of-life in 2020). Key concepts: list comprehensions, generators, decorators, context managers (with statement), lambda functions, *args/**kwargs.",
      points: [
        "1. Interpreted, dynamically typed, garbage collected",
        "2. Clean syntax with significant indentation",
        "3. Multi-paradigm: OOP + functional + procedural",
        "4. Rich standard library + huge PyPI ecosystem",
        "5. Used in AI/ML, web dev, automation, data science",
        "6. Data types: list, tuple, dict, set, str, int, float",
        "7. Key features: list comprehensions, decorators, generators"
      ],
      bullets: [
        "Easy to read and write",
        "Django – web framework",
        "NumPy/Pandas – data science",
        "TensorFlow/PyTorch – ML/DL",
        "Interpreted – no compilation needed"
      ],
      examples: [
        "squares = [x**2 for x in range(10)]  # list comprehension",
        "def decorator(func): def wrapper(): func(); return wrapper",
        "with open('file.txt') as f: data = f.read()  # context manager",
        "lambda x: x*2  # anonymous function"
      ]
    }
  },
  {
    intent: "java",
    keywords: ["java", "java programming", "java language", "java features", "jvm", "java basics"],
    responses: {
      short: "Java is a statically-typed, object-oriented, platform-independent language with the JVM enabling 'write once, run anywhere'.",
      detailed: "Java is a class-based, object-oriented programming language released by Sun Microsystems in 1995 (now Oracle). Its key principle is 'Write Once, Run Anywhere' — Java source code compiles to platform-independent bytecode that runs on any system with a JVM (Java Virtual Machine). Key features: Strongly typed (all types declared at compile time), Pure OOP (everything is a class), Automatic memory management via Garbage Collection, Multi-threaded support built-in, Exception handling, Rich standard library (Java SE API). Java ecosystem: Spring/Spring Boot (enterprise web), Hibernate (ORM), Maven/Gradle (build tools), JUnit (testing). Java Platform: JDK (Java Development Kit) includes JRE + compiler; JRE (Java Runtime Environment) includes JVM + class libraries. Core concepts: Classes and Objects, Interfaces and Abstract Classes, Generics, Collections Framework (ArrayList, HashMap, LinkedList, TreeMap, HashSet), Streams API (functional-style processing), Lambda expressions (Java 8+). Java is used heavily in: Android app development, enterprise backend systems, big data (Hadoop, Spark), and microservices.",
      points: [
        "1. Platform independent: Compile to bytecode → JVM runs it",
        "2. Strongly typed, pure OOP language",
        "3. Garbage collection for automatic memory management",
        "4. Multi-threaded: Thread class + synchronized keyword",
        "5. Collections: ArrayList, HashMap, LinkedList, TreeSet",
        "6. Java 8: Lambda, Streams, Optional, Default methods",
        "7. Spring Boot: #1 framework for Java enterprise apps"
      ],
      bullets: [
        "Write once, run anywhere (JVM)",
        "Strongly typed + OOP",
        "Spring Boot – enterprise web",
        "Android apps written in Java/Kotlin",
        "Streams API for functional programming"
      ],
      examples: [
        "List<String> names = new ArrayList<>();  names.add('Alice');",
        "names.stream().filter(n->n.startsWith('A')).forEach(System.out::println);",
        "public class Dog extends Animal implements Runnable { }",
        "HashMap<String,Integer> map = new HashMap<>();  map.put('age', 25);"
      ]
    }
  },
  {
    intent: "c_programming",
    keywords: ["c language", "c programming", "c program", "c basics", "c syntax", "struct", "pointer c", "c language features"],
    responses: {
      short: "C is a low-level, compiled, procedural language — the foundation of most modern languages and operating systems.",
      detailed: "C is a general-purpose, procedural programming language developed by Dennis Ritchie at Bell Labs in 1972. It is a systems programming language — efficient, close to hardware, and used to build operating systems (Unix, Linux, Windows kernel), embedded systems, compilers, and databases. C is compiled directly to machine code, making it extremely fast. Key features: Manual memory management (malloc, free), Pointers (direct memory access), Structs and Unions, File I/O, Preprocessor directives (#include, #define, #ifdef), Functions and header files (.h). C has no built-in OOP, garbage collection, or exception handling. C standard versions: C89/C90, C99, C11, C18. Key concepts: Pointer arithmetic, call by value vs call by reference (via pointers), dynamic memory allocation, string manipulation (null-terminated char arrays), bitwise operators, recursion. The C compilation process: Preprocessing → Compilation → Assembly → Linking. C++ extends C with OOP. C is essential for understanding computer science fundamentals and systems programming.",
      points: [
        "1. Procedural, compiled, close to hardware",
        "2. Manual memory: malloc()/calloc()/realloc()/free()",
        "3. Pointers: direct memory address manipulation",
        "4. Structs: group related data of different types",
        "5. Strings: null-terminated char arrays",
        "6. No OOP or garbage collection",
        "7. Used in OS kernels, embedded systems, compilers"
      ],
      bullets: [
        "Fast – compiled to native machine code",
        "Manual memory management",
        "Pointers – powerful and dangerous",
        "struct – custom data type",
        "Basis for C++, Java, Python runtime"
      ],
      examples: [
        "int *p = malloc(sizeof(int)); *p = 42; free(p);",
        "struct Student { int id; char name[50]; float gpa; };",
        "void swap(int *a, int *b) { int t=*a; *a=*b; *b=t; }",
        "printf('%s has %d chars', str, strlen(str));"
      ]
    }
  },
  {
    intent: "javascript",
    keywords: ["javascript", "js", "javascript language", "node.js", "frontend js", "async await", "promise", "es6"],
    responses: {
      short: "JavaScript is a dynamic, interpreted language that runs in browsers and on servers (Node.js), enabling interactive websites and full-stack apps.",
      detailed: "JavaScript (JS) is the programming language of the web — the only language natively run by all web browsers. Created by Brendan Eich in 1995, it enables interactive and dynamic web pages. JavaScript is: Interpreted (V8 engine in Chrome/Node.js compiles JIT), Dynamically typed, Prototype-based OOP, Event-driven and non-blocking (async programming with callbacks, Promises, async/await), and supports first-class functions. Core concepts: DOM manipulation (document.getElementById, querySelector), Events (click, submit, keydown handlers), AJAX/Fetch API for HTTP requests, ES6+ features (let/const, arrow functions, destructuring, spread, template literals, classes, modules, optional chaining). Node.js: Runtime that takes V8 out of the browser — allows server-side JavaScript (Express.js for web servers, npm ecosystem). Frameworks/Libraries: React, Vue, Angular (frontend SPA), Next.js, Nuxt.js (SSR), Express (backend API). JavaScript is single-threaded but uses the Event Loop with a Call Stack, Web APIs, Callback Queue, and Microtask Queue for async behavior. Key: Closures, Hoisting, 'this' keyword, Prototype Chain.",
      points: [
        "1. Only language natively understood by browsers",
        "2. Dynamically typed, prototype-based OOP",
        "3. Async: Callbacks → Promises → async/await",
        "4. Node.js: Server-side JavaScript runtime",
        "5. ES6+: let/const, arrow functions, destructuring, classes",
        "6. Event Loop: Single-threaded but non-blocking async model",
        "7. Frameworks: React, Vue, Angular (frontend); Express (backend)"
      ],
      bullets: [
        "Runs in browser + server (Node.js)",
        "Async via Event Loop",
        "React – most popular UI library",
        "npm – world's largest package registry",
        "TypeScript – typed superset of JS"
      ],
      examples: [
        "fetch('https://api.example.com/data').then(r=>r.json()).then(data=>console.log(data));",
        "const [a, b] = [1, 2];  // destructuring",
        "const double = (n) => n * 2;  // arrow function",
        "async function getUser() { const res = await fetch(url); return await res.json(); }"
      ]
    }
  },

  // ===== ADVANCED DATA STRUCTURES =====
  {
    intent: "heap",
    keywords: ["heap", "min heap", "max heap", "heap sort", "priority queue heap", "heapify"],
    responses: {
      short: "A heap is a complete binary tree where each parent node is greater than (max-heap) or less than (min-heap) its children.",
      detailed: "A heap is a specialized complete binary tree data structure that satisfies the heap property: In a Max-Heap, every parent node is greater than or equal to its children (root = maximum element). In a Min-Heap, every parent is less than or equal to its children (root = minimum element). Heaps are usually implemented as arrays (not linked nodes): For a node at index i, left child = 2i+1, right child = 2i+2, parent = (i-1)/2. Heaps support: Insert O(log n) — add to end, bubble up (sift up), Extract-Max/Min O(log n) — remove root, put last element at root, sift down (heapify), Peek O(1) — look at root, Build Heap from array O(n). Heaps are the natural implementation of Priority Queues. Heap Sort: Build max-heap O(n), then repeatedly extract max O(log n) — total O(n log n), in-place. Applications: Dijkstra's shortest path (min-heap), Prim's MST, Median maintenance (two heaps), Task scheduling by priority, K largest elements.",
      points: [
        "1. Max-Heap: Parent ≥ Children (root = max)",
        "2. Min-Heap: Parent ≤ Children (root = min)",
        "3. Complete binary tree stored as array",
        "4. Array indexing: left=2i+1, right=2i+2, parent=(i-1)/2",
        "5. Insert: O(log n) sift-up; Extract: O(log n) sift-down",
        "6. Build Heap from array: O(n)",
        "7. Used in Priority Queue, Heap Sort, Dijkstra's"
      ],
      bullets: [
        "Max-heap: root = maximum",
        "Min-heap: root = minimum",
        "Array-based (no pointers needed)",
        "O(log n) insert/extract",
        "Heap sort → O(n log n) in-place"
      ],
      examples: [
        "Max-Heap: [100, 40, 50, 10, 15, 30, 20]",
        "Python: import heapq; heapq.heappush(h, 5); heapq.heappop(h)",
        "PriorityQueue<Integer> pq = new PriorityQueue<>();  // Min-heap in Java",
        "Dijkstra's: always extract shortest-distance node via min-heap"
      ]
    }
  },
  {
    intent: "dynamic_programming",
    keywords: ["dynamic programming", "dp", "memoization", "tabulation", "knapsack", "fibonacci dp", "overlapping subproblems"],
    responses: {
      short: "Dynamic Programming (DP) solves problems by breaking them into overlapping subproblems, solving each once, and storing results.",
      detailed: "Dynamic Programming is an algorithm design paradigm for solving optimization problems with overlapping subproblems and optimal substructure. Overlapping Subproblems: The same subproblems are solved multiple times (unlike Divide & Conquer where subproblems don't overlap). Optimal Substructure: The optimal solution contains optimal solutions to subproblems. Two DP approaches: Top-Down (Memoization) — recursive solution + cache computed results in a memo (dict/array); compute only when needed. Bottom-Up (Tabulation) — build solution iteratively from smallest subproblems up; fill a table. Classic DP problems: Fibonacci (naive=O(2ⁿ), DP=O(n)), 0/1 Knapsack (select items for max value within weight), Longest Common Subsequence (LCS), Longest Increasing Subsequence (LIS), Matrix Chain Multiplication, Edit Distance (Levenshtein), Coin Change (minimum coins), Shortest Paths (Floyd-Warshall). Steps to solve DP: 1) Define state (what dp[i] represents), 2) Find recurrence relation, 3) Identify base case, 4) Choose top-down or bottom-up. DP is key in competitive programming and technical interviews.",
      points: [
        "1. Overlapping Subproblems: Same sub-problems solved many times",
        "2. Optimal Substructure: Global optimum from local optima",
        "3. Memoization (Top-Down): Recursion + cache",
        "4. Tabulation (Bottom-Up): Iterative table filling",
        "5. Fibonacci: O(2ⁿ) → O(n) with DP",
        "6. 0/1 Knapsack: dp[i][w] = max value using first i items with weight w",
        "7. Classic problems: LCS, LIS, Edit Distance, Coin Change"
      ],
      bullets: [
        "Memoization – top-down, store in dict/array",
        "Tabulation – bottom-up, fill table",
        "Fibonacci DP – classic example",
        "Knapsack – subset selection optimization",
        "LCS – text diff, bioinformatics"
      ],
      examples: [
        "Fibonacci DP: memo={0:0, 1:1}; fib(n) = memo[n-1]+memo[n-2]",
        "Coin change: dp[amount] = min(dp[amount-coin]+1 for coin in coins)",
        "LCS: dp[i][j] = dp[i-1][j-1]+1 if s1[i]==s2[j] else max(dp[i-1][j], dp[i][j-1])",
        "0/1 Knapsack: dp[i][w] = max(dp[i-1][w], val[i]+dp[i-1][w-wt[i]])"
      ]
    }
  },
  {
    intent: "greedy_algorithm",
    keywords: ["greedy", "greedy algorithm", "greedy approach", "activity selection", "huffman", "fractional knapsack"],
    responses: {
      short: "A greedy algorithm makes the locally optimal choice at each step, hoping it leads to a globally optimal solution.",
      detailed: "A Greedy Algorithm builds a solution step-by-step, always making the choice that looks best at the current moment (locally optimal) without reconsidering past choices, hoping this leads to a globally optimal solution. Greedy doesn't always give optimal results — it works only when the problem has the greedy-choice property and optimal substructure. When Greedy works: Activity Selection Problem (select max non-overlapping activities — sort by finish time, greedily pick), Huffman Coding (build optimal prefix-free code — greedily combine two lowest-frequency nodes), Fractional Knapsack (take most valuable per unit weight — sort by value/weight ratio), Prim's and Kruskal's MST algorithms, Dijkstra's Shortest Path, Job Scheduling. When Greedy fails: 0/1 Knapsack (need DP), Coin Change with arbitrary denominations (may not get minimum coins). Greedy vs DP: Greedy makes one choice per step (faster, O(n log n)); DP explores all options (slower but always correct). Greedy algorithms are often simpler and faster — but must be proven correct first.",
      points: [
        "1. Makes locally optimal choice at each step",
        "2. Works only with greedy-choice property + optimal substructure",
        "3. Activity Selection: Sort by finish time, pick greedily",
        "4. Huffman Coding: Optimal prefix-free compression",
        "5. Fractional Knapsack: Sort by value/weight ratio",
        "6. Dijkstra's: Greedy shortest path algorithm",
        "7. Doesn't always give global optimum (0/1 Knapsack fails)"
      ],
      bullets: [
        "Locally optimal → globally optimal (when it works)",
        "Activity Selection – sort by finish time",
        "Huffman – optimal data compression",
        "Kruskal/Prim – minimum spanning tree",
        "Fails for 0/1 Knapsack, arbitrary coin change"
      ],
      examples: [
        "Coin change with {1,5,10,25}: greedily pick largest coin ≤ remaining amount",
        "Activity Selection: Activities by finish time: (1,4),(3,5),(0,6),(5,7),(3,9)→pick (1,4),(5,7)",
        "Huffman: chars a=45,b=13,c=12: frequent chars get shorter codes"
      ]
    }
  },

  // ===== WEB DEVELOPMENT =====
  {
    intent: "web_development",
    keywords: ["web development", "html css javascript", "frontend", "backend", "full stack", "web dev"],
    responses: {
      short: "Web development is building websites and web apps. Frontend (HTML/CSS/JS) handles UI; Backend (server) handles data and logic.",
      detailed: "Web development is the process of building websites and web applications. It is divided into: Frontend Development (Client-Side): What users see and interact with. Languages: HTML (structure), CSS (styling), JavaScript (interactivity). Frameworks: React, Vue, Angular, Next.js. Concepts: Responsive design, accessibility, browser compatibility, performance. Backend Development (Server-Side): Server logic and data management. Languages: Python (Django/Flask), Node.js (Express), Java (Spring), PHP (Laravel), Ruby (Rails). Concepts: REST APIs, authentication, databases, caching. Full-Stack Development: Both frontend and backend (MEAN, MERN, LAMP stacks). The Web Request Lifecycle: User types URL → DNS resolves to IP → Browser sends HTTP request → Server processes → Returns HTML/JSON → Browser renders. Modern web apps use: SPA (Single Page Application) — React/Vue with API; SSR (Server-Side Rendering) — Next.js; JAMstack (JavaScript + APIs + Markup). DevOps for web: CI/CD pipelines, containerization (Docker), cloud deployment (AWS, Vercel, Netlify). Performance: CDN, caching, lazy loading, minification.",
      points: [
        "1. Frontend: HTML (structure), CSS (style), JS (behavior)",
        "2. Backend: Server logic, databases, APIs",
        "3. Full Stack: Frontend + Backend combined",
        "4. Request lifecycle: URL → DNS → HTTP → Server → Response",
        "5. REST API: Connects frontend and backend",
        "6. Modern: React (frontend), Node.js (backend), MongoDB or SQL (DB)",
        "7. Deployment: Vercel, Netlify (frontend), AWS/Heroku (backend)"
      ],
      bullets: [
        "HTML – structure of web pages",
        "CSS – styling and layout",
        "JavaScript – interactivity",
        "React/Vue – modern SPA frameworks",
        "Node.js + Express – backend API"
      ],
      examples: [
        "MERN Stack: MongoDB + Express + React + Node.js",
        "Next.js: React with SSR and SSG for SEO-friendly apps",
        "REST API: GET /api/users returns JSON list of users",
        "Netlify deploys frontend; Render/Railway deploys Node.js backend"
      ]
    }
  },
  {
    intent: "html",
    keywords: ["html", "hypertext markup language", "html tags", "html elements", "html5", "html basics", "html structure"],
    responses: {
      short: "HTML (HyperText Markup Language) is the standard markup language for creating the structure of web pages.",
      detailed: "HTML (HyperText Markup Language) is the foundational language of the World Wide Web, defining the structure and meaning of web content. HTML uses elements (tags) to describe content: <html> is the root, <head> contains metadata (title, CSS links, meta tags, scripts), <body> contains visible content. Semantic HTML5 elements: <header>, <nav>, <main>, <section>, <article>, <aside>, <footer> — describe meaning not just appearance. Common elements: <h1>-<h6> (headings), <p> (paragraph), <a href> (hyperlink), <img src alt> (image), <ul>/<ol>/<li> (lists), <div> (generic block), <span> (inline), <form>, <input>, <button>, <table>. Attributes add information to elements (id, class, href, src, alt, type, value, placeholder, required). HTML5 new features: Semantic elements, <video>/<audio>, <canvas> for 2D graphics, <svg>, <localStorage> API, Geolocation API, Web Workers, Drag-and-Drop API. DOCTYPE declaration tells browser to use HTML5 mode. The DOM (Document Object Model) is the browser's in-memory tree representation of HTML that JavaScript can manipulate.",
      points: [
        "1. Defines structure of web pages using tags/elements",
        "2. DOCTYPE declaration triggers HTML5 mode",
        "3. Head: metadata (title, CSS, meta tags)",
        "4. Body: visible content (headings, paragraphs, images)",
        "5. Semantic: header, nav, main, section, article, footer",
        "6. Forms: input, button, select, textarea (user data collection)",
        "7. DOM: Browser's tree representation—JavaScript manipulates it"
      ],
      bullets: [
        "<h1>-<h6> – headings hierarchy",
        "<a href> – hyperlinks",
        "<img src alt> – images",
        "Semantic elements improve SEO + accessibility",
        "HTML5: audio, video, canvas, localStorage"
      ],
      examples: [
        "<!DOCTYPE html><html><head><title>My Page</title></head><body><h1>Hello</h1></body></html>",
        "<a href='https://google.com' target='_blank'>Google</a>",
        "<form action='/submit' method='POST'><input type='text' name='username' required></form>",
        "<video src='video.mp4' controls autoplay></video>"
      ]
    }
  },
  {
    intent: "css",
    keywords: ["css", "cascading style sheets", "css styling", "flexbox", "grid css", "responsive design", "css properties", "selectors"],
    responses: {
      short: "CSS (Cascading Style Sheets) styles the visual presentation of HTML elements — colors, layout, fonts, and animations.",
      detailed: "CSS (Cascading Style Sheets) is the language used to style HTML elements — controlling colors, fonts, spacing, layout, and animations. CSS rules consist of a selector (which element) and declarations (property: value pairs). Selectors: Type (div), Class (.class), ID (#id), Attribute ([href]), Pseudo-class (:hover, :focus, :nth-child), Pseudo-element (::before, ::after), Combinators (descendant, child >, adjacent +). The Cascade: styles apply based on specificity (inline > ID > class > type) and source order. Box Model: every element has Content, Padding, Border, Margin — understanding this is critical for layout. CSS Layout systems: Flexbox (one-dimensional — rows or columns) — align items along a main axis; perfect for nav bars, card layouts. CSS Grid (two-dimensional — rows AND columns) — most powerful layout system; create complex page layouts. Responsive Design: Media queries (@media screen and (max-width: 768px)) change styles based on viewport size. Animations: transition, @keyframes, transform. CSS Variables (custom properties): --primary-color. CSS preprocessors: Sass/SCSS add variables, mixins, nesting.",
      points: [
        "1. Styles HTML: colors, fonts, spacing, layout, animations",
        "2. Selectors: type, class, ID, pseudo-class, attribute",
        "3. Box Model: Content → Padding → Border → Margin",
        "4. Flexbox: 1D layout (rows or columns)",
        "5. CSS Grid: 2D layout (rows AND columns)",
        "6. Media Queries: responsive breakpoints",
        "7. Specificity: inline > ID > class > element"
      ],
      bullets: [
        "Flexbox – row/column alignment",
        "CSS Grid – 2D page layout",
        "Media queries – responsive design",
        "Box model – content+padding+border+margin",
        "CSS variables – reusable values"
      ],
      examples: [
        ".container { display: flex; justify-content: space-between; align-items: center; }",
        ".grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }",
        "@media (max-width: 768px) { .nav { flex-direction: column; } }",
        ":root { --primary: #3b82f6; }  p { color: var(--primary); }"
      ]
    }
  },

  // ===== COMPUTER ARCHITECTURE =====
  {
    intent: "computer_architecture",
    keywords: ["computer architecture", "cpu", "processor", "alu", "registers", "cache", "pipeline", "instruction cycle"],
    responses: {
      short: "Computer architecture defines how a CPU works: it includes the ALU, registers, cache, and instruction pipeline for processing data.",
      detailed: "Computer architecture describes the conceptual design and operational structure of a computer system. Von Neumann Architecture: The standard model — CPU, Memory, Input/Output all connected via a bus. Memory stores both data and program instructions. CPU Components: ALU (Arithmetic Logic Unit): performs arithmetic (+, -, *, /) and logic (AND, OR, NOT, XOR) operations. CU (Control Unit): orchestrates the fetch-decode-execute cycle, directing data flow. Registers: fast on-chip storage (PC=Program Counter, IR=Instruction Register, MAR=Memory Address Register, MDR=Memory Data Register, accumulator). Cache Memory: Extremely fast SRAM between CPU and main RAM. L1 (fastest, smallest ~32KB, per core), L2 (medium ~256KB, per core), L3 (largest ~8-32MB, shared). Instruction Cycle: Fetch (load instruction from PC address), Decode (interpret the instruction), Execute (ALU performs operation), Writeback (store result). Pipelining: Overlap multiple instructions in different stages simultaneously — like an assembly line; improves throughput. Hazards: data hazard, control hazard, structural hazard. RISC vs CISC: RISC (Reduced Instruction Set — simple instructions, many registers, ARM) vs CISC (Complex — many instructions, x86).",
      points: [
        "1. Von Neumann: CPU + Memory + I/O connected via bus",
        "2. ALU: Arithmetic and logic operations",
        "3. CU: Orchestrates fetch-decode-execute cycle",
        "4. Registers: Fastest storage — PC, IR, MAR, MDR",
        "5. Cache: L1 (fastest) → L2 → L3 → RAM → Disk",
        "6. Pipelining: Overlap instruction stages for throughput",
        "7. RISC: Simple instructions (ARM); CISC: Complex (x86)"
      ],
      bullets: [
        "ALU – arithmetic + logic operations",
        "PC – program counter (next instruction address)",
        "L1/L2/L3 cache – speed hierarchy",
        "Pipelining – parallel instruction stages",
        "ARM = RISC; x86/x64 = CISC"
      ],
      examples: [
        "Intel i9-13900K: 24 cores, L3 cache 36MB, 5.8GHz",
        "Pipeline stages: Fetch → Decode → Execute → Memory → Writeback",
        "Data hazard: instruction needs result of previous instruction not yet complete",
        "ARM chips in Apple M1/M2 use RISC architecture"
      ]
    }
  },
  {
    intent: "number_systems",
    keywords: ["number system", "binary", "decimal", "hexadecimal", "octal", "binary conversion", "2s complement"],
    responses: {
      short: "Number systems represent values in different bases: Binary (base 2), Octal (base 8), Decimal (base 10), Hexadecimal (base 16).",
      detailed: "A number system is a way of representing numbers using a set of digits and a base (radix). Decimal (Base 10): Digits 0-9; the everyday system. Binary (Base 2): Digits 0 and 1 only; used internally by all digital computers (transistors are ON/OFF). Octal (Base 8): Digits 0-7; used in Unix file permissions (rwxrwxrwx = 777). Hexadecimal (Base 16): Digits 0-9 plus A-F (10-15); compact representation of binary — 1 hex digit = 4 binary bits; used in memory addresses, HTML colors (#FF5733), bytecode. Conversions: Decimal to Binary: repeatedly divide by 2, record remainders (LSB first). Binary to Decimal: sum of bit × 2^position. Decimal to Hex: divide by 16, use A-F for remainders 10-15. Binary Arithmetic: Same as decimal but carries at 2 (0+0=0, 0+1=1, 1+1=10, 1+1+1=11). 2's Complement: Standard way to represent negative numbers in binary — invert bits and add 1. For n bits: range is -2^(n-1) to 2^(n-1)-1. Example: 8-bit: -128 to +127. Sign-Magnitude, 1's Complement are older methods.",
      points: [
        "1. Binary (Base 2): 0s and 1s — computer's language",
        "2. Octal (Base 8): Unix permissions (chmod 755)",
        "3. Hexadecimal (Base 16): Digits 0-9, A-F",
        "4. 1 hex digit = 4 binary bits (nibble)",
        "5. 2's Complement: Standard signed binary representation",
        "6. 2's Complement: Invert bits + add 1",
        "7. 8-bit signed range: -128 to +127"
      ],
      bullets: [
        "Binary – base 2 (computers use this)",
        "Hex – base 16, compact binary notation",
        "Octal – base 8, Unix permissions",
        "2's complement – negative numbers",
        "0xFF = 255 decimal = 11111111 binary"
      ],
      examples: [
        "13 decimal → binary: 13/2=6 R1, 6/2=3 R0, 3/2=1 R1, 1/2=0 R1 → 1101",
        "0xFF hex = 1111 1111 binary = 255 decimal",
        "2's complement of 5 (0101) = invert(1010) + 1 = 1011 = -5",
        "chmod 755: 7=rwx(owner), 5=r-x(group), 5=r-x(others)"
      ]
    }
  },

  // ===== DISCRETE MATHEMATICS =====
  {
    intent: "boolean_algebra",
    keywords: ["boolean algebra", "logic gates", "and or not", "truth table", "de morgan", "karnaugh map", "logic circuit"],
    responses: {
      short: "Boolean algebra is the mathematics of binary values (0/1) used in digital logic, circuit design, and programming conditions.",
      detailed: "Boolean algebra is a branch of mathematics dealing with variables that can only have two values: true (1) or false (0). It is the mathematical foundation for digital circuits and computer logic. Basic Operations: AND (∧): true only if both inputs are true. OR (∨): true if at least one input is true. NOT (¬): inverts the value. Derived: NAND (NOT AND), NOR (NOT OR), XOR (exactly one true), XNOR (both same). Logic Gates: Physical implementations of boolean operations in hardware (transistors). Truth Tables: List all input combinations and their outputs. Boolean Laws: Identity (A·1=A, A+0=A), Null (A·0=0, A+1=1), Idempotent (A·A=A, A+A=A), Complement (A·A'=0, A+A'=1), Double Negation (A''=A), Commutative, Associative, Distributive. De Morgan's Laws: (A·B)' = A' + B' and (A+B)' = A'·B'. Karnaugh Maps (K-maps): Visual method to simplify boolean expressions and minimize logic circuits. Sum of Products (SOP) and Product of Sums (POS) are standard forms.",
      points: [
        "1. AND: true if both inputs true",
        "2. OR: true if at least one input true",
        "3. NOT: inverts (0→1, 1→0)",
        "4. XOR: true if inputs differ",
        "5. De Morgan: (A·B)' = A'+B' and (A+B)' = A'·B'",
        "6. K-map: Graphical minimization of boolean expressions",
        "7. SOP (Sum of Products) is the standard simplified form"
      ],
      bullets: [
        "AND – both must be true",
        "OR – at least one true",
        "NAND – universal gate (can make any gate)",
        "De Morgan's theorem – simplification",
        "K-map – visual circuit minimization"
      ],
      examples: [
        "AND truth table: 0·0=0, 0·1=0, 1·0=0, 1·1=1",
        "De Morgan: NOT(A AND B) = (NOT A) OR (NOT B)",
        "if (age >= 18 && hasID) ← AND gate in code",
        "NAND and NOR are universal gates (can build any circuit)"
      ]
    }
  },
  {
    intent: "sets_relations",
    keywords: ["set", "set theory", "union", "intersection", "subset", "relation", "function math", "cartesian product"],
    responses: {
      short: "A set is an unordered collection of distinct elements. Set operations include union, intersection, difference, and complement.",
      detailed: "Set theory is the branch of mathematics dealing with collections of objects (sets). A set is defined by its elements (members) and has no duplicates. Notation: A = {1,2,3,4,5}. Set Operations: Union (A∪B): All elements in A or B or both. Intersection (A∩B): Elements in both A and B. Difference (A-B or A\\B): Elements in A but not in B. Complement (A'): Elements not in A (within universal set U). Cartesian Product (A×B): All ordered pairs (a,b) where a∈A and b∈B. Power Set P(A): Set of all subsets of A — if |A|=n, |P(A)|=2ⁿ. Relations: A relation R from set A to set B is a subset of A×B. Properties: Reflexive (aRa for all a), Symmetric (aRb → bRa), Transitive (aRb and bRc → aRc), Antisymmetric. Equivalence Relation: Reflexive + Symmetric + Transitive. Partial Order: Reflexive + Antisymmetric + Transitive (e.g., ≤). Functions in math: A relation where each input maps to exactly one output. Types: Injection (one-to-one), Surjection (onto), Bijection (both). Venn diagrams visualize set operations.",
      points: [
        "1. Set: Unordered collection of unique elements",
        "2. Union (∪): All elements in either set",
        "3. Intersection (∩): Elements in both sets",
        "4. Difference (A-B): In A but not in B",
        "5. Power Set: All subsets — |P(A)| = 2^n",
        "6. Equivalence Relation: Reflexive + Symmetric + Transitive",
        "7. Function: Each input maps to exactly one output"
      ],
      bullets: [
        "Union – combine both sets",
        "Intersection – common elements",
        "Power set of n elements → 2^n subsets",
        "Equivalence relation → partitions set",
        "Bijection – one-to-one and onto"
      ],
      examples: [
        "A={1,2,3}, B={2,3,4}: A∪B={1,2,3,4}, A∩B={2,3}, A-B={1}",
        "Power set of {a,b} = {∅, {a}, {b}, {a,b}} — 4 subsets = 2²",
        "≤ (less than or equal) is a partial order on integers",
        "f(x) = x² from R to R is not injective (f(2)=f(-2)=4)"
      ]
    }
  },
  {
    intent: "probability",
    keywords: ["probability", "probability theory", "conditional probability", "bayes theorem", "random variable", "expected value"],
    responses: {
      short: "Probability measures the likelihood of an event occurring, ranging from 0 (impossible) to 1 (certain).",
      detailed: "Probability is the branch of mathematics that quantifies the likelihood of events. P(A) = (Favorable outcomes) / (Total outcomes). An experiment is a procedure with uncertain outcomes; a sample space (S) is all possible outcomes; an event is a subset of the sample space. Rules: Addition Rule: P(A∪B) = P(A) + P(B) - P(A∩B). Multiplication Rule: P(A∩B) = P(A)·P(B|A). For independent events: P(A∩B) = P(A)·P(B). Conditional Probability: P(A|B) = P(A∩B)/P(B) — probability of A given B occurred. Bayes' Theorem: P(A|B) = P(B|A)·P(A) / P(B) — updates probability with new evidence. Used in spam filters, medical diagnosis, ML. Random Variable: Variable whose value is determined by a random experiment. Discrete (finite outcomes) vs Continuous (infinite range). Expected Value E(X) = Σ x·P(x): average outcome over many trials. Common Distributions: Bernoulli (single trial, p/1-p), Binomial (n trials, k successes), Normal/Gaussian (bell curve, mean μ, std σ), Poisson (events in fixed interval).",
      points: [
        "1. P(A) = Favorable outcomes / Total outcomes (0 ≤ P ≤ 1)",
        "2. Addition Rule: P(A∪B) = P(A)+P(B)-P(A∩B)",
        "3. Conditional: P(A|B) = P(A∩B)/P(B)",
        "4. Bayes' Theorem: Update prior probability with evidence",
        "5. Independent events: P(A∩B) = P(A)·P(B)",
        "6. Expected Value: E(X) = sum of x·P(x)",
        "7. Distributions: Binomial, Normal, Poisson"
      ],
      bullets: [
        "P ranges from 0 (impossible) to 1 (certain)",
        "Conditional probability – given event",
        "Bayes – reverse conditional probability",
        "Normal distribution – bell curve",
        "Expected value – average outcome"
      ],
      examples: [
        "P(heads) = 1/2 = 0.5; P(rolling 6) = 1/6 ≈ 0.167",
        "Bayes: P(spam|word='prize') using prior P(spam) and P(word|spam)",
        "Normal distribution: IQ scores mean=100, std=15",
        "E(dice) = 1(1/6)+2(1/6)+...+6(1/6) = 3.5"
      ]
    }
  },

  // ===== MORE CS FUNDAMENTALS =====
  {
    intent: "design_patterns",
    keywords: ["design pattern", "singleton", "factory pattern", "observer pattern", "mvc", "design patterns software"],
    responses: {
      short: "Design patterns are reusable solutions to common software design problems, categorized as Creational, Structural, and Behavioral.",
      detailed: "Design patterns are proven, reusable solutions to commonly occurring problems in software design. They are templates for solving design challenges, not code you copy-paste. Introduced by the 'Gang of Four' (GoF) in their 1994 book. Categorized into: Creational Patterns (object creation): Singleton (ensure only one instance exists — e.g., database connection pool), Factory Method (create objects without specifying exact class), Abstract Factory (create families of related objects), Builder (construct complex objects step by step), Prototype (clone an existing object). Structural Patterns (composition): Adapter (make incompatible interfaces work together), Decorator (add behavior to objects dynamically — Python decorators), Facade (simplified interface to complex subsystem), Proxy (surrogate for another object), Composite (tree structure for part-whole hierarchies). Behavioral Patterns (communication): Observer (subscribe to events — JavaScript event listeners, MVC), Strategy (choose algorithm at runtime — sorting strategy), Command (encapsulate requests as objects), Iterator (traverse collections uniformly), Template Method (define skeleton, subclasses fill details). MVC (Model-View-Controller): Architectural pattern — Model (data), View (presentation), Controller (logic). Used in Django, Express, Spring.",
      points: [
        "1. Creational: Singleton, Factory, Abstract Factory, Builder, Prototype",
        "2. Structural: Adapter, Decorator, Facade, Proxy, Composite",
        "3. Behavioral: Observer, Strategy, Command, Iterator",
        "4. Singleton: One global instance (DB connection, Config)",
        "5. Observer: Pub-Sub (EventListener, React state, MVC)",
        "6. Strategy: Swap algorithms at runtime (sort strategy)",
        "7. MVC: Model-View-Controller architectural pattern"
      ],
      bullets: [
        "Singleton – one instance only",
        "Factory – create without specifying class",
        "Observer – event/notification system",
        "Decorator – add functionality dynamically",
        "MVC – separate concerns in apps"
      ],
      examples: [
        "Singleton: DatabaseConnection.getInstance() returns same object every time",
        "Observer: button.addEventListener('click', handler) — Observer in JS",
        "Decorator: @login_required in Django wraps view function",
        "MVC: Spring MVC → Controller handles HTTP, Model = entity, View = Thymeleaf/JSON"
      ]
    }
  },
  {
    intent: "solid_principles",
    keywords: ["solid", "solid principles", "single responsibility", "open closed", "liskov", "interface segregation", "dependency inversion"],
    responses: {
      short: "SOLID is five OOP design principles for writing maintainable, scalable code: SRP, OCP, LSP, ISP, DIP.",
      detailed: "SOLID is an acronym for five object-oriented design principles that make software more maintainable, flexible, and scalable. S — Single Responsibility Principle (SRP): A class should have only one reason to change. Each class does ONE thing. This prevents God classes and makes code easier to test. O — Open/Closed Principle (OCP): Software entities should be open for extension but closed for modification. Add new features by adding new code, not changing old code. Achieved via inheritance and polymorphism. L — Liskov Substitution Principle (LSP): Objects of a subclass should be replaceable with objects of the superclass without altering correctness. Subclasses must behave like their parent. I — Interface Segregation Principle (ISP): Clients should not be forced to implement interfaces they don't use. Create small, specific interfaces rather than one big one. D — Dependency Inversion Principle (DIP): High-level modules should not depend on low-level modules — both should depend on abstractions (interfaces). This enables dependency injection and reduces coupling. SOLID principles work together to achieve clean architecture.",
      points: [
        "1. S (SRP): One class = one responsibility",
        "2. O (OCP): Open for extension, closed for modification",
        "3. L (LSP): Subtypes must be substitutable for base types",
        "4. I (ISP): Many small interfaces over one big interface",
        "5. D (DIP): Depend on abstractions, not concretions",
        "6. Reduces code coupling and increases cohesion",
        "7. Enables unit testing, easier refactoring, fewer bugs"
      ],
      bullets: [
        "SRP – one class, one job",
        "OCP – extend, don't modify",
        "LSP – subtypes behave like parent",
        "ISP – small focused interfaces",
        "DIP – depend on abstractions"
      ],
      examples: [
        "SRP: OrderProcessor class only processes orders (not send email too)",
        "OCP: Add new payment method by creating PayPalPayment class, not editing existing code",
        "DIP: Service depends on IEmailSender interface, not on GmailSender class directly"
      ]
    }
  },
  {
    intent: "microservices",
    keywords: ["microservices", "microservice architecture", "monolith", "service mesh", "api gateway", "monolith vs microservices"],
    responses: {
      short: "Microservices is an architectural style where an application is built as a collection of small, independent, deployable services.",
      detailed: "Microservices architecture is an approach to developing software applications as a suite of small, independently deployable services, each running in its own process and communicating via lightweight APIs (REST, gRPC, or message queues). Contrast with Monolithic Architecture: In a monolith, the entire application is one deployable unit — simpler to develop initially but becomes harder to scale and maintain as it grows. Microservices Characteristics: Each service is responsible for a specific business capability (e.g., User Service, Order Service, Payment Service). Services are loosely coupled and can use different programming languages and databases (polyglot persistence). Services communicate via: Synchronous (REST/gRPC), Asynchronous (Message brokers like Kafka, RabbitMQ). Infrastructure components: API Gateway (single entry point for clients, routes to services), Service Discovery (services find each other — Consul, Eureka), Load Balancer, Distributed Tracing (Jaeger, Zipkin), Service Mesh (Istio — handles communication, security, observability). Advantages: Independent scaling, independent deployment, technology flexibility, fault isolation. Disadvantages: Operational complexity, distributed system challenges (network failures, data consistency), more infrastructure needed. Use Kubernetes to orchestrate microservices at scale.",
      points: [
        "1. Application = many small, independent services",
        "2. Each service: single business capability, own database",
        "3. Communication: REST/gRPC (sync) or Kafka (async)",
        "4. API Gateway: Single entry point for all clients",
        "5. Service Discovery: Services register and find each other",
        "6. Advantages: Independent scaling, deployment, tech diversity",
        "7. Disadvantages: Network complexity, data consistency challenges"
      ],
      bullets: [
        "Each service = independent deployment unit",
        "API Gateway – routes client requests",
        "Kafka/RabbitMQ – async messaging",
        "Kubernetes – orchestrate services",
        "Monolith → Microservices (as scale grows)"
      ],
      examples: [
        "Netflix: 700+ microservices (UI, recommendations, billing, streaming)",
        "Amazon: Converted monolith to microservices — enabled independent scaling",
        "API Gateway: /api/users → User Service; /api/orders → Order Service",
        "Saga pattern: Manage distributed transactions across microservices"
      ]
    }
  },
  {
    intent: "system_design",
    keywords: ["system design", "scalability", "load balancer", "caching", "cdn", "database scaling", "horizontal scaling", "vertical scaling"],
    responses: {
      short: "System design is the process of designing scalable, reliable, and efficient large-scale systems using load balancing, caching, databases, and CDNs.",
      detailed: "System design is the process of defining the architecture, components, modules, interfaces, and data flow of a large-scale system to satisfy specified requirements. Key concepts: Scalability: Vertical Scaling (scale up — bigger machine, more RAM/CPU — limited), Horizontal Scaling (scale out — more machines, distributed). Load Balancing: Distributes traffic across multiple servers (Round Robin, Least Connections, IP Hash). Ensures high availability and prevents single point of failure. Caching: Store frequently accessed data in fast storage (Redis, Memcached) to reduce database load. Cache strategies: Cache-aside, Write-through, Write-back. Eviction policies: LRU, LFU, FIFO. CDN (Content Delivery Network): Distribute static assets (images, JS, CSS) globally — serve from nearest edge server — reduces latency. Database Scaling: Read Replicas (replicate DB for read-heavy workloads), Sharding (partition data horizontally across multiple DB instances), Indexing. Message Queues: Decouple producers and consumers (Kafka, RabbitMQ) — handle traffic spikes asynchronously. CAP Theorem: Distributed system can guarantee at most 2 of 3: Consistency, Availability, Partition Tolerance. Common interview question: Design Twitter/Uber/WhatsApp/TinyURL.",
      points: [
        "1. Horizontal scaling: More servers (preferred); Vertical: Bigger server",
        "2. Load Balancer: Distribute traffic, prevent single point of failure",
        "3. Cache (Redis): Reduce DB load, O(1) access for hot data",
        "4. CDN: Serve static assets from nearest geographic location",
        "5. Database Sharding: Partition data across multiple DB nodes",
        "6. Message Queue (Kafka): Async processing, decouple services",
        "7. CAP Theorem: Choose 2 of Consistency/Availability/Partition Tolerance"
      ],
      bullets: [
        "Load balancer – traffic distribution",
        "Redis cache – fast data access",
        "CDN – global static asset delivery",
        "Sharding – horizontal DB scaling",
        "CAP theorem – distributed system trade-offs"
      ],
      examples: [
        "Twitter: 500M tweets/day → Redis cache hot timeline + Kafka for fan-out",
        "TinyURL: Hash long URL → short code → store in DB → Redis for popular URLs",
        "Uber: Location service with geospatial index + WebSocket for real-time updates",
        "Netflix: CDN serves video from 200+ edge locations worldwide"
      ]
    }
  },
  {
    intent: "regex",
    keywords: ["regex", "regular expression", "regexp", "pattern matching", "regex syntax", "grep"],
    responses: {
      short: "Regular expressions (regex) are patterns for matching, searching, and manipulating text strings based on character sequences.",
      detailed: "A Regular Expression (regex/regexp) is a sequence of characters that defines a search pattern used for text matching, searching, and manipulation. Regex is supported in virtually all programming languages and tools like grep, sed, JavaScript, Python, Java, SQL. Basic syntax: Literals: match exact characters. Metacharacters: . (any char except newline), * (0 or more), + (1 or more), ? (0 or 1), ^ (start of string), $ (end of string), | (OR), \\ (escape). Character classes: [abc] (match a, b, or c), [^abc] (not a, b, or c), [a-z] (range), \\d (digit=0-9), \\w (word char=a-z,A-Z,0-9,_), \\s (whitespace), \\D (non-digit), \\W (non-word). Quantifiers: {n} (exactly n), {n,m} (n to m times). Groups: () (capturing group), (?:) (non-capturing), \\1 (backreference). Lookahead: (?=) positive, (?!) negative. Common patterns: Email: [\\w.]+@[\\w]+\\.[a-z]{2,6}, Phone: \\d{3}-\\d{3}-\\d{4}, URL, date, IP address. Regex engines: PCRE (Perl Compatible) — most common. Greedy vs Lazy quantifiers (* vs *?).",
      points: [
        "1. . matches any char; ^ start; $ end of string",
        "2. * → 0+; + → 1+; ? → 0 or 1",
        "3. Character classes: [a-z], \\d (digit), \\w (word), \\s (space)",
        "4. Quantifiers: {n,m} matches n to m times",
        "5. Groups: () capturing; (?:) non-capturing",
        "6. Flags: i (case-insensitive), g (global), m (multiline)",
        "7. Greedy (*) vs Lazy (*?) matching"
      ],
      bullets: [
        "\\d – digit (0-9)",
        "\\w – word character",
        "\\s – whitespace",
        "[] – character class",
        "() – capturing group"
      ],
      examples: [
        "^\\d{3}-\\d{3}-\\d{4}$ matches US phone: 123-456-7890",
        "[\\w.-]+@[\\w-]+\\.[a-z]{2,6} matches email address",
        "grep -E '\\b[A-Z][a-z]+\\b' file.txt  finds capitalized words",
        "/^https?:\\/\\/.+/ matches URLs starting with http or https"
      ]
    }
  },
  {
    intent: "linux_commands",
    keywords: ["linux", "linux commands", "terminal commands", "bash", "shell", "command line", "unix commands", "linux basics"],
    responses: {
      short: "Linux is a Unix-like OS used heavily in servers, cloud, and development. Essential commands: ls, cd, cp, mv, grep, chmod, ps, top.",
      detailed: "Linux is a free, open-source Unix-like operating system kernel. It powers 95%+ of the world's servers, cloud infrastructure (AWS, GCP, Azure), Android, supercomputers, and IoT devices. The shell (bash, zsh, fish) is the command-line interface to Linux. Essential commands: File Navigation: ls (list files), cd (change directory), pwd (print working directory), find (search files). File Operations: cp (copy), mv (move/rename), rm (remove), mkdir (make directory), touch (create empty file), cat/less/more (view file). File Permissions: chmod (change permissions: chmod 755 file), chown (change owner). Text Processing: grep (search patterns in text), sed (stream editor), awk (text processing), sort, uniq, wc (word count), cut, pipe (|). Process Management: ps (list processes), top/htop (real-time monitor), kill (terminate process), bg/fg (background/foreground). Networking: ping, curl, wget, ssh, scp, netstat, ifconfig/ip. Package Management: apt (Debian/Ubuntu), yum/dnf (RHEL/Fedora), pacman (Arch). Text Editors: nano (simple), vim (powerful). Shell scripting enables automation with variables, loops, conditionals, and functions in .sh files.",
      points: [
        "1. ls, cd, pwd, find — navigation",
        "2. cp, mv, rm, mkdir, touch — file operations",
        "3. chmod 755, chown — permissions",
        "4. grep, sed, awk, cut, pipe — text processing",
        "5. ps, top, kill, bg, fg — process management",
        "6. ssh, curl, ping, netstat — networking",
        "7. apt/yum — package managers"
      ],
      bullets: [
        "ls -la – list all with permissions",
        "grep 'error' log.txt – search in file",
        "chmod 755 – rwxr-xr-x permissions",
        "ps aux – all running processes",
        "ssh user@host – remote login"
      ],
      examples: [
        "ls -la /home/user/  # list all files with permissions",
        "grep -r 'TODO' ./src/  # recursive search",
        "find . -name '*.py' -newer requirements.txt",
        "awk '{print $1, $3}' file.txt  # print columns 1 and 3"
      ]
    }
  },
  {
    intent: "encryption",
    keywords: ["encryption", "aes", "rsa", "public key", "private key", "symmetric encryption", "asymmetric encryption", "cryptography"],
    responses: {
      short: "Encryption encodes data so only authorized parties can read it. Symmetric (AES) uses one key; Asymmetric (RSA) uses a key pair.",
      detailed: "Encryption is the process of converting plaintext into ciphertext using an algorithm and a key, so only authorized parties with the correct key can decrypt and read it. Symmetric Encryption: The same secret key is used for both encryption and decryption. Fast and efficient for bulk data. Key must be securely shared (key distribution problem). Algorithms: AES (Advanced Encryption Standard) — most secure, used everywhere (AES-128, AES-256). DES (Data Encryption Standard) — outdated, broken in hours with bruteforce. 3DES. Asymmetric Encryption (Public Key Cryptography): Uses a mathematically linked key PAIR. Public Key (encrypt or verify signatures — can share freely), Private Key (decrypt or create signatures — must be kept secret). Algorithms: RSA (Rivest–Shamir–Adleman) — most common, 2048-4096 bit keys. ECC (Elliptic Curve Cryptography) — smaller keys, same security as RSA, used in mobile. Used for: HTTPS/TLS key exchange, SSH keys, Digital signatures, Email encryption (PGP). Hybrid Encryption: Use asymmetric to securely share a symmetric session key; then use symmetric for bulk data (HTTPS does this). Hashing vs Encryption: Hashing is one-way (no decryption key), used for passwords (bcrypt, SHA-256). Encryption is two-way.",
      points: [
        "1. Symmetric: One key for encrypt+decrypt (AES-256)",
        "2. Asymmetric: Public key encodes, Private key decodes (RSA)",
        "3. AES: Block cipher, fastest symmetric algorithm",
        "4. RSA: Based on difficulty of factoring large primes",
        "5. HTTPS: Asymmetric for key exchange + AES for data",
        "6. Digital Signatures: Sign with private key, verify with public",
        "7. Hashing vs Encryption: Hash is one-way"
      ],
      bullets: [
        "AES-256 – symmetric, ultra-secure",
        "RSA – asymmetric, key exchange",
        "HTTPS = TLS (RSA+AES hybrid)",
        "bcrypt/SHA-256 – password hashing",
        "Digital signature – non-repudiation"
      ],
      examples: [
        "HTTPS: Server sends public cert → browser encrypts session key → server decrypts with private key → AES session begins",
        "SSH: ssh-keygen creates public+private key pair; public key on server, private on client",
        "AES-256: WhatsApp, end-to-end encrypted messages",
        "RSA-2048: Current standard for public key exchange"
      ]
    }
  },
  {
    intent: "programming_paradigms",
    keywords: ["programming paradigm", "functional programming", "procedural programming", "declarative", "imperative", "paradigm"],
    responses: {
      short: "Programming paradigms are styles of programming: Procedural, OOP, Functional, and Declarative are the main ones.",
      detailed: "A programming paradigm is a fundamental style or approach to programming that provides a framework for thinking about and structuring code. Major paradigms: Procedural Programming: Code as a sequence of instructions/procedures (functions). C, Pascal, BASIC. Programs execute step-by-step. Focus on HOW to do things. Object-Oriented Programming (OOP): Code organized around objects that bundle data (attributes) and behavior (methods). Java, C++, Python, C#. Pillars: Encapsulation, Inheritance, Polymorphism, Abstraction. Functional Programming (FP): Functions as first-class citizens. Emphasizes immutability, pure functions (no side effects), higher-order functions, function composition. Haskell, Erlang, Clojure, Scala; partial support in Python, JavaScript, Java. Concepts: map, filter, reduce, closures, currying, monads. Declarative Programming: Describe WHAT to do, not HOW. SQL, HTML, CSS are declarative. Event-Driven Programming: Code flow determined by events (user clicks, messages, network requests). JavaScript, Node.js, GUI frameworks. Logic Programming: Express facts and rules, query for results. Prolog. Multi-paradigm languages (Python, JavaScript, Scala) support multiple styles.",
      points: [
        "1. Procedural: Step-by-step instructions (C, Pascal)",
        "2. OOP: Objects with data + methods (Java, Python, C++)",
        "3. Functional: Pure functions, immutability, no side effects",
        "4. Declarative: Describe WHAT (SQL, HTML)",
        "5. Event-Driven: React to events (JavaScript, Node.js)",
        "6. Functional concepts: map, filter, reduce, closures",
        "7. Python/JS are multi-paradigm"
      ],
      bullets: [
        "Procedural – step by step (C)",
        "OOP – objects and classes",
        "Functional – pure functions, immutable",
        "Declarative – what not how (SQL)",
        "Event-driven – browser JS, Node.js"
      ],
      examples: [
        "Procedural: for(i=0;i<n;i++) sum += arr[i];",
        "FP: sum = arr.reduce((acc,x)=>acc+x, 0)  // no loop, no mutation",
        "Declarative SQL: SELECT name FROM students WHERE gpa > 3.5;",
        "OOP: student.enroll(course)  // method on object"
      ]
    }
  },
  {
    intent: "information_theory",
    keywords: ["information theory", "entropy", "shannon", "data compression", "huffman coding", "lossless compression", "lossy compression"],
    responses: {
      short: "Information theory studies the quantification of information. Shannon entropy measures information content; Huffman coding enables lossless compression.",
      detailed: "Information Theory, founded by Claude Shannon in 1948, is the mathematical study of information, its storage, transmission, and compression. Shannon Entropy: Measures the average amount of information (surprise) in a message. H(X) = -Σ p(x)·log₂(p(x)) bits. High entropy = high unpredictability = more information. Low entropy = predictable, redundant. Data Compression reduces file sizes by encoding information more efficiently. Lossless Compression: Original data exactly recovered. Algorithms: Huffman Coding (assign shorter codes to frequent symbols — used in JPEG, PNG, ZIP), Arithmetic Coding, LZ77/LZ78 (Lempel-Ziv — basis for DEFLATE, gzip, PNG, ZIP), RLE (Run-Length Encoding). Lossy Compression: Permanently discard some data for greater compression (acceptable for media). JPEG (images — DCT transform + quantization), MP3/AAC (audio — discard inaudible frequencies), H.264/H.265 (video). Channel Capacity: Shannon-Hartley Theorem defines maximum data rate over a noisy channel: C = B·log₂(1+S/N). Error Correction Codes: Hamming code, Reed-Solomon (CDs, QR codes, RAID), LDPC, Turbo codes.",
      points: [
        "1. Shannon Entropy: H = -Σ p·log₂(p) (bits of information)",
        "2. Huffman Coding: Lossless, frequent symbols get shorter codes",
        "3. LZ77/DEFLATE: Lossless (ZIP, gzip, PNG use this)",
        "4. JPEG: Lossy image compression (DCT transform)",
        "5. MP3: Lossy audio (discard psychoacoustically inaudible)",
        "6. Shannon Capacity: C = B·log₂(1+SNR)",
        "7. Error Correction: Hamming, Reed-Solomon, Turbo codes"
      ],
      bullets: [
        "Entropy – information content measure",
        "Huffman – lossless, variable-length codes",
        "LZ77 – ZIP, GZIP algorithm basis",
        "JPEG – lossy image compression",
        "Reed-Solomon – error correction in QR codes"
      ],
      examples: [
        "Entropy: Fair coin = 1 bit; loaded coin (always heads) = 0 bits",
        "Huffman: 'a' appears 45% → code '0'; 'z' appears 1% → code '11110'",
        "ZIP file uses DEFLATE = LZ77 + Huffman coding",
        "QR code uses Reed-Solomon to correct up to 30% damaged area"
      ]
    }
  },
  {
    intent: "embedded_systems",
    keywords: ["embedded system", "microcontroller", "arduino", "raspberry pi", "iot", "firmware", "real time os", "rtos"],
    responses: {
      short: "Embedded systems are dedicated computer systems built into devices to perform specific tasks, often with real-time constraints.",
      detailed: "An embedded system is a microprocessor-based computer hardware and software system designed to perform a specific, dedicated function — often with real-time computing constraints. Unlike general-purpose computers, embedded systems are optimized for their specific application. Components: Microcontroller (CPU+RAM+ROM+peripherals on one chip — Arduino UNO: ATmega328P, 8-bit, 16MHz, 2KB RAM), Microprocessor (just CPU — needs external components), Sensors (input — temperature, pressure, accelerometer), Actuators (output — motor, LED, display), Memory (Flash for firmware, SRAM for runtime). Examples of embedded systems: Smartphones (ARM processors), Smart TVs, Medical devices (pacemakers, insulin pumps), Automotive (ABS, ECU, airbag control), Industrial PLCs, Home appliances, ATMs, Routers. Real-Time Operating System (RTOS): Guarantees task completion within strict time deadlines. Types: Hard RTOS (missed deadline = system failure — aircrafts, pacemakers), Soft RTOS (best effort — streaming). RTOS examples: FreeRTOS (open source), VxWorks, QNX. Programming: Typically in C or C++. Important: interrupts, memory-mapped I/O, watchdog timers, power management (sleep modes). IoT: Connects embedded systems to the Internet (MQTT protocol for lightweight messaging, ESP8266/ESP32 for Wi-Fi). Arduino: Popular platform for learning embedded development.",
      points: [
        "1. Dedicated function computer system (not general purpose)",
        "2. Microcontroller: CPU+RAM+ROM+Peripherals on one chip",
        "3. RTOS: Hard (must meet deadline) vs Soft real-time",
        "4. Programming in C/C++ — low-level control",
        "5. Interrupts: Handle time-critical events immediately",
        "6. Arduino: ATmega328P based learning platform",
        "7. IoT: Embedded + Internet (ESP32, MQTT protocol)"
      ],
      bullets: [
        "Microcontroller – all-in-one chip",
        "RTOS – real-time task scheduling",
        "Interrupts – event-driven processing",
        "FreeRTOS – popular open-source RTOS",
        "Arduino/Raspberry Pi – popular platforms"
      ],
      examples: [
        "Car ABS (Anti-lock Braking): Embedded system reads wheel speed sensors, controls brake actuators in real-time",
        "Arduino blinks LED: setup(){ pinMode(13,OUTPUT); } loop(){ digitalWrite(13,HIGH); delay(1000); }",
        "FreeRTOS: Create tasks with priorities; scheduler ensures deadlines met",
        "ESP32 + MQTT: Read temperature → publish to IoT broker every 30 seconds"
      ]
    }
  },
  {
    intent: "blockchain",
    keywords: ["blockchain", "bitcoin", "cryptocurrency", "distributed ledger", "smart contract", "ethereum", "decentralized"],
    responses: {
      short: "Blockchain is a distributed, immutable ledger where transactions are grouped in blocks, cryptographically chained together.",
      detailed: "Blockchain is a type of distributed ledger technology (DLT) where data is stored in a chain of blocks, each cryptographically linked to the previous one, making it tamper-resistant. Key properties: Decentralized (no single owner — maintained by a peer-to-peer network), Immutable (once recorded, transactions cannot be altered — any change breaks the hash chain), Transparent (all participants can view the ledger), Secure (cryptographic hashing, digital signatures). How it works: A transaction is broadcast to the network. Nodes validate the transaction. Valid transactions are grouped into a block. The block is hashed (SHA-256 for Bitcoin). The hash of the previous block is included (creating the chain). The block is added to the chain via consensus mechanism. Consensus Mechanisms: Proof of Work (PoW): Miners solve complex mathematical puzzles to add blocks; energy-intensive. Bitcoin uses PoW. Proof of Stake (PoS): Validators are chosen based on the amount of cryptocurrency staked; more energy efficient. Ethereum switched to PoS. Smart Contracts: Self-executing code on the blockchain that automatically performs actions when conditions are met (Ethereum/Solidity). Applications: Cryptocurrencies (Bitcoin, Ethereum), DeFi, NFTs, Supply chain tracking, Healthcare records, Voting systems.",
      points: [
        "1. Blocks: Contain transactions + hash + previous block's hash",
        "2. Decentralized: No central authority — P2P network",
        "3. Immutable: Altering a block breaks all subsequent hashes",
        "4. Proof of Work: Miners solve puzzle (Bitcoin) — energy intensive",
        "5. Proof of Stake: Validators chosen by stake (Ethereum) — efficient",
        "6. Smart Contracts: Self-executing code on blockchain (Solidity)",
        "7. Applications: Crypto, DeFi, NFTs, supply chain, voting"
      ],
      bullets: [
        "Hash chain – tamper-evident",
        "PoW – mining, energy-intensive",
        "PoS – energy-efficient validation",
        "Smart contracts – automated code on chain",
        "Ethereum – programmable blockchain"
      ],
      examples: [
        "Bitcoin block: transactions + nonce + previous hash + own SHA-256 hash",
        "Smart contract: 'If buyer pays X ETH, automatically transfer property deed'",
        "Ethereum DEX: Automated trading without a centralized exchange",
        "Supply chain: Walmart tracks food from farm to shelf on blockchain"
      ]
    }
  },
  {
    intent: "natural_language_processing",
    keywords: ["nlp", "natural language processing", "text processing", "tokenization", "sentiment analysis", "word embedding", "transformer"],
    responses: {
      short: "NLP enables computers to understand, interpret, and generate human language through techniques like tokenization, embeddings, and transformers.",
      detailed: "Natural Language Processing (NLP) is a field of AI focused on enabling computers to understand, interpret, and generate human language. NLP Tasks: Text Classification (spam detection, sentiment analysis), Named Entity Recognition (NER — identify names, places, dates), Machine Translation (Google Translate), Text Summarization, Question Answering, Speech Recognition, Text Generation. NLP Pipeline: Text → Tokenization (split into words/subwords) → Stop Word Removal → Stemming/Lemmatization (reduce to root form) → Part-of-Speech (POS) Tagging → Parsing → Feature Extraction. Word Representations: Bag of Words (BoW): Count word occurrences — simple but no semantics. TF-IDF: Weight words by importance across documents. Word2Vec/GloVe: Dense vector embeddings — similar words have similar vectors; captures semantics. Deep Learning for NLP: RNN (Recurrent Networks) — sequential but slow, vanishing gradient problem. LSTM/GRU — better for long sequences. Attention Mechanism: Allow model to focus on relevant parts. Transformers (BERT, GPT): Self-attention-based architecture — dramatically better performance. BERT (Google): Bidirectional encoder, pre-trained on massive text. GPT-4 (OpenAI): Generative pre-trained transformer — powers ChatGPT. Libraries: NLTK, spaCy, Hugging Face Transformers.",
      points: [
        "1. NLP: Make computers understand human language",
        "2. Tasks: Sentiment analysis, MT, NER, QA, summarization",
        "3. Pipeline: Tokenize → Stop words → Lemmatize → POS tag",
        "4. Word2Vec: Dense embeddings capturing word meaning",
        "5. Transformers: Self-attention mechanism — BERT, GPT",
        "6. BERT: Bidirectional — good for understanding",
        "7. GPT: Autoregressive — good for text generation"
      ],
      bullets: [
        "Tokenization – split text into tokens",
        "Word2Vec – semantic word vectors",
        "Transformer – state-of-the-art architecture",
        "BERT – understanding (classification, NER)",
        "GPT – generation (ChatGPT, Copilot)"
      ],
      examples: [
        "spaCy: nlp('Apple is looking for startups in London') → entities: Apple(ORG), London(GPE)",
        "Word2Vec: king - man + woman ≈ queen (vector arithmetic)",
        "BERT powers Google Search understanding since 2019",
        "GPT-4: 1 trillion parameter model behind ChatGPT"
      ]
    }
  },
  {
    intent: "computer_graphics",
    keywords: ["computer graphics", "rendering", "opengl", "3d graphics", "rasterization", "ray tracing", "gpu", "pixels"],
    responses: {
      short: "Computer graphics is the field of generating images and animations using computers through rasterization, shading, and rendering pipelines.",
      detailed: "Computer Graphics is the discipline of creating, manipulating, and rendering visual content using computers. It spans 2D (GUIs, images, charts), 3D (games, films, CAD, AR/VR), and real-time/offline rendering. 3D Graphics Pipeline: Vertices define geometry → Vertex Shader (transform 3D positions to 2D screen coordinates using matrices) → Rasterization (convert geometric primitives to pixels/fragments) → Fragment Shader (compute color using lighting, textures) → Output to framebuffer → Display. Rendering techniques: Rasterization: Convert geometry to pixels — fast, used in real-time (games). Ray Tracing: Simulate real light paths — photorealistic but slow; hardware RT (NVIDIA RTX) makes it practical. Path Tracing: Monte Carlo simulation of light — used in offline rendering (Pixar movies). Shading Models: Phong (diffuse + specular + ambient), Physically Based Rendering (PBR — Disney/Pixar standard). Textures: 2D images mapped onto 3D surfaces. GPU (Graphics Processing Unit): Massively parallel processor — thousands of small cores optimized for matrix operations and pixel shading. APIs: OpenGL, Vulkan, DirectX 12 (Windows), Metal (Apple). Libraries: Three.js (Web), p5.js, Unity (game engine), Unreal Engine.",
      points: [
        "1. Graphics Pipeline: Vertices → Vertex Shader → Rasterize → Fragment Shader → Frame",
        "2. Rasterization: Fast, real-time (games use this)",
        "3. Ray Tracing: Photorealistic, physics-based light simulation",
        "4. GPU: Thousands of parallel cores for graphics and ML",
        "5. Texturing: Map 2D images onto 3D surfaces",
        "6. APIs: OpenGL, Vulkan, DirectX 12, Metal",
        "7. PBR (Physical Based Rendering): Industry standard for realism"
      ],
      bullets: [
        "Rasterization – fast, games use this",
        "Ray tracing – photorealistic, expensive",
        "GPU – parallel processing powerhouse",
        "Shaders – programmable pipeline stages",
        "OpenGL/Vulkan – cross-platform APIs"
      ],
      examples: [
        "Game in Unity: C# scripts + 3D assets → GPU renders 60 FPS via OpenGL/Vulkan",
        "Pixar's Coco: Path-traced rendering — 24+ hours per frame on render farm",
        "NVIDIA RTX 4090: 16,384 CUDA cores + 128 RT cores for real-time ray tracing",
        "Three.js: Browser 3D: const cube = new THREE.Mesh( geometry, material );"
      ]
    }
  },
  {
    intent: "operating_system_types",
    keywords: ["types of os", "batch os", "real time os", "distributed os", "network os", "mobile os", "multitasking os"],
    responses: {
      short: "Types of OS include Batch, Time-Sharing, Real-Time, Distributed, Network, Single-user, Multi-user, and Mobile operating systems.",
      detailed: "Operating Systems come in several types based on their design goals and use cases. Batch OS: Jobs collected in batches and processed without user interaction. Early mainframes used this. No interactive user interface. Example: IBM OS/360. Time-Sharing OS (Multitasking): Allows multiple users to share CPU time — each gets a small time slice. Enables interactive computing. Examples: Unix, early Linux. Real-Time OS (RTOS): Must respond within strict deadlines. Hard RTOS (missed deadline = failure — aircraft, medical devices), Soft RTOS (degraded performance acceptable — streaming). Examples: VxWorks, FreeRTOS, QNX. Distributed OS: Manages multiple computers as one unified system. Resources and processes distributed across networked machines. Examples: Amoeba, Google's internal systems. Network OS: Provides file and printer sharing over a network. Server-based (Windows Server, Linux with NFS/Samba). Embedded OS: Runs on dedicated hardware (washing machines, cars, cameras). Examples: RTOS, TinyOS. Mobile OS: Optimized for touchscreen, battery life, and wireless. Android (Linux kernel + Java apps, open source), iOS (Unix-based, Apple exclusive). Cloud OS: Manages virtualized resources in cloud infrastructure. VMware vSphere, OpenStack.",
      points: [
        "1. Batch OS: Process jobs in batches, no user interaction",
        "2. Time-Sharing: Multiple users share CPU time slices",
        "3. Real-Time OS: Guarantee response within strict deadlines",
        "4. Distributed OS: Manages cluster of machines as one",
        "5. Network OS: Provides shared resources over network",
        "6. Mobile OS: Android (open), iOS (Apple)",
        "7. Embedded OS: Tiny, dedicated hardware systems"
      ],
      bullets: [
        "Batch – no interaction, job queue",
        "Time-sharing – interactive multi-user",
        "RTOS – deadline-driven",
        "Distributed – multiple machines as one",
        "Android/iOS – mobile operating systems"
      ],
      examples: [
        "Batch OS: Payroll processing (run overnight with no interaction)",
        "RTOS: Boeing 787 autopilot (hard real-time — must respond in <10ms)",
        "Android: 70% global smartphone market share",
        "Linux: Powers 90%+ of world's servers and top 500 supercomputers"
      ]
    }
  },
  {
    intent: "software_development_tools",
    keywords: ["ide", "vscode", "visual studio", "development tools", "debugger", "build tool", "maven", "gradle", "npm", "ci cd"],
    responses: {
      short: "Development tools include IDEs (VS Code, IntelliJ), build tools (Maven, Gradle, npm), debuggers, and CI/CD pipelines (Jenkins, GitHub Actions).",
      detailed: "Software development relies on a rich ecosystem of tools that increase productivity, code quality, and automation. IDEs (Integrated Development Environments): Provide code editing, syntax highlighting, autocomplete, debugging, and version control integration. VS Code (Microsoft, free, extensible, most popular), IntelliJ IDEA (JetBrains, best for Java/Kotlin), PyCharm (Python), Eclipse (Java, free), Xcode (iOS/macOS app). Code Editors: Vim, Neovim, Nano (terminal-based), Sublime Text. Build Tools: Maven (Java — pom.xml manages dependencies), Gradle (Java/Android — Groovy/Kotlin DSL), npm/yarn/pnpm (JavaScript — package.json), pip (Python), Cargo (Rust). Version Control: Git (essential + GitHub/GitLab/Bitbucket for hosting). Debuggers: Set breakpoints, inspect variables, step through code (built into IDEs). Profilers: Measure performance bottlenecks (JProfiler, py-spy, Chrome DevTools). CI/CD: Continuous Integration/Continuous Deployment pipelines automate building, testing, and deploying code. Tools: Jenkins (open source), GitHub Actions, GitLab CI/CD, CircleCI, Travis CI. Container tools: Docker, Kubernetes. Infrastructure as Code: Terraform, Ansible. Testing: JUnit, PyTest, Jest, Selenium (E2E).",
      points: [
        "1. IDEs: VS Code, IntelliJ, PyCharm, Eclipse, Xcode",
        "2. Build Tools: Maven (Java), npm (Node), Gradle (Android)",
        "3. Git + GitHub/GitLab: Version control + code hosting",
        "4. CI/CD: Jenkins, GitHub Actions automate build-test-deploy",
        "5. Debugger: Breakpoints, variable inspection, step execution",
        "6. Docker + Kubernetes: Containerization + orchestration",
        "7. Infrastructure as Code: Terraform provisions cloud resources"
      ],
      bullets: [
        "VS Code – most popular editor (free)",
        "Maven/Gradle – Java build tools",
        "npm – JavaScript package manager",
        "GitHub Actions – CI/CD automation",
        "Docker – containerize applications"
      ],
      examples: [
        "VS Code + Python extension: IntelliSense + pytest runner + debugger",
        "GitHub Actions: On push → run tests → build Docker image → deploy to AWS",
        "mvn clean install  # Build Java project with Maven",
        "terraform apply  # Provision AWS infrastructure from code"
      ]
    }
  }
];

export default studyData;
