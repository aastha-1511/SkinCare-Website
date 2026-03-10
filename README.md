# GlowShop – Authentication-Based E-Commerce Dashboard

A modern, responsive E-Commerce web application built as a React technical challenge. This project demonstrates a full frontend authentication flow, session management, and cart functionality using **React**, **Tailwind CSS**, and **LocalStorage** for data persistence.

**Live Demo:** [glowshop-kappa.vercel.app](https://glowshop-kappa.vercel.app/login)

---

## 🚀 Features

### 🔐 Authentication & Session

* **User Registration:** Securely stores user credentials in `localStorage`.
* **Secure Login:** Validates credentials and initializes a protected session.
* **Time-Bound Sessions:** Mandatory **5-minute session limit**. Users are automatically logged out after the timer expires to ensure security.
* **Route Protection:** Unauthorized users are restricted from accessing the Dashboard, Products, or Profile pages.

### 🛍️ E-Commerce Experience

* **Product Catalog:** Fetches real-time data from the **Fake Store API / DummyJSON**.
* **Responsive Grid:** Optimized layout for Mobile, Tablet, and Desktop views.
* **Advanced Cart Management:** * Add/Remove items.
* Prevent duplicate entries.
* Dynamic quantity adjustment.
* Real-time subtotal and total calculations.



### 👤 User Management

* **Profile Dashboard:** View current account details.
* **Edit Profile:** Ability to update Name, Email, and Password with instant persistence.

---

## 🛠️ Tech Stack

* **Frontend Library:** [React.js](https://reactjs.org/) (Vite)
* **Styling:** [Tailwind CSS](https://tailwindcss.com/) (Utility-first CSS)
* **Routing:** [React Router v6](https://reactrouter.com/)
* **State Management:** React Hooks (`useState`, `useEffect`, `useContext`)
* **API:** [Fake Store API](https://fakestoreapi.com/)
* **Deployment:** [Vercel](https://vercel.com/)

---

## 📁 Project Structure

```text
src/
├── components/        # Reusable UI (Navbar, Sidebar, ProductCard, Loader)
├── context/           # AuthContext and CartContext for global state
├── hooks/             # Custom hooks (useAuth, useCart)
├── pages/             # Page components (Login, Register, Dashboard, Products, Cart)
├── services/          # API calling logic
├── utils/             # Session timers and localStorage helpers
└── App.jsx            # Routing and Provider wrapping

```

---

## ⚙️ Installation & Setup

1. **Clone the repository:**
```bash
git clone https://github.com/your-username/glowshop.git
cd glowshop

```


2. **Install dependencies:**
```bash
npm install

```


3. **Start the development server:**
```bash
npm run dev

```


4. **Build for production:**
```bash
npm run build

```



---

## 📝 Implementation Details

* **No Backend:** All data (users and cart state) is managed via `localStorage`.
* **UI/UX:** Focus on clean typography, consistent spacing, and loading states to handle asynchronous API data.
* **Scalability:** Logic is separated from the UI using custom hooks and context providers to avoid prop-drilling.
