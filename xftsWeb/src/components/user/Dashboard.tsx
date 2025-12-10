import { useState } from "react";
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import EnhancedDashboard from "./EnhancedDashboard";
import Test from "./Markets";
import Orders from "./Orders";
import Portfolios from "./Portfolios";
import ExchangeList from "../admin/ExchangeList";

export default function Dashboard() {
  const [activeView, setActiveView] = useState("dashboard");

  const renderContent = () => {
    switch (activeView) {
      case "orders":
        return <Orders />;
      case "portfolios":
        return <Portfolios />;
      case "markets":
        return <Test />;
      case "admin-exchange":
        return <ExchangeList/>;
      case "dashboard":
      default:
        return <EnhancedDashboard />;
    }
  };

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar
        variant="inset"
        onNavClick={(url) => {
          if (url === "orders") setActiveView("orders");
          else if (url === "portfolios") setActiveView("portfolios");
          else if (url === "markets") setActiveView("markets");
          else if (url === "dashboard") setActiveView("dashboard");
          else if (url === "admin-exchange") setActiveView("admin-exchange");
        }}
      />
      <SidebarInset>
         <SidebarTrigger className="ml-3 my-2" />
         <hr />
        <div className="flex flex-1 flex-col">{renderContent()}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
