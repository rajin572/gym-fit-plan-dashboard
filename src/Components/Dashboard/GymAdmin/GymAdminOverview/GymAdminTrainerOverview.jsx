import { useState } from "react";
import YearOption from "../../../../utils/YearOption";
import TrainerChart from "../../../Chart/TrainerChart";
import { useGetTrainerRatioQuery } from "../../../../redux/features/trainer/tarinerApi";
import { FadeLoader } from "react-spinners";
import Cookies from "js-cookie";
import { decodedToken } from "../../../../utils/jwt";

const GymAdminTrainerOverview = () => {
  const currentYear = new Date().getFullYear();
  const token = Cookies.get("gym_fit_plan_accessToken");
  const userData = decodedToken(token);
  // eslint-disable-next-line no-unused-vars
  const [year, setYear] = useState(currentYear);

  const { data, isFetching } = useGetTrainerRatioQuery({
    year,
    branch: userData.branch,
  });

  const trainerRatio = data?.data?.attributes;

  return (
    <div className="w-full lg:w-1/2 p-3 bg-[#FFFFFF] rounded-lg">
      <div className="flex justify-between text-base-color mt-4">
        <p className="text-2xl lg:text-3xl font-bold mb-5">Trainer Overview</p>
        <div>
          <YearOption currentYear={currentYear} setThisYear={setYear} />
        </div>
      </div>
      <div>
        {isFetching ? (
          <div className="flex items-center justify-center">
            <FadeLoader color="#022940" />
          </div>
        ) : (
          <TrainerChart trainerRatio={trainerRatio} />
        )}
      </div>
    </div>
  );
};

export default GymAdminTrainerOverview;
