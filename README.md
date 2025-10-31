# Care247 Customer Search Application

A configuration-driven customer search app built with **React (Vite + TypeScript)**, **Tailwind CSS**, and **JSON Server**.

This assignment demonstrates a scalable architecture where both search form fields and displayed result fields are **driven by configuration**, enabling quick extension without modifying component logic.

---

## Features

* **Smart Search with Filters**

  * Search by First Name, Last Name, Date of Birth, City, Marital Status.
  * Uses **Fuse.js** for fuzzy and partial matching.
  * Live updates — no “Search” button needed.
*  **Dynamic Configuration**

  * Fields defined via a single `searchConfig` object.
  * Adding a new search field (e.g., `middleName`) requires only config update.
*  **Backend Integration**

  * Powered by `json-server` (mock REST API).
*  **Dual Theme (Light/Dark)**

  * Professionally tuned warm color palette for both modes.
*  **UX Enhancements**

  * Highlighted matched text.
  * Clean cards with hover animation.
  * Responsive layout using Tailwind grid utilities.
*  **Robust Codebase**

  * Modular architecture (`api`, `components`, `config`).
  * Fully typed with TypeScript.

---

## Tech Stack

* **Frontend:** React + TypeScript + Vite
* **Styling:** Tailwind CSS
* **Search Engine:** Fuse.js
* **Backend (Mock):** JSON Server
* **Package Manager:** npm

---

## Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/care247-customer-search.git
cd care247-customer-search
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run JSON Server (Mock API)

```bash
npm run start:api
```

This will start the mock API at
  `http://localhost:3001/customers`

### 4. Start the Frontend

```bash
npm run dev
```

Visit:
 `http://localhost:5173/`

---

## ⚙️ Configuration-Driven Design

Search fields and displayed fields are defined in `src/config/searchConfig.ts`:

```ts
export const searchConfig = {
  fields: {
    firstName: { uiType: "input", label: "First Name", renderOrder: 1 },
    lastName: { uiType: "input", label: "Last Name", renderOrder: 2 },
    dateOfBirth: { uiType: "date", label: "Date of Birth", renderOrder: 3 },
  },
  resultFields: ["firstName", "lastName", "emails", "phones", "dateOfBirth"],
};
```

The form and result cards dynamically render based on this configuration.
To add a new search field, e.g. `middleName`, simply add:

```ts
middleName: { uiType: "input", label: "Middle Name", renderOrder: 3 },
```

No changes required in the component logic — it will render automatically.

---

## How It Works

1. **User inputs** trigger `useEffect` with debounce (350ms).
2. **Fuse.js** performs fuzzy matching on configured fields.
3. **Results** are dynamically filtered and rendered with highlighted terms.
4. **Tailwind CSS** ensures responsive and theme-consistent UI.

---

##  Time Spent

~4 hours total

* 2 hours for functional logic & integration
* 1 hour for UI/UX refinement (Tailwind + dark theme tuning)
* 1 hour for configuration system and documentation

---

##  Trade-offs & Decisions

* Chose **Fuse.js** for simplicity and strong fuzzy search capability.
* Avoided complex state managers (Redux) for clarity.
* Configuration kept local (not fetched remotely) for assignment simplicity.
* Focused on **clean architecture, extensibility, and UX polish** over visual flash.

---

## Evaluation Checklist

| Criteria                    | Status |
| --------------------------- | ------ |
| Configuration-Driven Fields | ✅      |
| JSON Server Integration     | ✅      |
| Fuzzy Search (Fuse.js)      | ✅      |
| Loading & Error Handling    | ✅      |
| Clean UI/UX                 | ✅      |
| Extensible & Typed Code     | ✅      |

---

### Author

**Samuel Babu Seelam**
Frontend Developer – Assignment Submission for Care247


---
