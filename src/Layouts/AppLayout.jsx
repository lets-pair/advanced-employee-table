import Header from "../Components/Header";

function AppLayout({ children }) {
  return (
    <div className="d-flex flex-column vh-100 overflow-hidden">
      <Header />

      <main className="flex-grow-1 d-flex flex-column overflow-hidden">
        {children}
      </main>

      <footer className="bg-white border-top mt-auto flex-shrink-0">
        <div className="container-fluid py-3 d-flex flex-column flex-md-row justify-content-between align-items-center">
          {/* Left Side: Copyright */}
          <div className="text-muted small mb-2 mb-md-0">
            <span>
              &copy; {new Date().getFullYear()}{" "}
              <span className="fw-bold text-dark">My App</span>. All rights
              reserved.
            </span>
          </div>

          {/* Right Side: Links or Status */}
          <div className="d-flex align-items-center gap-3">
            <a
              href="#"
              className="text-decoration-none text-muted small hover-primary"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-decoration-none text-muted small hover-primary"
            >
              Terms
            </a>

            {/* Optional: Status Indicator */}
            <span className="badge bg-success-subtle text-success rounded-pill border border-success-subtle px-2">
              System Operational
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default AppLayout;
