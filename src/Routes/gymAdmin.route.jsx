/* eslint-disable no-unused-vars */
//* ------------------ICONS------------------
import dashboardLogo from "/images/dashboard-logo/dashboard.svg";
import trainerManagementLogo from "/images/dashboard-logo/traineeManagement.svg";
import traineeManagementLogo from "/images/dashboard-logo/trainerManagement.svg";
import gymAdminLogo from "/images/dashboard-logo/gymAdmin.svg";
import gymManagementLogo from "/images/dashboard-logo/gymManagement.svg";
import exercisesLogo from "/images/dashboard-logo/exercises.svg";
import muscleTypeAndAreaLogo from "/images/dashboard-logo/muscleTypeAndArea.svg";
import gymStationLogo from "/images/dashboard-logo/gymStation.svg";
import gymEquipmentLogo from "/images/dashboard-logo/gymEquipment.svg";
import settingLogo from "/images/dashboard-logo/settingLogo.svg";

//* ------------------IMPORT COMPONENTS------------------
import GymAdminDashboard from "../Pages/GymAdmin/GymAdminDashboard";
import Notifications from "../Pages/Common/Notifications";

import Profile from "../Pages/Common/settings/Profile";
import GymAdminTraineeManagement from "../Pages/GymAdmin/GymAdminTraineeManagement";
import GymAdminTrainerManagement from "../Pages/GymAdmin/GymAdminTrainerManagement";
import GymAdminEquipment from "../Pages/GymAdmin/GymAdminEquipment";
import GymAdminExercise from "../Pages/GymAdmin/GymAdminExercise";

export const gymAdminPaths = [
  {
    path: "overview",
    element: <GymAdminDashboard />,
    key: "overview",
    name: "Overview",
    icon: dashboardLogo,
  },
  {
    path: "notifications",
    element: <Notifications />,
  },
  {
    path: "trainee-management",
    element: <GymAdminTraineeManagement />,
    key: "trainee-management",
    name: "Trainee Management",
    icon: traineeManagementLogo,
  },
  {
    path: "trainer-management",
    element: <GymAdminTrainerManagement />,
    key: "trainer-management",
    name: "Trainer Management",
    icon: trainerManagementLogo,
  },
  {
    path: "gym-station",
    element: <GymAdminEquipment />,
    key: "gym-station",
    name: "Gym Station",
    icon: gymEquipmentLogo,
  },
  {
    path: "gym-exercise",
    element: <GymAdminExercise />,
    key: "gym-exercise",
    name: "Gym Exercise",
    icon: exercisesLogo,
  },
  {
    name: "Setting",
    icon: settingLogo,
    children: [
      {
        key: "profile",
        path: "profile",
        element: <Profile />,
        name: "Profile",
      },
    ],
  },
];
