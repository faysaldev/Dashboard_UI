import { useGetDashboardStatusQuery } from "../../../redux/features/dashboard/dashboardApi";

import Line from "../../../assets/auth/Line.png";
import { CircleDollarSign, ShoppingCart, UserPlus } from "lucide-react";

const Status = () => {
  const { data } = useGetDashboardStatusQuery();
  // console.log(data);

  const Alldata = [
    {
      title: "Total Buyer",
      value: data?.totalUser || 700,
      icon: <UserPlus className="size-6" />,
    },
    {
      title: "Total Seller",
      value: data?.totalSeller || 400,
      icon: <ShoppingCart className="size-6" />,
    },
    {
      title: "Total Earnings",
      value: data?.totalProduct || 200,
      icon: <CircleDollarSign className="size-6" />,
    },
  ];
  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-7">
      {Alldata.map((item, idx) => (
        <div
          key={idx}
          className="w-full p-1 md:p-5 rounded-lg border border-b-4 border-[#FE0000] bg-[#FEFEFE]"
        >
          <div className=" flex items-center justify-between">
            <div>
              <h1 className="text-xl md:text-xl font-semibold text-[#222222]">
                {item.title}
              </h1>
              <h1 className="text-xl pt-1 font-semibold text-[#222222] ">
                {item.value}
              </h1>
            </div>

            {/* icons */}
            <div className="px-2 py-2 bg-[#AC221226] text-red-500 rounded-md font-bold">
              {item.icon}
            </div>
          </div>

          <h1 className="text-xl  py-1 text-[#222222] flex items-center space-x-1">
            <img src={Line} alt="line" />{" "}
            <span className="px-2 text-[#83D913]">5%</span>{" "}
            <h1>increase from last month</h1>
          </h1>
        </div>
      ))}
    </div>
  );
};

export default Status;
