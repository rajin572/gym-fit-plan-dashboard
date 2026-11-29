/* eslint-disable no-unused-vars */
//* ------------------ICONS------------------
import dashboardLogo from "/images/dashboard-logo/dashboard.svg";
import traineeManagementLogo from "/images/dashboard-logo/traineeManagement.svg";
import gymAdminLogo from "/images/dashboard-logo/gymAdmin.svg";
import trainerManagementLogo from "/images/dashboard-logo/trainerManagement.svg";
import gymManagementLogo from "/images/dashboard-logo/gymManagement.svg";
import exercisesLogo from "/images/dashboard-logo/exercises.svg";
import workoutTypeLogo from "/images/dashboard-logo/workoutType.svg";
import measurementLogo from "/images/dashboard-logo/measurement.svg";
import muscleTypeAndAreaLogo from "/images/dashboard-logo/muscleTypeAndArea.svg";
import gymStationLogo from "/images/dashboard-logo/gymStation.svg";
import gymEquipmentLogo from "/images/dashboard-logo/gymEquipment.svg";
import settingLogo from "/images/dashboard-logo/settingLogo.svg";

//* ------------------IMPORT COMPONENTS------------------
import AdminDashboard from "../Pages/Admin/AdminDashboard";
import Notifications from "../Pages/Common/Notifications";
import TraineeManagement from "../Pages/Admin/TraineeManagement";
import GymAdmin from "../Pages/Admin/GymAdmin";
import TrainerManagement from "../Pages/Admin/TrainerManagement";
import GymManagement from "../Pages/Admin/GymManagement";
import Exercises from "../Pages/Admin/Exercises";
import MuscelGroup from "../Pages/Admin/MuscleTypeAndArea/MuscelGroup";
import MuscleArea from "../Pages/Admin/MuscleTypeAndArea/MuscleArea";
import GymStation from "../Pages/Admin/GymStation";
import Equipment from "../Pages/Admin/Equipment";
import Profile from "../Pages/Common/settings/Profile";
import TermsOfService from "../Pages/Common/settings/TermsOfService";
import PrivacyPolicy from "../Pages/Common/settings/PrivacyPolicy";
import FAQSection from "../Pages/Common/settings/FAQ";
import WorkoutType from "../Pages/Admin/MuscleTypeAndArea/WorkOutType";
import AdminRequest from "../Pages/Admin/AdminRequest";
import Measurement from "../Pages/Admin/Measurement";

export const adminPaths = [
  {
    path: "overview",
    element: <AdminDashboard />,
    key: "overview",
    name: "Overview",
    icon: dashboardLogo,
  },
  {
    path: "notifications",
    element: <Notifications />,
  },
  {
    path: "gym-equipment",
    element: <Equipment />,
    key: "gym-equipment",
    name: "Gym Equipment",
    icon: gymEquipmentLogo,
  },
  {
    path: "gym-station",
    element: <GymStation />,
    key: "gym-station",
    name: "Gym Station",
    icon: gymStationLogo,
  },
  {
    key: "muscle-group",
    path: "muscle-group",
    element: <MuscelGroup />,
    name: "Muscle Group",
    icon: muscleTypeAndAreaLogo,
  },
  {
    key: "workout-type",
    path: "workout-type",
    element: <WorkoutType />,
    name: "Workout Type",
    icon: workoutTypeLogo,
  },

  {
    path: "exercises",
    element: <Exercises />,
    key: "exercises",
    name: "Exercises",
    icon: exercisesLogo,
  },
  {
    path: "measurement",
    element: <Measurement />,
    key: "measurement",
    name: "Measurement",
    icon: measurementLogo,
  },
  {
    path: "gym-management",
    element: <GymManagement />,
    key: "gym-management",
    name: "Gym Management",
    icon: gymManagementLogo,
  },
  {
    path: "trainee-management",
    element: <TraineeManagement />,
    key: "trainee-management",
    name: "Trainee Management",
    icon: traineeManagementLogo,
  },
  {
    path: "trainer-management",
    element: <TrainerManagement />,
    key: "trainer-management",
    name: "Trainer Management",
    icon: trainerManagementLogo,
  },
  {
    path: "gym-admin",
    element: <GymAdmin />,
    key: "gym-admin",
    name: "Gym Admin's",
    icon: gymAdminLogo,
  },
  {
    path: "admin-request",
    element: <AdminRequest />,
    key: "admin-request",
    name: "Request",
    icon: gymAdminLogo,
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
      {
        key: "faq",
        path: "faq",
        element: <FAQSection />,
        name: "FAQ",
      },
      {
        key: "privacy-policy",
        path: "privacy-policy",
        element: <PrivacyPolicy />,
        name: "Privacy Policy",
      },
      {
        key: "terms-of-service",
        path: "terms-of-service",
        element: <TermsOfService />,
        name: "Terms of Service",
      },
    ],
  },
];
