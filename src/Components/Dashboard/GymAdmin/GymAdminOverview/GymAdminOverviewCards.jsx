import { FaUsers } from "react-icons/fa6";
import { GiBiceps } from "react-icons/gi";
import { useGetUserCountQuery } from "../../../../redux/features/statiContent/statiContentApi";
import Cookies from "js-cookie";
import { decodedToken } from "../../../../utils/jwt";
import { FadeLoader } from "react-spinners";

const GymAdminOverviewCard = () => {
  const token = Cookies.get("gym_fit_plan_accessToken");
  const userData = decodedToken(token);
  const { data: userCount, isFetching } = useGetUserCountQuery({
    branch: userData?.branch,
  });
  const data = [
    {
      id: 2,
      name: "Total Trainers",
      icon: <GiBiceps className="size-7 text-[#00EDF9]" />,
      count: userCount?.data?.totalTrainer,
    },
    {
      id: 3,
      name: "Total Trainee",
      icon: <FaUsers className="size-7 text-[#00EDF9]" />,
      count: userCount?.data?.totalTrainee,
    },
  ];
  return (
    <div className="flex flex-col lg:flex-row gap-1 lg:gap-5 mb-5">
      {isFetching ? (
        <div className="flex items-center justify-center w-full py-20">
          <FadeLoader color="#022940" />
        </div>
      ) : (
        data.map((item) => (
          <div
            key={item.id}
            className="flex  rounded-2xl bg-[#FFFFFF] py-6 px-3 my-2 lg:my-0 items-center justify-center flex-1"
          >
            <div className="flex items-center justify-center w-full gap-5 lg:gap-8 xl:gap-10 ">
              <div className="bg-[#022940] p-4 rounded-full">{item.icon}</div>
              <div className=" w-fit ">
                <p className="text-lg sm:text-xl lg:text-2xl font-semibold text-[#353535] mb-1  tracking-tight">
                  {item.name}
                </p>
                <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-neutral-800 capitalize tracking-wider">
                  {item.count}
                </p>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default GymAdminOverviewCard;
