import { BarsOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import Cookies from "js-cookie";
import { decodedToken } from "../../utils/jwt";
import { useGetProfileQuery } from "../../redux/features/profile/profileApi";
import { getImageUrl } from "../../helpers/config/envConfig";
import { FadeLoader } from "react-spinners";

const Topbar = ({ collapsed, setCollapsed }) => {
  const token = Cookies.get("gym_fit_plan_accessToken");
  const userdata = decodedToken(token);

  const { data, isFetching } = useGetProfileQuery({ id: userdata?._id });
  const imageApiUrl = getImageUrl();

  const profileData = data?.data?.attributes?.userDetails;
  const profileImage = imageApiUrl + profileData?.image;

  return (
    <div className="py-2 mt-2 mx-[-40px] flex justify-between items-center bg-[#022940] rounded-full">
      <div className="flex items-center gap-2 text-primary-color ml-4">
        <BarsOutlined
          onClick={() => setCollapsed(!collapsed)}
          className="text-3xl"
        />
      </div>
      <div className="flex items-center justify-center mr-5 gap-5">
        {isFetching ? (
          <div className="flex items-center justify-center">
            <FadeLoader color="#ffffff" />
          </div>
        ) : (
          <Link to="profile">
            <div className="flex items-center justify-center gap-0 bg-white text-base-color rounded-lg  px-2 py-1  border border-[#8D969B] mr-5">
              <img
                src={profileImage}
                alt="profile_pic"
                style={{ width: "40px", height: "40px", marginRight: "10px" }}
                className="rounded-full"
              />
              <div className="flex flex-col justify-center">
                <p className="text-base-color font-semibold text-sm">
                  {profileData?.userName}
                </p>
                <p className="text-base-color text-xs">{profileData?.role}</p>
              </div>
            </div>
          </Link>
        )}
      </div>
    </div>
  );
};
export default Topbar;
