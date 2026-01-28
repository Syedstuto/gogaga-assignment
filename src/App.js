import "./App.css";
import TopHeader from "./components/TopHeader";
import Sidebar from "./components/Sidebar";
import HeaderTabs from "./components/HeaderTabs";
import PackageTabs from "./components/PackageTabs";
import SearchFilters from "./components/SearchFilters";
import RouteInfo from "./components/RouteInfo";
import FareSummary from "./components/FareSummary";
import FlightList from "./components/FlightList";

function App() {
  return (
    <>
      <TopHeader />

      <div className="app-container">
        <Sidebar />

        <main className="main-content">
          <HeaderTabs />
          <PackageTabs />
          <SearchFilters />
          <RouteInfo />
          <FareSummary />
          <FlightList />
        </main>
      </div>
    </>
  );
}

export default App;