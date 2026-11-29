import { jwtDecode } from "jwt-decode";
import Cookies from "js-cookie";

export const decodedToken = (token) => {
  try {
    return jwtDecode(token);
  } catch (error) {
    Cookies.remove("gym_fit_plan_accessToken");
    localStorage.removeItem("persist:gym_fit_plan");
    return null; // Return null instead of crashing the app
  }
};
