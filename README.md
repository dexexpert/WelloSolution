# Task Management System - Full-Stack Developer Test

## Overview

This is a full-stack task management application built with Angular frontend and ASP.NET Core Web API backend with Entity Framework Core (In-Memory). The application allows users to create, view, edit, and filter tasks through a clean, responsive interface.

## Skills Tested

- Angular (components, services, forms, routing)
- UI/UX best practices
- ASP.NET Core Web API
- Entity Framework Core (InMemory provider)
- Clean code and structure
- REST principles

## Project Structure

```
TaskManagementSystem/
├── TaskManagement.API/          # ASP.NET Core Web API
│   ├── Controllers/
│   ├── Models/
│   ├── Data/
│   └── Program.cs
├── TaskManagement.UI/           # Angular Frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   ├── services/
│   │   │   └── models/
│   └── angular.json
└── README.md
```

## Backend Requirements (ASP.NET Core API + EF Core)

### Entities
- Task entity with properties: Id, Title, Description, Status, DueDate, Priority, CreatedAt, UpdatedAt

### Endpoints
- `GET /api/tasks` - Get all tasks (with optional filtering)
- `GET /api/tasks/{id}` - Get task by ID
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/{id}` - Update existing task

### EF Core Setup
- Use InMemoryDatabase provider
- Seed initial sample data on startup

### Validation
- Title is required (non-empty string)
- Due Date must be in the future
- Status must be one of: Pending, InProgress, Completed

### Bonus Features
- Basic filtering by status via query parameter (`?status=Pending`)
- Unit tests for at least one endpoint

## Frontend Requirements (Angular)

### Components
1. **Task List Component**
   - Display list of tasks in a table/grid
   - Show title, status, due date, and priority
   - Edit action buttons
   - Loading states

2. **Task Form Component** (Add/Edit)
   - Reactive forms with validation
   - Datepicker for due date selection
   - Dropdown for status and priority
   - Proper form validation feedback

### Features
3. **Filter/Search**
   - Filter by status using dropdown
   - Search by keyword in title
   - Real-time filtering

4. **Service Integration**
   - Angular service for API communication
   - Proper error handling
   - Loading states management

5. **Routing**
   - `/tasks` - Task list page
   - `/tasks/create` - Add new task form
   - `/tasks/edit/:id` - Edit existing task form

### UI Expectations
- Clean, modern layout
- Responsive design (desktop/mobile)
- Use Bootstrap, TailwindCSS, or custom CSS
- Consistent styling and spacing
- Accessible form controls

### Bonus Features (Implemented)
- ❌ Confirmation modal before task deletion (removed)
- ✅ Sort by due date or title (client-side sorting removed due to pagination)
- ✅ Task priority levels (Low, Medium, High)
- ✅ Unit tests for Angular service (TaskService)
- ✅ Pagination support on both frontend and backend

## Setup Instructions

### Prerequisites
- .NET 8.0 SDK
- Node.js 18+ and npm
- Angular CLI 17+

### Backend Setup
```bash
# Navigate to API project
cd TaskManagement.API

# Restore packages
dotnet restore

# Run the API
dotnet run
```

The API will be available at `https://localhost:5001` (HTTPS) or `http://localhost:5000` (HTTP).

### Frontend Setup
```bash
# Navigate to UI project
cd TaskManagement.UI

# Install dependencies
npm install

# Start development server (localhost only)
npm start

# Or start with external access (network accessible)
npm run start:host

# Or start with API proxy configuration
npm run start:proxy
```

**Available scripts:**
- `npm start` - Local development (localhost:4200)
- `npm run start:host` - External access (0.0.0.0:4200)
- `npm run start:external` - External with host check disabled
- `npm run start:proxy` - With API proxy configuration
- `npm run build:prod` - Production build

The Angular app will be available at `http://localhost:4200` or `http://[YOUR_IP]:4200` depending on the startup method.

### API Configuration

**Development:** The API URL is configured in `src/environments/environment.ts`
**Production:** Configure in `src/environments/environment.prod.ts`

Current configuration:
- Development: `http://localhost:5000/api`
- Production: `/api` (relative path for same-domain deployment)

### API Proxy Configuration

When using `npm run start:proxy`, the Angular development server will proxy API requests to the backend automatically, avoiding CORS issues. The proxy configuration forwards all `/api/*` requests to `http://localhost:5000`.

### Testing

```bash
# Run backend tests
cd TaskManagement.API
dotnet test

# Run frontend tests
cd TaskManagement.UI
npm test
```

## API Documentation

### Task Model
```json
{
  "id": "guid",
  "title": "string",
  "description": "string",
  "status": "Pending|InProgress|Completed",
  "priority": "Low|Medium|High",
  "dueDate": "2024-01-01T00:00:00Z",
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
```

### Sample API Calls

```bash
# Get all tasks (paginated)
GET /api/tasks?page=1&pageSize=10

# Get tasks by status with pagination
GET /api/tasks?status=Pending&page=1&pageSize=5

# Create new task
POST /api/tasks
Content-Type: application/json

{
  "title": "Complete project",
  "description": "Finish the task management system",
  "status": "InProgress",
  "priority": "High",
  "dueDate": "2024-02-01T00:00:00Z"
}

# Update task
PUT /api/tasks/{id}
Content-Type: application/json

{
  "title": "Updated title",
  "description": "Updated description",
  "status": "Completed",
  "priority": "Medium",
  "dueDate": "2024-02-15T00:00:00Z"
}

```

## Evaluation Criteria

## Getting Started

1. Clone this repository
2. Follow the setup instructions above
3. Start with the backend API implementation
4. Implement the Angular frontend
5. Test the full integration
