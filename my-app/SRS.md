# Software Requirements Specification (SRS)
## Interactive Physics Simulations Platform

**Document Version:** 1.0  
**Date:** December 31, 2025  
**Status:** Draft

---

## 1. Introduction

### 1.1 Purpose
This document specifies the functional and non-functional requirements for an Interactive Physics Simulations Platform—a web application designed to deliver physics simulations to students, enable teachers to create and manage educational content, track student activity and engagement, and provide administrators with system-wide analytics and user management capabilities.

### 1.2 Scope
The platform is a multi-role web application comprising:
- **Frontend:** Single-page React application with Vite build tooling and Tailwind CSS styling
- **Backend:** RESTful API built with Node.js and Express.js
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT-based stateless sessions

Key features include user authentication and authorization, a hybrid simulation catalog (static curated content + teacher-created), simulation session logging with student observations, teacher analytics and reporting, and admin management tools.

### 1.3 Stakeholders
- **Students:** End-users who access and complete simulations
- **Teachers:** Content creators and student supervisors within their school
- **Administrators:** System-wide managers with full control over schools, teachers, and approvals
- **School IT / System Administrators:** Deploy, maintain, and monitor the application
- **Parents/Guardians:** May view student progress if reports are shared

---

## 2. Overall Description

### 2.1 Product Perspective
The platform operates as a cloud-deployable web service. Students and teachers access it via a modern web browser. The backend serves a stateless REST API; the frontend is a client-side React SPA that manages local state, authentication tokens, and user interactions.

### 2.2 Product Functions (High-level)
1. **User Lifecycle:** Registration, authentication, role-based access, profile management
2. **Simulation Management:** Static simulation catalog, teacher-created simulations, simulation discovery
3. **Simulation Engagement:** Session start/end, observation logging, progress tracking
4. **Reporting & Analytics:** Per-student activity summaries, per-school aggregated metrics, charts and visualizations
5. **Administration:** Teacher onboarding, student approval workflows, system-wide oversight

### 2.3 User Classes and Characteristics
| Role | Frequency | Technical Proficiency | Primary Tasks |
|------|-----------|----------------------|---------------|
| **Student** | Regular | Low–Medium | Register, login, browse simulations, run simulations, record observations, view own progress |
| **Teacher** | Regular | Medium | Create/edit simulations, manage school students, approve registrations, view reports |
| **Admin** | Occasional | Medium–High | Create teachers, manage schools, view system-wide analytics, approve pending students |

---

## 3. Actors & Use Cases

### 3.1 Primary Actors
- **Student:** Accesses simulations and records activity
- **Teacher:** Creates simulations and manages classroom
- **Administrator:** Manages system configuration and all users
- **System:** Provides authentication, storage, and core logic

### 3.2 High-Level Use Cases
| UC-ID | Use Case | Actor | Priority |
|-------|----------|-------|----------|
| UC-01 | Register as Student | Student | High |
| UC-02 | Login | Student/Teacher/Admin | High |
| UC-03 | Approve/Reject Student | Teacher/Admin | High |
| UC-04 | Browse Simulations | Student | High |
| UC-05 | Start Simulation Session | Student | High |
| UC-06 | Record Observations | Student | High |
| UC-07 | Complete Simulation | Student | High |
| UC-08 | Create Simulation | Teacher | High |
| UC-09 | View School Reports | Teacher | High |
| UC-10 | View School Analytics | Admin | High |
| UC-11 | Manage Teacher Accounts | Admin | High |
| UC-12 | Manage Profile | Student/Teacher | Medium |

---

## 4. Functional Requirements (FR)

### FR-01: User Authentication
**Description:** All users must authenticate via email and password to access protected resources.

**Actors:** Student, Teacher, Admin  
**Inputs:**
- Email (string, valid email format)
- Password (string, non-empty)

**Outputs:**
- Success: JWT token (contains user `id`, `role`, `school`) + role
- Failure: HTTP 404 (user not found) or 401 (wrong password)

**Preconditions:**
- User account exists in the system
- Credentials are correct

**Postconditions:**
- Token is generated and returned
- Token is stored client-side (localStorage)
- Axios interceptor attaches token to subsequent requests

**Priority:** Critical  
**Status:** Implemented

---

### FR-02: Student Registration
**Description:** Unregistered users can create a student account. Account starts in pending approval state.

**Actors:** Student (unregistered)  
**Inputs:**
- Name (string, non-empty)
- Email (string, valid format, unique)
- Password (string, non-empty, bcrypt hashed)
- School (string, reference to school)

**Outputs:**
- Success: registration confirmation message; Student record created with `approved = false`
- Failure: HTTP 400 (validation error) or 409 (email already exists)

**Preconditions:**
- Email is not already registered

**Postconditions:**
- Student record exists in DB with `approved: false`
- Student cannot log in until approved

**Priority:** High  
**Status:** Implemented

---

### FR-03: Teacher Registration (Admin-created)
**Description:** Administrators create teacher accounts for educators within schools.

**Actors:** Admin  
**Inputs:**
- Name, email, password, school, optional (phone, address, bio, avatarUrl)

**Outputs:**
- Success: Teacher record created; HTTP 200 + confirmation message
- Failure: HTTP 400 (invalid data) or 500 (server error)

**Preconditions:**
- Authenticated as ADMIN
- Email is unique

**Postconditions:**
- Teacher record exists and can log in immediately (no approval required)

**Priority:** High  
**Status:** Implemented

---

### FR-04: Student Approval Workflow
**Description:** Teachers and admins can approve or reject pending student registrations.

**Actors:** Teacher (own school only), Admin (all schools)  
**Inputs:**
- Student ID
- Action (approve | reject)
- Optional approver ID

**Outputs:**
- Approve: Student record updated with `approved: true`, `approvedBy: teacherID`; HTTP 200
- Reject: Student record deleted; HTTP 200
- Failure: HTTP 403 (insufficient permissions) or 404 (student not found)

**Preconditions:**
- User authenticated as TEACHER or ADMIN
- Student record exists with `approved: false`
- For teacher: student must belong to same school

**Postconditions:**
- Approved student can log in immediately
- Rejected student is removed from system

**Priority:** High  
**Status:** Implemented

---

### FR-05: Profile Management
**Description:** Authenticated users can view and update their profile information.

**Actors:** Student, Teacher  
**Inputs (PUT):**
- Name, phone, address (street, city, state, zip), bio, avatarUrl (all optional)

**Outputs:**
- Success: Updated user profile object (excluding password); HTTP 200
- Failure: HTTP 400 (validation) or 500 (database error)

**Preconditions:**
- User authenticated

**Postconditions:**
- User profile updated in database
- Profile reflects changes immediately

**Priority:** Medium  
**Status:** Implemented

---

### FR-06: Simulation Catalog (Static + Teacher-Created)
**Description:** Students view a unified list of available simulations: static curated PhET simulations plus teacher-created simulations scoped to their school.

**Actors:** Student  
**Inputs:**
- None (authenticated)

**Outputs:**
- Array of simulation objects, each with: `id, name, url, description, category, difficulty, duration, isCompleted, isStatic, (createdBy if teacher-created)`
- HTTP 200

**Preconditions:**
- Student authenticated and approved

**Postconditions:**
- Student has current list of available simulations with completion status

**Static Simulations Included:**
1. Ohm's Law (Beginner, Electricity)
2. Pendulum Lab (Intermediate, Mechanics)
3. Wave Interference (Intermediate, Waves)
4. Circuit Construction Kit (Advanced, Electricity)
5. Forces and Motion (Beginner, Mechanics)
6. Energy Forms and Changes (Intermediate, Thermodynamics)

**Priority:** High  
**Status:** Implemented

---

### FR-07: Create Simulation (Teacher)
**Description:** Teachers create custom simulations for their school's students to access.

**Actors:** Teacher  
**Inputs:**
- Name (string, non-empty)
- Description (string, non-empty)
- URL (string, valid URL)
- Category (string, e.g., Electricity, Mechanics, Waves, Thermodynamics)
- Difficulty (enum: Beginner | Intermediate | Advanced)
- Duration (string, e.g., "45 min")

**Outputs:**
- Success: Created simulation object; HTTP 201
- Failure: HTTP 400 (validation) or 403 (not authorized)

**Preconditions:**
- User authenticated as TEACHER
- All required fields provided

**Postconditions:**
- Simulation record created with `school = teacher.school`, `createdBy = teacher.id`, `isActive = true`
- Simulation immediately available to students in that school

**Priority:** High  
**Status:** Implemented

---

### FR-08: Update / Delete Simulation (Teacher)
**Description:** Teachers can edit or deactivate simulations they created.

**Actors:** Teacher  
**Inputs (PUT):**
- Simulation ID
- Updated fields (name, description, url, category, difficulty, duration, isActive)

**Outputs:**
- Success: Updated simulation object; HTTP 200
- Failure: HTTP 404 (not found), 403 (not owner), or 400 (validation)

**Preconditions:**
- User authenticated as TEACHER
- Simulation belongs to teacher's school

**Postconditions (Delete):**
- Simulation marked `isActive: false` (soft delete for data integrity)
- No longer visible to students

**Postconditions (Update):**
- Simulation fields updated; visible changes take effect immediately

**Priority:** High  
**Status:** Implemented

---

### FR-09: Start Simulation Session
**Description:** A student begins a simulation; a session log is created or retrieved if one already exists for this simulation.

**Actors:** Student  
**Inputs:**
- simulationName (string)

**Outputs:**
- Success: SimulationLog object with `student, simulationName, started (timestamp), ended (null), isCompleted (false), observations (empty array)`; HTTP 200
- Failure: HTTP 400 (missing input) or 500 (database error)

**Preconditions:**
- Student authenticated and approved
- Simulation accessible to student

**Postconditions:**
- SimulationLog record created or retrieved
- Session tracking begins (or resumes if paused)
- Unique index enforced: one log per student per simulation

**Priority:** High  
**Status:** Implemented

---

### FR-10: Add Observation to Session
**Description:** During a simulation, students record observations or notes about what they are seeing or learning.

**Actors:** Student  
**Inputs:**
- simulationName (string)
- observation (string, observation text)

**Outputs:**
- Success: Updated SimulationLog with new observation appended; HTTP 200
- Failure: HTTP 404 (simulation session not found) or 400 (invalid input)

**Preconditions:**
- Simulation session exists for this student and simulation
- Observation text is non-empty

**Postconditions:**
- Observation object `{text, timestamp, student}` appended to `observations` array
- Data persisted to database

**Priority:** High  
**Status:** Implemented

---

### FR-11: Mark Simulation Complete
**Description:** Student finishes the simulation and records completion.

**Actors:** Student  
**Inputs:**
- simulationName (string)

**Outputs:**
- Success: Updated SimulationLog with `isCompleted: true, ended: (current timestamp)`; HTTP 200
- Failure: HTTP 404 (session not found) or 500 (database error)

**Preconditions:**
- Simulation session exists

**Postconditions:**
- `isCompleted` flag set to true
- `ended` timestamp recorded
- Session marked as finished

**Priority:** High  
**Status:** Implemented

---

### FR-12: View Recent Simulations
**Description:** Student can view a summary of recently completed or ongoing simulations.

**Actors:** Student  
**Inputs:**
- None (optional: limit)

**Outputs:**
- Array of SimulationLog objects (sorted by `started` descending); HTTP 200

**Preconditions:**
- Student authenticated

**Postconditions:**
- List retrieved from database and returned

**Priority:** Medium  
**Status:** Implemented

---

### FR-13: Teacher School Statistics
**Description:** Teachers can view aggregated statistics about their school and students, including summary counts, per-student activity, and chart-ready data.

**Actors:** Teacher  
**Inputs:**
- None (scoped to teacher's school)

**Outputs:**
- HTTP 200 + JSON object containing:
  - `totalStudents` (number)
  - `totalSimulations` (count across all students)
  - `totalCompletedSimulations` (count)
  - `completionRate` (percentage)
  - `studentStats` (array with per-student: name, email, totalSims, completedSims, simulations array)
  - `charts` (object with lineChart, pieChart, barChart, weeklyActivity, difficultyDistribution data arrays)

**Preconditions:**
- User authenticated as TEACHER

**Postconditions:**
- Aggregation performed from SimulationLog and Student records
- Data shaped for charting

**Priority:** High  
**Status:** Implemented

---

### FR-14: Teacher Student Reports
**Description:** Teachers generate detailed reports on individual student progress and simulation engagement.

**Actors:** Teacher  
**Inputs:**
- None (optional: student filter, date range)

**Outputs:**
- HTTP 200 + JSON object:
  - `schoolName` (string)
  - `totalStudents` (number)
  - `studentReports` (array of objects with: studentId, name, email, totalSimulations, completedSimulations, completionRate, totalTimeSpent, avgTimePerSimulation, simulations array with details)

**Preconditions:**
- User authenticated as TEACHER
- Only shows students from teacher's school

**Postconditions:**
- Report data aggregated and returned

**Priority:** High  
**Status:** Implemented

---

### FR-15: Admin View Pending Students
**Description:** Admin reviews all pending student registrations across all schools and approves or rejects them.

**Actors:** Admin  
**Inputs:**
- None

**Outputs:**
- Array of Student records with `approved: false`, including `approvedBy` field; HTTP 200

**Preconditions:**
- User authenticated as ADMIN

**Postconditions:**
- List of all unapproved students retrieved

**Priority:** High  
**Status:** Implemented

---

### FR-16: Admin Approve / Reject Student
**Description:** Admin can approve or reject a student registration with a single action.

**Actors:** Admin  
**Inputs:**
- Student ID
- Action (approve | reject)
- Optional approver ID

**Outputs:**
- Success: HTTP 200 + confirmation message
- Failure: HTTP 403, 404, or 400

**Preconditions:**
- User authenticated as ADMIN
- Student record exists

**Postconditions:**
- Student approved and can log in, or removed from system

**Priority:** High  
**Status:** Implemented

---

### FR-17: Admin View Schools
**Description:** Admin views a list of all schools with summary statistics.

**Actors:** Admin  
**Inputs:**
- None

**Outputs:**
- Array of schools with: `name, teacherCount, studentCount, totalSimulations, avgSimulations`; HTTP 200

**Preconditions:**
- User authenticated as ADMIN

**Postconditions:**
- Aggregated school data returned

**Priority:** High  
**Status:** Implemented

---

### FR-18: Admin View School Details
**Description:** Admin can drill down into a specific school to see teachers, students, and detailed analytics.

**Actors:** Admin  
**Inputs:**
- schoolName (string, URL parameter)

**Outputs:**
- HTTP 200 + JSON object:
  - `schoolName`
  - `teachers` (array with name, email)
  - `students` (array of Student objects)
  - `totalTeachers`, `totalStudents`, `totalSimulations`, `completedSimulations`, `avgSimulations`
  - `studentStats` (per-student breakdown)

**Preconditions:**
- User authenticated as ADMIN

**Postconditions:**
- Detailed view populated

**Priority:** High  
**Status:** Implemented

---

### FR-19: Admin Create Teacher
**Description:** Admin creates a teacher account for a specific school.

**Actors:** Admin  
**Inputs:**
- Name, email, password, school, optional (phone, address, bio, avatarUrl)

**Outputs:**
- Success: HTTP 200 + confirmation; Teacher record created
- Failure: HTTP 400 (validation) or 409 (email exists)

**Preconditions:**
- User authenticated as ADMIN
- Email unique

**Postconditions:**
- Teacher account ready to use immediately

**Priority:** High  
**Status:** Implemented

---

### FR-20: Role-Based Access Control (Server-side)
**Description:** Backend enforces role-based access on all protected endpoints.

**Actors:** System  
**Behavior:**
- Each protected route checks JWT token and verifies `req.user.role` matches required role.
- Unauthorized requests receive HTTP 403 Forbidden.

**Preconditions:**
- Request includes valid JWT token

**Postconditions:**
- Only authorized roles can access protected resources

**Priority:** Critical  
**Status:** Implemented

---

### FR-21: Role-Based Access Control (Client-side)
**Description:** Frontend routes are protected by role and redirect unauthorized users.

**Actors:** Frontend routing system  
**Behavior:**
- ProtectedRoute component checks `AuthContext.user.role` before rendering route.
- Unauthorized users redirected to home page.

**Preconditions:**
- User token exists and is decoded

**Postconditions:**
- Only authorized users see protected pages

**Priority:** High  
**Status:** Implemented

---

## 5. Non-Functional Requirements (NFR)

### NFR-01: Security
**Requirement:** The system must protect user data and prevent unauthorized access.

**Details:**
- Passwords must be hashed using bcrypt with a minimum salt rounds of 10
- JWT tokens must be signed with a strong secret (minimum 32 characters) stored securely in environment variables
- All passwords and secrets must never be committed to version control
- Server must validate all inputs and sanitize for SQL injection and XSS
- HTTPS must be enforced in production
- Authentication tokens should have an appropriate expiry time
- Role-based access control enforced on every protected endpoint
- Sensitive fields (passwords) excluded from API responses

**Acceptance Criteria:**
- User passwords not visible in logs or responses
- JWT tokens verified on all protected endpoints
- Failed login attempts handled securely (no user enumeration)

---

### NFR-02: Performance
**Requirement:** System must perform efficiently under normal classroom usage.

**Details:**
- API response time: 200–500ms for list endpoints under typical load (50 concurrent users)
- Database queries indexed for frequently filtered fields: `{school, isActive}`, `{student, simulationName}`
- Frontend bundle size < 500KB (gzipped)
- Lazy loading for simulation lists and charts
- Stateless backend design (no session storage required)

**Acceptance Criteria:**
- List schools API returns in < 300ms
- Student simulation catalog loads in < 400ms

---

### NFR-03: Scalability
**Requirement:** System architecture supports growth in users and data volume.

**Details:**
- MongoDB indexes prevent slow queries as data grows
- Horizontal scaling: stateless Express servers can be load-balanced
- Consider pagination for large student/school lists (future enhancement)
- Caching strategies for frequently accessed data (e.g., school stats) if needed

**Acceptance Criteria:**
- System handles 500+ concurrent users without degradation

---

### NFR-04: Availability & Reliability
**Requirement:** Minimize downtime and ensure data integrity.

**Details:**
- Target uptime: 99% during school operating hours
- MongoDB backups enabled (daily minimum)
- Error handling on all API endpoints with meaningful HTTP statuses
- Graceful degradation when optional features fail (e.g., charts)

**Acceptance Criteria:**
- Recovery time objective (RTO) < 1 hour for common failures
- No data loss on unplanned shutdown

---

### NFR-05: Usability
**Requirement:** Interface must be intuitive for educators and students.

**Details:**
- Responsive design for tablet and desktop (no mobile optimization required initially)
- Clear navigation and role-appropriate dashboards
- Confirmation dialogs for destructive actions (delete simulation, reject student)
- Consistent color scheme and typography (Tailwind CSS)
- Form validation with clear error messages

**Acceptance Criteria:**
- New user can complete registration and start a simulation in < 5 minutes
- No missing labels or unlabeled buttons

---

### NFR-06: Maintainability
**Requirement:** Code structure enables future updates and debugging.

**Details:**
- MVC pattern: Models (Mongoose), Views (React components), Controllers (Express handlers)
- Clear file organization: routes, controllers, models, middleware, API wrappers
- JSDoc or inline comments for complex logic
- Environment-based configuration (dotenv)
- Separation of concerns: frontend/backend, API contracts

**Acceptance Criteria:**
- New developer can identify where to add a feature within 30 minutes
- All API endpoints documented in code comments

---

### NFR-07: Compatibility
**Requirement:** Support modern browsers and platforms.

**Details:**
- Frontend: Chrome, Firefox, Safari, Edge (latest versions)
- Backend: Node.js 18+
- Database: MongoDB 6.x or later
- Vite build system for modern ES6+ support

**Acceptance Criteria:**
- No browser console errors on supported browsers
- Build succeeds with specified Node version

---

### NFR-08: Data Privacy & Compliance
**Requirement:** Respect user privacy and comply with relevant regulations.

**Details:**
- Collect only necessary personal information
- No PII in JWT tokens; sensitive data stored in database only
- Passwords never logged or exposed
- Consider GDPR / FERPA compliance if applicable (school/region-dependent)
- Provide mechanism to export/delete user data upon request

**Acceptance Criteria:**
- No PII visible in browser DevTools network requests (except id/role)
- Passwords confirmed hashed in database

---

## 6. Data Model (Entities & Attributes)

### 6.1 User Entities

**Student / Teacher (User Base)**
```
{
  _id: ObjectID,
  name: String (required),
  email: String (required, unique),
  password: String (hashed, required),
  school: String (required),
  phone: String (default ""),
  address: {
    line1: String,
    city: String,
    state: String,
    zip: String
  },
  bio: String (default ""),
  avatarUrl: String (default ""),
  role: String (enum: STUDENT | TEACHER, required),
  approved: Boolean (Students only, default false),
  approvedBy: ObjectID (Students only, ref: Teacher),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

**Admin**
```
{
  _id: ObjectID,
  email: String (required, unique),
  password: String (hashed, required),
  role: String (enum: ADMIN, default),
  createdAt: Date
}
```

### 6.2 Content Entities

**Simulation (Teacher-created)**
```
{
  _id: ObjectID,
  name: String (required),
  description: String (required),
  url: String (required),
  category: String (required),
  difficulty: String (enum: Beginner | Intermediate | Advanced),
  duration: String (e.g., "45 min"),
  school: String (required, scoped),
  createdBy: ObjectID (ref: Teacher, required),
  isActive: Boolean (default true),
  createdAt: Date,
  updatedAt: Date
}
```

**SimulationLog (Student activity tracking)**
```
{
  _id: ObjectID,
  student: ObjectID (ref: Student, required),
  simulationName: String (required),
  started: Date (default: now),
  ended: Date (default: null),
  isCompleted: Boolean (default false),
  observations: [
    {
      text: String (required),
      timestamp: Date (default: now),
      student: ObjectID (ref: Student)
    }
  ],
  createdAt: Date,
  updatedAt: Date
}
```
*Unique index: `{ student, simulationName }`*

### 6.3 Key Indexes
- `SimulationLog`: `{ student: 1, simulationName: 1 }` (unique)
- `Simulation`: `{ school: 1, isActive: 1 }`
- `Student`: `{ email: 1 }` (unique), `{ school: 1, approved: 1 }`
- `Teacher`: `{ email: 1 }` (unique), `{ school: 1 }`

---

## 7. External Interfaces

### 7.1 REST API Overview
**Base URL:** `http://localhost:5000/api` (configurable)  
**Authentication:** Bearer token (JWT) in `Authorization` header

#### Public Endpoints
```
POST   /api/auth/login              (email, password) → {token, role}
POST   /api/auth/register           (name, email, password, school) → {message}
```

#### Admin Endpoints (requires ADMIN role)
```
POST   /api/admin/teacher           (teacher data) → {message}
GET    /api/admin/teachers          () → [Teacher]
GET    /api/admin/schools           () → [SchoolSummary]
GET    /api/admin/school/:schoolName () → {SchoolDetails}
GET    /api/admin/pending-students  () → [Student]
PUT    /api/admin/student/:id/approval (action, approvedBy) → {message}
```

#### Teacher Endpoints (requires TEACHER role)
```
GET    /api/teacher/profile         () → {Teacher}
PUT    /api/teacher/profile         (profile data) → {Teacher}
GET    /api/teacher/students/pending () → [Student]
PUT    /api/teacher/student/:id/approve () → {message}
GET    /api/teacher/stats           () → {SchoolStats, charts}
GET    /api/teacher/reports         () → {studentReports}
POST   /api/teacher/simulations     (sim data) → {Simulation}
GET    /api/teacher/simulations     () → [Simulation]
PUT    /api/teacher/simulation/:id  (updated fields) → {Simulation}
DELETE /api/teacher/simulation/:id  () → {message}
```

#### Student Endpoints (requires STUDENT role)
```
GET    /api/student/profile         () → {Student}
PUT    /api/student/profile         (profile data) → {Student}
GET    /api/student/simulations/available () → [Simulation]
POST   /api/student/simulation/start (simulationName) → {SimulationLog}
GET    /api/student/simulation/:simulationName () → {SimulationLog}
POST   /api/student/simulation/observation (simulationName, observation) → {SimulationLog}
POST   /api/student/simulation/mark-done (simulationName) → {SimulationLog}
GET    /api/student/simulation/recent () → [SimulationLog]
```

### 7.2 Client-Server Communication
- **Format:** JSON request/response bodies
- **HTTP Status Codes:**
  - 200 OK – Success
  - 201 Created – Resource created
  - 400 Bad Request – Validation error
  - 401 Unauthorized – Missing/invalid token
  - 403 Forbidden – Role mismatch
  - 404 Not Found – Resource not found
  - 409 Conflict – Duplicate email
  - 500 Server Error – Unexpected failure

### 7.3 Frontend Architecture
- **Framework:** React 19 with React Router 7
- **HTTP Client:** Axios (configured with base URL and token interceptor)
- **State Management:** React Context (AuthContext for auth state)
- **Styling:** Tailwind CSS 4
- **Charts:** Chart.js with react-chartjs-2

**Key File Organization:**
- `src/api/` — API wrapper functions (axios calls)
- `src/context/` — Global state (AuthContext)
- `src/routes/` — Route guards (ProtectedRoute)
- `src/components/` — Reusable UI (Navbar, Card, Charts, etc.)
- `src/pages/` — Page components organized by role/feature
- `src/utils/` — Helper functions (decodeToken, etc.)

### 7.4 Third-Party Services
- **PhET Simulations:** Embedded via iframe from public CDN
  - Ohm's Law: `https://phet.colorado.edu/sims/html/ohms-law/latest/ohms-law_en.html`
  - Pendulum Lab, Wave Interference, Circuit Construction Kit, Forces and Motion, Energy Forms and Changes (similar URLs)

---

## 8. Error Handling & Validation

### 8.1 Input Validation
**Server-side mandatory validation:**
- Email format (RFC 5322 compatible)
- Password non-empty and > 6 characters (recommended minimum)
- Required fields present (name, email, school, etc.)
- Enum values (difficulty ∈ {Beginner, Intermediate, Advanced})
- URL format for simulation URLs

**Client-side validation:**
- Email format on registration form
- Password confirmation on registration
- Required field indicators
- Disable submit until form valid

### 8.2 Error Messages
**User-facing messages (client):**
- "Email already registered" (409 response)
- "Invalid email or password" (401 response)
- "You are not approved yet" (custom 403 for student)
- "Failed to load simulations. Please try again." (500 response)

**Logging (server):**
- Log stack traces for 500 errors (exclude in production logs)
- Log approval/rejection actions with user and timestamp
- No passwords or tokens in logs

### 8.3 Failure Recovery
- Token expiry: Client detects 401 and redirects to login
- Network timeout: Axios timeout configured (e.g., 10s)
- Database down: Server returns 500 with generic message; frontend shows user-friendly error
- Simulation iframe fails to load: User sees message; simulation log still created

---

## 9. Acceptance Criteria & Test Cases

### AC-01: Student Registration & Approval
**Scenario 1:** Valid registration  
- Input: name="Alice", email="alice@school.com", password="pass123", school="Lincoln High"
- Expected: Student created with `approved=false`; confirmation message returned
- Test: `POST /api/auth/register` → 200 + message

**Scenario 2:** Duplicate email  
- Input: email already exists
- Expected: 409 Conflict
- Test: `POST /api/auth/register` with duplicate → 409

**Scenario 3:** Teacher approves student  
- Input: teacher approves alice@school.com from same school
- Expected: alice.approved = true, alice.approvedBy = teacher._id
- Test: `PUT /api/teacher/student/:id/approve` → 200; subsequent login succeeds

**Scenario 4:** Teacher cannot approve from other school  
- Expected: 403 Forbidden
- Test: `PUT /api/teacher/student/:id/approve` (cross-school) → 403

---

### AC-02: Authentication & JWT
**Scenario 1:** Valid credentials  
- Input: email="alice@school.com", password="pass123"
- Expected: 200 + `{token: "eyJ...", role: "STUDENT"}`; token contains decoded `{id, role, school}`
- Test: `POST /api/auth/login` → verify JWT payload

**Scenario 2:** Wrong password  
- Expected: 401 Unauthorized
- Test: `POST /api/auth/login` with wrong password → 401

**Scenario 3:** Unapproved student cannot log in  
- Expected: 403 with message "Not approved yet"
- Test: `POST /api/auth/login` for unapproved student → 403

---

### AC-03: Simulation Catalog Access
**Scenario 1:** Student sees combined list  
- Input: authenticated student from "Lincoln High"
- Expected: Array includes 6 static simulations + any teacher-created for Lincoln High; completion flags accurate
- Test: `GET /api/student/simulations/available` → verify static + teacher sims

**Scenario 2:** Students from different schools see different teacher content  
- Input: student from "Lincoln High" vs student from "Central High"
- Expected: Different teacher simulations in each response
- Test: Compare responses from two school students

---

### AC-04: Start & Log Simulation
**Scenario 1:** Start new simulation  
- Input: student starts "Ohm's Law"
- Expected: SimulationLog created with `student, simulationName, started, isCompleted=false`
- Test: `POST /api/student/simulation/start` → 200 + log; verify unique index prevents duplicate

**Scenario 2:** Add observation  
- Input: observation text="Voltage increases when resistance decreases"
- Expected: Observation appended to `SimulationLog.observations`
- Test: `POST /api/student/simulation/observation` → 200; verify text and timestamp in response

**Scenario 3:** Mark simulation complete  
- Input: mark "Ohm's Law" as done
- Expected: `isCompleted=true`, `ended` set to current time
- Test: `POST /api/student/simulation/mark-done` → 200; verify fields in response

---

### AC-05: Teacher Statistics & Reports
**Scenario 1:** Teacher stats include chart data  
- Input: teacher from "Lincoln High"
- Expected: Response includes `totalStudents`, `totalSimulations`, `completionRate`, `studentStats` array, and `charts` object with lineChart, pieChart, barChart, weeklyActivity, difficultyDistribution
- Test: `GET /api/teacher/stats` → 200; verify structure and data types

**Scenario 2:** Reports show per-student details  
- Input: teacher from "Lincoln High"
- Expected: Report includes student names, completion rates, time spent per simulation, observations
- Test: `GET /api/teacher/reports` → 200; verify detailed breakdown

---

### AC-06: Admin School Analytics
**Scenario 1:** List all schools  
- Input: authenticated admin
- Expected: Array of schools with teacherCount, studentCount, totalSimulations, avgSimulations
- Test: `GET /api/admin/schools` → 200; verify counts are correct

**Scenario 2:** View school details  
- Input: admin views "Lincoln High"
- Expected: Detailed view with teachers list, students list, per-student stats
- Test: `GET /api/admin/school/Lincoln%20High` → 200; verify completeness

---

### AC-07: Role-Based Access Control
**Scenario 1:** Student cannot access teacher endpoint  
- Input: student token used to access `/api/teacher/stats`
- Expected: 403 Forbidden
- Test: `GET /api/teacher/stats` with student JWT → 403

**Scenario 2:** Missing token  
- Input: request without Authorization header
- Expected: 401 Unauthorized
- Test: Unauthed `GET /api/admin/schools` → 401

**Scenario 3:** Frontend route protection  
- Input: student navigates to `/teacher` URL
- Expected: Redirected to home page
- Test: ProtectedRoute with role=TEACHER blocks unauthenticated/wrong-role users

---

### AC-08: Teacher Creates Simulation
**Scenario 1:** Valid simulation creation  
- Input: name, description, url, category, difficulty, duration
- Expected: Simulation created with `school=teacher.school`, `createdBy=teacher._id`
- Test: `POST /api/teacher/simulations` → 201; verify school and creator fields

**Scenario 2:** Simulation appears in student catalog  
- Input: students from same school fetch available simulations
- Expected: New teacher simulation included in list
- Test: `GET /api/student/simulations/available` → includes new simulation

**Scenario 3:** Edit simulation  
- Input: teacher updates simulation name
- Expected: Simulation updated; changes reflected in student catalog
- Test: `PUT /api/teacher/simulation/:id` → 200; verify changes persisted

**Scenario 4:** Delete (deactivate) simulation  
- Input: teacher deletes simulation
- Expected: `isActive=false`; simulation no longer in student catalog
- Test: `DELETE /api/teacher/simulation/:id` → 200; subsequent `GET .../available` excludes it

---

## 10. Operational & Deployment

### 10.1 Environment Configuration
**Required environment variables (`.env` in project root and `server/`):**
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/physics-simulations
JWT_SECRET=your-secret-key-min-32-chars-strong
```

### 10.2 Setup & Running
**Frontend:**
```bash
npm install
npm run dev         # Vite dev server at http://localhost:5173
npm run build       # Production build
```

**Backend:**
```bash
cd server
npm install
npm run dev         # Nodemon watch mode at http://localhost:5000
npm start           # Production start
npm run seed        # Create default admin (admin@system.com / admin123)
```

### 10.3 Database Setup
- MongoDB instance running (local or Atlas)
- Seed script creates default admin
- Indexes created automatically via Mongoose schema definitions

### 10.4 Production Considerations
- Use managed MongoDB (Atlas) with automatic backups
- Enable HTTPS/TLS (nginx reverse proxy or cloud load balancer)
- Store secrets in environment variables on host; never commit `.env`
- Use strong JWT_SECRET (32+ character random string)
- Enable CORS only for trusted origins
- Set secure cookie flags if using cookies (current implementation uses localStorage)
- Monitor error logs and set up alerts for 500 errors
- Rate limiting on login endpoint
- Regular security audits and dependency updates

### 10.5 Monitoring & Logging
- Application logs: Standard console.log (consider log aggregation service in production)
- Database metrics: Monitor MongoDB connection pool, query performance
- Uptime monitoring: Ping health endpoint or check service availability
- Error tracking: Consider Sentry or similar for exception reporting

---

## 11. Known Issues & Recommendations

### 11.1 Current Implementation Gaps
1. **Missing API function:** `SimulationViewer.jsx` references `logSimulationAPI()` which is not defined in `student.api.js`. This will cause a runtime error when students open simulations.
   - **Recommendation:** Either implement the function or remove the call.

2. **Token expiry:** Current implementation does not handle JWT expiry explicitly; consider adding token refresh logic.
   - **Recommendation:** Implement refresh token mechanism or add client-side expiry check.

3. **Pagination:** List endpoints (schools, students, simulations) lack pagination for scalability.
   - **Recommendation:** Add optional `limit` and `skip` query parameters.

4. **Email notifications:** No confirmation emails for registration approval.
   - **Recommendation:** Integrate nodemailer for approval notifications if stakeholders request it.

---

### 11.2 Future Enhancements
- Student progress badges and gamification
- Integration with learning management systems (LMS)
- Mobile app (React Native)
- Real-time collaboration features
- Advanced analytics and predictive insights
- Teacher-to-student messaging
- Export reports as PDF

---

### 11.3 Security Recommendations
- Implement rate limiting on login and registration endpoints
- Use Content Security Policy (CSP) headers
- Enable HSTS (HTTP Strict-Transport-Security) in production
- Regular security dependency scans (e.g., npm audit)
- Implement CSRF protection if using cookies
- Two-factor authentication (2FA) for admin accounts

---

## 12. Glossary

| Term | Definition |
|------|-----------|
| **JWT** | JSON Web Token; stateless authentication mechanism |
| **Role** | User type: STUDENT, TEACHER, ADMIN |
| **School** | Institution/organization grouping users and simulations |
| **Simulation** | Interactive physics experiment from PhET or teacher-created |
| **SimulationLog** | Record of a student's engagement with a simulation (started, ended, observations) |
| **Observation** | Student-recorded note or finding during a simulation |
| **Approval** | Admin or teacher endorsement allowing a student to access the platform |
| **isActive** | Boolean flag indicating a simulation is available (false = soft deleted) |

---

## 13. Document Approval & Version History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | Dec 31, 2025 | Project Team | Initial SRS draft |

---

**End of Document**
