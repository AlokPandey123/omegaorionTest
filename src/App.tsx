import { useState } from "react";
import People from "./pages/People";
import Timesheet from "./pages/Timesheet";
import NotFound from "./pages/NotFound";

function App() {
  const [page, setPage] = useState<string>("people");

  const renderPage = () => {
    switch (page) {
      case "people":
        return <People onNavigate={setPage} />;
      case "timesheet":
        return <Timesheet onNavigate={setPage} />;
      default:
        return <NotFound onNavigate={setPage} />;
    }
  };

  return <>{renderPage()}</>;
}

export default App;
