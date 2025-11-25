# Advanced Employee Table Dashboard

A high-performance React application featuring a complex data grid with sorting, filtering, grouping, and aggregation capabilities. The application utilizes a modern, responsive layout with a sticky header and footer, ensuring the data table remains independently scrollable within the viewport.

## Features

**Data Grid (TanStack Table)**

- **Sorting:** Multi-column sorting capabilities.
- **Filtering:** Global search and column-specific visibility toggles.
- **Grouping:** Ability to group rows by specific columns with expandable sub-rows.
- **Aggregation:** Automatic calculation of subtotals (e.g., Salary) within grouped rows.

**UI/UX & Layout**

- **Sticky Layout:** The Header and Footer remain fixed to the viewport edges (`100vh`), while the table area scrolls independently.
- **Responsive Design:** Built with Bootstrap 5 utility classes for full responsiveness.
- **Dynamic Footer:** Automatically updates the copyright year.

## Tech Stack

- **Core:** React, Vite
- **Data Logic:** TanStack Table v8 (React Table)
- **Styling:** Bootstrap 5 (CSS & Icons)
- **Tooling:** ESLint, Prettier

## Installation and Setup

1.  **Clone the repository**

    ```bash
    git clone <repository-url>
    cd project-name
    ```

2.  **Install dependencies**

    ```bash
    npm install
    ```

3.  **Start the development server**

    ```bash
    npm run dev
    ```

4.  **Build for production**
    ```bash
    npm run build
    ```

## Architecture Highlights

### The Layout Strategy

The application uses a specific Flexbox strategy to manage viewport height without double scrollbars:

- **AppLayout:** The outer container is set to `vh-100` (viewport height) with `overflow-hidden`.
- **Main Container:** The `<main>` tag utilizes `flex-grow-1` and `d-flex flex-column`.
- **Table Container:** The wrapper around the table is set to `overflow-auto`.

This "Bucket Brigade" approach ensures height constraints are passed down from the root to the table container, activating the internal scrollbar correctly.

### React Compiler & TanStack Table

This project uses the React Compiler (experimental). You may observe a warning regarding `useReactTable` returning incompatible functions.

This is a known behavior when using TanStack Table v8 with the React Compiler. The table functions correctly, but this specific hook is skipped for auto-memoization.

If you encounter linting errors regarding this, you may disable the rule for that line:

```javascript
// eslint-disable-next-line react-hooks/incompatible-library
const table = useReactTable({ ... })
```

## License

This project is open source and available under the MIT License.
