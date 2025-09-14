# Calendar App 📅

A full-stack calendar application built with React frontend and Spring Boot backend. This application allows users to manage tasks, set reminders, and organize their schedules efficiently.

## 🌟 Features

- **User Authentication**: Registration and login functionality
- **Task Management**: Create, view, edit, and delete tasks
- **Calendar View**: Interactive calendar interface for better visualization
- **Task Details**: Detailed view for individual tasks
- **Admin Dashboard**: Administrative features for user management
- **Reminders**: Set and manage task reminders
- **Responsive Design**: Works seamlessly across different screen sizes

## 🏗️ Tech Stack

### Frontend (React)
- **React 18.2.0** - UI framework
- **React Router 6.30.1** - Client-side routing
- **Redux Toolkit & React Redux** - State management
- **React Calendar** - Calendar component
- **Bootstrap 5.3.8** - CSS framework
- **Axios** - HTTP client
- **React Hook Form** - Form handling
- **Date-fns** - Date utility library

### Backend (Spring Boot)
- **Spring Boot 2.7.14** - Backend framework
- **Spring Data JPA** - Data persistence
- **Java 17** - Programming language
- **Maven** - Build tool
- **H2/MySQL** - Database (configurable)

## 📁 Project Structure

```
calendar-app/
├── reactapp/                 # React frontend
│   ├── src/
│   │   ├── components/       # React components
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── CalendarView.jsx
│   │   │   ├── TaskForm.jsx
│   │   │   └── TaskDetails.jsx
│   │   ├── api.js           # API configuration
│   │   └── App.js           # Main App component
│   └── package.json
├── springapp/               # Spring Boot backend
│   ├── src/main/java/com/examly/springapp/
│   │   ├── controller/      # REST controllers
│   │   ├── model/          # Entity models
│   │   ├── repository/     # Data repositories
│   │   └── service/        # Business logic
│   └── pom.xml
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v14 or higher)
- **Java 17**
- **Maven** (v3.6 or higher)

### Backend Setup (Spring Boot)

1. Navigate to the backend directory:
   ```bash
   cd springapp
   ```

2. Install dependencies and run the application:
   ```bash
   ./mvnw spring-boot:run
   ```
   
   The backend will start on `http://localhost:8080`

### Frontend Setup (React)

1. Navigate to the frontend directory:
   ```bash
   cd reactapp
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```
   
   The frontend will start on `http://localhost:3000`

## 🔧 Configuration

### Database Configuration
The application is configured to use H2 in-memory database by default. To use MySQL:

1. Update `application.properties` in the Spring Boot app
2. Add MySQL dependency to `pom.xml`
3. Configure your database credentials

### API Endpoints
The backend provides RESTful APIs for:
- User management (`/api/users`)
- Task operations (`/api/tasks`)
- Reminder management (`/api/reminders`)

## 🧪 Testing

### Frontend Tests
```bash
cd reactapp
npm test
```

### Backend Tests
```bash
cd springapp
./mvnw test
```

## 📦 Building for Production

### Frontend Build
```bash
cd reactapp
npm run build
```

### Backend Build
```bash
cd springapp
./mvnw clean package
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

- **Your Name** - *Initial work* - [raja83v](https://github.com/raja83v)

## 🙏 Acknowledgments

- Thanks to the Spring Boot and React communities
- Bootstrap for the responsive design components
- All contributors who have helped with this project
