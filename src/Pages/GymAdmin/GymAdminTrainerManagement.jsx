import { useState } from "react";
import SearchInput from "../../utils/SearchInput";
import GymAdminTrainerViewModal from "../../Components/UI/Modal/GymAdminTrainerManagement/GymAdminTrainerView";
import GymAdminTraineeBlock from "../../Components/UI/Modal/GymAdminTrainerManagement/GymAdminTrainerBlock";
import GymAdminTrainerViewTrainee from "../../Components/UI/Modal/GymAdminTrainerManagement/GymAdminTrainerViewTrainee";
import GymAdminTrainerTable from "../../Components/UI/Tables/GymAdminTrainerManagement/GymAdminTrainerTable";
import GymAdminAddTrainer from "../../Components/UI/Modal/GymAdminTrainerManagement/GymAdminTrainerAdd";
import { Button } from "antd";
import { FaPlus } from "react-icons/fa6";
import { useGetAllTrainerQuery } from "../../redux/features/trainer/tarinerApi";
import GymAdminTrainerUnBlockModal from "../../Components/UI/Modal/GymAdminTrainerManagement/GymAdminTrainerUnBlockModal";
import GymAdminEditTrainer from "../../Components/UI/Modal/GymAdminTrainerManagement/GymAdminTrainerEdit";

const GymAdminTrainerManagement = () => {
  const [page, setPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  const limit = 12;

  const { data, isFetching } = useGetAllTrainerQuery({
    page,
    limit,
    search: searchText,
  });

  const trainerData = data?.data;
  const totalTrainer = data?.meta?.totalResults;

  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [isViewListModalVisible, setIsViewListModalVisible] = useState(false);
  const [isViewModalVisible, setIsViewModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState(null);
  const [isBlockModalVisible, setIsBlockModalVisible] = useState(false);
  const [isUnBlockModalVisible, setIsUnBlockModalVisible] = useState(false);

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

  const showViewModal = (record) => {
    setCurrentRecord(record);
    setIsViewModalVisible(true);
  };

  const handleViewCancel = () => {
    setIsViewModalVisible(false);
    setCurrentRecord(null);
  };

  const showBlockModal = (record) => {
    setCurrentRecord(record);
    setIsBlockModalVisible(true);
  };

  const showUnBlockModal = (record) => {
    setCurrentRecord(record);
    setIsUnBlockModalVisible(true);
  };

  const handleBlockCancel = () => {
    setIsBlockModalVisible(false);
    setCurrentRecord(null);
  };

  const handleUnBlockCancel = () => {
    setIsUnBlockModalVisible(false);
    setCurrentRecord(null);
  };

  const showViewListModal = (record) => {
    setIsViewListModalVisible(true);
    setCurrentRecord(record);
  };

  const handleViewListCancel = () => {
    setIsViewListModalVisible(false);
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
          <span>Add Trainer</span>
        </Button>
      </div>
      <div className="mt-5 bg-white rounded-xl p-4 min-h-[87vh]">
        <div className=" flex items-center justify-between my-5">
          <p className="text-4xl mb-2 font-semibold text-base-color">
            Trainer Management
          </p>

          <SearchInput
            placeholder="Search ..."
            search={searchText}
            setSearch={setSearchText}
            setPage={setPage}
          />
        </div>
        <GymAdminAddTrainer
          isAddModalVisible={isAddModalVisible}
          handleAddModalCancel={handleAddModalCancel}
        />

        <GymAdminEditTrainer
          currentRecord={currentRecord}
          isEditModalVisible={isEditModalVisible}
          handleEditModalCancel={handleEditModalCancel}
        />
        <GymAdminTrainerTable
          loading={isFetching}
          trainerData={trainerData}
          showViewListModal={showViewListModal}
          showViewModal={showViewModal}
          showEditModal={showEditModal}
          showBlockModal={showBlockModal}
          showUnBlockModal={showUnBlockModal}
          setPage={setPage}
          total={totalTrainer}
          limit={limit}
          page={page}
        />
        <GymAdminTrainerViewModal
          isViewModalVisible={isViewModalVisible}
          handleViewCancel={handleViewCancel}
          currentRecord={currentRecord}
        />
        <GymAdminTraineeBlock
          isBlockModalVisible={isBlockModalVisible}
          handleBlockCancel={handleBlockCancel}
          currentRecord={currentRecord}
        />
        <GymAdminTrainerUnBlockModal
          isUnBlockModalVisible={isUnBlockModalVisible}
          handleUnBlockCancel={handleUnBlockCancel}
          currentRecord={currentRecord}
        />
        <GymAdminTrainerViewTrainee
          isViewListModalVisible={isViewListModalVisible}
          handleViewListCancel={handleViewListCancel}
          currentRecord={currentRecord}
        />
      </div>
    </div>
  );
};

export default GymAdminTrainerManagement;
