import { useState } from "react";
import { Button } from "antd";
import { FaPlus } from "react-icons/fa6";
import SearchInput from "../../utils/SearchInput";
import GymStationTable from "../../Components/UI/Tables/GymStation/GymStationTable";
import AddGymStation from "../../Components/UI/Modal/GymStation/AddGymStation";
import GymStationDeleteModal from "../../Components/UI/Modal/GymStation/GymStationDeleteModal";
import { useGetAllStationQuery } from "../../redux/features/station/StationApi";
import EditGymStation from "../../Components/UI/Modal/GymStation/StationEditModal";

const GymStation = () => {
  const [page, setPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  const limit = 12;

  const { data, isFetching } = useGetAllStationQuery({
    page,
    limit,
    search: searchText,
  });

  const stationData = data?.data?.attributes?.stations;
  const totalStationData = data?.data?.attributes?.pagination?.totalResults;

  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState(null);
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);

  const showAddModal = () => {
    setIsAddModalVisible(true);
  };

  const showEditModal = (record) => {
    setCurrentRecord(record);
    setIsEditModalVisible(true);
  };

  const handleAddModalCancel = () => {
    setIsAddModalVisible(false);
  };

  const showDeleteModal = (record) => {
    setCurrentRecord(record);
    setIsDeleteModalVisible(true);
  };

  const handleDeleteCancel = () => {
    setIsDeleteModalVisible(false);
    setCurrentRecord(null);
  };
  const handleEditModalCancel = () => {
    setIsEditModalVisible(false);
    setCurrentRecord(null);
  };

  return (
    <div className="mt-10">
      <div className="flex justify-end">
        <Button
          onClick={showAddModal}
          className="!bg-secondary-color !text-primary-color !border-none flex items-center py-5"
        >
          <FaPlus className="mr-2" />
          <span>Add Station</span>
        </Button>
      </div>
      <div className="mt-5 bg-white rounded-xl p-4 min-h-[87vh]">
        <div className=" flex items-center justify-between my-5">
          <p className="text-4xl mb-2 font-semibold text-base-color">
            Gym Station
          </p>

          <SearchInput
            placeholder="Search ..."
            search={searchText}
            setSearch={setSearchText}
            setPage={setPage}
          />
        </div>
        {isAddModalVisible && (
          <AddGymStation
            isAddModalVisible={isAddModalVisible}
            handleAddModalCancel={handleAddModalCancel}
          />
        )}
        <GymStationTable
          loading={isFetching}
          data={stationData}
          showDeleteModal={showDeleteModal}
          showEditModal={showEditModal}
          setPage={setPage}
          total={totalStationData}
          limit={limit}
          page={page}
        />

        <GymStationDeleteModal
          isDeleteModalVisible={isDeleteModalVisible}
          handleDeleteCancel={handleDeleteCancel}
          currentRecord={currentRecord}
        />
        <EditGymStation
          isAddModalVisible={isEditModalVisible}
          handleEditModalCancel={handleEditModalCancel}
          currentRecord={currentRecord}
        />
      </div>
    </div>
  );
};

export default GymStation;
