import { useState } from "react";
import { useGetAllMyStationQuery } from "../../redux/features/gymEquipment/gymEquipmentApi";
import GymEquipmentTable from "../../Components/UI/Tables/GymAdminEquipment/GymEquipmentTable";

const GymAdminEquipment = () => {
  const [page, setPage] = useState(1);
  // const [searchText, setSearchText] = useState("");
  const limit = 12;

  const { data, isFetching } = useGetAllMyStationQuery({
    page,
    limit,
    // search: searchText,
  });

  const equipmentData = data?.data?.attributes?.stations;
  const totalEquipments = data?.data?.attributes?.pagination?.totalResults;

  return (
    <div className="mt-10">
      <div className="mt-5 bg-white rounded-xl p-4 min-h-[87vh]">
        <div className=" flex items-center justify-between my-5">
          <p className="text-4xl mb-2 font-semibold text-base-color">Station</p>

          {/* <SearchInput
            placeholder="Search ..."
            search={searchText}
            setSearch={setSearchText}
            setPage={setPage}
          /> */}
        </div>

        <GymEquipmentTable
          loading={isFetching}
          data={equipmentData}
          setPage={setPage}
          total={totalEquipments}
          limit={limit}
          page={page}
        />
      </div>
    </div>
  );
};

export default GymAdminEquipment;
