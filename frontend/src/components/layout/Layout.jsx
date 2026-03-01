import Sidebar from "./Sidebar";
import NoticeBar from "./NoticeBar";

const Layout = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-brand-dark">
      {/* Sidebar - Fixed on the left */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Notice Bar */}
        <NoticeBar />

        {/* Dynamic Page Content */}
        <main className="p-8">
          <div className="max-w-6xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
