import YearOption from "../../../utils/YearOption";
import { useState } from "react";
import TrainerChart from "../../Chart/TrainerChart";
import { useGetTrainerRatioQuery } from "../../../redux/features/trainer/tarinerApi";
import { FadeLoader } from "react-spinners";

const TrainerOverview = () => {
  const currentYear = new Date().getFullYear();
  // eslint-disable-next-line no-unused-vars
  const [year, setYear] = useState(currentYear);

  const { data, isFetching } = useGetTrainerRatioQuery({ year });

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

export default TrainerOverview;
