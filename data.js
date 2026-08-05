// Comprehensive SQL Notes Database for a Premium Documentation Portal
const sqlModules = [
  {
    id: 1,
    title: "SQL Fundamentals",
    topics: [
      {
        id: "what-is-sql",
        title: "What is SQL?",
        definition: "SQL (Structured Query Language) is the domain-specific, standard programming language specifically designed for managing, querying, and manipulating structured data stored in Relational Database Management Systems (RDBMS).",
        whyUse: "It provides a declarative, standard, and highly efficient way to retrieve, filter, join, and update massive datasets containing millions of records in milliseconds.",
        syntax: "-- Basic SQL query structure\nSELECT column1, column2 \nFROM table_name \nWHERE condition;",
        example: "-- Select name and branch of all computer science students\nSELECT name, branch \nFROM students \nWHERE branch = 'CSE';",
        output: {
          headers: ["name", "branch"],
          rows: [
            ["Rahul Sharma", "CSE"],
            ["Aditi Verma", "CSE"],
            ["Vikram Rao", "CSE"]
          ]
        },
        interviewNotes: "⭐ SQL is a declarative language! This means you define WHAT data you want, not HOW the database should retrieve it. The RDBMS Query Optimizer analyses your query and devises the most efficient execution plan based on statistics and indexes.",
        commonMistakes: "Using 'SELECT *' in production code. This causes unnecessary disk I/O, consumes network bandwidth, and can break application parsing if columns are added/removed in the schema.",
        quickRevision: "• SQL = Structured Query Language (ANSI Standard).\n• Declarative language: specify WHAT, not HOW.\n• Core database engine parses, optimizes, and executes queries.",
        questions: [
          {
            q: "Is SQL case-sensitive?",
            a: "SQL keywords (SELECT, FROM) are case-insensitive, but string comparisons inside tables can be case-sensitive depending on the database collation. Best practice: write SQL keywords in UPPERCASE for readability."
          },
          {
            q: "What is the difference between SQL and MySQL?",
            a: "SQL is the standard language to query databases. MySQL is a relational database management system (RDBMS) that uses SQL as its interface."
          }
        ],
        realWorldExample: "Instagram uses SQL queries to fetch your profile metadata, lists of followers, and media statistics when you load your profile tab.",
        memoryTrick: "💡 SQL is like ordering food at a restaurant: you tell the waiter WHAT you want (SELECT pizza), not HOW to cook it in the kitchen!"
      },
      {
        id: "dbms-vs-rdbms",
        title: "DBMS vs RDBMS",
        definition: "A DBMS (Database Management System) manages data stored as flat files or XML trees with minimal relational enforcement. An RDBMS (Relational DBMS) is an advanced DBMS that stores data in structured tables (relations) linked by key constraints.",
        whyUse: "RDBMS prevents data redundancy through normalization and guarantees transaction integrity by strictly enforcing ACID properties.",
        syntax: "-- Defining relationships via Primary and Foreign keys in RDBMS\nCREATE TABLE Orders (\n    order_id INT PRIMARY KEY,\n    customer_id INT,\n    FOREIGN KEY (customer_id) REFERENCES Customers(customer_id)\n);",
        example: "-- Joining normalized tables to fetch related data\nSELECT C.customer_name, O.order_id\nFROM Customers C\nINNER JOIN Orders O ON C.customer_id = O.customer_id;",
        output: {
          headers: ["customer_name", "order_id"],
          rows: [
            ["Aman Gupta", "5001"],
            ["Riya Sen", "5002"]
          ]
        },
        interviewNotes: "⭐ Interviewers check if you know ACID (Atomicity, Consistency, Isolation, Durability) rules. RDBMS guarantees ACID compliance out-of-the-box; basic file-based DBMS does not.",
        commonMistakes: "Assuming RDBMS is always superior. For simple key-value pairings or hierarchical document lookups, NoSQL/DBMS models can be significantly faster due to the absence of complex JOIN overhead.",
        quickRevision: "• DBMS: File-based, flat data, single-user, no ACID guarantee.\n• RDBMS: Table-based, primary/foreign keys, multi-user, strict ACID compliance.",
        questions: [
          {
            q: "Why is horizontal scaling harder in RDBMS compared to NoSQL?",
            a: "RDBMS enforces strict consistency, transaction locks, and relational integrity. Coordinating these constraints across multiple distributed servers requires high synchronization overhead."
          },
          {
            q: "Provide examples of DBMS and RDBMS.",
            a: "DBMS: XML files, Registry systems, early file databases. RDBMS: PostgreSQL, MySQL, Oracle, Microsoft SQL Server."
          }
        ],
        realWorldExample: "A school keeping scattered Excel sheets for student marks is a basic DBMS. A unified, normalized database linking Student profiles, Fees, and Exams via a Roll Number key is an RDBMS.",
        memoryTrick: "💡 DBMS is like throwing clothes into a messy pile. RDBMS is like hanging them in a wardrobe with labeled sections!"
      },
      {
        id: "data-types",
        title: "SQL Data Types",
        definition: "Data types specify the category of data (integers, strings, dates, decimals) that can be stored in a column, defining the storage size and validation constraints.",
        whyUse: "They optimize physical disk storage, enforce data validation at the column level, and enable correct sort orders and comparisons.",
        syntax: "-- Schema defining distinct data types\nCREATE TABLE Products (\n    product_id INT,\n    title VARCHAR(100),\n    price DECIMAL(10,2),\n    released_on DATE,\n    in_stock BOOLEAN\n);",
        example: "INSERT INTO Products VALUES (101, 'Mechanical Keyboard', 89.99, '2026-08-01', true);",
        output: {
          headers: ["product_id", "title", "price", "released_on", "in_stock"],
          rows: [
            ["101", "Mechanical Keyboard", "89.99", "2026-08-01", "1"]
          ]
        },
        interviewNotes: "⭐ CHAR vs VARCHAR: CHAR(N) is fixed-length (pads spaces if value is smaller; faster for fixed fields like ISO codes). VARCHAR(N) is variable-length (stores actual chars + 1-2 bytes length prefix; saves space for dynamic text).",
        commonMistakes: "Using FLOAT or DOUBLE for financial records. Always use DECIMAL(p,s) or NUMERIC for money to prevent rounding inaccuracies in floating-point math.",
        quickRevision: "• INT: integers. • VARCHAR(N): variable text. • CHAR(N): fixed text.\n• DECIMAL(p,s): precise decimals. • DATE/TIMESTAMP: calendar records.",
        questions: [
          {
            q: "What does DECIMAL(10,2) represent?",
            a: "It holds a decimal number with a maximum of 10 total digits (precision), where exactly 2 digits are placed after the decimal point (scale). Example: 12345678.90."
          },
          {
            q: "What is BLOB and when should it be used?",
            a: "Binary Large Object (BLOB) stores large binary structures like images, audio, or PDFs. However, standard practice is storing file paths and keeping files on object storage (like S3) instead of inside the DB."
          }
        ],
        realWorldExample: "A profile form storing age as INT, user bio as VARCHAR(500), country code as CHAR(2), and account balance as DECIMAL(12,2).",
        memoryTrick: "💡 Data types are like shaped blocks in a children's toy: circular pegs (Dates) only fit in circular holes (Date columns)!"
      },
      {
        id: "null-values",
        title: "NULL in SQL",
        definition: "NULL represents a missing, unrecorded, unknown, or non-applicable data state. It is not equivalent to a zero, an empty string, or a space character.",
        whyUse: "It allows databases to model real-world scenarios where certain values are optional, unavailable, or yet to be recorded.",
        syntax: "-- Checking for NULL values\nSELECT * FROM table WHERE column IS NULL;\nSELECT * FROM table WHERE column IS NOT NULL;",
        example: "-- Select students who have not provided an email address\nSELECT name FROM students WHERE email IS NULL;",
        output: {
          headers: ["name"],
          rows: [
            ["Rahul Sharma"],
            ["Neha Kapoor"]
          ]
        },
        interviewNotes: "⭐ Three-Valued Logic (3VL): SQL filters can evaluate to TRUE, FALSE, or UNKNOWN (NULL). Any direct comparison with NULL (e.g., `value = NULL` or `NULL = NULL`) yields UNKNOWN, not TRUE. Therefore, you must use 'IS NULL' and 'IS NOT NULL'.",
        commonMistakes: "Writing `WHERE column = NULL`. This query will compile successfully but will return 0 rows. Always use `WHERE column IS NULL`.",
        quickRevision: "• NULL = unknown or missing data.\n• Comparisons with NULL always yield UNKNOWN.\n• Use `IS NULL`, `IS NOT NULL`, and `COALESCE()` to handle NULL states.",
        questions: [
          {
            q: "What is the purpose of the COALESCE() function?",
            a: "COALESCE(val1, val2, ...) evaluates its parameters in sequence and returns the first non-NULL value. Useful for substituting fallback defaults."
          },
          {
            q: "How do aggregate functions handle NULL values?",
            a: "Aggregate functions (SUM, AVG, MIN, MAX, COUNT) ignore NULL values, with the sole exception of COUNT(*), which counts entire rows including NULL records."
          }
        ],
        realWorldExample: "In a user profile table, the 'Middle Name' field is optional. Users who skip it have their records stored as NULL.",
        memoryTrick: "💡 NULL is like an empty, wrapped gift box. It does not contain a '0' or an empty note; it is literally just empty and unknown!"
      }
    ]
  },
  {
    id: 2,
    title: "Keys & Constraints",
    topics: [
      {
        id: "constraints",
        title: "Constraints",
        definition: "Constraints are rules enforced on data columns to restrict the types of data that can be inserted, updated, or deleted, safeguarding the database integrity.",
        whyUse: "They enforce business logic rules directly at the schema layer, preventing invalid or corrupt records from entering the database.",
        syntax: "-- Defining inline constraints\nCREATE TABLE Users (\n    id INT PRIMARY KEY,\n    age INT CHECK (age >= 18),\n    username VARCHAR(50) UNIQUE NOT NULL,\n    country VARCHAR(50) DEFAULT 'India'\n);",
        example: "INSERT INTO Users VALUES (1, 16, 'john_doe', 'USA'); -- Violates CHECK constraint",
        output: {
          headers: ["Error Code", "Error Message"],
          rows: [
            ["3819", "Check constraint 'Users_chk_1' is violated."]
          ]
        },
        interviewNotes: "⭐ Integrity constraints are grouped into: Domain constraints (data type, CHECK), Entity Integrity (PRIMARY KEY), and Referential Integrity (FOREIGN KEY). Check constraints can compare multiple columns within the same row.",
        commonMistakes: "Forgetting that a UNIQUE constraint allows multiple NULL values in most SQL databases (since NULL is not equal to NULL, multiple rows can have NULL in a unique column).",
        quickRevision: "• PRIMARY KEY: unique, non-null identifier.\n• UNIQUE: prevents duplicate values.\n• CHECK: validates custom boolean conditions.\n• DEFAULT: inserts fallback values.\n• NOT NULL: blocks NULL inserts.",
        questions: [
          {
            q: "Can a column have both a UNIQUE and a NOT NULL constraint?",
            a: "Yes. This configuration is functionally equivalent to a Primary Key constraint, although it does not serve as the physical clustering index of the table."
          },
          {
            q: "What happens if a DML operation violates a constraint?",
            a: "The RDBMS aborts the transaction, rolls back the query, and returns a constraint violation error to prevent corrupt data entry."
          }
        ],
        realWorldExample: "A banking database enforcing that the 'balance' column can never fall below zero using: `CHECK (balance >= 0)`.",
        memoryTrick: "💡 Constraints are like bouncers at a club: they inspect your age, identity, and credentials before letting you inside the database!"
      },
      {
        id: "primary-key",
        title: "Primary Key",
        definition: "A Primary Key is a column (or set of columns) that uniquely identifies each row in a database table. It must contain unique values and cannot contain NULL values.",
        whyUse: "It enforces Entity Integrity, speeds up query lookups via clustered indexes, and serves as the reference point for foreign keys.",
        syntax: "CREATE TABLE Employees (\n    emp_id INT PRIMARY KEY,\n    name VARCHAR(100)\n);",
        example: "INSERT INTO Employees VALUES (1, 'Rohan');\nINSERT INTO Employees VALUES (1, 'Karan'); -- Fails PK uniqueness check",
        output: {
          headers: ["Error Code", "Error Message"],
          rows: [
            ["1062", "Duplicate entry '1' for key 'employees.PRIMARY'"]
          ]
        },
        interviewNotes: "⭐ A table can have ONLY ONE Primary Key. In most databases (like MySQL InnoDB), the engine automatically builds a Clustered Index on the Primary Key column, meaning the physical data rows are ordered on disk by this key.",
        commonMistakes: "Using mutable fields (like phone numbers or email addresses) as Primary Keys. If these values change, updating them cascades lock delays. Always prefer static surrogate keys (like auto-increment integers or UUIDs).",
        quickRevision: "• Primary Key = UNIQUE + NOT NULL.\n• Max one per table.\n• Automatically generates a Clustered Index.",
        questions: [
          {
            q: "Can a Primary Key consist of multiple columns?",
            a: "Yes. This is called a Composite Primary Key. The individual column values can duplicate, but the combination of columns must be globally unique across all rows."
          },
          {
            q: "What is a Surrogate Key vs a Natural Key?",
            a: "A Natural Key is a unique attribute with business meaning (e.g. Aadhaar number). A Surrogate Key is a system-generated, arbitrary ID (e.g. auto-increment INT) that has no external meaning but provides stable identifiers."
          }
        ],
        realWorldExample: "Your college Roll Number or passport number is unique to you, cannot be blank, and identifies you uniquely out of everyone.",
        memoryTrick: "💡 A Primary Key is like your DNA—completely unique, impossible to be missing (NULL), and identifies you out of everyone!"
      },
      {
        id: "foreign-key",
        title: "Foreign Key",
        definition: "A Foreign Key is a column (or combination of columns) in one table that references the Primary Key of another table, establishing a referential link between them.",
        whyUse: "It enforces Referential Integrity, ensuring that relationships between tables remain consistent and preventing orphaned rows.",
        syntax: "CREATE TABLE Orders (\n    order_id INT PRIMARY KEY,\n    cust_id INT,\n    FOREIGN KEY (cust_id) REFERENCES Customers(cust_id)\n    ON DELETE CASCADE\n);",
        example: "INSERT INTO Orders VALUES (501, 999); -- Fails if Customer 999 does not exist in Customers table",
        output: {
          headers: ["Error Code", "Error Message"],
          rows: [
            ["1452", "Cannot add or update a child row: a foreign key constraint fails"]
          ]
        },
        interviewNotes: "⭐ Understand Referencing Actions:\n• ON DELETE CASCADE: deletes child records when parent is deleted.\n• ON DELETE SET NULL: sets child foreign key to NULL when parent is deleted.\n• ON DELETE RESTRICT / NO ACTION: blocks deletion of the parent if active child references exist.",
        commonMistakes: "Forgetting to index Foreign Key columns. Unlike Primary Keys, databases do not automatically create indexes on Foreign Keys, which can cause slow JOIN operations.",
        quickRevision: "• Foreign Key = reference pointer to another table's Primary Key.\n• Enforces referential consistency.\n• Prevents orphaned data records.",
        questions: [
          {
            q: "Can a Foreign Key column contain NULL values?",
            a: "Yes, unless it is declared with a NOT NULL constraint. A NULL foreign key simply indicates that the record does not currently have a relation (e.g., an employee not yet assigned to a department)."
          },
          {
            q: "What is the difference between RESTRICT and CASCADE?",
            a: "RESTRICT prevents the delete operation from happening on the parent table if children exist. CASCADE automatically propagates the delete from the parent row down to all referencing child rows."
          }
        ],
        realWorldExample: "A university database cannot assign a grade to 'Student ID 99' if there is no registered student with ID 99 in the students database.",
        memoryTrick: "💡 A Foreign Key is like a visitor wristband: it has your ticket number (Primary Key). If your ticket is cancelled, the wristband becomes invalid!"
      },
      {
        id: "key-classifications",
        title: "Candidate, Alternate, Composite & Super Keys",
        definition: "Keys classify database columns based on their identifying properties:\n• Super Key: Any set of columns that uniquely identifies a row.\n• Candidate Key: A minimal Super Key (no redundant columns).\n• Alternate Key: A Candidate Key not chosen as the Primary Key.\n• Composite Key: A key composed of two or more columns.",
        whyUse: "Analyzing key structures is crucial for database design, normalization, and optimizing indexing models.",
        syntax: "-- Declaring multiple candidate keys (via UNIQUE NOT NULL constraints)\nCREATE TABLE Employees (\n    emp_id INT PRIMARY KEY,\n    email VARCHAR(100) UNIQUE NOT NULL,\n    pan_card VARCHAR(10) UNIQUE NOT NULL\n);",
        example: "DESCRIBE Employees;",
        output: {
          headers: ["Field", "Type", "Null", "Key"],
          rows: [
            ["emp_id", "int", "NO", "PRI"],
            ["email", "varchar(100)", "NO", "UNI"],
            ["pan_card", "varchar(10)", "NO", "UNI"]
          ]
        },
        interviewNotes: "⭐ Key Relations: Super Keys ⊃ Candidate Keys ⊃ Primary Key. Every Candidate Key is a Super Key, but a Super Key containing unnecessary columns (e.g. `{emp_id, first_name}`) is not a Candidate Key.",
        commonMistakes: "Using composite keys when joining multiple tables in applications. Composite key joins require listing all column pairs in every JOIN ON clause, resulting in verbose SQL queries. In such cases, use an auto-incrementing integer PK.",
        quickRevision: "• Super Key: uniquely identifies rows (can be redundant).\n• Candidate Key: unique, non-null, minimal identifier.\n• Alternate Key: candidate key that didn't win Primary Key status.\n• Composite Key: key consisting of multiple columns.",
        questions: [
          {
            q: "Why is {Aadhaar, Name} a Super Key but not a Candidate Key?",
            a: "Because {Aadhaar} alone is sufficient to uniquely identify a citizen. Adding 'Name' introduces a redundant attribute, violating the minimality rule of Candidate Keys."
          },
          {
            q: "Can a foreign key reference an Alternate Key?",
            a: "Yes, a foreign key can reference any candidate key (UNIQUE NOT NULL column) in the parent table, not just the Primary Key."
          }
        ],
        realWorldExample: "In a corporate employee database, Employee ID is the Primary Key. The Social Security Number is an Alternate Key. Combining (Project_ID, Employee_ID) in a timesheet table represents a Composite Key.",
        memoryTrick: "💡 Candidate Keys are contestants in a competition. All are fully qualified, but only one is crowned Primary Key; the rest become Alternate Keys!"
      }
    ]
  },
  {
    id: 3,
    title: "Database Normalization",
    topics: [
      {
        id: "normalization-basics",
        title: "Anomalies & Normalization Basics",
        definition: "Normalization is the systematic process of organizing data in a database by splitting tables to eliminate data redundancy and prevent data modification anomalies (Insertion, Update, and Deletion anomalies).",
        whyUse: "Without normalization, tables store duplicate data, which wastes storage, slows down updates, and introduces risks of inconsistent database states.",
        syntax: "-- Unnormalized Table structure (leads to anomalies):\n-- Students(roll_no, name, course_id, course_name, instructor, instructor_office)\n-- Normalization splits this table to enforce integrity.",
        example: "-- Create separate, normalized lookup tables\nCREATE TABLE Instructors (\n    instructor_id INT PRIMARY KEY,\n    name VARCHAR(100),\n    office VARCHAR(50)\n);\nCREATE TABLE Courses (\n    course_id INT PRIMARY KEY,\n    course_name VARCHAR(100),\n    instructor_id INT,\n    FOREIGN KEY (instructor_id) REFERENCES Instructors(instructor_id)\n);",
        output: {
          headers: ["Normalized Relationship Schema"],
          rows: [
            ["Instructors table holds instructor details once. Courses links to it via instructor_id."]
          ]
        },
        hasDiagram: "normalization",
        interviewNotes: "⭐ Understand the three types of Anomalies:\n1. Insertion Anomaly: Cannot insert a course without enrolling a student if course and student are in one table.\n2. Update Anomaly: If an instructor changes their office, you must update hundreds of student rows.\n3. Deletion Anomaly: Deleting the only student enrolled in a course deletes all records of that course.",
        commonMistakes: "Over-normalizing tables. Normalizing database schemas into 4NF/5NF creates many tiny tables, requiring excessive JOIN operations that can drastically slow down read queries. Pragmatic database design usually stops at 3NF or BCNF.",
        quickRevision: "• Normalization = eliminates redundancy and anomalies.\n• Insertion Anomaly = unable to insert data due to dependency conflicts.\n• Update Anomaly = updating data in multiple rows, risking inconsistency.\n• Deletion Anomaly = accidental deletion of parent data when removing child data.",
        questions: [
          {
            q: "What is Functional Dependency?",
            a: "It is a relationship between attributes. An attribute B is functionally dependent on A (written A -> B) if the value of A uniquely determines the value of B (e.g. Roll_No -> Student_Name)."
          },
          {
            q: "When should we denormalize a database?",
            a: "Denormalization is done in Read-Heavy Data Warehousing (OLAP databases). By duplicating data and storing pre-joined tables, it eliminates costly JOIN executions, boosting analytical search performance."
          }
        ],
        realWorldExample: "An e-commerce table storing Customer Name, Order Item, and Seller Address in one row. If the seller moves, you have to update the address on every past order—a classic Update Anomaly.",
        memoryTrick: "💡 Normalization is like packing a suitcase: instead of packing entire outfits, you pack shirts and pants separately so you can mix and match them efficiently!"
      },
      {
        id: "normal-forms",
        title: "Normal Forms (1NF, 2NF, 3NF, BCNF)",
        definition: "Normal Forms are structural rules applied to database schemas to assess their level of normalization:\n• 1NF: Atomic values; no repeating groups.\n• 2NF: In 1NF + no partial dependencies (every non-key attribute must depend on the WHOLE primary key).\n• 3NF: In 2NF + no transitive dependencies (non-key attributes cannot depend on other non-key attributes).\n• BCNF (Boyce-Codd): For every non-trivial functional dependency A -> B, A must be a super key.",
        whyUse: "Structuring schemas to satisfy 3NF/BCNF standards guarantees clean data updates and prevents data corruption bugs.",
        syntax: "-- 2NF Violation: composite key (student_id, course_id) determines student_name (partial dependency)\n-- Resolve by splitting into: Students(id, name) and Enrollments(student_id, course_id)\n\n-- 3NF Violation: student_id determines exam_hall_id which determines examiner_name (transitive)\n-- Resolve by splitting exam_hall and examiner details into their own table.",
        example: "-- Fully normalized 3NF Schema\nCREATE TABLE Student_Grades (\n    student_id INT,\n    course_id INT,\n    grade CHAR(2),\n    PRIMARY KEY (student_id, course_id)\n);",
        output: {
          headers: ["Schema State"],
          rows: [
            ["3NF achieved: No partial dependencies, no transitive dependencies present."]
          ]
        },
        hasDiagram: "normalization",
        interviewNotes: "⭐ High-Frequency Interview Question: What is Transitive Dependency? It occurs when A -> B and B -> C, meaning C is indirectly dependent on A through B. 3NF eliminates this by placing B and C into a separate table.",
        commonMistakes: "Assuming 3NF is always identical to BCNF. BCNF is a stricter version of 3NF. It handles cases where a table has overlapping composite candidate keys.",
        quickRevision: "• 1NF: Atomic columns, no repeating values.\n• 2NF: 1NF + No partial dependencies (attribute depends on part of primary key).\n• 3NF: 2NF + No transitive dependencies (attribute depends on another non-key attribute).\n• BCNF: Stricter 3NF; all determinants must be super keys.",
        questions: [
          {
            q: "What is a Partial Dependency?",
            a: "It occurs when a non-prime attribute depends on only a part of a composite primary key. Example: In (StudentID, CourseID) -> CourseName, the CourseName depends only on CourseID, which is a part of the key. This violates 2NF."
          },
          {
            q: "Why is BCNF called 3.5NF?",
            a: "Because BCNF sits between 3NF and 4NF. It addresses anomalies that can happen in 3NF tables when multiple overlapping candidate keys exist, ensuring that even candidate key components are not determined by non-keys."
          }
        ],
        realWorldExample: "A company database where Department Name determines Manager Office. If Department is changed, Manager Office updates must happen. Moving Departments to a separate table resolves this transitive link, achieving 3NF.",
        memoryTrick: "💡 The key, the whole key, and nothing but the key: 'Every non-key attribute must depend on the key (1NF), the whole key (2NF), and nothing but the key (3NF), so help me Codd (BCNF)'!"
      }
    ]
  },
  {
    id: 4,
    title: "DDL & DML Commands",
    topics: [
      {
        id: "ddl-database-commands",
        title: "DDL: Database Commands (CREATE, DROP, USE)",
        definition: "Data Definition Language (DDL) commands are used to define, alter, and manage the structural schema of databases and tables.",
        whyUse: "These commands form the foundation of database administration, initializing catalog storage allocations on the server.",
        syntax: "CREATE DATABASE database_name;\nUSE database_name;\nDROP DATABASE database_name;",
        example: "CREATE DATABASE campus_placements;\nUSE campus_placements;\n-- Verify database catalog namespace creation",
        output: {
          headers: ["Query Status"],
          rows: [
            ["Query OK, 1 row affected (0.01 sec)"]
          ]
        },
        interviewNotes: "⭐ DDL commands are auto-committed! Unlike DML commands, you cannot roll back DDL operations (like CREATE DATABASE or DROP DATABASE) because they instantly modify the server catalog catalog.",
        commonMistakes: "Executing DROP DATABASE on a production server. Always use `IF EXISTS` and `IF NOT EXISTS` filters to prevent server script crashes.",
        quickRevision: "• CREATE DATABASE: Allocates new schema directories.\n• USE: Sets session pointer to target schema.\n• DROP DATABASE: Destroys database catalog and all internal tables permanently.",
        questions: [
          {
            q: "How to check active databases on the SQL server?",
            a: "Use the command `SHOW DATABASES;` which queries the system database schemas (e.g. INFORMATION_SCHEMA)."
          },
          {
            q: "What is the difference between DDL and DML?",
            a: "DDL (Data Definition Language) creates and modifies table structures and schemas (CREATE, ALTER, DROP). DML (Data Manipulation Language) queries and modifies actual data records (INSERT, UPDATE, DELETE)."
          }
        ],
        realWorldExample: "Creating a new project folder on your drive (CREATE DATABASE), double-clicking to enter it (USE), and deleting it (DROP).",
        memoryTrick: "💡 CREATE DATABASE is like buying a new physical ring binder before writing any notes!"
      },
      {
        id: "ddl-table-commands",
        title: "DDL: Table Commands (CREATE, ALTER, DROP, TRUNCATE)",
        definition: "DDL table commands manage the lifecycle of database structures:\n• CREATE: Generates table grid blueprints.\n• ALTER: Adds, deletes, or changes columns.\n• DROP: Deletes data and schema permanently.\n• TRUNCATE: Quickly deletes all rows but keeps structure.",
        whyUse: "Enables structural modifications to accommodate changing business demands without erasing existing records.",
        syntax: "-- Create, Alter, and Truncate commands\nCREATE TABLE Students (id INT PRIMARY KEY, name VARCHAR(50));\nALTER TABLE Students ADD gpa DECIMAL(3,2);\nTRUNCATE TABLE Students;\nDROP TABLE Students;",
        example: "ALTER TABLE Students ADD email VARCHAR(100);\nDESCRIBE Students;",
        output: {
          headers: ["Field", "Type", "Null", "Key", "Default"],
          rows: [
            ["id", "int", "NO", "PRI", "NULL"],
            ["name", "varchar(50)", "YES", "", "NULL"],
            ["gpa", "decimal(3,2)", "YES", "", "NULL"],
            ["email", "varchar(100)", "YES", "", "NULL"]
          ]
        },
        interviewNotes: "⭐ TRUNCATE vs DELETE:\n1. TRUNCATE is DDL (deallocates table pages directly; auto-commits and cannot be rolled back in MySQL). DELETE is DML (scans and removes row-by-row; can be rolled back).\n2. TRUNCATE resets auto-increment values; DELETE does not.\n3. TRUNCATE does not trigger database triggers; DELETE executes triggers for every deleted row.",
        commonMistakes: "Attempting to modify a column to a shorter data type when it already contains long data values, causing a data truncation crash.",
        quickRevision: "• ALTER: modifies columns/types.\n• DROP: destroys schema AND data.\n• TRUNCATE: deletes data, resets auto-increment, retains schema. Extremely fast.",
        questions: [
          {
            q: "Can you TRUNCATE a table referenced by a Foreign Key?",
            a: "No. Databases block TRUNCATE on tables referenced by foreign keys to prevent referential errors. You must drop the foreign key or parent table first."
          },
          {
            q: "Does DROP TABLE free up hard drive storage immediately?",
            a: "Yes, the data pages are immediately marked as deallocated and the operating system reclaims space (unlike DELETE, which marks rows as deleted but keeps database page layout intact)."
          }
        ],
        realWorldExample: "Drawing grids on paper (CREATE), adding another column (ALTER), erasing all pencil text but leaving grids (TRUNCATE), and tearing/burning the sheet (DROP).",
        memoryTrick: "💡 ALTER is plastic surgery for table blueprints—reshape columns without resetting the data!"
      },
      {
        id: "dml-commands",
        title: "DML: Data Modification (INSERT, UPDATE, DELETE)",
        definition: "Data Manipulation Language (DML) commands write, alter, and delete actual records inside database tables.",
        whyUse: "These commands handle the core database transactional CRUD (Create, Read, Update, Delete) flows.",
        syntax: "-- Inserting, Updating, and Deleting records\nINSERT INTO table (cols) VALUES (vals);\nUPDATE table SET col = val WHERE condition;\nDELETE FROM table WHERE condition;",
        example: "INSERT INTO Students (id, name, gpa) VALUES (101, 'Aman Gupta', 8.9);\nUPDATE Students SET gpa = 9.2 WHERE id = 101;\nDELETE FROM Students WHERE id = 101;",
        output: {
          headers: ["Query Status"],
          rows: [
            ["Query OK, 1 row affected (0.01 sec)"]
          ]
        },
        interviewNotes: "⚠️ Interview Alert! Forgetting the WHERE clause in an UPDATE or DELETE statement will modify or wipe out EVERY SINGLE ROW in the table! This is a common database accident.",
        commonMistakes: "Executing UPDATE/DELETE statements without verifying targets. Best practice: execute a SELECT query using the same WHERE clause first to check which rows will be altered.",
        quickRevision: "• INSERT: Adds new records.\n• UPDATE: Alters row data.\n• DELETE: Removes rows (can be filtered with WHERE and rolled back).",
        questions: [
          {
            q: "What is Safe Updates mode?",
            a: "It is an RDBMS setting (`SQL_SAFE_UPDATES = 1`) that blocks UPDATE/DELETE commands if they do not contain a key column filter in their WHERE clause, preventing accidental database wipes."
          },
          {
            q: "How does DELETE affect the next auto-increment ID?",
            a: "DELETE does not reset the counter. The next inserted row continues from the next ID in sequence, leaving an empty ID gap where the deleted row was."
          }
        ],
        realWorldExample: "A user modifying their profile photo (UPDATE), registering for a newsletter (INSERT), or closing their account (DELETE).",
        memoryTrick: "💡 UPDATE is like editing your social media profile page: always specify WHOSE page (WHERE) you are editing, or you will edit everyone's!"
      }
    ]
  },
  {
    id: 5,
    title: "Querying Data & Operators",
    topics: [
      {
        id: "dql-select-basics",
        title: "DQL: SELECT, DISTINCT, and ALIAS",
        definition: "Data Query Language (DQL) consists of commands used to query and view data. SELECT retrieves columns. DISTINCT filters duplicates. ALIAS (AS) assigns temporary names.",
        whyUse: "The SELECT query is the most common SQL statement, forming the backbone of all read actions in web applications.",
        syntax: "SELECT DISTINCT column_name AS alias_name \nFROM table_name \nAS table_alias;",
        example: "-- Retrieve unique branch listings from the student directory\nSELECT DISTINCT branch AS student_branch FROM Students;",
        output: {
          headers: ["student_branch"],
          rows: [
            ["CSE"],
            ["ECE"],
            ["MECH"]
          ]
        },
        interviewNotes: "⭐ Logical Execution order: Even though SELECT is written first, it executes fifth (after FROM/JOIN and WHERE). As a result, you cannot use column aliases created in SELECT inside the WHERE clause!",
        commonMistakes: "Using `SELECT DISTINCT *` to find unique values. This checks for uniqueness across all combined columns, resulting in minimal filtering.",
        quickRevision: "• SELECT: retrieves data columns.\n• DISTINCT: removes duplicate output rows.\n• ALIAS (AS): renames columns/tables temporarily.",
        questions: [
          {
            q: "Why does `SELECT DISTINCT` group duplicate NULL values?",
            a: "DISTINCT treats all NULLs as duplicate values. If a column contains multiple NULL records, DISTINCT returns a single NULL row."
          },
          {
            q: "Can you write SELECT without a FROM clause?",
            a: "Yes. In most databases, you can select expressions (e.g. `SELECT 5+5;` or `SELECT NOW();`). In Oracle, you must select from a dummy table named `DUAL`."
          }
        ],
        realWorldExample: "Searching contacts on your phone (SELECT names), searching unique area codes in your directory (DISTINCT), or renaming a column heading 'gpa' to 'Grade Point Average' for reports.",
        memoryTrick: "💡 SELECT is like pointing a flashlight at specific items on a shelf and bringing them to your view!"
      },
      {
        id: "dql-where-ordering",
        title: "Filtering & Sorting (WHERE, ORDER BY, LIMIT)",
        definition: "WHERE filters rows before processing. ORDER BY sorts output. LIMIT restricts row counts. OFFSET skips lines.",
        whyUse: "These clauses are essential for web pagination and sorting lists, protecting database memory by avoiding heavy data dumps.",
        syntax: "SELECT columns FROM table \nWHERE conditions \nORDER BY col1 [ASC|DESC] \nLIMIT count OFFSET offset_val;",
        example: "-- Select top 2 students with highest GPA, skipping the top performer\nSELECT name, gpa FROM Students \nWHERE gpa IS NOT NULL \nORDER BY gpa DESC \nLIMIT 2 OFFSET 1;",
        output: {
          headers: ["name", "gpa"],
          rows: [
            ["Rahul Sharma", "8.90"],
            ["Aman Gupta", "7.80"]
          ]
        },
        interviewNotes: "⭐ Top-N queries: To find the Nth highest value (e.g., 2nd highest salary), sort descending, set `LIMIT 1` and `OFFSET N-1`. Query: `ORDER BY salary DESC LIMIT 1 OFFSET 1;`.",
        commonMistakes: "Using LIMIT without ORDER BY. Without explicit sorting, the database returns arbitrary rows, making the output non-deterministic.",
        quickRevision: "• WHERE: filters rows before grouping.\n• ORDER BY: sorts data (ASC/DESC).\n• LIMIT: restricts count.\n• OFFSET: skips count (crucial for page navigation).",
        questions: [
          {
            q: "Why can't you use aggregate functions (like AVG) in the WHERE clause?",
            a: "Because WHERE filters individual rows before grouping and aggregate calculations occur. To filter aggregates, you must use HAVING."
          },
          {
            q: "Where are NULL values placed in sorted results by default?",
            a: "In MySQL, NULLs are treated as the lowest values (placed first in ASC, last in DESC). You can customize this in PostgreSQL/Oracle using: `ORDER BY column DESC NULLS LAST`."
          }
        ],
        realWorldExample: "Google search displaying 10 results at a time (LIMIT 10). Clicking 'Page 3' triggers an offset filter (OFFSET 20).",
        memoryTrick: "💡 WHERE is the bouncer at the door, ORDER BY is lining guests up by height, and LIMIT stops the line when the room is full!"
      },
      {
        id: "sql-operators",
        title: "SQL Operators (Logical, BETWEEN, IN, LIKE)",
        definition: "Operators combine query expressions:\n• Arithmetic: +, -, *, /, %\n• Comparison: =, !=, <>, >, <, >=, <=\n• Logical: AND, OR, NOT\n• Range: BETWEEN\n• Set Match: IN\n• Pattern Match: LIKE (using wildcards % and _)",
        whyUse: "Enables granular filtering of text, dates, and numbers.",
        syntax: "SELECT * FROM table \nWHERE col BETWEEN low AND high \n  AND col2 IN (val1, val2) \n  AND col3 LIKE 'pattern%';",
        example: "-- Select students in CSE/ECE whose names start with 'A' and GPA is between 8 and 10\nSELECT name, branch, gpa FROM Students \nWHERE branch IN ('CSE', 'ECE') \n  AND name LIKE 'A%' \n  AND gpa BETWEEN 8.0 AND 10.0;",
        output: {
          headers: ["name", "branch", "gpa"],
          rows: [
            ["Aditi Verma", "CSE", "9.20"]
          ]
        },
        interviewNotes: "⭐ Performance Danger: Leading wildcard patterns like `LIKE '%pattern'` bypass standard B-Tree indexes, triggering slow full-table scans. Keep wildcards at the end (e.g. `LIKE 'pattern%'`) when possible.",
        commonMistakes: "Assuming `BETWEEN A AND B` is exclusive. It is inclusive of both endpoints. Another common mistake is writing `col = 'CSE' OR 'ECE'`; you must write `col = 'CSE' OR col = 'ECE'` (or use `col IN ('CSE', 'ECE')`).",
        quickRevision: "• AND/OR/NOT: combines boolean states.\n• BETWEEN: inclusive range check.\n• IN: matches any value in a set list.\n• LIKE: % represents multi characters; _ represents single character.",
        questions: [
          {
            q: "What is the danger of using NOT IN with a list containing a NULL?",
            a: "If any item in the `NOT IN` set is NULL, the entire filter evaluates to UNKNOWN, returning zero results. Use `NOT EXISTS` instead."
          },
          {
            q: "What is the difference between `!=` and `<>`?",
            a: "They are functionally identical. `<>` is the ANSI-compliant standard, while `!=` is non-standard but supported by modern database engines."
          }
        ],
        realWorldExample: "A search bar on a blog finding posts containing '%SQL%' in the title, filtering prices between $20 and $50.",
        memoryTrick: "💡 '%' is like a wildcard joker in card games (matches anything), while '_' is like a single blank tile in Scrabble!"
      }
    ]
  },
  {
    id: 6,
    title: "Aggregations & Grouping",
    topics: [
      {
        id: "aggregate-functions",
        title: "Aggregate Functions (COUNT, SUM, AVG, MIN, MAX)",
        definition: "Aggregate functions compute mathematical calculations on a column set, returning a single consolidated value.",
        whyUse: "Crucial for generating metrics and summaries like monthly revenue, user counts, or average grades.",
        syntax: "SELECT COUNT(*), SUM(col), AVG(col), MIN(col), MAX(col) FROM table;",
        example: "-- Select count, average, and max GPA from the Student table\nSELECT COUNT(*) AS total, AVG(gpa) AS average_gpa, MAX(gpa) AS top_gpa FROM Students;",
        output: {
          headers: ["total", "average_gpa", "top_gpa"],
          rows: [
            ["3", "8.6333", "9.20"]
          ]
        },
        interviewNotes: "⭐ COUNT(*) vs COUNT(column): COUNT(*) counts every record including rows containing NULLs. COUNT(column) evaluates only non-NULL rows, which is slower because the engine must inspect each row value.",
        commonMistakes: "Executing AVG on columns containing NULLs without understanding that NULL rows are dropped from the denominator. If a column has values `[10, NULL, 20]`, AVG is `(10+20)/2 = 15`. If NULL should represent 0, write `AVG(COALESCE(column, 0))` which gives `(10+0+20)/3 = 10`.",
        quickRevision: "• COUNT: counts matching records.\n• SUM: calculates totals.\n• AVG: computes mean of non-NULL values.\n• MIN/MAX: finds boundaries.",
        questions: [
          {
            q: "What does SUM(DISTINCT column) perform?",
            a: "It isolates unique column values first, then sums them, skipping duplicate entries."
          },
          {
            q: "What does MAX return when run on text or date columns?",
            a: "On VARCHAR, it returns the alphabetically last string. On DATE, it returns the most recent date."
          }
        ],
        realWorldExample: "A checkout system summing item prices (SUM) and finding the cheapest items in the catalog (MIN).",
        memoryTrick: "💡 Aggregates act like a food blender: you pour in a whole bag of ingredients (rows) and blend them into a single cup (aggregated output)!"
      },
      {
        id: "group-by-having",
        title: "GROUP BY & HAVING",
        definition: "GROUP BY partitions data rows into summary buckets based on matching column values. HAVING filters these grouped buckets using aggregate conditions.",
        whyUse: "Enables multi-category metrics, like finding department average salaries or filtering active storefronts with high sales.",
        syntax: "SELECT column, AGG_FUNC(col) \nFROM table \nWHERE row_conditions \nGROUP BY column \nHAVING group_conditions;",
        example: "-- Calculate average GPA per branch, filtering for branches with average GPA > 8.0\nSELECT branch, AVG(gpa) AS branch_avg \nFROM Students \nGROUP BY branch \nHAVING AVG(gpa) > 8.0;",
        output: {
          headers: ["branch", "branch_avg"],
          rows: [
            ["CSE", "9.20"],
            ["ECE", "8.90"]
          ]
        },
        hasDiagram: "execution-order",
        interviewNotes: "⭐ WHERE vs HAVING:\n• WHERE filters raw rows *before* grouping (cannot contain aggregate functions).\n• HAVING filters aggregated buckets *after* grouping (frequently uses aggregate functions).\n• Optimizing tip: Use WHERE to filter irrelevant rows early, minimizing the work GROUP BY has to do.",
        commonMistakes: "Including non-aggregated columns in SELECT that are not listed in the GROUP BY clause. In standard SQL, this is a syntax error because the database cannot decide which row value to show for the column.",
        quickRevision: "• GROUP BY: consolidates rows into buckets.\n• HAVING: filters grouped buckets after aggregation.\n• Run order: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT.",
        questions: [
          {
            q: "Can you use HAVING without a GROUP BY clause?",
            a: "Yes. The entire table is then treated as a single group. However, using HAVING without GROUP BY is rarely useful; WHERE is preferred for non-aggregated rows."
          },
          {
            q: "Why is `WHERE AVG(salary) > 50000` syntactically incorrect?",
            a: "WHERE filters rows before groupings are made. The average salary is not calculated yet. The correct syntax is: `GROUP BY department HAVING AVG(salary) > 50000`."
          }
        ],
        realWorldExample: "Calculating total sales grouped by store location (GROUP BY location), keeping only locations that crossed $100,000 in sales (HAVING SUM(sales) > 100000).",
        memoryTrick: "💡 GROUP BY is like sorting M&Ms into bowls by color. HAVING is throwing away bowls containing less than 10 candies!"
      }
    ]
  },
  {
    id: 7,
    title: "SQL Joins",
    topics: [
      {
        id: "inner-join",
        title: "INNER JOIN",
        definition: "An INNER JOIN merges rows from two tables where there is a matching value in the specified join key column.",
        whyUse: "It is the default join, used to combine related data across normalized tables.",
        syntax: "SELECT A.cols, B.cols \nFROM TableA A \nINNER JOIN TableB B ON A.join_key = B.join_key;",
        example: "-- Fetch student names and their enrolled course IDs\nSELECT S.name, E.course_id \nFROM Students S \nINNER JOIN Enrollments E ON S.roll_no = E.student_id;",
        output: {
          headers: ["name", "course_id"],
          rows: [
            ["Rahul Sharma", "5001"],
            ["Aditi Verma", "5002"]
          ]
        },
        hasDiagram: "joins-diagram",
        interviewNotes: "⭐ Performance: INNER JOIN is highly efficient, especially if join keys are indexed. If no match is found between tables, the row is excluded from the output.",
        commonMistakes: "Forgetting the join condition (`ON` clause), which results in a CROSS JOIN (Cartesian product), matching every row of Table A with every row of Table B.",
        quickRevision: "• INNER JOIN: Returns matching records only.\n• Default join type.\n• Non-matching rows are excluded from output.",
        questions: [
          {
            q: "What occurs if there are duplicate join keys in both tables?",
            a: "The engine matches all combinations of duplicate keys, resulting in a Cartesian expansion (row multiplication) for those keys."
          },
          {
            q: "Is the INNER keyword mandatory?",
            a: "No, writing `JOIN` defaults to `INNER JOIN` in all standard SQL dialects."
          }
        ],
        realWorldExample: "Matching active employees with their assigned department codes to output a staff list.",
        memoryTrick: "💡 INNER JOIN is like matching puzzle pieces: only pieces that fit together (matching keys) stay on the table!"
      },
      {
        id: "outer-joins",
        title: "OUTER JOINs (LEFT, RIGHT, FULL)",
        definition: "Outer Joins return all records from one table and matching records from the other. Unmatched columns are populated with NULLs:\n• LEFT JOIN: Keeps all rows from left table.\n• RIGHT JOIN: Keeps all rows from right table.\n• FULL JOIN: Keeps all rows from both tables.",
        whyUse: "Crucial for identifying missing links, like checking for users who haven't ordered yet.",
        syntax: "SELECT cols FROM A LEFT JOIN B ON A.key = B.key;\nSELECT cols FROM A RIGHT JOIN B ON A.key = B.key;\nSELECT cols FROM A FULL OUTER JOIN B ON A.key = B.key;",
        example: "-- Select all students and their course assignments, including students with no courses (returns NULL)\nSELECT S.name, E.course_id \nFROM Students S \nLEFT JOIN Enrollments E ON S.roll_no = E.student_id;",
        output: {
          headers: ["name", "course_id"],
          rows: [
            ["Rahul Sharma", "5001"],
            ["Aditi Verma", "5002"],
            ["Vikram Rao", "NULL"]
          ]
        },
        hasDiagram: "joins-diagram",
        interviewNotes: "⭐ How to find unmatched records (e.g. users with 0 orders): Perform a LEFT JOIN from Master (Users) to Child (Orders) table, then filter where the child key `IS NULL`. Query: `LEFT JOIN Orders O ON U.id = O.user_id WHERE O.user_id IS NULL`.",
        commonMistakes: "Applying filters on the right table inside the WHERE clause of a LEFT JOIN. This converts the LEFT JOIN into an INNER JOIN. Always place right table conditions inside the `ON` clause.",
        quickRevision: "• LEFT JOIN: All left table records + matched right table records.\n• RIGHT JOIN: All right table records + matched left table records.\n• FULL JOIN: All records from both tables; fills gaps with NULLs.",
        questions: [
          {
            q: "Are LEFT JOIN and RIGHT JOIN interchangeable?",
            a: "Yes. `TableA LEFT JOIN TableB` is functionally identical to `TableB RIGHT JOIN TableA`."
          },
          {
            q: "How does a FULL OUTER JOIN behave?",
            a: "It combines LEFT JOIN and RIGHT JOIN behavior, returning all rows from both tables, filling mismatching fields with NULLs."
          }
        ],
        realWorldExample: "Listing all products in your inventory and their recent sales. Products with zero sales will show NULL in the sales column.",
        memoryTrick: "💡 LEFT JOIN is a protective parent: it guarantees every member of the left family gets a seat, even if their right-table date doesn't show up (NULL)!"
      },
      {
        id: "cross-self-joins",
        title: "CROSS JOIN & SELF JOIN",
        definition: "• CROSS JOIN: Computes the Cartesian product of two tables, matching every row of Table A with every row of Table B.\n• SELF JOIN: A regular join where a table is joined with itself, requiring unique aliases.",
        whyUse: "• CROSS JOIN: Generates combinations (e.g. shirt sizes and colors).\n• SELF JOIN: Resolves hierarchical patterns, like employee-manager relations stored in one table.",
        syntax: "-- Cross Join & Self Join syntax\nSELECT * FROM TableA CROSS JOIN TableB;\nSELECT A.name, B.name FROM Table A INNER JOIN Table B ON A.manager_id = B.emp_id;",
        example: "-- Self-joining Employee table to match staff to their managers\nSELECT E.name AS Staff, M.name AS Manager \nFROM Employees E \nLEFT JOIN Employees M ON E.manager_id = M.emp_id;",
        output: {
          headers: ["Staff", "Manager"],
          rows: [
            ["Amit Kumar", "Sanjay Rao"],
            ["Sanjay Rao", "NULL"],
            ["Neha Sharma", "Sanjay Rao"]
          ]
        },
        hasDiagram: "joins-diagram",
        interviewNotes: "⭐ Self Join Alias requirement: You MUST assign different table aliases in a Self Join (e.g., `FROM Employees E JOIN Employees M`) so the parser can distinguish between the left and right logical instances of the same table.",
        commonMistakes: "Accidentally triggering a CROSS JOIN by running an implicit comma join without a WHERE condition. If Table A has 1,000 rows and Table B has 1,000 rows, a Cartesian product yields 1,000,000 rows, which can crash server memory.",
        quickRevision: "• CROSS JOIN: Cartesian product (Rows A x Rows B).\n• SELF JOIN: Joins table to itself using aliases.\n• Self Join is ideal for managing parent-child or managerial hierarchies.",
        questions: [
          {
            q: "How many rows does a CROSS JOIN yield?",
            a: "It returns `Count(TableA) * Count(TableB)` rows."
          },
          {
            q: "Why do we use LEFT JOIN in employee-manager hierarchies?",
            a: "Because the top CEO has no manager (manager_id is NULL). An INNER JOIN would exclude the CEO; a LEFT JOIN keeps the CEO with a NULL manager."
          }
        ],
        realWorldExample: "A clothing store generating a grid of all size (S, M, L) and color (Red, Blue) combinations (CROSS JOIN), or mapping an organizational chart of managers and direct reports (SELF JOIN).",
        memoryTrick: "💡 SELF JOIN is like holding a photocopy of a family photo: you compare the original photo side-by-side with its copy to match siblings!"
      }
    ]
  },
  {
    id: 8,
    title: "Subqueries & CTEs",
    topics: [
      {
        id: "subqueries",
        title: "Subqueries (Nested & Correlated)",
        definition: "A Subquery is a query nested inside another SQL statement. A Correlated Subquery is a subquery that references columns from the outer query, executing once for every row processed by the outer query.",
        whyUse: "Enables dynamic filtering where lookup conditions depend on values computed at runtime.",
        syntax: "-- Correlated subquery in WHERE clause\nSELECT * FROM outer_table O \nWHERE col > (SELECT AVG(col) FROM inner_table I WHERE I.id = O.id);",
        example: "-- Select students whose GPA is higher than their branch average\nSELECT S.name, S.branch, S.gpa \nFROM Students S \nWHERE S.gpa > (\n    SELECT AVG(gpa) \n    FROM Students \n    WHERE branch = S.branch\n);",
        output: {
          headers: ["name", "branch", "gpa"],
          rows: [
            ["Aditi Verma", "CSE", "9.20"]
          ]
        },
        interviewNotes: "⭐ Performance: Non-correlated subqueries execute once, caching results for the outer query. Correlated subqueries execute once *for every row* in the outer query, which can cause significant performance slowdowns. When possible, rewrite correlated subqueries as JOINs.",
        commonMistakes: "Using single-value operators (like `=`, `>`, `<`) with subqueries that return multiple rows, causing a runtime crash. Use the `IN` operator if the subquery returns multiple records.",
        quickRevision: "• Subquery: Inner query enclosed in parenthesis.\n• Correlated subquery: references outer query values (runs row-by-row).\n• Non-correlated: runs once, independent of outer variables.",
        questions: [
          {
            q: "What is the difference between a Subquery and a JOIN?",
            a: "Subqueries are often easier to write and read, but JOINs are generally faster because the database optimizer can perform efficient execution paths (like hash joins or merge joins)."
          },
          {
            q: "What does the EXISTS operator execute?",
            a: "EXISTS tests for the presence of rows. It terminates scanning as soon as the first matching record is found, making it faster than IN for subqueries with large datasets."
          }
        ],
        realWorldExample: "Filtering for users who earn more than the average salary of their specific department.",
        memoryTrick: "💡 A Subquery is like a math equation with parentheses: `3 * (1 + 2)`. You solve the inner addition first, then pass the result to the outer multiplication!"
      },
      {
        id: "ctes",
        title: "CTEs (Common Table Expressions)",
        definition: "A Common Table Expression (CTE) is a temporary named result set defined using the `WITH` clause. It is readable and exists only during the execution of a single query.",
        whyUse: "CTEs break down complex, nested queries into readable, sequential blocks, serving as a clean alternative to subqueries.",
        syntax: "WITH CTE_Name AS (\n    SELECT col1, col2 FROM table\n)\nSELECT * FROM CTE_Name;",
        example: "-- Calculating branch averages in a CTE and joining it to filter students\nWITH BranchAverages AS (\n    SELECT branch, AVG(gpa) AS avg_gpa \n    FROM Students \n    GROUP BY branch\n)\nSELECT S.name, S.gpa, B.avg_gpa \nFROM Students S\nINNER JOIN BranchAverages B ON S.branch = B.branch\nWHERE S.gpa > B.avg_gpa;",
        output: {
          headers: ["name", "gpa", "avg_gpa"],
          rows: [
            ["Aditi Verma", "9.20", "8.6333"]
          ]
        },
        interviewNotes: "⭐ CTEs improve query readability, but in databases like MySQL and older PostgreSQL versions, CTEs acted as optimization barriers (they materialized the temporary table, bypassing indexes). Modern optimizers handle CTEs efficiently.",
        commonMistakes: "Thinking CTEs store data physically on disk. They are purely virtual and disappear once the query finishes execution.",
        quickRevision: "• CTE = Common Table Expression (WITH clause).\n• Creates a temporary named query.\n• Can be referenced multiple times within the same query.",
        questions: [
          {
            q: "Can you define multiple CTEs in a single query?",
            a: "Yes. Separate them with commas under a single `WITH` keyword: `WITH CTE1 AS (...), CTE2 AS (...) SELECT * FROM CTE1 JOIN CTE2 ...`."
          },
          {
            q: "Can you run INSERT, UPDATE, or DELETE using CTEs?",
            a: "Yes, in databases like PostgreSQL, you can write write-DML queries inside CTEs, allowing complex multi-step data movements in one transaction."
          }
        ],
        realWorldExample: "Defining a CTE for 'HighValueCustomers' and joining it with product categories to find which departments they shop in most.",
        memoryTrick: "💡 A CTE is like storing intermediate math steps in a calculator's memory key (M+) so you can use it in your final equation!"
      },
      {
        id: "recursive-ctes",
        title: "Recursive CTEs",
        definition: "A Recursive CTE is a CTE that references itself, executing loops to build hierarchical or tree-structured datasets.",
        whyUse: "Essential for querying deep structures like organization charts, folder paths, bill-of-materials, or network connections.",
        syntax: "WITH RECURSIVE CTE_Name AS (\n    -- Anchor Member (Base Query)\n    SELECT cols FROM table WHERE base_cond\n    UNION ALL\n    -- Recursive Member (References CTE_Name)\n    SELECT cols FROM table JOIN CTE_Name ON link_cond\n)\nSELECT * FROM CTE_Name;",
        example: "-- Generate number sequence 1 to 5 dynamically\nWITH RECURSIVE NumberSeq AS (\n    SELECT 1 AS num -- Anchor\n    UNION ALL\n    SELECT num + 1 FROM NumberSeq WHERE num < 5 -- Recursive\n)\nSELECT num FROM NumberSeq;",
        output: {
          headers: ["num"],
          rows: [
            ["1"],
            ["2"],
            ["3"],
            ["4"],
            ["5"]
          ]
        },
        interviewNotes: "⭐ Recursive structure requires: An Anchor member (executes first, sets base rows) and a Recursive member connected by UNION ALL (executes repeatedly, referencing the CTE until the termination condition is met).",
        commonMistakes: "Forgetting to write a termination condition in the recursive JOIN, resulting in an infinite loop that crashes the query execution memory.",
        quickRevision: "• Recursive CTE: loops to build hierarchies.\n• Anchor: runs once, establishes base.\n• Recursive member: loops, referencing previous results.\n• Requires termination clause.",
        questions: [
          {
            q: "How does the database prevent infinite recursion loops?",
            a: "Most databases have configuration limiters (like `max_recursion_limit` in SQL Server, default 100) that terminate the query if it loops beyond the threshold."
          },
          {
            q: "Give a real-world schema that requires recursive CTEs.",
            a: "An organizational hierarchy where each employee record has a `manager_employee_id` pointing to their supervisor. To find the path from CEO to junior intern, a recursive CTE is needed."
          }
        ],
        realWorldExample: "A nested file system: to list all files inside folders, sub-folders, and sub-sub-folders, a recursive query walks down the folder tree.",
        memoryTrick: "💡 A Recursive CTE is like a Russian nesting doll: you open the first doll (Anchor), then repeatedly open the smaller dolls inside (Recursive) until you reach the smallest one (Termination)!"
      }
    ]
  },
  {
    id: 9,
    title: "Window Functions",
    topics: [
      {
        id: "window-ranking",
        title: "Ranking Functions (ROW_NUMBER, RANK, DENSE_RANK)",
        definition: "Window functions perform computations across a set of table rows that are related to the current row, without collapsing rows into a single summary output (unlike GROUP BY).",
        whyUse: "Allows calculating rankings, running averages, and offsets while keeping individual row details intact.",
        syntax: "SELECT col, \n  ROW_NUMBER() OVER (PARTITION BY group_col ORDER BY sort_col) AS row_num,\n  RANK() OVER (PARTITION BY group_col ORDER BY sort_col) AS rnk,\n  DENSE_RANK() OVER (PARTITION BY group_col ORDER BY sort_col) AS drnk\nFROM table;",
        example: "-- Assign ranks to students within their branch based on GPA\nSELECT name, branch, gpa,\n  ROW_NUMBER() OVER (PARTITION BY branch ORDER BY gpa DESC) AS row_num,\n  RANK() OVER (PARTITION BY branch ORDER BY gpa DESC) AS rnk,\n  DENSE_RANK() OVER (PARTITION BY branch ORDER BY gpa DESC) AS dense_rnk\nFROM Students;",
        output: {
          headers: ["name", "branch", "gpa", "row_num", "rnk", "dense_rnk"],
          rows: [
            ["Aditi Verma", "CSE", "9.20", "1", "1", "1"],
            ["Rahul Sharma", "CSE", "8.90", "2", "2", "2"],
            ["Vikram Rao", "CSE", "8.90", "3", "2", "2"],
            ["Aman Gupta", "MECH", "7.80", "1", "1", "1"]
          ]
        },
        interviewNotes: "⭐ ROW_NUMBER vs RANK vs DENSE_RANK:\n• ROW_NUMBER(): Assigns sequential integers. Never duplicates numbers.\n• RANK(): Duplicate values get the same rank. Skips ranks after duplicates (e.g. 1, 2, 2, 4).\n• DENSE_RANK(): Duplicate values get the same rank. Ranks are sequential; no ranks are skipped (e.g. 1, 2, 2, 3).",
        commonMistakes: "Writing window functions inside the WHERE clause. This is prohibited because window functions execute *after* WHERE filtering. To filter by window outputs, wrap the query in a CTE or Subquery.",
        quickRevision: "• OVER: defines the window subset.\n• PARTITION BY: segments rows into groups.\n• ORDER BY: sorts rows within the partition.\n• ROW_NUMBER: sequential, unique.\n• RANK: duplicate values match; skips next ranks.\n• DENSE_RANK: duplicate values match; consecutive numbers.",
        questions: [
          {
            q: "How would you find the top 2 highest scoring students in each department?",
            a: "Wrap the query in a CTE: `WITH Ranked AS (SELECT *, DENSE_RANK() OVER (PARTITION BY dept ORDER BY score DESC) as r FROM students) SELECT * FROM Ranked WHERE r <= 2;`."
          },
          {
            q: "Does omitting PARTITION BY in a window function cause an error?",
            a: "No. If omitted, the database treats the entire table as a single window partition, ranking or aggregate calculating across all rows."
          }
        ],
        realWorldExample: "A gaming leaderboard where players tied for points share the same rank, and the next player gets ranked consecutively (DENSE_RANK).",
        memoryTrick: "💡 ROW_NUMBER is a strict queue ticket. RANK is a podium finish (two tie for silver, next gets 4th). DENSE_RANK is grading (two get A, next gets B)!"
      },
      {
        id: "window-value",
        title: "Value Functions (LEAD, LAG)",
        definition: "LEAD accesses data from a subsequent row in the same result set, while LAG accesses data from a preceding row.",
        whyUse: "Essential for analyzing trends over time, like comparing month-over-month sales growth or measuring intervals between transactions.",
        syntax: "SELECT col,\n  LAG(col, offset, default) OVER (ORDER BY col) AS prev_val,\n  LEAD(col, offset, default) OVER (ORDER BY col) AS next_val\nFROM table;",
        example: "-- Select each student's GPA along with the next lower GPA in their branch\nSELECT name, branch, gpa,\n  LAG(gpa, 1, 0.0) OVER (PARTITION BY branch ORDER BY gpa DESC) AS prev_gpa,\n  LEAD(gpa, 1, 0.0) OVER (PARTITION BY branch ORDER BY gpa DESC) AS next_gpa\nFROM Students;",
        output: {
          headers: ["name", "branch", "gpa", "prev_gpa", "next_gpa"],
          rows: [
            ["Aditi Verma", "CSE", "9.20", "0.00", "8.90"],
            ["Rahul Sharma", "CSE", "8.90", "9.20", "8.90"],
            ["Vikram Rao", "CSE", "8.90", "8.90", "0.00"]
          ]
        },
        interviewNotes: "⭐ Default parameters: LEAD(col, offset, default) allows specifying a third argument. If the search offset runs out of partition bounds, it returns this default instead of NULL.",
        commonMistakes: "Forgetting to write the `ORDER BY` clause inside the `OVER` parenthesis of LEAD/LAG. Values are ordered, so without sorting, 'preceding' and 'subsequent' rows are random.",
        quickRevision: "• LEAD: looks ahead N rows.\n• LAG: looks behind N rows.\n• Supports custom offset steps and fallback values.\n• Requires ORDER BY inside OVER.",
        questions: [
          {
            q: "How to calculate month-over-month sales difference?",
            a: "Use LAG: `SELECT month, revenue - LAG(revenue, 1) OVER (ORDER BY month) as diff FROM sales;`."
          },
          {
            q: "Can LAG look back multiple rows?",
            a: "Yes. Set the second parameter to your target step. E.g. `LAG(column, 3)` looks back exactly three rows."
          }
        ],
        realWorldExample: "A stock market app comparing today's stock price with yesterday's closing price (using `LAG`) to display the green/red trend.",
        memoryTrick: "💡 LAG is looking in your rear-view mirror to see the car behind you; LEAD is looking through the windshield to see the car ahead!"
      }
    ]
  },
  {
    id: 10,
    title: "Views & Programmability",
    topics: [
      {
        id: "views",
        title: "Views & Materialized Views",
        definition: "A View is a virtual table defined by a pre-saved query. It does not store data itself; it executes its definition query dynamically when accessed. A Materialized View computes and physically stores the query results on disk, requiring updates.",
        whyUse: "Views simplify complex query blocks, enforce security by hiding sensitive columns, and present clean structures to business users.",
        syntax: "CREATE VIEW view_name AS \nSELECT col1, col2 FROM table WHERE condition;\n\n-- Materialized View syntax (PostgreSQL / Oracle)\nCREATE MATERIALIZED VIEW mv_name AS SELECT * FROM table;",
        example: "CREATE VIEW Elite_Candidates AS \nSELECT name, gpa, branch FROM Students WHERE gpa >= 9.0;",
        output: {
          headers: ["Query Status"],
          rows: [
            ["View Elite_Candidates created successfully."]
          ]
        },
        interviewNotes: "⭐ View vs Materialized View:\n• Standard View: Occupies zero disk space. Computes dynamically on every query. Always reflects current table data.\n• Materialized View: Occupies disk space. Pre-computes and caches results. Fast read speed, but gets stale until manually or scheduled refreshed.",
        commonMistakes: "Attempting complex updates through a view. While simple single-table views are updatable, views containing aggregates, joins, or DISTINCT are read-only.",
        quickRevision: "• View: Saved query, virtual representation, zero disk space.\n• Materialized View: Cached physical results, fast reads, requires refresh cycles.",
        questions: [
          {
            q: "Does a standard view occupy physical database disk space?",
            a: "No, a standard view only stores the query definition schema text in the system catalog. It uses zero disk space for data."
          },
          {
            q: "How do you refresh a Materialized View in PostgreSQL?",
            a: "Use the command: `REFRESH MATERIALIZED VIEW mv_name;`"
          }
        ],
        realWorldExample: "Creating a filtered view of the employee database that excludes salaries, so HR interns can review contact info without seeing pay details.",
        memoryTrick: "💡 A View is like a shortcut link on your desktop—it doesn't duplicate the big game file, it just opens the path whenever you click it!"
      },
      {
        id: "stored-procedures",
        title: "Stored Procedures",
        definition: "A Stored Procedure is a group of pre-compiled SQL statements saved on the database server, supporting input/output parameters, variables, and loops.",
        whyUse: "It encapsulates complex database tasks, reduces network traffic (sending a call name instead of long query text), and enhances transaction security.",
        syntax: "DELIMITER //\nCREATE PROCEDURE GetBranchCandidates (IN b_name VARCHAR(50))\nBEGIN\n    SELECT name, gpa FROM Students WHERE branch = b_name;\nEND //\nDELIMITER ;",
        example: "CALL GetBranchCandidates('CSE');",
        output: {
          headers: ["name", "gpa"],
          rows: [
            ["Rahul Sharma", "8.90"],
            ["Aditi Verma", "9.20"],
            ["Vikram Rao", "8.90"]
          ]
        },
        interviewNotes: "⭐ Stored Procedure vs Function:\n• Stored Procedure: Called via `CALL`. Can have input (`IN`) and output (`OUT`) parameters. Can run transactions (COMMIT/ROLLBACK).\n• Function: Must return a single value. Used inside SELECT statements. Cannot execute transaction control commands (COMMIT/ROLLBACK).",
        commonMistakes: "Writing complex application logic entirely inside stored procedures, which makes unit testing, version control, and scaling horizontal application servers difficult.",
        quickRevision: "• Stored Procedure: Saved database logic block.\n• Executed using CALL command.\n• Can manage transactions (COMMIT/ROLLBACK).\n• Accepts IN/OUT variables.",
        questions: [
          {
            q: "What is compiler cache in stored procedures?",
            a: "RDBMS compiles stored procedures once and caches the execution plan, meaning subsequent runs execute faster than raw SQL string queries."
          },
          {
            q: "How do you handle output parameters?",
            a: "Define parameters as `OUT`. Example: `CREATE PROCEDURE GetCount(OUT total INT)`; when called, it writes the result back into a session variable."
          }
        ],
        realWorldExample: "A bank creating a procedure `TransferFunds(from_acc, to_acc, amount)` to execute balance checks, deductions, and deposits in a single transaction block.",
        memoryTrick: "💡 Stored Procedure is a macro—record a sequence of keypresses once, and trigger the whole routine with a single button!"
      },
      {
        id: "triggers",
        title: "Triggers",
        definition: "A Trigger is a named database block that automatically executes (fires) in response to modification events (INSERT, UPDATE, or DELETE) on a table.",
        whyUse: "Used to automatically audit database changes, log modifications, update summary statistics, or enforce complex referential checks.",
        syntax: "CREATE TRIGGER trigger_name \n[BEFORE|AFTER] [INSERT|UPDATE|DELETE] \nON table_name FOR EACH ROW \nBEGIN\n    -- Logic using NEW and OLD row state modifiers\nEND;",
        example: "-- Create trigger to log student records upon insertion\nCREATE TRIGGER log_student_insert\nAFTER INSERT ON Students FOR EACH ROW\nBEGIN\n    INSERT INTO audit_logs VALUES (NEW.roll_no, 'INSERT', NOW());\nEND;",
        output: {
          headers: ["Query Status"],
          rows: [
            ["Trigger log_student_insert compiled and activated."]
          ]
        },
        interviewNotes: "⭐ Trigger Data Modifiers: Inside triggers, you can access modified data: `NEW.column` refers to values in inserts/updates; `OLD.column` refers to values in deletes/updates.",
        commonMistakes: "Writing slow code or recursive loops inside triggers (e.g. updating the same table that fired the trigger). This blocks transactions and crashes the server.",
        quickRevision: "• Trigger: Auto-executing code block on DML event.\n• Access modified data using OLD and NEW prefixes.\n• BEFORE trigger runs before constraints checking.\n• AFTER trigger runs after writing to disk.",
        questions: [
          {
            q: "What is the difference between BEFORE and AFTER triggers?",
            a: "BEFORE triggers run before constraints checking and database writing (good for modifying values before write). AFTER triggers run after database writing (good for logging/auditing)."
          },
          {
            q: "Can triggers cause infinite loops?",
            a: "Yes, if Trigger A updates Table B, which has a trigger updating Table A. Databases prevent or limit recursive trigger executions to block crashes."
          }
        ],
        realWorldExample: "An inventory system where deleting a sale transaction automatically fires a trigger that adds the sold item quantity back to warehouse stock.",
        memoryTrick: "💡 A Trigger is a digital tripwire—if someone touches (inserts/updates) a table, the alarm (trigger) goes off automatically!"
      }
    ]
  },
  {
    id: 11,
    title: "Indexing & Performance Tuning",
    topics: [
      {
        id: "indexing-basics",
        title: "Database Indexes (B-Tree, Clustered vs Non-Clustered)",
        definition: "An Index is a performance optimization data structure that the database engine uses to speed up retrieval of rows from a table, similar to a book index.",
        whyUse: "It transforms slow O(N) full-table scans into fast O(log N) search lookups, reducing query lag from minutes to milliseconds.",
        syntax: "CREATE INDEX index_name ON table_name (column_name);\nDROP INDEX index_name ON table_name;",
        example: "CREATE INDEX idx_student_gpa ON Students(gpa);",
        output: {
          headers: ["Query Status"],
          rows: [
            ["Index idx_student_gpa created (0.04 sec)"]
          ]
        },
        hasDiagram: "btree",
        interviewNotes: "⭐ Clustered vs Non-Clustered Indexes:\n• Clustered Index: Determines the physical order of data rows on disk. Only one allowed per table (usually built automatically on the Primary Key).\n• Non-Clustered Index: A separate search tree structure containing index keys and pointers back to the physical rows on disk. Multiple allowed per table.",
        commonMistakes: "Indexing every single column. This wastes massive disk memory and severely hurts write speeds. Only index columns used in WHERE, JOIN, or ORDER BY.",
        quickRevision: "• Index = Speed booster. B-tree (default). Trade-off: fast reads, slower writes.",
        questions: [
          {
            q: "What data structure do database indexes typically use?",
            a: "Most relational databases use B+ Tree data structures, which keep data sorted and allow search, sequential access, insertions, and deletions in logarithmic time."
          },
          {
            q: "What is a Covering Index?",
            a: "A covering index is a non-clustered index that contains all the columns needed by the query. In this case, the database engine does not need to look up physical tables on disk, fetching values directly from the index tree."
          }
        ],
        realWorldExample: "Instead of reading all 500 pages of a history book to find 'French Revolution', you look it up in the index at the back and flip directly to page 234.",
        memoryTrick: "💡 An Index is like cataloging book pages—it takes time to write labels, but finding pages becomes instant!"
      },
      {
        id: "query-execution-order",
        title: "SQL Query Execution Order",
        definition: "Query Execution Order defines the sequence in which the database engine processes SQL clauses, which is different from how queries are written syntactically.",
        whyUse: "Understanding execution order is essential for writing optimized queries, troubleshooting filter bugs, and selecting the correct indexes.",
        syntax: "-- Syntactic Order:\n-- 1. SELECT, 2. FROM, 3. WHERE, 4. GROUP BY, 5. HAVING, 6. ORDER BY, 7. LIMIT\n\n-- Logical Execution Order:\n-- FROM -> JOIN -> ON -> WHERE -> GROUP BY -> HAVING -> SELECT -> DISTINCT -> ORDER BY -> LIMIT",
        example: "-- Analyzing order of execution in action\nSELECT branch, AVG(gpa) AS avg_gpa \nFROM Students \nWHERE gpa > 8.0 \nGROUP BY branch \nHAVING COUNT(*) > 1 \nORDER BY avg_gpa DESC;",
        output: {
          headers: ["Execution Steps"],
          rows: [
            ["1. FROM Students table"],
            ["2. WHERE gpa > 8.0 row filter"],
            ["3. GROUP BY branch grouping"],
            ["4. HAVING COUNT(*) > 1 group filter"],
            ["5. SELECT columns & calculate AVG(gpa)"],
            ["6. ORDER BY avg_gpa sorting"],
            ["7. LIMIT results"]
          ]
        },
        hasDiagram: "execution-order",
        interviewNotes: "⭐ Core Interview Catch: You cannot use column aliases created in SELECT inside the WHERE clause! This is because WHERE executes *before* SELECT. Example: `SELECT name AS n FROM students WHERE n = 'Aman'` fails.",
        commonMistakes: "Placing aggregate filters in WHERE. Since WHERE executes before GROUP BY, aggregates don't exist yet, causing syntax errors.",
        quickRevision: "• Logical order starts at FROM/JOIN.\n• Filter rows via WHERE next.\n• Group via GROUP BY and filter buckets via HAVING.\n• Select columns and compute aliases during SELECT.\n• Sort and page at the very end via ORDER BY and LIMIT.",
        questions: [
          {
            q: "Can you use column aliases in the ORDER BY clause?",
            a: "Yes. Since ORDER BY executes after SELECT, the aliases have already been created and are fully accessible."
          },
          {
            q: "Why is FROM executed first?",
            a: "Before the database engine can evaluate filters, groupings, or columns, it must first establish which database table contains the data."
          }
        ],
        realWorldExample: "A clerk looking at a registry cabinet (FROM), filtering active candidate drawers (WHERE), grouping them by degree (GROUP BY), and sorting them by GPA (ORDER BY) to write a summary list (SELECT).",
        memoryTrick: "💡 Syntactic SQL is written for humans. Logical execution is processed by the database optimizer, who always looks for the storage folder (FROM) first!"
      }
    ]
  },
  {
    id: 12,
    title: "Transactions & ACID",
    topics: [
      {
        id: "transactions-basics",
        title: "Transactions (COMMIT, ROLLBACK, SAVEPOINT)",
        definition: "A Transaction is a logical unit of database work containing one or more SQL modifications. COMMIT saves changes permanently. ROLLBACK reverts changes. SAVEPOINT sets checkpoints to revert partially.",
        whyUse: "Ensures database modifications either succeed completely or fail completely with zero partial changes, maintaining database consistency.",
        syntax: "START TRANSACTION;\n-- queries\nSAVEPOINT checkpoint1;\n-- queries\nROLLBACK TO checkpoint1; -- optional revert\nCOMMIT; -- OR ROLLBACK if error",
        example: "START TRANSACTION;\nUPDATE Accounts SET balance = balance - 1000 WHERE id = 101;\nUPDATE Accounts SET balance = balance + 1000 WHERE id = 102;\n-- If everything is fine:\nCOMMIT;\n-- Else if connection drops:\n-- ROLLBACK;",
        output: {
          headers: ["Query Status"],
          rows: [
            ["Transaction started. Updates applied. COMMITTED successfully."]
          ]
        },
        hasDiagram: "transactions",
        interviewNotes: "⭐ ACID check: Transaction commands enforce Atomicity ('all or nothing'). Without transactions, if a bank transfer crashes midway, money leaves Account A but never reaches Account B.",
        commonMistakes: "Leaving database transactions open without running COMMIT or ROLLBACK. This locks data blocks, causing incoming requests to freeze (deadlocks).",
        quickRevision: "• Transaction: Group of queries.\n• COMMIT: Save changes.\n• ROLLBACK: Undo.\n• SAVEPOINT: Bookmark.",
        questions: [
          {
            q: "What is a Deadlock in database transactions?",
            a: "A state where Transaction 1 holds a lock on resource A and waits for B, while Transaction 2 holds a lock on resource B and waits for A. The database must kill one transaction to resolve this."
          },
          {
            q: "What is Auto-Commit mode?",
            a: "A database setting where every single SQL statement is treated as a separate transaction and committed automatically upon execution. You disable it with `START TRANSACTION;`."
          }
        ],
        realWorldExample: "A flight booking system: reserving seats, charging credit cards, and issuing tickets must happen as a single transaction—if charging fails, seats are freed.",
        memoryTrick: "💡 Transactions are like writing in pencil. SAVEPOINT is a bookmark. COMMIT is tracing in permanent ink. ROLLBACK is using an eraser!"
      },
      {
        id: "acid-properties",
        title: "ACID Properties",
        definition: "ACID is a set of core principles that guarantee relational database transactions are processed reliably:\n• Atomicity: 'All-or-nothing'. If one query fails, the entire transaction rolls back.\n• Consistency: Database changes transition from one valid state to another, obeying all constraints.\n• Isolation: Transactions execute independently without overlapping side effects.\n• Durability: Once committed, changes survive server crashes.",
        whyUse: "Guarantees system reliability in transactional systems like banks and ticket counters.",
        syntax: "-- ACID rules are built directly into RDBMS engine configurations.\n-- Commands like COMMIT and ROLLBACK manage Atomicity and Durability.\n-- Constraint definitions enforce Consistency.",
        example: "-- Ensuring consistency using CHECK constraints inside a transaction\nSTART TRANSACTION;\nUPDATE Accounts SET balance = balance - 10000 WHERE id = 101; \n-- Fails if balance goes below zero due to CHECK constraint, aborting the transaction\nCOMMIT;",
        output: {
          headers: ["ACID Compliance Status"],
          rows: [
            ["Transaction aborted. Consistency constraint check protected Account balance."]
          ]
        },
        interviewNotes: "⭐ High-Frequency Question: How does RDBMS ensure Durability? RDBMS engines write transactions to a Write-Ahead Log (WAL) or Redo Log on disk *before* modifying data pages in RAM. If the server crashes, the database reads the WAL on startup to restore committed states.",
        commonMistakes: "Assuming NoSQL databases are ACID compliant. Many NoSQL systems use BASE (Basically Available, Soft State, Eventual Consistency) to prioritize write speeds over strict consistency.",
        quickRevision: "• Atomicity: Complete transaction success or complete rollback.\n• Consistency: Valid schema constraints enforced at all times.\n• Isolation: Independent transaction execution paths.\n• Durability: Committed updates survive system crashes.",
        questions: [
          {
            q: "How does the database implement Isolation?",
            a: "Using locks (shared, exclusive locks) and Multi-Version Concurrency Control (MVCC), which creates snapshots of rows for running transactions."
          },
          {
            q: "What is WAL (Write-Ahead Logging)?",
            a: "A database logging system where updates are written to a stable log on disk *before* data changes are written to the database files, ensuring Durability."
          }
        ],
        realWorldExample: "ATM Withdrawal: debiting your account and dispensing cash. If the machine loses power mid-dispense, the transaction rolls back (Atomicity). You cannot withdraw more than you have (Consistency). Two withdrawals happen at the same time without interfering (Isolation). The debit remains logged even if the ATM crashes later (Durability).",
        memoryTrick: "💡 ACID is the database code of honor: protect consistency and transaction reliability at all costs!"
      },
      {
        id: "isolation-levels",
        title: "Transaction Isolation Levels & Read Phenomenas",
        definition: "Transaction Isolation Levels define the degree to which transactions are isolated from changes made by other concurrent transactions, preventing read anomalies:\n• Read Uncommitted (lowest isolation).\n• Read Committed.\n• Repeatable Read.\n• Serializable (highest isolation).",
        whyUse: "Enables balancing query concurrency speed against transactional safety requirements.",
        syntax: "-- Setting isolation level for transactions\nSET TRANSACTION ISOLATION LEVEL REPEATABLE READ;\nSTART TRANSACTION;\n-- queries\nCOMMIT;",
        example: "-- Simulating Dirty Reads under Read Uncommitted\nSET TRANSACTION ISOLATION LEVEL READ UNCOMMITTED;\nSTART TRANSACTION;\nSELECT balance FROM Accounts WHERE id = 101; -- Reads uncommitted value changed by other transaction",
        output: {
          headers: ["Isolation Level", "Dirty Read Risk", "Non-Repeatable Read", "Phantom Read"],
          rows: [
            ["Read Uncommitted", "Yes", "Yes", "Yes"],
            ["Read Committed", "No", "Yes", "Yes"],
            ["Repeatable Read", "No", "No", "Yes (MySQL defaults to No)"],
            ["Serializable", "No", "No", "No"]
          ]
        },
        interviewNotes: "⭐ Read Anomalies to Memorize:\n1. Dirty Read: Transaction A reads data modified by Transaction B *before* B commits. If B rolls back, A holds invalid data.\n2. Non-Repeatable Read: Transaction A reads a row value. Transaction B updates that row and commits. Transaction A re-reads the row and sees a *different* value.\n3. Phantom Read: Transaction A reads a set of rows matching a condition. Transaction B inserts new rows matching the condition and commits. Transaction A re-runs the query and sees *new* 'phantom' rows.",
        commonMistakes: "Setting all transactions to Serializable. While it prevents all anomalies, Serializable locks entire table ranges, causing heavy wait times and deadlocks on busy systems.",
        quickRevision: "• Read Uncommitted: allows Dirty, Non-Repeatable, and Phantom reads.\n• Read Committed: blocks Dirty reads; allows Non-Repeatable and Phantom reads.\n• Repeatable Read: blocks Dirty and Non-Repeatable reads; allows Phantom reads (default in MySQL).\n• Serializable: blocks all read anomalies. Executed sequentially.",
        questions: [
          {
            q: "How does MVCC (Multi-Version Concurrency Control) improve transaction speeds?",
            a: "MVCC allows readers to look at historical snapshots of rows without locking. Writers create new row versions, meaning readers do not block writers and writers do not block readers."
          },
          {
            q: "What isolation level is default in MySQL InnoDB?",
            a: "Repeatable Read. It also uses next-key locking to prevent phantom reads, providing near-Serializable safety with high concurrency."
          }
        ],
        realWorldExample: "A ticketing site where two users look at the same last seat. If isolation is weak, both see it available and book it, leading to double-booking. Strong isolation locks the seat for the first transaction.",
        memoryTrick: "💡 Isolation levels are like study rooms: Read Uncommitted is a public study hall with people shouting; Serializable is a private soundproof bunker!"
      }
    ]
  },
  {
    id: 13,
    title: "SQL Master Cheat Sheet",
    topics: [
      {
        id: "master-cheat-sheet",
        title: "SQL Master Cheat Sheet",
        definition: "A high-fidelity recap of essential SQL execution logic, normal forms, joins, and high-frequency placement interview concepts.",
        whyUse: "Essential for placement morning preparation to review core keywords, syntaxes, and optimization rules.",
        syntax: "-- Master Joins Summary Visual:\n-- INNER JOIN: Match set\n-- LEFT JOIN: Left table + NULLs for unmatched Right\n-- RIGHT JOIN: Right table + NULLs for unmatched Left\n-- FULL JOIN: Left + Right + NULLs in both",
        example: "-- Quick normalization flow:\n-- 1NF: Atomic values\n-- 2NF: 1NF + No partial dependencies\n-- 3NF: 2NF + No transitive dependencies",
        output: {
          headers: ["SQL Clause", "Logical Exec Order", "Index Support?"],
          rows: [
            ["FROM / JOIN", "1st", "Yes (ON keys)"],
            ["WHERE", "2nd", "Yes (Filters)"],
            ["GROUP BY", "3rd", "Yes (Sort order)"],
            ["HAVING", "4th", "No"],
            ["SELECT", "5th", "Yes (Covering index)"],
            ["DISTINCT", "6th", "No"],
            ["ORDER BY", "7th", "Yes (Index sort)"],
            ["LIMIT / OFFSET", "8th", "No"]
          ]
        },
        interviewNotes: "⭐ Placement strategy: In SQL interviews, always focus on optimization. Mention index scans vs table scans, avoid nested queries where joins work, and speak in terms of query execution order.",
        commonMistakes: "Over-indexing tables. Beginners think index = fast, forgetting that tables with heavy inserts (like logs) slow down significantly with too many indexes.",
        quickRevision: "1. FROM -> 2. WHERE -> 3. SELECT -> 4. ORDER BY. Master Joins. Know normalization forms (1NF, 2NF, 3NF, BCNF).",
        questions: [
          {
            q: "What is Database Normalization?",
            a: "Organizing database schema columns to reduce data redundancy and eliminate anomalies (Insert, Update, Delete anomalies) by structuring data into normal forms."
          },
          {
            q: "What are the common isolation levels in transactions?",
            a: "1. Read Uncommitted (allows dirty reads), 2. Read Committed (prevents dirty reads), 3. Repeatable Read (prevents non-repeatable reads - default in MySQL), 4. Serializable (highest, prevents phantom reads by locking tables)."
          }
        ],
        realWorldExample: "A topper skimming their handwritten pocket notebook 30 minutes before entering a top-tier placement exam room.",
        memoryTrick: "💡 Revision is like packing your backpack—group items by category so you can pull out the right tool instantly under pressure!"
      }
    ]
  }
];
