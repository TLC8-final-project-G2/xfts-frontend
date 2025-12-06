import { useState } from "react";
import { AppSidebar } from "@/components/app-sidebar";
import { ChartAreaInteractive } from "@/components/chart-area-interactive";
import { DataTable } from "@/components/data-table";
import { SectionCards } from "@/components/section-cards";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import Test from "./Markets";
import Orders from "./Orders";
import Portfolios from "./Portfolios";

import data from "./data.json";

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
      case "dashboard":
      default:
        return (
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
              <SectionCards />
              <div className="px-4 lg:px-6">
                <ChartAreaInteractive />
              </div>
              <DataTable data={data} />
            </div>
          </div>
        );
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
        }}
      />
      <SidebarInset>
        <SiteHeader activeView={activeView} />
        <div className="flex flex-1 flex-col">{renderContent()}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
