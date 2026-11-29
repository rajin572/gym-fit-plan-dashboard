import GymAdminOverviewCard from "../../Components/Dashboard/GymAdmin/GymAdminOverview/GymAdminOverviewCards";
import GymAdminTraineeOverview from "../../Components/Dashboard/GymAdmin/GymAdminOverview/GymAdminTraineeOverview";
import GymAdminTrainerOverview from "../../Components/Dashboard/GymAdmin/GymAdminOverview/GymAdminTrainerOverview";
import GymAdminRecentTrainee from "../../Components/Dashboard/GymAdmin/GymAdminOverview/GymAdminRecentTrainee";

const GymAdminDashboard = () => {
  return (
    <div className="min-h-[87vh]">
      <>
        <div className="my-5">
          <GymAdminOverviewCard />
        </div>

        <div className="flex flex-col lg:flex-row gap-5 mt-8">
          <GymAdminTraineeOverview />
          <GymAdminTrainerOverview />
        </div>
        <div>
          <GymAdminRecentTrainee />
        </div>
      </>
    </div>
  );
};

export default GymAdminDashboard;
