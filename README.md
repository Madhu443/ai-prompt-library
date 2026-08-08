# 🚀 AI Prompt Library

A full-stack AI Prompt Library built using the MERN Stack that allows users to create, organize, search, and manage AI prompts through a clean and responsive interface.

---

## 📌 Features

- ✅ Create Prompt
- ✅ View All Prompts
- ✅ Delete Prompt
- ✅ Search Prompts
- ✅ Filter by Category
- ✅ Sort Prompts
- ✅ Copy Prompt to Clipboard
- ✅ Dashboard Statistics
- 🔄 Edit Prompt (In Progress)
- 🔄 Favorite Prompt (In Progress)
- 🔄 Pin Prompt (In Progress)

---

## 🛠️ Tech Stack

### Frontend
- React.js
- TypeScript
- Vite
- Tailwind CSS
- Axios
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

---

## 📂 Project Structure

```text
ai-prompt-library/
│
├── client/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.ts
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── package.json
│   └── server.js
│
└── README.md
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/ai-prompt-library.git
```

### Install Dependencies

#### Client

```bash
cd client
npm install
npm run dev
```

Runs on:

```text
http://localhost:5173
```

#### Server

```bash
cd server
npm install
npm run dev
```

Runs on:

```text
http://localhost:5000
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/prompts` | Get all prompts |
| GET | `/api/prompts/:id` | Get prompt by ID |
| POST | `/api/prompts` | Create a new prompt |
| PUT | `/api/prompts/:id` | Update a prompt |
| DELETE | `/api/prompts/:id` | Delete a prompt |

---

## 💻 Screenshots

Add screenshots of your application here after deployment.

- Dashboard
- Add Prompt Modal
- Prompt List

---

## 🚀 Future Improvements

- Edit Prompt
- Favorite Prompt
- Pin Prompt
- Export Prompts
- Import Prompts
- User Authentication
- Dark Mode

---

## 👨‍💻 Author

**Madhu**

---

## 📄 License

This project is created for educational and assignment purposes.
