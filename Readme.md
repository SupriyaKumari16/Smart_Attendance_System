# 🔐 AuthenTrack -- Smart Attendance & Approval System

AuthenTrack is a **full-stack smart attendance management system** that
automates student attendance verification using **face recognition**,
generates **verified PDFs**, and supports **multi-level approval with
digital signatures**.

The system eliminates fake attendance, reduces manual verification, and
replaces traditional paper-based approval workflows with a **secure
digital process**.

------------------------------------------------------------------------

# 🚀 Features

## 👨‍🎓 Student Module

-   Event registration
-   Face capture for attendance
-   Secure attendance submission
-   Live attendance verification
-   Timestamp and location recording
-   View attendance status

------------------------------------------------------------------------

## 🧑‍💼 Coordinator Module

-   Create and manage events
-   Monitor student attendance
-   Verify and approve students
-   Generate **Verified Attendance PDF**
-   Send verified report to Academic Head

------------------------------------------------------------------------

## 🧑‍🏫 Academic Head / Director Module

-   View latest verified event automatically
-   Review coordinator generated PDF
-   Add **digital signature**
-   Final approval of attendance report
-   Generate **Final Signed PDF**
-   Download or share final report

------------------------------------------------------------------------

# 🔐 Security & Authentication

-   JWT based authentication
-   Role-based access control
-   Secure API routes
-   Protected frontend routes
-   Secure data communication

### Supported Roles

-   Student\
-   Coordinator\
-   Director

------------------------------------------------------------------------

# 🧠 Smart Workflow

Student registers for event\
↓\
Face verification marks attendance\
↓\
Coordinator reviews attendance\
↓\
Coordinator generates verified report\
↓\
Director reviews report\
↓\
Director adds digital signature\
↓\
Final signed report generated and stored

------------------------------------------------------------------------

# 🛠 Tech Stack

## Frontend

-   React.js
-   Tailwind CSS
-   Framer Motion
-   Lucide Icons
-   HTML5 Canvas (Digital Signature)
-   Fetch API

## Backend

-   Node.js
-   Express.js
-   MongoDB
-   Mongoose
-   JWT Authentication
-   Multer

## File & Image Handling

-   Cloudinary (Image storage)
-   PDFKit (PDF generation)
-   pdf-lib (PDF merging & signature embedding)

------------------------------------------------------------------------

# 📂 Project Structure

    AuthenTrack/
    │
    ├── backend/
    │   ├── controllers/
    │   ├── models/
    │   ├── routes/
    │   ├── middleware/
    │   ├── public/
    │   │   ├── director_pdfs/
    │   │   └── final_signed_pdfs/
    │   ├── server.js
    │
    ├── frontend/
    │   ├── components/
    │   ├── pages/
    │   ├── assets/
    │   ├── App.jsx
    │   └── main.jsx
    │
    └── README.md

------------------------------------------------------------------------

# ⚙️ Installation & Setup

## 1️⃣ Clone Repository

``` bash
git clone https://github.com/your-username/AuthenTrack.git
cd AuthenTrack
```

------------------------------------------------------------------------

# Backend Setup

## 2️⃣ Install Dependencies

``` bash
cd backend
npm install
```

------------------------------------------------------------------------

## 3️⃣ Create `.env` file

    PORT=5000
    MONGO_URI=your_mongodb_url
    JWT_SECRET=your_secret
    CLOUDINARY_NAME=your_cloudinary_name
    CLOUDINARY_API_KEY=your_api_key
    CLOUDINARY_API_SECRET=your_api_secret

------------------------------------------------------------------------

## 4️⃣ Run Backend Server

``` bash
nodemon server.js
```

Backend runs on:

    http://localhost:5000

------------------------------------------------------------------------

# Frontend Setup

## 5️⃣ Install Dependencies

``` bash
cd frontend
npm install
```

------------------------------------------------------------------------

## 6️⃣ Run Frontend

``` bash
npm run dev
```

Frontend runs on:

    http://localhost:5173

------------------------------------------------------------------------

# 📄 PDF Workflow

1.  Coordinator verifies students\
2.  Verified attendance PDF generated\
3.  Director reviews the report\
4.  Director adds digital signature\
5.  System merges signature with report\
6.  Final signed PDF generated and stored

### Benefits

✔ Prevents data tampering\
✔ Digital approval workflow\
✔ Full audit trail\
✔ Secure document generation

------------------------------------------------------------------------

# 📱 UI Highlights

-   Responsive UI for **mobile and desktop**
-   Smooth animations using **Framer Motion**
-   Interactive **digital signature canvas**
-   Clean dashboard design
-   Role-based dashboards
-   Secure protected routes

------------------------------------------------------------------------

# 🧪 Tested Scenarios

-   Multiple event handling
-   Invalid event protection
-   Role based access testing
-   Signature upload validation
-   PDF generation accuracy
-   Final PDF merge testing

------------------------------------------------------------------------

# 📌 Use Cases

-   College attendance management
-   Event participation verification
-   Academic audits
-   Official attendance certification
-   Digital approval workflows

------------------------------------------------------------------------

# 🏆 Project Status

✅ Fully Integrated\
✅ Production Ready\
🚀 Scalable Architecture

------------------------------------------------------------------------

# 👨‍💻 Developer

**Supriya Kumari**\
Frontend Developer

------------------------------------------------------------------------

# ⭐ Final Note

This project was built to solve real-world problems in attendance
verification and approval workflows.\
AuthenTrack replaces traditional paper-based attendance systems with a
**secure and automated digital solution**.