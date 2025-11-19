import Sidebar from "./Sidebar.jsx";

export default function DashboardLayout({ children }) {
  return (
    <Sidebar>
      {children}
    </Sidebar>
  );
}
