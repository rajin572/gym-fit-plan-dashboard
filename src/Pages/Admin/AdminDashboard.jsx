import OverviewCard from "../../Components/Dashboard/Overview/OverviewCards";
import TraineeOverview from "../../Components/Dashboard/Overview/TraineeOverview";
import TrainerOverview from "../../Components/Dashboard/Overview/TrainerOverview";
import RecentTrainee from "../../Components/Dashboard/Overview/RecentTrainee";

const AdminDashboard = () => {
  return (
    <div className="min-h-[87vh]">
      <>
        <div className="my-5">
          <OverviewCard />
        </div>

        <div className="flex flex-col lg:flex-row gap-5 mt-8">
          <TraineeOverview />
          <TrainerOverview />
        </div>
        <div>
          <RecentTrainee />
        </div>
      </>
    </div>
  );
};

export default AdminDashboard;
