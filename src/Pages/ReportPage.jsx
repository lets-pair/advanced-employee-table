import Report from "../Components/Report";
import AppLayout from "../Layouts/AppLayout";

const ReportPage = () => {
  return (
    <AppLayout>
      <div
        className="d-flex flex-column flex-grow-1 position-relative"
        style={{ minHeight: 0, minWidth: 0 }}
      >
        <Report />
      </div>
    </AppLayout>
  );
};

export default ReportPage;
