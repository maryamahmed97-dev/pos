import { Outlet, useNavigate } from "react-router-dom";
import SideMenu from "../components/SideMenu";
import { useEffect } from "react";
import axios from "axios";
export default function AdminLayout() {
  const navigate = useNavigate();
  useEffect(() => {
    let token = localStorage.getItem("token");
    if ("token") {
      let domain = "https://pos.skyready.online/api";
      let endpoint = "/user/me";
      let url = domain + endpoint;
      axios
        .get(url, {
          headers: { Authorization: "Beare: ${token}" },
        })
        .then((res) => {
          if (res.data.user.system_role != "Admin") {
            alert("not found");
          }
        })
        .catch((err) => {
          alert("not Fount");
          localStorage.clear();
          navigate("login");
        });
    } else {
      navigate("/login");
    }
  });
  return (
    <div className="w-full h-dvh overflow-hidden flex">
      <SideMenu />
      <div className="w-100 grow h-dvh bg-green-500">
        <Outlet />
      </div>
    </div>
  );
}
