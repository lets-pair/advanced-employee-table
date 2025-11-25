const Header = () => {
  return (
    <header className="navbar navbar-dark bg-dark border-bottom shadow-sm px-3 flex-shrink-0">
      <div className="container-fluid d-flex justify-content-between align-items-center">
        {/* Logo / Title */}
        <span className="navbar-brand mb-0 h1 d-flex align-items-center gap-2">
          <span className="badge bg-primary">TE</span>
          Advanced Employee Table
        </span>

        {/* Home Button */}
        <button className="btn btn-outline-light btn-sm d-flex align-items-center gap-2">
          <span>🏠</span>
          <span className="d-none d-md-inline">Home</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
