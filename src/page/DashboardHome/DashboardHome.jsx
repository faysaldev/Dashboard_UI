import IncomeGraphChart from "../../component/Main/Dashboard/IncomeGraphChart";
import RecentRequests from "../../component/Main/Dashboard/RecentRequests";
import Status from "../../component/Main/Dashboard/Status";
const DashboardHome = () => {
  return (
    <section className="px-2 md:px-4 lg:px-0">
      <h1 className="text-2xl font-semibold py-3 px-3">Overview</h1>
      <div className="px-3">
        <Status />

        <div className="w-full h-full flex flex-col space-x-2 md:flex-row  justify-between items-center mt-10 mb-5">
          {/* Left Column: Chart */}
          <div className="w-full lg:w-[100%]">
            <IncomeGraphChart />
          </div>
        </div>
        <RecentRequests />
      </div>
    </section>
  );
};

export default DashboardHome;
