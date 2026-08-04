// SQL Notes Database for the Handwritten Notebook
const sqlModules = [
  {
    id: 1,
    title: "Module 1 – SQL Basics",
    topics: [
      {
        id: "what-is-sql",
        title: "What is SQL?",
        definition: "SQL (Structured Query Language) is the standard programming language specifically designed for managing, querying, and manipulating data stored in Relational Database Management Systems (RDBMS).",
        whyUse: "It provides a declarative, standard, and highly efficient way to retrieve and update massive datasets across millions of records in milliseconds.",
        syntax: "-- Basic SQL query structure\nSELECT column1, column2 FROM table_name WHERE condition;",
        example: "-- Select name and branch of all computer science students\nSELECT name, branch FROM students WHERE branch = 'CSE';",
        output: {
          headers: ["name", "branch"],
          rows: [
            ["Rahul Sharma", "CSE"],
            ["Aditi Verma", "CSE"],
            ["Vikram Rao", "CSE"]
          ]
        },
        interviewNotes: "⭐ SQL is declarative! You define WHAT data you want, not HOW to fetch it. The RDBMS Query Optimizer does the heavy lifting to find the most efficient execution path.",
        commonMistakes: "Beginners often write 'SELECT *' in production. This causes unnecessary disk I/O and network overhead! Only fetch columns you actually need.",
        quickRevision: "SQL = Structured Query Language. Standardized by ANSI. Used to talk to relational databases. Highly optimized.",
        questions: [
          {
            q: "Is SQL case-sensitive?",
            a: "SQL keywords (like SELECT, FROM) are case-insensitive, but data inside tables (like 'CSE' vs 'cse') or table names in some OS (like Linux MySQL) can be case-sensitive. Best practice: write SQL keywords in UPPERCASE."
          },
          {
            q: "What is the difference between SQL and MySQL?",
            a: "SQL is a standard query language. MySQL is a relational database management system (RDBMS) that implements SQL to manage data."
          }
        ],
        realWorldExample: "Instagram uses SQL queries to fetch your profile details and your list of followers when you open the profile tab.",
        memoryTrick: "💡 SQL is like ordering food: you tell the waiter WHAT you want (SELECT pizza), not HOW to prepare it in the kitchen!"
      },
      {
        id: "dbms-vs-rdbms",
        title: "DBMS vs RDBMS",
        definition: "DBMS (Database Management System) stores data as flat files or trees, while RDBMS (Relational DBMS) stores data in structured tables (relations) with relationships enforced via keys.",
        whyUse: "RDBMS prevents data redundancy and ensures data integrity (ACID properties) which DBMS cannot guarantee.",
        syntax: "-- RDBMS links tables using Primary Key and Foreign Key relationships\nCREATE TABLE Orders (\n    order_id INT PRIMARY KEY,\n    customer_id INT, \n    FOREIGN KEY (customer_id) REFERENCES Customers(customer_id)\n);",
        example: "-- Join Customers and Orders to find who bought what\nSELECT C.customer_name, O.order_id\nFROM Customers C\nJOIN Orders O ON C.customer_id = O.customer_id;",
        output: {
          headers: ["customer_name", "order_id"],
          rows: [
            ["Aman Gupta", "5001"],
            ["Riya Sen", "5002"]
          ]
        },
        interviewNotes: "⭐ Interviewers love checking if you know ACID: Atomicity, Consistency, Isolation, Durability. RDBMS strictly enforces this; basic DBMS does not.",
        commonMistakes: "Assuming RDBMS is always better than DBMS. For simple key-value lookups, NoSQL/DBMS can be faster because there are no complex join operations.",
        quickRevision: "DBMS = File-based, single-user, flat data. RDBMS = Table-based, multi-user, keys, ACID compliance, normalized.",
        questions: [
          {
            q: "Why does RDBMS scale horizontally harder than NoSQL?",
            a: "Because RDBMS enforces strong consistency, transactions, and joins across tables, which requires complex synchronization across distributed nodes."
          },
          {
            q: "Give examples of DBMS and RDBMS.",
            a: "DBMS: XML, File System, Registry. RDBMS: MySQL, PostgreSQL, Oracle, SQL Server."
          }
        ],
        realWorldExample: "An excel sheet with scattered text files is like a DBMS. A clean school register containing tables for student records, fees, and marks connected by Student Roll Number is an RDBMS.",
        memoryTrick: "💡 DBMS is like a messy pile of clothes. RDBMS is like a wardrobe with separate hangers and labels!"
      },
      {
        id: "database",
        title: "Database",
        definition: "A database is a systematic, organized collection of structured information or data, stored electronically in a computer system and managed by a DBMS/RDBMS.",
        whyUse: "It replaces slow, manual physical filing cabinets and single-user spreadsheets with secure, shared, high-performance storage.",
        syntax: "CREATE DATABASE database_name;\nUSE database_name;",
        example: "CREATE DATABASE placement_tracker;\nUSE placement_tracker;",
        output: {
          headers: ["Database status"],
          rows: [
            ["Database placement_tracker created successfully."]
          ]
        },
        interviewNotes: "⭐ A database is not just storage; it includes catalog tables (Metadata/Data Dictionary) that store schemas, constraints, and index details.",
        commonMistakes: "Confusing a 'Database Schema' (the logical design/blueprint) with the 'Database Instance' (the actual data stored at a point in time).",
        quickRevision: "Database = Organized data store. Controlled by DBMS. Standard operations: CRUD (Create, Read, Update, Delete).",
        questions: [
          {
            q: "What is database metadata?",
            a: "Data about data. It includes table structures, constraints, data types, and index locations, stored in tables like INFORMATION_SCHEMA."
          },
          {
            q: "What are the physical storage units of a database?",
            a: "On disk, databases are stored as pages, blocks, and datafiles containing the actual records and indexes."
          }
        ],
        realWorldExample: "An e-commerce site like Amazon stores products, user reviews, shopping carts, and payments in separate databases.",
        memoryTrick: "💡 A Database is the digital library, and tables are the individual books containing lists."
      },
      {
        id: "table",
        title: "Table (Relation)",
        definition: "A table is a collection of related data entries organized in a grid of horizontal rows (tuples) and vertical columns (attributes). In relational theory, it is called a Relation.",
        whyUse: "It is the fundamental unit of storage in RDBMS, ensuring data is stored in a clean, predictable, tabular format.",
        syntax: "CREATE TABLE table_name (\n    column1 data_type constraint,\n    column2 data_type constraint\n);",
        example: "CREATE TABLE Students (\n    roll_no INT PRIMARY KEY,\n    name VARCHAR(50) NOT NULL,\n    gpa DECIMAL(3,2)\n);",
        output: {
          headers: ["Field", "Type", "Null", "Key", "Default"],
          rows: [
            ["roll_no", "int", "NO", "PRI", "NULL"],
            ["name", "varchar(50)", "NO", "", "NULL"],
            ["gpa", "decimal(3,2)", "YES", "", "NULL"]
          ]
        },
        interviewNotes: "⭐ In relational theory: Table = Relation, Row = Tuple, Column = Attribute, Number of Columns = Degree, Number of Rows = Cardinality.",
        commonMistakes: "Creating huge tables with 105+ columns. Instead, apply normalization rules to split tables into logical, smaller tables.",
        quickRevision: "Table = Rows + Columns. Also called Relation. Holds actual entity data.",
        questions: [
          {
            q: "What is the difference between Cardinality and Degree?",
            a: "Cardinality is the total number of rows in a table. Degree is the total number of columns in that table."
          },
          {
            q: "Can a table exist without any rows?",
            a: "Yes, a table schema can exist with zero rows. It is an empty relation."
          }
        ],
        realWorldExample: "A digital spreadsheet sheet named 'Employee_Records' with headers like ID, Name, Salary, and rows containing actual employee details.",
        memoryTrick: "💡 Table is a grid: columns define the shape (columns support the roof), and rows represent the actual people inside."
      },
      {
        id: "row",
        title: "Row (Tuple / Record)",
        definition: "A row, also called a record or a tuple, represents a single, complete, structured data item (entity instance) inside a database table.",
        whyUse: "Rows hold the actual business data. Every row must be unique in a fully normalized table to avoid ambiguity.",
        syntax: "-- Inserting a new row\nINSERT INTO table_name VALUES (val1, val2, ...);",
        example: "INSERT INTO Students VALUES (101, 'Aditya Gupta', 9.5);\nSELECT * FROM Students WHERE roll_no = 101;",
        output: {
          headers: ["roll_no", "name", "gpa"],
          rows: [
            ["101", "Aditya Gupta", "9.50"]
          ]
        },
        interviewNotes: "⭐ Duplicate rows violate the relational model (first normal form). Primary keys enforce that each row represents a unique tuple.",
        commonMistakes: "Not checking for duplicate records during insertions when no primary key constraint is explicitly declared.",
        quickRevision: "Row = Tuple = Record. A single horizontal entry. Represents a unique entity.",
        questions: [
          {
            q: "What is a tuple in relational algebra?",
            a: "A tuple is an ordered set of attribute values representing a single row in a relation."
          },
          {
            q: "Does changing row ordering affect SQL query results?",
            a: "By default, relational database rows have no ordered sequence. To get a specific order, you must use the ORDER BY clause."
          }
        ],
        realWorldExample: "A single passenger's boarding pass detail (Seat number, name, flight number) in a flight booking database table.",
        memoryTrick: "💡 A Row is like a single slide in a photo film reel—it captures one complete event."
      },
      {
        id: "column",
        title: "Column (Attribute / Field)",
        definition: "A column, also called an attribute or field, is a vertical set of data values of a specific data type, representing a particular property of the table's entities.",
        whyUse: "Columns enforce structure, meaning, and data-type constraints on the database records.",
        syntax: "-- Adding a new column to an existing table\nALTER TABLE table_name ADD column_name data_type;",
        example: "ALTER TABLE Students ADD email VARCHAR(100);\nDESCRIBE Students;",
        output: {
          headers: ["Field", "Type", "Null", "Key"],
          rows: [
            ["roll_no", "int", "NO", "PRI"],
            ["name", "varchar(50)", "NO", ""],
            ["gpa", "decimal(3,2)", "YES", ""],
            ["email", "varchar(100)", "YES", ""]
          ]
        },
        interviewNotes: "⭐ Domain Constraint: Every column has a defined domain (e.g. set of valid data types/lengths). Check constraints limit domains further (e.g. age > 18).",
        commonMistakes: "Choosing too broad data types (like VARCHAR(255) for gender when CHAR(1) is enough), wasting index memory and execution speed.",
        quickRevision: "Column = Attribute = Field. Vertical slot. Holds values of the exact same data type.",
        questions: [
          {
            q: "What is an attribute's domain?",
            a: "The set of all permissible, atomic values that can be stored in that attribute/column."
          },
          {
            q: "Can columns be added or dropped from a table containing data?",
            a: "Yes, using the ALTER TABLE command. Adding columns sets their value to NULL for all existing rows unless a default value is specified."
          }
        ],
        realWorldExample: "The 'Date_of_Birth' column in a user profile database, which ensures everyone's age is stored as a valid date format, not random text.",
        memoryTrick: "💡 Columns are like filing cabinet dividers: one holds only dates, another holds only names, another numbers."
      },
      {
        id: "data-types",
        title: "Data Types",
        definition: "Data types define the kind of value a column can store (numbers, text, dates, binary data) and how much memory space it will occupy.",
        whyUse: "They enforce data validity, enable proper sorting/comparisons, and optimize physical disk space allocation.",
        syntax: "-- Common data types syntax mapping\nCREATE TABLE demo (\n    id INT,\n    name VARCHAR(50),\n    salary DECIMAL(10,2),\n    joined DATE,\n    is_active BOOLEAN\n);",
        example: "CREATE TABLE Products (\n    p_id INT,\n    p_name VARCHAR(100),\n    price DECIMAL(7, 2),\n    launch_date DATE\n);",
        output: {
          headers: ["Query Status"],
          rows: [
            ["Table Products created. Columns: p_id (INT), p_name (VARCHAR), price (DECIMAL), launch_date (DATE)"]
          ]
        },
        interviewNotes: "⭐ CHAR vs VARCHAR: CHAR(N) is fixed length (pads spaces if smaller, fast index lookups), VARCHAR(N) is variable length (stores actual characters + length byte, space-efficient).",
        commonMistakes: "Using FLOAT/DOUBLE for financial transactions! Always use DECIMAL/NUMERIC to avoid rounding/floating-point errors in money calculations.",
        quickRevision: "INT = Whole numbers. VARCHAR = Variable text. CHAR = Fixed text. DECIMAL(p,s) = Exact decimals. DATE = YYYY-MM-DD.",
        questions: [
          {
            q: "What does DECIMAL(8,2) mean?",
            a: "It represents a decimal number with a maximum of 8 digits in total (precision), out of which 2 digits must be after the decimal point (scale). Example: 123456.78."
          },
          {
            q: "When should we use BLOB data type?",
            a: "Binary Large Object (BLOB) is used for storing binary files like images, audio, or PDFs directly inside the database."
          }
        ],
        realWorldExample: "Storing a user profile: Phone number as VARCHAR(15) (to allow +91 and country codes), Age as INT, and Balance as DECIMAL(10,2).",
        memoryTrick: "💡 Data types are like shaped blocks in child toys—squares go in square holes (INT in INT columns), circles in circles (Dates in Date columns)!"
      },
      {
        id: "null",
        title: "NULL in SQL",
        definition: "NULL represents a missing, unknown, or non-applicable value. It is NOT the same as a blank string '', a zero '0', or an empty set.",
        whyUse: "It allows databases to model real-world scenarios where certain information is unavailable or not yet collected.",
        syntax: "-- Testing for NULL\nSELECT * FROM table WHERE col IS NULL;\nSELECT * FROM table WHERE col IS NOT NULL;",
        example: "SELECT name FROM students WHERE email IS NULL;",
        output: {
          headers: ["name"],
          rows: [
            ["Rahul Sharma"],
            ["Neha Kapoor"]
          ]
        },
        interviewNotes: "⭐ Three-Valued Logic (3VL): SQL conditions evaluate to TRUE, FALSE, or UNKNOWN (NULL). Hence, 'NULL = NULL' evaluates to UNKNOWN/NULL, not TRUE! Always use 'IS NULL'.",
        commonMistakes: "Writing 'WHERE salary = NULL'. This returns absolutely nothing! You must use 'WHERE salary IS NULL'.",
        quickRevision: "NULL = Missing/Unknown value. Never use '=' to compare. Use IS NULL or IS NOT NULL.",
        questions: [
          {
            q: "What does COALESCE() do?",
            a: "COALESCE(val1, val2, ...) evaluates arguments in order and returns the first non-NULL value found. Great for replacing NULLs with default values."
          },
          {
            q: "How does aggregate functions treat NULL values?",
            a: "Aggregate functions (SUM, AVG, MIN, MAX, COUNT) ignore NULL values, except for COUNT(*), which counts all rows including NULL rows."
          }
        ],
        realWorldExample: "A registration form has an optional 'Middle Name' field. If left blank, it is stored as NULL in the database.",
        memoryTrick: "💡 NULL is like an empty gift box—it doesn't contain a zero or a blank paper; it is literally just empty and unknown!"
      },
      {
        id: "constraints",
        title: "Constraints",
        definition: "Constraints are rules enforced on data columns to restrict the types of data that can go into the table. They ensure database accuracy and reliability.",
        whyUse: "They enforce business logic and prevent invalid data from corrupting the tables.",
        syntax: "-- Defining constraints during table creation\nCREATE TABLE Users (\n    id INT PRIMARY KEY,\n    age INT CHECK (age >= 18),\n    username VARCHAR(30) UNIQUE NOT NULL,\n    country VARCHAR(30) DEFAULT 'India'\n);",
        example: "INSERT INTO Users VALUES (1, 16, 'sam', 'USA'); -- Violates CHECK constraint",
        output: {
          headers: ["Error Code", "Error Message"],
          rows: [
            ["3819", "Check constraint 'Users_chk_1' is violated."]
          ]
        },
        interviewNotes: "⭐ Types of constraints: Domain Constraints (Data type, CHECK), Entity Integrity (PRIMARY KEY), Referential Integrity (FOREIGN KEY). Check constraints can reference multiple columns.",
        commonMistakes: "Declaring UNIQUE constraint but forgetting that multiple rows CAN contain NULL values in a UNIQUE column (in most databases).",
        quickRevision: "Constraints = Validation rules. PRIMARY KEY, UNIQUE, NOT NULL, DEFAULT, CHECK, FOREIGN KEY.",
        questions: [
          {
            q: "Can a column have both UNIQUE and NOT NULL constraints?",
            a: "Yes. In fact, a PRIMARY KEY constraint is functionally equivalent to UNIQUE + NOT NULL (with some structural index differences)."
          },
          {
            q: "What happens if you violate a CHECK constraint?",
            a: "The RDBMS rejects the entire write operation (INSERT/UPDATE) and throws a constraint violation error, rolling back changes."
          }
        ],
        realWorldExample: "A bank account table enforcing that the 'balance' column cannot be negative (`CHECK (balance >= 0)`).",
        memoryTrick: "💡 Constraints are like bouncers at a club door—they check age, unique invitations, and valid IDs before letting data inside!"
      },
      {
        id: "primary-key",
        title: "Primary Key",
        definition: "A Primary Key (PK) is a column or a combination of columns that uniquely identifies each row in a table. It cannot contain NULL values and must be unique.",
        whyUse: "It enforces entity integrity, speeds up data lookups via clustered indexes, and serves as the target for foreign keys.",
        syntax: "CREATE TABLE Employees (\n    emp_id INT PRIMARY KEY,\n    name VARCHAR(50)\n);",
        example: "INSERT INTO Employees VALUES (1, 'Rohan');\nINSERT INTO Employees VALUES (1, 'Karan'); -- Fails PK Constraint",
        output: {
          headers: ["Error Code", "Error Message"],
          rows: [
            ["1062", "Duplicate entry '1' for key 'employees.PRIMARY'"]
          ]
        },
        interviewNotes: "⭐ A table can have ONLY ONE Primary Key. Behind the scenes, MySQL automatically creates a Clustered Index on the Primary Key column, sorting the table physically on disk.",
        commonMistakes: "Using a natural key (like username or phone number) which might change in the future. Always prefer a surrogate key (like auto-increment ID).",
        quickRevision: "PK = Unique + NOT NULL. Max one per table. Automatically indexes the table.",
        questions: [
          {
            q: "Can a Primary Key contain NULL?",
            a: "No, a primary key cannot contain NULL. Relational rules state that a primary key must uniquely identify a row; NULL represents unknown, which cannot identify uniqueness."
          },
          {
            q: "What is a Surrogate Key?",
            a: "An artificially generated unique identifier (like an auto-incrementing integer or UUID) that has no business meaning but acts as a stable Primary Key."
          }
        ],
        realWorldExample: "Your college Roll Number or your Aadhaar Number—both are guaranteed to be unique and assigned to exactly one person.",
        memoryTrick: "💡 A Primary Key is like your DNA—completely unique, impossible to be blank (NULL), and identifies you uniquely out of everyone!"
      },
      {
        id: "foreign-key",
        title: "Foreign Key",
        definition: "A Foreign Key (FK) is a column or set of columns in one table that references the Primary Key of another table, establishing a relationship between them.",
        whyUse: "It enforces referential integrity, ensuring you cannot have 'orphaned' records pointing to non-existent parent records.",
        syntax: "CREATE TABLE Orders (\n    order_id INT PRIMARY KEY,\n    cust_id INT,\n    FOREIGN KEY (cust_id) REFERENCES Customers(cust_id)\n    ON DELETE CASCADE\n);",
        example: "INSERT INTO Orders VALUES (501, 999); -- Fails if customer 999 doesn't exist in Customers table",
        output: {
          headers: ["Error Code", "Error Message"],
          rows: [
            ["1452", "Cannot add or update a child row: a foreign key constraint fails"]
          ]
        },
        interviewNotes: "⭐ Understand Referencing Actions: ON DELETE CASCADE (deletes child rows if parent deleted), ON DELETE SET NULL (sets child column to NULL if parent deleted), ON DELETE RESTRICT (blocks parent deletion if child rows exist).",
        commonMistakes: "Creating references without indexes on the Foreign Key columns. This causes slow JOINs and lock escalations during updates.",
        quickRevision: "FK = Pointer to another table's PK. Enforces integrity. Supports cascading updates/deletes.",
        questions: [
          {
            q: "Can a Foreign Key contain NULL values?",
            a: "Yes. A Foreign Key can be NULL unless it is explicitly defined with a NOT NULL constraint. A NULL foreign key simply means the relationship is currently unassigned."
          },
          {
            q: "What is the difference between CASCADE and RESTRICT?",
            a: "CASCADE propagates the delete/update from parent table directly to child table. RESTRICT blocks the action on the parent table if references exist in the child table."
          }
        ],
        realWorldExample: "An online store cannot place an order for 'Customer ID 105' if there is no registered customer with ID 105 in the profiles database.",
        memoryTrick: "💡 A Foreign Key is like a wristband given to visitors—it has your ticket ID. If your ticket (PK) is deleted from the ticketing system, the wristband is invalid!"
      },
      {
        id: "candidate-key",
        title: "Candidate Key",
        definition: "A Candidate Key is a column or a set of columns that qualifies to become the Primary Key of the table. It must contain unique, non-null values.",
        whyUse: "Identifying candidate keys is a core part of normal forms analysis, helping choose the absolute best primary key for structural design.",
        syntax: "-- Candidate keys are designated using UNIQUE NOT NULL constraints\nCREATE TABLE Users (\n    id INT PRIMARY KEY, -- Primary Key\n    email VARCHAR(100) UNIQUE NOT NULL, -- Candidate Key 1\n    pan_card VARCHAR(10) UNIQUE NOT NULL -- Candidate Key 2\n);",
        example: "DESCRIBE Users;",
        output: {
          headers: ["Field", "Type", "Null", "Key"],
          rows: [
            ["id", "int", "NO", "PRI"],
            ["email", "varchar(100)", "NO", "UNI"],
            ["pan_card", "varchar(10)", "NO", "UNI"]
          ]
        },
        interviewNotes: "⭐ All Primary Keys are Candidate Keys, but not all Candidate Keys are chosen to be the Primary Key. The chosen one is PK; the leftovers are Alternate Keys.",
        commonMistakes: "Assuming a candidate key is automatically a primary key. You must explicitly select one to be the PK.",
        quickRevision: "Candidate Key = Any key that *could* be a PK. Must be UNIQUE and NOT NULL.",
        questions: [
          {
            q: "How many candidate keys can a table have?",
            a: "A table can have multiple candidate keys (zero, one, or more) based on its attributes."
          },
          {
            q: "Can a candidate key be composed of multiple columns?",
            a: "Yes, a combination of columns can also act as a candidate key. This is called a composite candidate key."
          }
        ],
        realWorldExample: "In a student database, both Roll Number, Email ID, and Aadhaar Card are candidate keys since each can uniquely identify a student.",
        memoryTrick: "💡 Candidate Keys are like contestants in a reality show. All are eligible to win (become PK), but only one actually gets crowned!"
      },
      {
        id: "alternate-key",
        title: "Alternate Key",
        definition: "An Alternate Key is a Candidate Key that was NOT selected to be the Primary Key of the table. It is also known as a Secondary Key.",
        whyUse: "Alternate keys enforce uniqueness on secondary fields (like email or username) while keeping the Primary Key clean and stable.",
        syntax: "-- Defining Primary Key and Alternate Key (via UNIQUE)\nCREATE TABLE Students (\n    roll_no INT PRIMARY KEY, -- Primary Key\n    email VARCHAR(100) UNIQUE NOT NULL -- Alternate Key\n);",
        example: "INSERT INTO Students VALUES (101, 'raj@gmail.com');\nINSERT INTO Students VALUES (102, 'raj@gmail.com'); -- Fails on Alternate Key uniqueness",
        output: {
          headers: ["Error Code", "Error Message"],
          rows: [
            ["1062", "Duplicate entry 'raj@gmail.com' for key 'students.email'"]
          ]
        },
        interviewNotes: "⭐ Alternate Key = Candidate Key - Primary Key. It enforces database uniqueness constraints, but doesn't serve as the default clustered indexing key.",
        commonMistakes: "Not adding UNIQUE constraints to alternate keys. If you don't declare UNIQUE, duplicate values can slip in, corrupting logical keys.",
        quickRevision: "Alternate Key = Runner-up candidate key. Enforced using UNIQUE constraint.",
        questions: [
          {
            q: "Why use Alternate Keys if we already have a Primary Key?",
            a: "Because entities often have multiple unique attributes. A user has an ID (PK) and an Email (AK). We need to prevent two users from having the same email."
          },
          {
            q: "Are alternate keys automatically indexed?",
            a: "Yes, in most RDBMS like MySQL, setting a column as UNIQUE automatically generates a secondary index for it."
          }
        ],
        realWorldExample: "In an employee table, Employee ID is the Primary Key. PAN Card number is the Alternate Key—it is still unique, but not the main identifier.",
        memoryTrick: "💡 Alternate Key is the runner-up in a competition. If the winner (PK) is sick, the runner-up is still ready to identify you!"
      },
      {
        id: "composite-key",
        title: "Composite Key",
        definition: "A Composite Key is a primary key or candidate key that consists of two or more columns combined together to uniquely identify a row.",
        whyUse: "Used in junction tables (many-to-many relationship mappings) where a single column is not enough to guarantee uniqueness.",
        syntax: "CREATE TABLE CourseEnrollments (\n    student_id INT,\n    course_id INT,\n    enroll_date DATE,\n    PRIMARY KEY (student_id, course_id) -- Composite PK\n);",
        example: "INSERT INTO CourseEnrollments VALUES (101, 5001, '2026-07-25');\nINSERT INTO CourseEnrollments VALUES (101, 5001, '2026-07-26'); -- Fails duplicate PK check",
        output: {
          headers: ["Error Code", "Error Message"],
          rows: [
            ["1062", "Duplicate entry '101-5001' for key 'courseenrollments.PRIMARY'"]
          ]
        },
        interviewNotes: "⭐ In a composite key, individual columns can duplicate (e.g. Student 101 can take course 5002, Course 5001 can be taken by student 102), but the combination (101, 5001) must be unique.",
        commonMistakes: "Creating composite keys that contain columns that are subject to change. Always ensure keys are static.",
        quickRevision: "Composite Key = Multi-column key. Combined they are unique. Used in mapping/junction tables.",
        questions: [
          {
            q: "How does a composite key differ from a simple key?",
            a: "A simple key uses only a single column to guarantee uniqueness. A composite key uses multiple columns combined."
          },
          {
            q: "Can a foreign key reference a composite primary key?",
            a: "Yes, but the foreign key must also consist of the same number of columns in the same order."
          }
        ],
        realWorldExample: "A table recording hotel room bookings. Neither Room No nor Date is unique alone. The composite key is (Room_No + Booking_Date).",
        memoryTrick: "💡 A Composite Key is like a double-lock safe: you need BOTH keys (Key A + Key B) inserted together to unlock (identify) it!"
      },
      {
        id: "super-key",
        title: "Super Key",
        definition: "A Super Key is a set of one or more columns that collectively identifies unique rows in a table. It is the most general class of keys.",
        whyUse: "Super Keys form the base theoretical starting point in normalization. Candidate Keys are minimal Super Keys.",
        syntax: "-- In a table: Student(id, email, name, age)\n-- Super Keys include:\n-- {id}, {id, name}, {id, email, age}, {email}, {email, name}",
        example: "-- Any query using any combination of super key columns returns exactly 1 row\nSELECT * FROM Students WHERE id = 101 AND name = 'Rahul';",
        output: {
          headers: ["id", "email", "name", "age"],
          rows: [
            ["101", "rahul@mail.com", "Rahul", "21"]
          ]
        },
        interviewNotes: "⭐ Candidate Key is a minimal super key (a super key with no redundant columns). Every candidate key is a super key, but not every super key is a candidate key.",
        commonMistakes: "Confusing Super Key with Candidate Key. A Super Key can contain extra columns that aren't necessary for uniqueness.",
        quickRevision: "Super Key = Any group of columns that can uniquely identify a row. Can contain redundant fields.",
        questions: [
          {
            q: "Why is {ID, Name} a super key but not a candidate key?",
            a: "Because {ID} alone is enough to uniquely identify rows. Adding 'Name' introduces a redundant attribute, so it is a Super Key, but not a Candidate Key (which must be minimal)."
          },
          {
            q: "What is the relation between Super, Candidate, and Primary keys?",
            a: "Super Keys ⊃ Candidate Keys ⊃ Primary Key."
          }
        ],
        realWorldExample: "In a citizen registry, {Aadhaar_No, Favorite_Food} is a Super Key. Aadhaar Card alone is enough, but adding favorite food doesn't break uniqueness—it's just redundant.",
        memoryTrick: "💡 A Super Key is like identifying someone by their DNA AND their shirt color. The shirt color is redundant, but the overall combo still identifies them uniquely!"
      }
    ]
  },
  {
    id: 2,
    title: "Module 2 – Database Commands",
    topics: [
      {
        id: "create-database",
        title: "CREATE DATABASE",
        definition: "CREATE DATABASE is a DDL command used to allocate memory and initialize a new database catalog namespace in the SQL server.",
        whyUse: "It is the starting step of any project; you must create a database before you can create tables or add records.",
        syntax: "CREATE DATABASE database_name;",
        example: "CREATE DATABASE campus_placements;",
        output: {
          headers: ["Query Status"],
          rows: [
            ["Query OK, 1 row affected (0.01 sec)"]
          ]
        },
        interviewNotes: "⭐ In some RDBMS like PostgreSQL, database creation initiates catalog schemas and physical tablespaces. Collation (character encoding rules) can be configured here.",
        commonMistakes: "Creating a database that already exists without checks, causing errors. Always use 'IF NOT EXISTS'.",
        quickRevision: "CREATE DATABASE = Allocates catalog folder. Use IF NOT EXISTS to prevent crashes.",
        questions: [
          {
            q: "How to create a database only if it doesn't already exist?",
            a: "Use: `CREATE DATABASE IF NOT EXISTS db_name;`"
          },
          {
            q: "What is collation in database creation?",
            a: "Collation defines rules for character sets, character sorting, and case-sensitivity comparisons (e.g. `utf8_general_ci`)."
          }
        ],
        realWorldExample: "Setting up a clean folder on your hard drive to store all records for your new startup.",
        memoryTrick: "💡 CREATE DATABASE is like buying a brand new blank binder folder before writing any notes!"
      },
      {
        id: "drop-database",
        title: "DROP DATABASE",
        definition: "DROP DATABASE is a DDL command that permanently deletes a database, including all tables, indexes, views, and data stored within it.",
        whyUse: "It is used during cleanups or schema resets to free up server disk space.",
        syntax: "DROP DATABASE database_name;",
        example: "DROP DATABASE temp_placement_data;",
        output: {
          headers: ["Query Status"],
          rows: [
            ["Query OK, 0 rows affected (0.05 sec)"]
          ]
        },
        interviewNotes: "⚠️ DROP DATABASE is destructive and irreversible! In real-world enterprise databases, access to drop databases is restricted to DBA admins.",
        commonMistakes: "Running DROP DATABASE on production! (Always double-check context). Also, dropping without 'IF EXISTS' will fail if the DB isn't there.",
        quickRevision: "DROP DATABASE = Deletes database and all tables. Irreversible. Use IF EXISTS.",
        questions: [
          {
            q: "Can you recover a database after running DROP DATABASE?",
            a: "No, SQL does not have a Recycle Bin. It can only be recovered if you have a database backup (SQL Dump)."
          },
          {
            q: "What happens to active connections when a database is dropped?",
            a: "Most RDBMS reject the command if there are active locks, or terminate connection sessions pointing to the database."
          }
        ],
        realWorldExample: "Throwing your entire paper binder folder into the fire. Everything inside is gone forever.",
        memoryTrick: "💡 DROP is like the nuclear button—one press and the entire building (database) is vaporized!"
      },
      {
        id: "use-database",
        title: "USE DATABASE",
        definition: "The USE command sets the current default database schema for all subsequent SQL statements in the session.",
        whyUse: "It saves you from writing long qualified table paths (e.g., `db_name.table_name`) in every query.",
        syntax: "USE database_name;",
        example: "USE campus_placements;",
        output: {
          headers: ["Query Status"],
          rows: [
            ["Database changed"]
          ]
        },
        interviewNotes: "⭐ USE is a session-level state command. It does not modify physical database catalog files; it only points your client connection pointer to the target database schema.",
        commonMistakes: "Forgetting to run USE after starting a new terminal connection, resulting in 'No database selected' errors.",
        quickRevision: "USE = Sets default schema pointer. Does not modify data.",
        questions: [
          {
            q: "What happens if you run a query without selecting a database?",
            a: "The parser returns an error stating 'No database selected' unless you use fully qualified table names: `SELECT * FROM db_name.table_name;`"
          },
          {
            q: "Is USE an ANSI SQL standard command?",
            a: "No, it is a helper command supported by CLI tools (like MySQL, SQLite, Hive). In standard SQL, schema switching is done via connection parameters."
          }
        ],
        realWorldExample: "Opening a specific binder folder and putting it on your desk so you can write notes directly into it.",
        memoryTrick: "💡 USE is like entering a room—once inside, you can just call out names (tables) without specifying the street address!"
      },
      {
        id: "show-databases",
        title: "SHOW DATABASES",
        definition: "SHOW DATABASES is a metadata query command that lists all databases schemas available on the current database server instance.",
        whyUse: "It is used to check schema names and verify successful creation/deletion of databases.",
        syntax: "SHOW DATABASES;",
        example: "SHOW DATABASES;",
        output: {
          headers: ["Database"],
          rows: [
            ["information_schema"],
            ["campus_placements"],
            ["mysql"],
            ["performance_schema"]
          ]
        },
        interviewNotes: "⭐ The list returned by SHOW DATABASES depends on the user permissions. If your user account doesn't have read access to a schema, it won't show up in the list.",
        commonMistakes: "Confusing SHOW DATABASES (lists schemas) with SHOW TABLES (lists tables inside the selected schema).",
        quickRevision: "SHOW DATABASES = Lists all database folders on server. Permission dependent.",
        questions: [
          {
            q: "Where does the database engine read information to show databases?",
            a: "It queries the internal data dictionary schema (like `INFORMATION_SCHEMA.SCHEMATA`)."
          },
          {
            q: "What is `information_schema`?",
            a: "A system-created database schema that contains metadata about all other databases, tables, columns, and permissions on the server."
          }
        ],
        realWorldExample: "Looking at a library catalog to see what genres of books are available on the shelves.",
        memoryTrick: "💡 SHOW DATABASES is like asking a robot, 'Show me all the notebook binders currently on the shelf!'"
      }
    ]
  },
  {
    id: 3,
    title: "Module 3 – Table Commands",
    topics: [
      {
        id: "create-table",
        title: "CREATE TABLE",
        definition: "CREATE TABLE is a DDL command used to define the schema layout of a new table: columns, data types, and integrity constraints.",
        whyUse: "It designs the structural layout of where data records will reside.",
        syntax: "CREATE TABLE table_name (\n    col1 data_type constraint,\n    col2 data_type constraint,\n    ...\n);",
        example: "CREATE TABLE Students (\n    roll_no INT PRIMARY KEY,\n    name VARCHAR(50) NOT NULL,\n    email VARCHAR(50) UNIQUE,\n    age INT CHECK (age >= 17)\n);",
        output: {
          headers: ["Query Status"],
          rows: [
            ["Query OK, 0 rows affected (0.02 sec)"]
          ]
        },
        interviewNotes: "⭐ You can create a table by copying the structure of another table using: `CREATE TABLE new_table AS SELECT * FROM old_table WHERE 1=0;`",
        commonMistakes: "Forgetting to comma-separate columns, or placing a trailing comma after the last column definition (causes syntax error).",
        quickRevision: "CREATE TABLE = Sets column blue-prints. Set data types and constraints early.",
        questions: [
          {
            q: "What is CTAS?",
            a: "Create Table As Select (CTAS). It creates a new table and populates it with data from an existing table query. Example: `CREATE TABLE high_performers AS SELECT * FROM students WHERE gpa > 9.0;`"
          },
          {
            q: "How do you specify default values for a column during creation?",
            a: "Use the `DEFAULT` keyword. Example: `joined_date DATE DEFAULT CURRENT_DATE`"
          }
        ],
        realWorldExample: "Drawing columns with headers (Roll No, Name, GPA) on a blank page of a notebook.",
        memoryTrick: "💡 CREATE TABLE is like planning a grid on paper—you draw the headers and define rules before filling in rows."
      },
      {
        id: "alter-table",
        title: "ALTER TABLE",
        definition: "ALTER TABLE is a DDL command used to modify the structure of an existing database table (adding, dropping, or renaming columns/constraints).",
        whyUse: "Over time, business requirements change. ALTER allows adapting the database schema without losing existing data.",
        syntax: "-- Add Column:\nALTER TABLE table ADD col data_type;\n-- Drop Column:\nALTER TABLE table DROP COLUMN col;\n-- Modify Column Type:\nALTER TABLE table MODIFY COLUMN col new_data_type;",
        example: "ALTER TABLE Students ADD phone_no VARCHAR(15);\nALTER TABLE Students DROP COLUMN age;",
        output: {
          headers: ["Query Status"],
          rows: [
            ["Query OK, 0 rows affected (0.03 sec)", "Records: 0  Duplicates: 0  Warnings: 0"]
          ]
        },
        interviewNotes: "⭐ Performance Warning! In large databases, running ALTER TABLE can lock the table, blocking incoming read/write transactions. Use caution in production.",
        commonMistakes: "Trying to modify a column to a smaller size or incompatible data type when it already contains long data values (causes truncation/casting error).",
        quickRevision: "ALTER TABLE = Modifies schema columns/constraints. Can add, drop, or modify.",
        questions: [
          {
            q: "How to add a NOT NULL column to a table that already has rows?",
            a: "You must add it with a DEFAULT value, or add it as nullable, fill in values for all rows, and then ALTER to set NOT NULL."
          },
          {
            q: "Does DROP COLUMN free up space immediately?",
            a: "Usually, space is not reclaimed immediately. The engine marks columns as deleted, and space is freed later during compaction/maintenance."
          }
        ],
        realWorldExample: "Adding a new margin column on your printed notes page using a ruler to write 'Teacher's Feedback'.",
        memoryTrick: "💡 ALTER is plastic surgery for your table schema—reshape columns without deleting the person (data)!"
      },
      {
        id: "rename-table",
        title: "RENAME TABLE",
        definition: "RENAME TABLE is a DDL command used to change the name of an existing table to a new identifier.",
        whyUse: "Used when refactoring database designs, cleaning up naming conventions, or swapping staging and production tables.",
        syntax: "RENAME TABLE old_name TO new_name;",
        example: "RENAME TABLE Students TO Placement_Candidates;",
        output: {
          headers: ["Query Status"],
          rows: [
            ["Query OK, 0 rows affected (0.01 sec)"]
          ]
        },
        interviewNotes: "⭐ RENAME TABLE is atomic in most databases. If you rename multiple tables in one command, the operation runs in a single transaction (e.g. `RENAME TABLE t1 TO t1_old, t1_new TO t1`).",
        commonMistakes: "Renaming a table without updating downstream views, stored procedures, or backend application queries, which will immediately break.",
        quickRevision: "RENAME TABLE = Renames table identifier. Atomic. Fast metadata change.",
        questions: [
          {
            q: "Is `RENAME TABLE` standard SQL?",
            a: "It is supported by MySQL and Oracle. SQL Server uses the system procedure: `EXEC sp_rename 'old_name', 'new_name';`"
          },
          {
            q: "What happens to active locks during a RENAME?",
            a: "The table must not have active transactions or locks; the command will block until locks are released."
          }
        ],
        realWorldExample: "Using correction tape to rewrite the title header of a notebook page.",
        memoryTrick: "💡 RENAME is just swapping the label on the table box—what's inside stays exactly the same!"
      },
      {
        id: "drop-table",
        title: "DROP TABLE",
        definition: "DROP TABLE is a DDL command that deletes a table structure along with all its data, indexes, triggers, and constraints permanently.",
        whyUse: "It is used when a table is no longer needed and its records are obsolete.",
        syntax: "DROP TABLE table_name;",
        example: "DROP TABLE High_Performers;",
        output: {
          headers: ["Query Status"],
          rows: [
            ["Query OK, 0 rows affected (0.02 sec)"]
          ]
        },
        interviewNotes: "⭐ DROP TABLE vs DELETE: DROP removes the table structure and its rows. It is a DDL command, cannot be rolled back (in some databases), and releases disk space instantly.",
        commonMistakes: "Dropping a table that is referenced by a Foreign Key constraint in another table. It will fail unless CASCADE or DROP FK is run first.",
        quickRevision: "DROP TABLE = Deletes data + structure. DDL. Irreversible. Use IF EXISTS.",
        questions: [
          {
            q: "Can you drop a table if it is referenced by a Foreign Key?",
            a: "No, the database will block the drop to protect referential integrity. You must drop the child table or drop the foreign key constraint first."
          },
          {
            q: "What is the difference between DROP and TRUNCATE?",
            a: "DROP deletes schema AND data. TRUNCATE deletes data/rows only, keeping the schema structure intact."
          }
        ],
        realWorldExample: "Tearing a page out of your notebook and shredding it in a paper shredder. Structure and text are gone.",
        memoryTrick: "💡 DROP table means dropping the entire table out of the window—the table frame and all papers on it are destroyed!"
      },
      {
        id: "truncate-table",
        title: "TRUNCATE TABLE",
        definition: "TRUNCATE TABLE is a DDL command that quickly removes all rows from a table, resetting auto-increment counters, while keeping the structure intact.",
        whyUse: "It is much faster than DELETE because it deallocates the table's data pages on disk directly instead of logging row-by-row deletes.",
        syntax: "TRUNCATE TABLE table_name;",
        example: "TRUNCATE TABLE Temp_Records;",
        output: {
          headers: ["Query Status"],
          rows: [
            ["Query OK, 0 rows affected (0.01 sec)"]
          ]
        },
        interviewNotes: "⭐ TRUNCATE vs DELETE: 1. TRUNCATE is DDL, DELETE is DML. 2. TRUNCATE does not trigger DELETE triggers. 3. TRUNCATE resets auto-increment keys. 4. TRUNCATE cannot have a WHERE clause.",
        commonMistakes: "Using TRUNCATE when you want to execute rollback testing. TRUNCATE cannot be rolled back easily in MySQL (auto-commits).",
        quickRevision: "TRUNCATE = Faster delete all. DDL. Resets auto-increment. Keep schema.",
        questions: [
          {
            q: "Why is TRUNCATE faster than DELETE?",
            a: "DELETE logs every row deleted in the transaction log, allowing rollback. TRUNCATE deallocates data pages directly, writing minimal log records."
          },
          {
            q: "Can you TRUNCATE a table with foreign key references?",
            a: "No, even if the referencing table is empty, TRUNCATE is blocked in many databases. You must disable constraints or drop references first."
          }
        ],
        realWorldExample: "Erasing all pencil writing off a ruled notebook page. The lines/grid remain, but all content is wiped clean.",
        memoryTrick: "💡 TRUNCATE is the 'Factory Reset' button for your table's data, keeping the outer shell intact."
      },
      {
        id: "describe-table",
        title: "DESCRIBE TABLE",
        definition: "DESCRIBE (or DESC) is a query command used to inspect the structure/metadata schema of a table, displaying column types, null status, and keys.",
        whyUse: "Helps developers verify constraint setups, look up column names, and check data types before writing queries.",
        syntax: "DESCRIBE table_name;\n-- OR\nDESC table_name;",
        example: "DESCRIBE Students;",
        output: {
          headers: ["Field", "Type", "Null", "Key", "Default", "Extra"],
          rows: [
            ["roll_no", "int", "NO", "PRI", "NULL", "auto_increment"],
            ["name", "varchar(50)", "NO", "", "NULL", ""],
            ["email", "varchar(50)", "YES", "UNI", "NULL", ""]
          ]
        },
        interviewNotes: "⭐ MySQL uses `DESCRIBE`. PostgreSQL uses `\\d table_name` in CLI. SQL Server uses system procedure `sp_help 'table_name'`. Standard ANSI SQL queries the `INFORMATION_SCHEMA.COLUMNS` table.",
        commonMistakes: "Confusing DESCRIBE (metadata check) with DESC in ORDER BY (sort descending). The parser distinguishes them by placement.",
        quickRevision: "DESCRIBE = Checks table columns, constraints, data types. Also written as DESC.",
        questions: [
          {
            q: "How to see the query used to create a table in MySQL?",
            a: "Use the command: `SHOW CREATE TABLE table_name;`"
          },
          {
            q: "What does the 'Key' column in DESCRIBE output indicate?",
            a: "PRI indicates Primary Key. UNI indicates Unique Key. MUL indicates Multiple occurrences allowed (a non-unique index)."
          }
        ],
        realWorldExample: "Reading the specs sheet of a laptop to see its RAM, processor, and ports before buying it.",
        memoryTrick: "💡 DESCRIBE is like an X-Ray scan of your table structure—revealing the bones (columns) without looking at the skin (data)!"
      }
    ]
  },
  {
    id: 4,
    title: "Module 4 – DML Commands",
    topics: [
      {
        id: "insert",
        title: "INSERT",
        definition: "INSERT is a DML command used to add new rows of data into an existing table.",
        whyUse: "It is the primary way to populate databases with actual transaction records and entities.",
        syntax: "-- Syntax 1 (Safe - specifying columns):\nINSERT INTO table (col1, col2) VALUES (val1, val2);\n-- Syntax 2 (Positional - columns implicit):\nINSERT INTO table VALUES (val1, val2, ...);",
        example: "INSERT INTO Students (roll_no, name, email) \nVALUES (101, 'Aman Verma', 'aman@placement.com');",
        output: {
          headers: ["Query Status"],
          rows: [
            ["Query OK, 1 row affected (0.01 sec)"]
          ]
        },
        interviewNotes: "⭐ Bulk insertion: You can insert multiple rows at once to reduce connection roundtrips: `INSERT INTO table VALUES (r1_c1, r1_c2), (r2_c1, r2_c2), ...;`",
        commonMistakes: "Omitting columns when using positional INSERT (Syntax 2). If the table structure changes in the future, the positional insert query will break immediately.",
        quickRevision: "INSERT = Adds new rows. Always list target columns explicitly for safer code.",
        questions: [
          {
            q: "How to insert data from one table to another?",
            a: "Use `INSERT INTO target_table SELECT * FROM source_table WHERE condition;` (Insert Into Select)."
          },
          {
            q: "What happens if a column is omitted in an INSERT statement?",
            a: "It is populated with its default value (if configured) or NULL. If it is NOT NULL and has no default, the database returns an error."
          }
        ],
        realWorldExample: "Writing a new row of details for a new candidate who registered at the placement office.",
        memoryTrick: "💡 INSERT is like slipping a new business card into an index slot of a card holder!"
      },
      {
        id: "update",
        title: "UPDATE",
        definition: "UPDATE is a DML command used to modify existing records in a table based on conditions.",
        whyUse: "Used when values change (e.g. updating student GPA, updating order statuses, or user password resets).",
        syntax: "UPDATE table_name \nSET column1 = value1, column2 = value2 \nWHERE condition;",
        example: "UPDATE Students \nSET gpa = 9.8 \nWHERE roll_no = 101;",
        output: {
          headers: ["Query Status"],
          rows: [
            ["Query OK, 1 row affected (0.01 sec)", "Rows matched: 1  Changed: 1  Warnings: 0"]
          ]
        },
        interviewNotes: "⚠️ Interview Alert! Forgetting the WHERE clause in an UPDATE statement will modify EVERY SINGLE ROW in the table! This is a classic career-ending mistake.",
        commonMistakes: "Updating without checking affected rows first. Run a SELECT first with the same WHERE clause to verify what will be updated.",
        quickRevision: "UPDATE = Modifies values in rows. ALWAYS write the WHERE clause first to avoid global updates.",
        questions: [
          {
            q: "Can you update multiple columns in a single UPDATE query?",
            a: "Yes, separate them with commas. Example: `UPDATE Students SET gpa = 9.0, email = 'new@mail.com' WHERE id = 101;`"
          },
          {
            q: "What is safe updates mode in MySQL?",
            a: "A safety setting (`sql_safe_updates`) that prevents running UPDATE or DELETE statements without specifying a key column in the WHERE clause."
          }
        ],
        realWorldExample: "Using an eraser to wipe out an old phone number in a student register and rewriting their new mobile number.",
        memoryTrick: "💡 UPDATE is like editing a field on a user profile web form—always specify WHOSE profile (WHERE) you are editing!"
      },
      {
        id: "delete",
        title: "DELETE",
        definition: "DELETE is a DML command used to remove one or more existing rows from a table based on conditions.",
        whyUse: "Used to remove obsolete records (e.g. canceling an order, or removing a student who dropped out).",
        syntax: "DELETE FROM table_name WHERE condition;",
        example: "DELETE FROM Students WHERE roll_no = 101;",
        output: {
          headers: ["Query Status"],
          rows: [
            ["Query OK, 1 row affected (0.01 sec)"]
          ]
        },
        interviewNotes: "⭐ DELETE vs TRUNCATE: 1. DELETE is DML and can be rolled back (inside a transaction). 2. It triggers triggers. 3. It scans rows, making it slower for entire tables. 4. You can use WHERE.",
        commonMistakes: "Forgetting the WHERE clause in DELETE, which wipes all rows in the table but leaves the table layout (schema) intact.",
        quickRevision: "DELETE = Removes rows. DML. Can rollback. Triggers execute. Use WHERE.",
        questions: [
          {
            q: "How does DELETE affect the auto-increment value of a Primary Key?",
            a: "DELETE does not reset the auto-increment counter. The next inserted row will continue from where it left off, leaving a gap where the deleted ID was."
          },
          {
            q: "Can you delete rows from multiple tables using JOIN inside a DELETE?",
            a: "Yes, many RDBMS support multi-table delete syntax where you join tables and specify which table's rows to drop."
          }
        ],
        realWorldExample: "Using white-out to completely cross out a candidate's row from the registers because they left the college.",
        memoryTrick: "💡 DELETE is like tearing a single sticky note off your wall—the wall stays, but the note is gone."
      }
    ]
  },
  {
    id: 5,
    title: "Module 5 – Querying Data",
    topics: [
      {
        id: "select",
        title: "SELECT",
        definition: "SELECT is the fundamental DQL command used to retrieve data records from one or more tables in a database.",
        whyUse: "It is the most frequently used SQL command, forming the core of all read actions in backend applications.",
        syntax: "SELECT col1, col2 FROM table_name;\n-- Or select all columns (discouraged in prod):\nSELECT * FROM table_name;",
        example: "SELECT name, gpa FROM Students;",
        output: {
          headers: ["name", "gpa"],
          rows: [
            ["Rahul Sharma", "8.90"],
            ["Neha Sen", "9.20"],
            ["Aman Gupta", "7.80"]
          ]
        },
        interviewNotes: "⭐ Under the hood: The SQL parsing engine executes SELECT last (or second to last, before LIMIT/OFFSET) in the order of execution. FROM and JOIN are executed first!",
        commonMistakes: "Relying on SELECT * in application code. If columns are added/removed in the schema, it can break column index mapping in backend APIs.",
        quickRevision: "SELECT = Reads data. Specify exact columns. Execute sequence: FROM -> WHERE -> SELECT.",
        questions: [
          {
            q: "What is the logical order of query execution?",
            a: "1. FROM/JOIN, 2. WHERE, 3. GROUP BY, 4. HAVING, 5. SELECT, 6. DISTINCT, 7. ORDER BY, 8. LIMIT."
          },
          {
            q: "Can you use SELECT without a FROM clause?",
            a: "Yes, to evaluate expressions or call system functions. Example: `SELECT 1 + 1;` or `SELECT NOW();` (In Oracle, you must select from `DUAL` table)."
          }
        ],
        realWorldExample: "Searching a contacts app on your phone to retrieve and read your friend's phone number.",
        memoryTrick: "💡 SELECT is like pointing a flashlight at specific items on a shelf and bringing them to your view!"
      },
      {
        id: "distinct",
        title: "DISTINCT",
        definition: "The DISTINCT keyword is used inside a SELECT clause to filter out duplicate rows, returning only unique values.",
        whyUse: "Used when compiling clean directories (e.g. list of unique departments, active states, or unique countries of users).",
        syntax: "SELECT DISTINCT column1, column2 FROM table_name;",
        example: "SELECT DISTINCT branch FROM Students;",
        output: {
          headers: ["branch"],
          rows: [
            ["CSE"],
            ["ECE"],
            ["MECH"]
          ]
        },
        interviewNotes: "⭐ DISTINCT operates on the COMBINATION of columns listed. `SELECT DISTINCT col1, col2` returns rows where the combined pair (col1, col2) is unique, not col1 alone.",
        commonMistakes: "Using DISTINCT unnecessarily. Finding uniqueness requires sorting/hashing under the hood, which can slow down large queries.",
        quickRevision: "DISTINCT = Filters duplicates. Evaluated after SELECT. Affects all listed columns.",
        questions: [
          {
            q: "Does SELECT DISTINCT group duplicate NULL values?",
            a: "Yes. If there are multiple NULLs in the target column, DISTINCT treats them as duplicates and returns a single NULL row."
          },
          {
            q: "Is DISTINCT functionally similar to GROUP BY?",
            a: "Yes, `SELECT DISTINCT col` is internally executed similarly to `SELECT col FROM table GROUP BY col` by most database query optimizers."
          }
        ],
        realWorldExample: "Going through a stack of survey sheets and making a list of unique cities represented by the participants, ignoring repeated cities.",
        memoryTrick: "💡 DISTINCT is like a filter that stops repeat entrants—once a value passes, copycats are blocked!"
      },
      {
        id: "where",
        title: "WHERE",
        definition: "The WHERE clause is used to filter records, extracting only those rows that satisfy a specified boolean condition.",
        whyUse: "It restricts the dataset returned by queries, keeping databases high-performance by avoiding loading irrelevant data.",
        syntax: "SELECT columns FROM table WHERE condition;",
        example: "SELECT name, gpa FROM Students WHERE gpa >= 9.0;",
        output: {
          headers: ["name", "gpa"],
          rows: [
            ["Neha Sen", "9.20"]
          ]
        },
        interviewNotes: "⭐ The WHERE clause cannot contain aggregate functions! `WHERE gpa > AVG(gpa)` is illegal. For filtering aggregate results, you must use the HAVING clause.",
        commonMistakes: "Writing string literal values in WHERE without quotes. Text/Dates must be wrapped in single quotes (e.g. `WHERE branch = 'CSE'`).",
        quickRevision: "WHERE = Row filter. Executed BEFORE SELECT. Cannot use aggregate functions directly.",
        questions: [
          {
            q: "Why can't aggregate functions be used in the WHERE clause?",
            a: "Because WHERE filters rows before aggregate calculations are computed. The correct syntax is: `WHERE AVG(salary) > 50000;` - this is incorrect! Correct: `GROUP BY dept HAVING AVG(salary) > 50000;`."
          },
          {
            q: "How to filter for a range using WHERE?",
            a: "Use comparison operators: `WHERE age >= 18 AND age <= 25` or `WHERE age BETWEEN 18 AND 25`."
          }
        ],
        realWorldExample: "A recruiter scanning a pile of placement applications and keeping only the ones that have a GPA of 9.0 or higher.",
        memoryTrick: "💡 WHERE is the bouncer standing at the gate of the table—only rows that answer 'Yes' to the password query get through!"
      },
      {
        id: "order-by",
        title: "ORDER BY",
        definition: "The ORDER BY clause is used to sort the result set in ascending (default) or descending order based on one or more columns.",
        whyUse: "Used to present data in structured lists (e.g., sorting leaderboards by score, sorting directories alphabetically, or transactions by date).",
        syntax: "SELECT columns FROM table \nORDER BY col1 [ASC|DESC], col2 [ASC|DESC];",
        example: "SELECT name, gpa FROM Students ORDER BY gpa DESC, name ASC;",
        output: {
          headers: ["name", "gpa"],
          rows: [
            ["Neha Sen", "9.20"],
            ["Rahul Sharma", "8.90"],
            ["Aman Gupta", "7.80"]
          ]
        },
        interviewNotes: "⭐ Sorting is resource-intensive! If sorting large un-indexed datasets, the RDBMS must perform a 'File Sort' in temp files on disk. Always try to index sorted columns.",
        commonMistakes: "Assuming rows are returned in insertion order if ORDER BY is omitted. SQL makes no guarantee of ordering without ORDER BY.",
        quickRevision: "ORDER BY = Sorts output. ASC (default) or DESC. Can sort by multiple columns.",
        questions: [
          {
            q: "Where are NULL values placed in sorted results?",
            a: "In MySQL, NULLs are treated as the lowest values (first in ASC, last in DESC). In Oracle/PostgreSQL, you can specify: `ORDER BY col DESC NULLS LAST`."
          },
          {
            q: "Can you sort by a column that is not in the SELECT list?",
            a: "Yes, as long as it exists in the tables queried, you can sort by it (unless DISTINCT is used)."
          }
        ],
        realWorldExample: "A scoreboard in a gaming application sorting players by points from highest to lowest, and alphabetically for tie-breaks.",
        memoryTrick: "💡 ORDER BY is like lining up kids in class by height—tallest at the back (DESC) or front (ASC)!"
      },
      {
        id: "limit",
        title: "LIMIT / OFFSET",
        definition: "The LIMIT clause restricts the maximum number of rows returned by a query, while OFFSET skips a specified number of rows before starting to return data.",
        whyUse: "Essential for implementing page navigation (pagination) on websites, preventing loading millions of rows at once.",
        syntax: "SELECT columns FROM table \nORDER BY col LIMIT count OFFSET offset_val;",
        example: "-- Get the top 2 highest scoring students\nSELECT name, gpa FROM Students ORDER BY gpa DESC LIMIT 2;",
        output: {
          headers: ["name", "gpa"],
          rows: [
            ["Neha Sen", "9.20"],
            ["Rahul Sharma", "8.90"]
          ]
        },
        interviewNotes: "⭐ To find the N-th highest value (e.g. 2nd highest salary): Sort DESC, set LIMIT 1, and OFFSET N-1. Query: `SELECT salary FROM employees ORDER BY salary DESC LIMIT 1 OFFSET 1;`",
        commonMistakes: "Using LIMIT without ORDER BY. Without sorting, the 'top' rows returned can be random, non-deterministic rows.",
        quickRevision: "LIMIT = Max rows. OFFSET = Skip rows. Crucial for pagination. Top-N queries.",
        questions: [
          {
            q: "What is the equivalent of LIMIT in SQL Server and Oracle?",
            a: "SQL Server uses: `SELECT TOP N columns`. Oracle uses: `FETCH FIRST N ROWS ONLY`."
          },
          {
            q: "How to query page 3 of a table if page size is 10?",
            a: "Set `LIMIT 10 OFFSET 20` (skips the first 2 pages/20 rows, takes next 10)."
          }
        ],
        realWorldExample: "Google Search showing you only 10 results per page, with a 'Next' button to load the next page (OFFSET 10).",
        memoryTrick: "💡 LIMIT is like a guest limit at a party—once the count is reached, the door is shut!"
      },
      {
        id: "alias",
        title: "ALIAS (AS)",
        definition: "An Alias is a temporary name assigned to a table or column in a query to make column headings more readable or table joins cleaner.",
        whyUse: "It shortens queries (reducing code length during joins) and renaming computed columns (like sum or average columns).",
        syntax: "-- Column Alias:\nSELECT col AS alias_name FROM table;\n-- Table Alias:\nSELECT t.col FROM table AS t;",
        example: "SELECT name AS student_name, gpa * 10 AS percentage \nFROM Students s;",
        output: {
          headers: ["student_name", "percentage"],
          rows: [
            ["Rahul Sharma", "89.00"],
            ["Neha Sen", "92.00"],
            ["Aman Gupta", "78.00"]
          ]
        },
        interviewNotes: "⭐ Execution order catch: You cannot use column aliases inside the WHERE clause! This is because WHERE executes *before* the SELECT clause names the aliases.",
        commonMistakes: "Trying to do: `SELECT name AS n FROM students WHERE n = 'Aman'`. This fails! Use the original column name in WHERE: `WHERE name = 'Aman'`.",
        quickRevision: "ALIAS = Temporary nickname (AS). Column alias renamed output. Table alias shortens joins.",
        questions: [
          {
            q: "Is the `AS` keyword mandatory for aliasing?",
            a: "No, `AS` is optional. `SELECT name n FROM students` works. However, using `AS` is recommended for code readability."
          },
          {
            q: "Can table aliases be used in SELECT after the table name is defined in FROM?",
            a: "Yes, even though SELECT is written first, FROM is executed first, so the alias is active and usable in SELECT."
          }
        ],
        realWorldExample: "Renaming a system generated column heading like `SUM(sales_amount)` to `Total_Revenue` in an executive sales report.",
        memoryTrick: "💡 Alias is like writing a nickname on a name tag—it doesn't change your legal name (schema), just how people call you today!"
      }
    ]
  },
  {
    id: 6,
    title: "Module 6 – Operators",
    topics: [
      {
        id: "arithmetic-operators",
        title: "Arithmetic Operators",
        definition: "Arithmetic operators (`+`, `-`, `*`, `/`, `%`) perform mathematical operations on numeric data values in queries.",
        whyUse: "Used for real-time math calculations (e.g. calculating tax, discounts, GPAs, or converting currency units).",
        syntax: "SELECT col1 + col2, col1 * 0.18 FROM table_name;",
        example: "SELECT name, gpa, (gpa * 10) + 5 AS normalized_score FROM Students;",
        output: {
          headers: ["name", "gpa", "normalized_score"],
          rows: [
            ["Rahul Sharma", "8.90", "94.00"],
            ["Neha Sen", "9.20", "97.00"]
          ]
        },
        interviewNotes: "⭐ Division by Zero: In most SQL dialects, dividing a number by zero returns NULL or throws a runtime error. Use NULLIF(denominator, 0) to prevent crashes.",
        commonMistakes: "Assuming math operators modify the database table data. They only calculate values dynamically for the query output.",
        quickRevision: "+, -, *, /, % (modulo). Always check for NULL values during math operations (x + NULL = NULL).",
        questions: [
          {
            q: "What happens if you perform arithmetic with a NULL value?",
            a: "Any arithmetic operation containing NULL evaluates to NULL. Example: `100 + NULL = NULL`."
          },
          {
            q: "How to handle NULLs in calculations to avoid getting NULL outputs?",
            a: "Use COALESCE or IFNULL to replace NULL with 0. Example: `gpa + COALESCE(bonus, 0)`."
          }
        ],
        realWorldExample: "A checkout system calculating the final price as `price - discount + tax` dynamically at the payment screen.",
        memoryTrick: "💡 Arithmetic operators are standard calculator keys—they perform calculations on values in a row."
      },
      {
        id: "comparison-operators",
        title: "Comparison Operators",
        definition: "Comparison operators (`=`, `!=` or `<>`, `>`, `<`, `>=`, `<=`) compare two values and return a boolean value (TRUE, FALSE, or UNKNOWN).",
        whyUse: "They form the basis of filters in WHERE and HAVING clauses, isolating targeted data records.",
        syntax: "SELECT * FROM table WHERE column >= value;\nSELECT * FROM table WHERE column != value;",
        example: "SELECT name FROM Students WHERE gpa >= 9.0 AND branch != 'MECH';",
        output: {
          headers: ["name"],
          rows: [
            ["Neha Sen"]
          ]
        },
        interviewNotes: "⭐ `<>` is the ANSI standard for 'Not Equal To', though `!=` is supported by almost all modern RDBMS. Prefer `<>` for portable enterprise-level SQL.",
        commonMistakes: "Using `=` to check for NULL values (e.g., `WHERE col = NULL`). This is a logic bug! You must use `IS NULL`.",
        quickRevision: "=, !=, <>, >, <, >=, <=. Compares values. Used inside WHERE clause filters.",
        questions: [
          {
            q: "What is the difference between `!=` and `<>`?",
            a: "Functionally, they are identical. `<>` is ANSI standard, while `!=` is non-standard but widely supported."
          },
          {
            q: "How do comparison operators compare string text?",
            a: "Strings are compared alphabetically (lexicographically) based on character encoding values. Example: `'Banana' > 'Apple'` is TRUE."
          }
        ],
        realWorldExample: "Checking if a user's typed password match the database hash, or verifying if product stock count is less than 5.",
        memoryTrick: "💡 Comparison operators are balance scales—they check if the left side is heavier, lighter, or equal to the right side!"
      },
      {
        id: "logical-operators",
        title: "Logical Operators",
        definition: "Logical operators (`AND`, `OR`, `NOT`) combine multiple search conditions in a WHERE or HAVING clause.",
        whyUse: "Allows expressing complex filtering criteria (e.g., matching students who are CSE AND have GPA > 8.0, OR ECE students who have GPA > 9.0).",
        syntax: "SELECT * FROM table WHERE cond1 AND cond2 OR cond3;\nSELECT * FROM table WHERE NOT cond1;",
        example: "SELECT name FROM Students WHERE (branch = 'CSE' OR branch = 'ECE') AND gpa >= 8.5;",
        output: {
          headers: ["name"],
          rows: [
            ["Rahul Sharma"],
            ["Neha Sen"]
          ]
        },
        interviewNotes: "⭐ Operator Precedence: `NOT` has the highest precedence, followed by `AND`, then `OR`. Always use parentheses to explicitly control order and avoid logic bugs!",
        commonMistakes: "Writing `WHERE branch = 'CSE' OR 'ECE'`. This is a syntax error or a logical bug. You must write out the full column comparison: `WHERE branch = 'CSE' OR branch = 'ECE'`.",
        quickRevision: "AND = Both true. OR = Either true. NOT = Inverts boolean. Use parenthesis.",
        questions: [
          {
            q: "What is Short-Circuit Evaluation in SQL logic?",
            a: "The query planner evaluates conditions in an order that minimizes work. If the first term in an AND is false, the second term may not be evaluated."
          },
          {
            q: "Evaluate: `TRUE OR (FALSE AND NULL)`",
            a: "`FALSE AND NULL` is UNKNOWN/NULL. `TRUE OR UNKNOWN` is TRUE. The final result is TRUE."
          }
        ],
        realWorldExample: "An flight search engine filtering flights that are Direct (NOT Layovers) AND cost less than $500.",
        memoryTrick: "💡 AND is a strict filter (both keys must turn), OR is relaxed (either key turns), NOT is a mirror swap (flip the result)!"
      },
      {
        id: "between",
        title: "BETWEEN",
        definition: "The BETWEEN operator filters rows whose column values fall within a specified range, inclusive of the boundary values.",
        whyUse: "Shorthand syntax that simplifies range checks for numbers, characters, and dates.",
        syntax: "SELECT columns FROM table WHERE column BETWEEN low_val AND high_val;",
        example: "SELECT name, gpa FROM Students WHERE gpa BETWEEN 8.0 AND 9.0;",
        output: {
          headers: ["name", "gpa"],
          rows: [
            ["Rahul Sharma", "8.90"]
          ]
        },
        interviewNotes: "⭐ Inclusive Bounds: `col BETWEEN A AND B` is equivalent to `col >= A AND col <= B`. It includes both A and B. Ensure bounds are ordered correctly: `BETWEEN low AND high`.",
        commonMistakes: "Using BETWEEN for date ranges without considering times. `BETWEEN '2026-07-01' AND '2026-07-02'` might exclude records on July 2nd with timestamp hours.",
        quickRevision: "BETWEEN = Range filter. Inclusive of endpoints. Equivalent to >= AND <=.",
        questions: [
          {
            q: "Is BETWEEN inclusive or exclusive?",
            a: "It is inclusive. The start and end values are included in the search results."
          },
          {
            q: "How do you check if a value is outside a range?",
            a: "Use: `WHERE column NOT BETWEEN low AND high`."
          }
        ],
        realWorldExample: "A tax system isolating employees whose annual salary falls between $50,000 and $80,000.",
        memoryTrick: "💡 BETWEEN is like a speed limit check—if your speed is right on the limit (min/max), you are still captured inside the zone!"
      },
      {
        id: "in",
        title: "IN",
        definition: "The IN operator checks if a column value matches any value in a specified list or returned by a subquery.",
        whyUse: "Avoids writing multiple OR conditions (e.g. `col = A OR col = B OR col = C`), making queries clean and readable.",
        syntax: "SELECT columns FROM table WHERE column IN (val1, val2, ...);\nSELECT columns FROM table WHERE column IN (SELECT col FROM other_table);",
        example: "SELECT name, branch FROM Students WHERE branch IN ('CSE', 'ECE', 'MECH');",
        output: {
          headers: ["name", "branch"],
          rows: [
            ["Rahul Sharma", "CSE"],
            ["Neha Sen", "ECE"],
            ["Aman Gupta", "MECH"]
          ]
        },
        interviewNotes: "⚠️ Warning: `NOT IN` with NULL values. If the list or subquery inside `NOT IN (val1, NULL)` contains a NULL, the entire query returns ZERO rows! Use `NOT EXISTS` instead.",
        commonMistakes: "Assuming `IN` is slow. Modern optimizers convert `IN` lists into join structures or hash indexes, making it highly efficient.",
        quickRevision: "IN = Match set lists. Replaces multiple OR. Watch out for NULLs with NOT IN.",
        questions: [
          {
            q: "Why does `NOT IN` return empty results if the set contains a NULL?",
            a: "Because `x NOT IN (y, NULL)` translates to `x != y AND x != NULL`. Since any comparison with NULL is UNKNOWN, the entire AND evaluates to UNKNOWN/FALSE."
          },
          {
            q: "What is the equivalent of `IN` using comparison operators?",
            a: "`col IN (1, 2)` is identical to `col = 1 OR col = 2`."
          }
        ],
        realWorldExample: "Filtering online clothing items where sizes are IN ('M', 'L', 'XL').",
        memoryTrick: "💡 IN is like a VIP checklist—if your name is anywhere on the list, you are allowed inside!"
      },
      {
        id: "like",
        title: "LIKE (Wildcards)",
        definition: "The LIKE operator is used in a WHERE clause to search for a specified pattern in a string column using wildcards.",
        whyUse: "Used for text search, keyword autocomplete, and pattern matches (like finding emails, names starting with a letter, or phone numbers).",
        syntax: "-- Wildcards:\n-- % represents zero, one, or multiple characters\n-- _ represents a single character\nSELECT * FROM table WHERE col LIKE 'pattern%';",
        example: "-- Find students whose names start with 'A'\nSELECT name FROM Students WHERE name LIKE 'A%';",
        output: {
          headers: ["name"],
          rows: [
            ["Aman Gupta"]
          ]
        },
        interviewNotes: "⭐ Performance Warning! 'Leading wildcard search' like `LIKE '%pattern'` cannot use standard B-Tree indexes, causing a full table scan. Avoid leading % on large tables.",
        commonMistakes: "Using `LIKE` when doing exact matches. For exact strings, `=` is faster and cleaner. For case-insensitive search, check collation or ILIKE.",
        quickRevision: "LIKE = Pattern match. % = wildcard characters, _ = one character. Avoid leading %.",
        questions: [
          {
            q: "How to search for a literal '%' or '_' in a LIKE query?",
            a: "Use an escape character. Example: `WHERE code LIKE 'A!_%' ESCAPE '!'` searches for strings starting with 'A_'."
          },
          {
            q: "What is the difference between LIKE and REGEXP/RLIKE?",
            a: "LIKE is simple wildcard matching (% and _). REGEXP supports full regular expressions (e.g. `^[a-z]+[0-9]$`), which are more powerful but slower."
          }
        ],
        realWorldExample: "A search bar on a blog finding posts containing '%SQL%' in their titles.",
        memoryTrick: "💡 '%' is like a wildcard joker in cards (matches anything of any length), '_' is like a single blank letter tile in Scrabble!"
      },
      {
        id: "is-null",
        title: "IS NULL",
        definition: "IS NULL is a comparison operator used to filter records that contain missing or unrecorded data (NULL values) in a specific column.",
        whyUse: "Allows checking for incomplete data profiles or empty transaction states.",
        syntax: "SELECT columns FROM table WHERE column IS NULL;",
        example: "SELECT name FROM Students WHERE email IS NULL;",
        output: {
          headers: ["name"],
          rows: [
            ["Rahul Sharma"]
          ]
        },
        interviewNotes: "⭐ Always remember: NULL is not a value, it is a state. Therefore, it is impossible for something to be 'equal' to a state. That's why `col = NULL` fails, and `IS NULL` is required.",
        commonMistakes: "Declaring columns with NOT NULL constraints and then writing queries checking `IS NULL` on them, which will always return zero results.",
        quickRevision: "IS NULL = Filters rows with missing values. Never use '=' with NULL.",
        questions: [
          {
            q: "Can you create an index on a nullable column?",
            a: "Yes. B-tree indexes can index NULL values in most modern databases, allowing quick lookups for `IS NULL` queries."
          },
          {
            q: "What does ISNULL() do?",
            a: "In MySQL, `ISNULL(expression)` is a function that returns 1 if expression is NULL, else 0. In SQL Server, it replaces NULLs: `ISNULL(col, default)`."
          }
        ],
        realWorldExample: "Checking for active orders that haven't been assigned a delivery agent yet (`WHERE driver_id IS NULL`).",
        memoryTrick: "💡 IS NULL is like checking a shelf space to see if it is empty. You don't ask, 'Does this empty space equal 5?', you just ask, 'Is it empty?'"
      },
      {
        id: "is-not-null",
        title: "IS NOT NULL",
        definition: "IS NOT NULL filters records to return only rows that contain valid, populated data values in the specified column.",
        whyUse: "Used to exclude incomplete profiles, ensuring calculations or listings only process complete records.",
        syntax: "SELECT columns FROM table WHERE column IS NOT NULL;",
        example: "SELECT name, email FROM Students WHERE email IS NOT NULL;",
        output: {
          headers: ["name", "email"],
          rows: [
            ["Neha Sen", "neha@placement.com"],
            ["Aman Gupta", "aman@placement.com"]
          ]
        },
        interviewNotes: "⭐ Optimizer check: When filtering `IS NOT NULL`, the database engine can quickly skip index segments containing nulls, speeding up execution.",
        commonMistakes: "Using `col != NULL`. This evaluates to UNKNOWN and will return an empty set. Always use `IS NOT NULL`.",
        quickRevision: "IS NOT NULL = Excludes missing values. Ensures fields contain actual data.",
        questions: [
          {
            q: "Is `col != NULL` logically equivalent to `col IS NOT NULL`?",
            a: "No, `col != NULL` evaluates to UNKNOWN for all rows, returning nothing. `col IS NOT NULL` successfully returns all rows that have values."
          },
          {
            q: "Can IS NOT NULL trigger index usage?",
            a: "Yes, if the column is indexed, the query planner can use index scans to retrieve values quickly."
          }
        ],
        realWorldExample: "A company newsletter mailing list script pulling only users who have registered email addresses (`WHERE email IS NOT NULL`).",
        memoryTrick: "💡 IS NOT NULL is a quality control inspector—if the box is empty (NULL), it gets thrown out; only packed boxes are shipped!"
      }
    ]
  },
  {
    id: 7,
    title: "Module 7 – Aggregate Functions",
    topics: [
      {
        id: "count",
        title: "COUNT",
        definition: "COUNT is an aggregate function that returns the number of rows matching the query criteria.",
        whyUse: "Used to calculate database stats (e.g. total users, total sales transactions, or number of products).",
        syntax: "COUNT(*) -- Counts all rows (including NULLs)\nCOUNT(column) -- Counts rows where column is NOT NULL\nCOUNT(DISTINCT column) -- Counts unique non-null values",
        example: "SELECT COUNT(*) AS total_students, COUNT(email) AS active_emails FROM Students;",
        output: {
          headers: ["total_students", "active_emails"],
          rows: [
            ["3", "2"]
          ]
        },
        interviewNotes: "⭐ COUNT(*) vs COUNT(col): COUNT(*) counts every single row in the table (highly optimized). COUNT(col) evaluates each row and skips NULL values, which is slower.",
        commonMistakes: "Writing COUNT(DISTINCT *) which is syntactically invalid. You can only count distinct on specific column lists.",
        quickRevision: "COUNT(*) = Counts everything. COUNT(col) = Counts non-nulls. COUNT(DISTINCT) = Counts unique.",
        questions: [
          {
            q: "What is the speed difference between COUNT(*) and COUNT(1) in MySQL?",
            a: "There is no speed difference. Modern SQL optimizers treat `COUNT(1)` exactly like `COUNT(*)` under the hood."
          },
          {
            q: "How to count unique branches in a student table?",
            a: "Use: `SELECT COUNT(DISTINCT branch) FROM students;`"
          }
        ],
        realWorldExample: "An admin page displaying the total count of registered candidates on the college placement portal.",
        memoryTrick: "💡 COUNT is the click-counter in an usher's hand—each person passing the door adds one click!"
      },
      {
        id: "sum",
        title: "SUM",
        definition: "SUM calculates and returns the mathematical total sum of all numeric values in a column.",
        whyUse: "Used for financial audits, total billing, and aggregating values (like total budget, total items sold, or total runtime).",
        syntax: "SELECT SUM(column) FROM table WHERE condition;",
        example: "SELECT SUM(salary) AS total_payroll FROM Employees;",
        output: {
          headers: ["total_payroll"],
          rows: [
            ["245000.00"]
          ]
        },
        interviewNotes: "⭐ If all rows in the filtered group are NULL, `SUM(column)` returns NULL, not 0! Wrap in `COALESCE(SUM(col), 0)` to guarantee a numeric return.",
        commonMistakes: "Trying to perform SUM on non-numeric columns like VARCHAR or DATE. This will fail with casting errors.",
        quickRevision: "SUM = Totals columns. Ignores NULLs. Returns NULL if all rows are NULL.",
        questions: [
          {
            q: "What does `SUM(DISTINCT salary)` do?",
            a: "It finds unique salaries first, and then adds them together. Repeating salaries are only added once."
          },
          {
            q: "How does SUM handle NULL values?",
            a: "It ignores them. For example, summing values 10, NULL, and 20 gives a total of 30."
          }
        ],
        realWorldExample: "A shopping cart page summing the prices of all items selected by the customer to display the checkout total.",
        memoryTrick: "💡 SUM is like a grocery checkout belt—every price tag gets scanned and added to the register total!"
      },
      {
        id: "avg",
        title: "AVG",
        definition: "AVG calculates and returns the arithmetic mean of all numeric values in a column, ignoring NULL values.",
        whyUse: "Used to compute statistical trends (e.g. average class grades, average monthly sales, or average product ratings).",
        syntax: "SELECT AVG(column) FROM table_name;",
        example: "SELECT AVG(gpa) AS class_average FROM Students;",
        output: {
          headers: ["class_average"],
          rows: [
            ["8.6333"]
          ]
        },
        interviewNotes: "⭐ Null omission effect: Since AVG ignores NULLs, the denominator is the count of non-null rows. If values are [10, NULL, 20], AVG is `(10+20)/2 = 15`. If you treat NULL as 0, average is `(10+0+20)/3 = 10`. Use `AVG(COALESCE(col, 0))` to change behavior.",
        commonMistakes: "Assuming AVG includes NULLs as zeros. It completely drops them from denominator, skewing averages in metrics like review stars.",
        quickRevision: "AVG = Sum / Count (non-nulls). Ignores NULL. Use COALESCE if NULL must represent 0.",
        questions: [
          {
            q: "How to calculate the true average including NULLs as 0?",
            a: "Use: `SELECT AVG(COALESCE(column, 0)) FROM table;`"
          },
          {
            q: "Can AVG be used with a GROUP BY clause?",
            a: "Yes, it calculates the average for each category group independently. Example: Average GPA per department."
          }
        ],
        realWorldExample: "A movie database calculating the average star rating of a movie from thousands of user reviews.",
        memoryTrick: "💡 AVG is the fair divider—adds all pizza slices and divides them among the *actual* hungry people present (skipping the absent NULLs)!"
      },
      {
        id: "min",
        title: "MIN",
        definition: "MIN returns the smallest numeric value, alphabetical string, or earliest date from a column.",
        whyUse: "Used to find lowest prices, earliest orders, or minimum grade cutoffs.",
        syntax: "SELECT MIN(column) FROM table_name;",
        example: "SELECT MIN(gpa) AS lowest_gpa FROM Students;",
        output: {
          headers: ["lowest_gpa"],
          rows: [
            ["7.80"]
          ]
        },
        interviewNotes: "⭐ MIN can be used on text columns. It returns the alphabetically first string (lexicographically lowest value). Example: MIN('Apple', 'Banana') = 'Apple'.",
        commonMistakes: "Using MIN without considering NULL. Like other aggregates, MIN ignores NULL. If all values are NULL, it returns NULL.",
        quickRevision: "MIN = Smallest value. Supports numbers, text, dates. Ignores NULL.",
        questions: [
          {
            q: "Can MIN use indexes?",
            a: "Yes, B-tree indexes are sorted. Finding the minimum is extremely fast (O(1)) since the optimizer just looks at the leftmost node of the B-Tree index."
          },
          {
            q: "How does MIN behave on a DATE column?",
            a: "It returns the oldest/earliest date in the set."
          }
        ],
        realWorldExample: "A travel portal sorting flights to find the lowest ticket price available.",
        memoryTrick: "💡 MIN is like limbo dancing—who can go the absolute lowest!"
      },
      {
        id: "max",
        title: "MAX",
        definition: "MAX returns the largest numeric value, alphabetical string, or latest date from a column.",
        whyUse: "Used to find highest salary, top score, or most recent activity timestamp.",
        syntax: "SELECT MAX(column) FROM table_name;",
        example: "SELECT MAX(gpa) AS highest_gpa FROM Students;",
        output: {
          headers: ["highest_gpa"],
          rows: [
            ["9.20"]
          ]
        },
        interviewNotes: "⭐ Like MIN, MAX is highly optimized by B-Tree indexes. The engine retrieves the rightmost leaf node in O(1) time without reading table data.",
        commonMistakes: "Assuming MAX only works on numbers. It works perfectly on dates (latest date) and text (alphabetically last string).",
        quickRevision: "MAX = Largest value. Optimized by index. Ignores NULL.",
        questions: [
          {
            q: "How does MAX behave on a VARCHAR column?",
            a: "It returns the alphabetically last string (e.g. MAX('Zebra', 'Apple') = 'Zebra')."
          },
          {
            q: "What is returned by MAX on an empty table?",
            a: "It returns NULL."
          }
        ],
        realWorldExample: "Finding the highest package offer received during a campus placement drive.",
        memoryTrick: "💡 MAX is like the high jump—who can reach the absolute peak!"
      }
    ]
  },
  {
    id: 8,
    title: "Module 8 – GROUP BY & HAVING",
    topics: [
      {
        id: "group-by-having",
        title: "GROUP BY & HAVING",
        definition: "GROUP BY groups rows sharing the same values into summary rows. HAVING is a filter clause applied to these aggregated groups.",
        whyUse: "Allows calculating summaries (like counts, averages, or sums) categorised by specific fields, and filtering out groups that don't meet thresholds.",
        syntax: "SELECT column, AGG_FUNC(col) \nFROM table \nWHERE row_conditions \nGROUP BY column \nHAVING group_conditions;",
        example: "SELECT branch, COUNT(*) AS student_count, AVG(gpa) AS avg_gpa \nFROM Students \nGROUP BY branch \nHAVING COUNT(*) >= 1;",
        output: {
          headers: ["branch", "student_count", "avg_gpa"],
          rows: [
            ["CSE", "1", "8.90"],
            ["ECE", "1", "9.20"],
            ["MECH", "1", "7.80"]
          ]
        },
        interviewNotes: "⭐ WHERE vs HAVING: WHERE filters individual rows *before* grouping. HAVING filters consolidated groups *after* grouping. HAVING can contain aggregate functions; WHERE cannot.",
        commonMistakes: "Including non-aggregated columns in SELECT that are not in the GROUP BY clause. This is a syntax error in standard SQL (SQL Standard SQL-92).",
        quickRevision: "GROUP BY = Groups categories. HAVING = Filters groups. Execute order: WHERE -> GROUP BY -> HAVING.",
        questions: [
          {
            q: "Can we use HAVING without GROUP BY?",
            a: "Yes, HAVING can be used without GROUP BY. The entire table is then treated as a single group, but it behaves like a WHERE clause (though WHERE is preferred)."
          },
          {
            q: "Why is `WHERE AVG(salary) > 50000` incorrect?",
            a: "Because WHERE filters rows before aggregate calculations are computed. The correct syntax is: `GROUP BY dept HAVING AVG(salary) > 50000;`"
          }
        ],
        realWorldExample: "Calculating the total sales for each product category (GROUP BY category) and keeping only categories that generated more than $10,000 (HAVING SUM(sales) > 10000).",
        memoryTrick: "💡 GROUP BY is like sorting colored M&Ms into bowls by color. HAVING is throwing away bowls containing less than 10 candies!"
      }
    ]
  },
  {
    id: 9,
    title: "Module 9 – Joins",
    topics: [
      {
        id: "inner-join",
        title: "INNER JOIN",
        definition: "INNER JOIN returns records that have matching values in both tables being joined.",
        whyUse: "It is the standard join used to merge related records across normalized tables (e.g. matching Orders with Customers).",
        syntax: "SELECT columns FROM tableA A \nINNER JOIN tableB B ON A.common_key = B.common_key;",
        example: "SELECT S.name, C.course_name \nFROM Students S \nINNER JOIN Enrollments E ON S.roll_no = E.student_id\nINNER JOIN Courses C ON E.course_id = C.course_id;",
        output: {
          headers: ["name", "course_name"],
          rows: [
            ["Rahul Sharma", "Database Systems"],
            ["Neha Sen", "Algorithms"]
          ]
        },
        interviewNotes: "⭐ INNER JOIN is the default join type. If you just write `JOIN`, the engine interprets it as `INNER JOIN`. If no match is found, rows are dropped from results.",
        commonMistakes: "Forgetting the `ON` condition, which turns the join into a CROSS JOIN (Cartesian product), matching every row of A with every row of B.",
        quickRevision: "INNER JOIN = Only returns matches. Rows without pairs are excluded.",
        questions: [
          {
            q: "What happens if there are duplicate join keys in tables?",
            a: "The join will generate matching rows for every duplicate key combination, resulting in a multiplication of rows."
          },
          {
            q: "Can you join more than two tables?",
            a: "Yes, you can chain multiple JOIN statements: TableA JOIN TableB ON ... JOIN TableC ON ... sequentially."
          }
        ],
        realWorldExample: "Matching active employees with their assigned department details to print a staff directory.",
        memoryTrick: "💡 INNER JOIN is like matching puzzle pieces—only pieces that fit together (match keys) stay on the table!"
      },
      {
        id: "left-join",
        title: "LEFT JOIN (LEFT OUTER JOIN)",
        definition: "LEFT JOIN returns all records from the left table, and the matched records from the right table. If no match exists, NULL values are returned for right table columns.",
        whyUse: "Used when you want to retain all master entries from a main table (e.g., listing all students, even those who haven't enrolled in any courses).",
        syntax: "SELECT columns FROM tableA A \nLEFT JOIN tableB B ON A.key = B.key;",
        example: "-- List all students and their course details, showing NULL if not enrolled\nSELECT S.name, E.course_id \nFROM Students S \nLEFT JOIN Enrollments E ON S.roll_no = E.student_id;",
        output: {
          headers: ["name", "course_id"],
          rows: [
            ["Rahul Sharma", "5001"],
            ["Neha Sen", "5002"],
            ["Aman Gupta", "NULL"]
          ]
        },
        interviewNotes: "⭐ How to find 'unmatched' rows: Use LEFT JOIN and filter where the right table's primary key IS NULL. Query: `SELECT S.name FROM Students S LEFT JOIN Enrollments E ON S.id = E.id WHERE E.id IS NULL;`",
        commonMistakes: "Placing a right-table column filter in the WHERE clause instead of the ON clause. This converts the LEFT JOIN into an INNER JOIN because WHERE filters out NULL values.",
        quickRevision: "LEFT JOIN = All left + matching right. Right unmatched filled with NULL.",
        questions: [
          {
            q: "How does `LEFT JOIN` differ from `LEFT OUTER JOIN`?",
            a: "They are identical. `OUTER` is an optional keyword."
          },
          {
            q: "Why did my LEFT JOIN act like an INNER JOIN?",
            a: "You likely added a filter in the WHERE clause like `WHERE B.col = 'value'`. Since B.col is NULL for unmatched rows, WHERE filter dropped them. Move it to the ON clause: `ON ... AND B.col = 'value'`."
          }
        ],
        realWorldExample: "A school report showing all registered students, highlighting who has not turned in their permission slips (slip columns are NULL).",
        memoryTrick: "💡 Left Join is like a VIP line where EVERYONE on the left gets in, and they only get matched with gifts on the right if they have a matching coupon!"
      },
      {
        id: "right-join",
        title: "RIGHT JOIN (RIGHT OUTER JOIN)",
        definition: "RIGHT JOIN returns all records from the right table, and the matched records from the left table. Unmatched left columns are populated with NULL.",
        whyUse: "Symmetric counterpart of LEFT JOIN. Used when you want to list everything from the second table.",
        syntax: "SELECT columns FROM tableA A \nRIGHT JOIN tableB B ON A.key = B.key;",
        example: "SELECT S.name, C.course_name \nFROM Enrollments E \nRIGHT JOIN Courses C ON E.course_id = C.course_id\nLEFT JOIN Students S ON E.student_id = S.roll_no;",
        output: {
          headers: ["name", "course_name"],
          rows: [
            ["Rahul Sharma", "Database Systems"],
            ["Neha Sen", "Algorithms"],
            ["NULL", "Compiler Design"]
          ]
        },
        interviewNotes: "⭐ Right Joins are rarely used in clean practice. Any RIGHT JOIN can be rewritten as a LEFT JOIN by swapping table order. Prefer LEFT JOIN for standard left-to-right code readability.",
        commonMistakes: "Confusing table order. In `A RIGHT JOIN B`, B is the right table. In `B LEFT JOIN A`, B is the left table. They are equivalent.",
        quickRevision: "RIGHT JOIN = All right + matching left. Rewrite as LEFT JOIN for consistency.",
        questions: [
          {
            q: "Rewrite: `SELECT * FROM A RIGHT JOIN B ON A.id = B.id` as a LEFT JOIN.",
            a: "`SELECT * FROM B LEFT JOIN A ON B.id = A.id;`"
          },
          {
            q: "What is the output for unmatched records on the left side of a RIGHT JOIN?",
            a: "All columns belonging to the left table will contain NULL values for those rows."
          }
        ],
        realWorldExample: "Listing all courses available in a catalog, showing which students are enrolled, even if a course has zero enrollments (student name is NULL).",
        memoryTrick: "💡 RIGHT JOIN is LEFT JOIN's mirror image—right table gets VIP status and left table columns have to adapt!"
      },
      {
        id: "full-outer-join",
        title: "FULL OUTER JOIN",
        definition: "FULL OUTER JOIN returns all records when there is a match in either left or right table records. Unmatched sides are filled with NULL.",
        whyUse: "Used for complete audit comparisons, displaying all records from both sources, indicating missing linkages in both directions.",
        syntax: "SELECT columns FROM tableA A \nFULL OUTER JOIN tableB B ON A.key = B.key;",
        example: "-- Combining student profiles and exam tables to find all participants and absentees\n-- (Note: MySQL doesn't support FULL OUTER JOIN directly; you emulate using UNION)\nSELECT S.name, E.score FROM Students S LEFT JOIN Exams E ON S.id = E.id\nUNION\nSELECT S.name, E.score FROM Students S RIGHT JOIN Exams E ON S.id = E.id;",
        output: {
          headers: ["name", "score"],
          rows: [
            ["Rahul Sharma", "95"],
            ["Neha Sen", "NULL"],
            ["NULL", "88"]
          ]
        },
        interviewNotes: "⭐ MySQL compatibility catch: MySQL does NOT support `FULL OUTER JOIN` natively. You must emulate it by executing a LEFT JOIN and a RIGHT JOIN combined with a `UNION` clause.",
        commonMistakes: "Using UNION ALL instead of UNION when emulating FULL OUTER JOIN in MySQL. UNION ALL will duplicate the matching inner rows.",
        quickRevision: "FULL JOIN = Match + Left unmatched + Right unmatched. MySQL requires UNION emulation.",
        questions: [
          {
            q: "How to emulate FULL OUTER JOIN in MySQL?",
            a: "Run `LEFT JOIN` and `RIGHT JOIN` on the tables, and combine the queries using `UNION` (which filters duplicates)."
          },
          {
            q: "When would you use a FULL OUTER JOIN?",
            a: "During data reconciliation. For example, comparing a bank statement with internal registers to find transactions only on the bank statement OR only in internal books."
          }
        ],
        realWorldExample: "A merge report between HR employees and IT email accounts—identifying employees with no email AND email accounts with no active employee assigned.",
        memoryTrick: "💡 FULL OUTER JOIN is a massive mixer party—everyone from both tables gets in, and they sit together if they match, or sit alone (with NULLs) if they don't!"
      },
      {
        id: "cross-join",
        title: "CROSS JOIN (Cartesian Product)",
        definition: "CROSS JOIN returns the Cartesian product of the two tables, matching every row of the first table with every row of the second table.",
        whyUse: "Used to generate all possible combinations of variables (e.g. generating shirt size and color availability matrices).",
        syntax: "SELECT columns FROM tableA CROSS JOIN tableB;\n-- OR implicitly:\nSELECT columns FROM tableA, tableB;",
        example: "-- Match all candidates with all placement companies\nSELECT S.name, C.company_name FROM Students S CROSS JOIN Companies C;",
        output: {
          headers: ["name", "company_name"],
          rows: [
            ["Rahul Sharma", "Google"],
            ["Rahul Sharma", "Microsoft"],
            ["Neha Sen", "Google"],
            ["Neha Sen", "Microsoft"]
          ]
        },
        interviewNotes: "⭐ Row Multiplication: The total row count of a CROSS JOIN is `Rows(A) * Rows(B)`. If Table A has 1,000 rows and Table B has 1,000 rows, CROSS JOIN produces 1,000,000 rows. Memory warning!",
        commonMistakes: "Forgetting to write join conditions in an INNER JOIN, which makes SQL perform an implicit CROSS JOIN, crashing connection memory limits on large tables.",
        quickRevision: "CROSS JOIN = Cartesian product. Rows multiply (A x B). No ON condition.",
        questions: [
          {
            q: "Does CROSS JOIN support an ON clause?",
            a: "No, a standard CROSS JOIN does not use an ON clause since it is designed to create all combinations, not conditional matches."
          },
          {
            q: "When is a Cartesian product useful in testing?",
            a: "For generating mock test data combinations, such as matching all test users with all test scenarios."
          }
        ],
        realWorldExample: "A restaurant menu generator matching all pizzas (Base: Thin, Thick) with all toppings (Cheese, Pepperoni, Veggie) to list options.",
        memoryTrick: "💡 CROSS JOIN is like matching socks and shoes—if you have 3 socks and 3 shoes, you try every shoe with every sock!"
      },
      {
        id: "self-join",
        title: "SELF JOIN",
        definition: "A Self Join is a regular join in which a table is joined with itself. It requires using different table aliases.",
        whyUse: "Used to query hierarchical data stored in a single table, such as employee-manager hierarchies, parent-child product categories, or flight connections.",
        syntax: "SELECT A.col, B.col \nFROM Table_Name A \nINNER JOIN Table_Name B ON A.common_col = B.matching_col;",
        example: "-- Find employees and their managers from the same table\nSELECT E.name AS Employee, M.name AS Manager \nFROM Employees E \nLEFT JOIN Employees M ON E.manager_id = M.emp_id;",
        output: {
          headers: ["Employee", "Manager"],
          rows: [
            ["Amit Kumar", "Sanjay Rao"],
            ["Sanjay Rao", "NULL"],
            ["Neha Sharma", "Sanjay Rao"]
          ]
        },
        interviewNotes: "⭐ Alias requirement: You MUST use table aliases in a Self Join. Otherwise, the database engine cannot distinguish between the left copy and right copy of the table.",
        commonMistakes: "Using INNER JOIN instead of LEFT JOIN in manager hierarchies. The top CEO (who has no manager) will be completely excluded from the list.",
        quickRevision: "SELF JOIN = Join table with itself. Must use aliases. Great for hierarchical data.",
        questions: [
          {
            q: "How do you represent a manager hierarchy in a database table?",
            a: "Add a foreign key column (e.g. `manager_id`) that references the primary key column (e.g. `employee_id`) of the same table."
          },
          {
            q: "Can a Self Join be an Outer Join?",
            a: "Yes. In employee hierarchies, using `LEFT JOIN` ensures employees without managers (like the CEO) are still listed."
          }
        ],
        realWorldExample: "An organization chart database where every employee has a record, and one column points to their supervisor's employee ID.",
        memoryTrick: "💡 Self Join is like a class group photo where you match kids by height. You duplicate the photo print to compare each kid's height side-by-side!"
      }
    ]
  },
  {
    id: 10,
    title: "Module 10 – Advanced SQL",
    topics: [
      {
        id: "subqueries",
        title: "Subqueries (Nested Queries)",
        definition: "A Subquery is a SQL query nested inside another query, typically in the SELECT, FROM, or WHERE clause.",
        whyUse: "Allows running dynamic multi-step queries where the filter condition depends on the results of another query.",
        syntax: "SELECT * FROM table \nWHERE column = (SELECT MAX(col) FROM other_table);",
        example: "-- Find students with GPA higher than the class average\nSELECT name, gpa \nFROM Students \nWHERE gpa > (SELECT AVG(gpa) FROM Students);",
        output: {
          headers: ["name", "gpa"],
          rows: [
            ["Neha Sen", "9.20"]
          ]
        },
        interviewNotes: "⭐ Correlated Subquery vs Non-Correlated: Non-correlated runs once and feeds its static result to outer query. Correlated subquery references outer query variables and executes once for EVERY row of outer query (slow!).",
        commonMistakes: "Using `=` for subqueries that return multiple rows (which throws a runtime error). Use the `IN` keyword instead of `=` if the subquery returns a list.",
        quickRevision: "Subquery = Query inside query. Non-correlated runs once. Correlated runs per row. Use IN for multiple rows.",
        questions: [
          {
            q: "What is the difference between a subquery and a JOIN?",
            a: "Subqueries are often easier to read, but JOINs are generally faster because the query optimizer can execute them more efficiently through nested loops or hash index joins."
          },
          {
            q: "What is a Correlated Subquery?",
            a: "A subquery that uses values from the outer query. It evaluates once for each row processed by the outer query. Example: finding employees who earn more than the average salary of *their specific* department."
          }
        ],
        realWorldExample: "Finding the customer who placed the highest value transaction by filtering for the customer ID matching the maximum order value.",
        memoryTrick: "💡 Subquery is like a math problem with parentheses: `5 * (2 + 3)`. You must solve the inner addition first, then feed it to the outer multiplication!"
      },
      {
        id: "views",
        title: "Views",
        definition: "A View is a virtual table whose contents are defined by a pre-saved SQL query. It does not store physical data; it dynamically executes when queried.",
        whyUse: "Views simplify complex query blocks, enforce security by hiding sensitive columns, and present clean structures to business users.",
        syntax: "CREATE VIEW view_name AS \nSELECT col1, col2 FROM table WHERE condition;",
        example: "CREATE VIEW Elite_Candidates AS \nSELECT name, gpa, branch FROM Students WHERE gpa >= 9.0;",
        output: {
          headers: ["Query Status"],
          rows: [
            ["View Elite_Candidates created successfully."]
          ]
        },
        interviewNotes: "⭐ Materialized View: A special view that physically caches/stores query results on disk and updates them periodically. Standard views do not store data; they are just stored query text.",
        commonMistakes: "Updating data through a complex view. While simple single-table views are updatable, views containing aggregates, joins, or DISTINCT are read-only.",
        quickRevision: "View = Saved virtual query. No storage overhead. Enhances security and readability.",
        questions: [
          {
            q: "Does a view occupy physical database disk space?",
            a: "No, a standard view only stores the query definition schema text in the system catalog. It uses zero disk space for data."
          },
          {
            q: "What is a Materialized View?",
            a: "A view that computes and stores its query results physically. It is used in data warehousing to speed up heavy queries, requiring refresh schedules."
          }
        ],
        realWorldExample: "Creating a filtered view of the employee database that excludes salaries, so HR interns can review contact info without seeing pay details.",
        memoryTrick: "💡 A View is like a shortcut link on your desktop—it doesn't duplicate the big game file, it just opens the path whenever you click it!"
      },
      {
        id: "indexes",
        title: "Indexes",
        definition: "An Index is a performance optimization structure that the database uses to speed up retrieval of rows from a table, similar to a book index.",
        whyUse: "It transforms slow O(N) full-table scans into fast O(log N) search lookups, reducing query lag from minutes to milliseconds.",
        syntax: "CREATE INDEX index_name ON table_name (column_name);\nDROP INDEX index_name ON table_name;",
        example: "CREATE INDEX idx_student_gpa ON Students(gpa);",
        output: {
          headers: ["Query Status"],
          rows: [
            ["Index idx_student_gpa created (0.04 sec)"]
          ]
        },
        interviewNotes: "⭐ Trade-offs of Indexes: Indexes speed up read queries (`SELECT`), but slow down write queries (`INSERT`, `UPDATE`, `DELETE`) because the database must update the index structure for every modification.",
        commonMistakes: "Indexing every single column. This wastes massive disk memory and severely hurts write speeds. Only index columns used in WHERE, JOIN, or ORDER BY.",
        quickRevision: "Index = Speed booster. B-tree (default). Trade-off: fast reads, slower writes.",
        questions: [
          {
            q: "What is the difference between Clustered and Non-Clustered indexes?",
            a: "Clustered Index determines the physical order of data rows on disk (max 1 per table, usually Primary Key). Non-Clustered Index contains pointers to physical row locations (multiple allowed)."
          },
          {
            q: "What data structure do database indexes typically use?",
            a: "Most relational databases use B+ Tree data structures, which keep data sorted and allow search, sequential access, insertions, and deletions in logarithmic time."
          }
        ],
        realWorldExample: "Instead of reading all 500 pages of a history book to find 'French Revolution', you look it up in the index at the back and flip directly to page 234.",
        memoryTrick: "💡 An Index is like cataloging book pages—it takes time to write labels, but finding pages becomes instant!"
      },
      {
        id: "stored-procedures",
        title: "Stored Procedures",
        definition: "A Stored Procedure is a group of SQL statements that can be saved and reused on the database server, supporting parameters and procedural logic.",
        whyUse: "Encapsulates database operations, reduces network traffic (sending a call name instead of long query text), and enhances transaction security.",
        syntax: "DELIMITER //\nCREATE PROCEDURE procedure_name (IN param1 type)\nBEGIN\n    -- SQL statements\nEND //\nDELIMITER ;",
        example: "DELIMITER //\nCREATE PROCEDURE GetBranchCandidates (IN b_name VARCHAR(20))\nBEGIN\n    SELECT name, gpa FROM Students WHERE branch = b_name;\nEND //\nDELIMITER ;\n-- To run:\nCALL GetBranchCandidates('CSE');",
        output: {
          headers: ["name", "gpa"],
          rows: [
            ["Rahul Sharma", "8.90"]
          ]
        },
        interviewNotes: "⭐ Stored Procedure vs Function: Stored Procedures can have input/output parameters, run transaction control (COMMIT/ROLLBACK), and be called via `CALL`. Functions must return a value, cannot control transactions, and can be used inside SELECT queries.",
        commonMistakes: "Writing business logic entirely in stored procedures, which makes application testing, version control, and scaling horizontal application servers difficult.",
        quickRevision: "Stored Procedure = Saved code block. Supports variables/loops. Executed using CALL.",
        questions: [
          {
            q: "Can a Stored Procedure call another Stored Procedure?",
            a: "Yes, procedures can nest calls to other procedures, enabling modular database scripts."
          },
          {
            q: "How do you pass output values from a procedure?",
            a: "Use `OUT` or `INOUT` parameters in the procedure definition. Example: `CREATE PROCEDURE GetCount(OUT total INT)`."
          }
        ],
        realWorldExample: "A bank creating a procedure `TransferFunds(from, to, amount)` to execute balance checks, deductions, and deposits in a single transaction block.",
        memoryTrick: "💡 Stored Procedure is a macro—record a sequence of keypresses once, and trigger the whole routine with a single button!"
      },
      {
        id: "triggers",
        title: "Triggers",
        definition: "A Trigger is a named database object that automatically executes (fires) in response to specific events (INSERT, UPDATE, or DELETE) on a table.",
        whyUse: "Used to automatically audit changes, update logs, calculate derived values, or enforce complex data integrity checks.",
        syntax: "CREATE TRIGGER trigger_name\n[BEFORE|AFTER] [INSERT|UPDATE|DELETE]\nON table_name FOR EACH ROW\nBEGIN\n    -- Actions using NEW or OLD modifiers\nEND;",
        example: "CREATE TRIGGER log_student_insert\nAFTER INSERT ON Students FOR EACH ROW\nBEGIN\n    INSERT INTO audit_log VALUES (NEW.roll_no, 'INSERTED', NOW());\nEND;",
        output: {
          headers: ["Query Status"],
          rows: [
            ["Trigger log_student_insert compiled and activated."]
          ]
        },
        interviewNotes: "⭐ Trigger modifiers: Inside triggers, you can access modified data: `NEW.column` refers to values in inserts/updates; `OLD.column` refers to values in deletes/updates.",
        commonMistakes: "Writing slow code or recursive loops inside triggers (e.g. updating the same table that fired the trigger). This blocks transactions and crashes the server.",
        quickRevision: "Trigger = Auto-executing code. Tied to events (insert/update/delete). Access data via NEW/OLD.",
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
      },
      {
        id: "transactions-commit-rollback-savepoint",
        title: "Transactions (COMMIT, ROLLBACK, SAVEPOINT)",
        definition: "A Transaction is a logical unit of database work. COMMIT saves changes permanently. ROLLBACK reverts changes. SAVEPOINT sets checkpoints to revert partially.",
        whyUse: "Enforces the ACID principles (specifically Atomicity and Consistency), ensuring that complex multi-table updates either succeed completely or fail completely with zero partial changes.",
        syntax: "START TRANSACTION;\n-- queries\nSAVEPOINT checkpoint1;\n-- queries\nROLLBACK TO checkpoint1; -- optional revert\nCOMMIT; -- OR ROLLBACK if error",
        example: "START TRANSACTION;\nUPDATE Accounts SET balance = balance - 1000 WHERE id = 101;\nUPDATE Accounts SET balance = balance + 1000 WHERE id = 102;\n-- If everything is fine:\nCOMMIT;\n-- Else if connection drops:\n-- ROLLBACK;",
        output: {
          headers: ["Query Status"],
          rows: [
            ["Transaction started. Updates applied. COMMITTED successfully."]
          ]
        },
        interviewNotes: "⭐ ACID check: Transaction commands enforce Atomicity ('all or nothing'). Without transactions, if a bank transfer crashes midway, money leaves Account A but never reaches Account B.",
        commonMistakes: "Leaving database transactions open without running COMMIT or ROLLBACK. This locks data blocks, causing incoming requests to freeze (deadlocks).",
        quickRevision: "Transaction = Group of queries. COMMIT = Save changes. ROLLBACK = Undo. SAVEPOINT = Bookmark.",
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
      }
    ]
  },
  {
    id: 11,
    title: "Module 11 – Interview Revision",
    topics: [
      {
        id: "interview-revision-cheatsheet",
        title: "SQL Master Cheat Sheet",
        definition: "An elite recap of essential SQL execution logic, normal forms, joins, and high-frequency placement interview concepts.",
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
