import { render, screen } from "@testing-library/react";
import App from "./App";

// MOCK SIDEBAR
jest.mock("./components/sidebarDashboard/sidebarDashboard", () => ({
  Sidebar: ({ onNavigate }: { onNavigate: (page: "dashboard" | "tor" | "lpj") => void }) => (
    <div data-testid="sidebar">Sidebar</div>
  ),
}));

// MOCK HALAMAN DASHBOARD
jest.mock("./pages/dashboard/dashboard", () => ({
  Dashboard: () => <div>Dashboard</div>,
}));

// MOCK HALAMAN TOR
jest.mock("./pages/pengajuanTOR", () => ({
  PengajuanTor: () => <div>Pengajuan TOR</div>,
}));

// MOCK HALAMAN LPJ
jest.mock("./pages/pengajuanLPJ", () => ({
  PengajuanLPJ: () => <div>Pengajuan LPJ</div>,
}));

test("renders dashboard by default", () => {
  render(<App />);
  expect(screen.getByText("Dashboard")).toBeInTheDocument();
});
