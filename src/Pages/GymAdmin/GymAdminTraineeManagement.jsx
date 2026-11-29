import { useState } from "react";
import SearchInput from "../../utils/SearchInput";
import GymAdminTraineeTable from "../../Components/UI/Tables/GymAdminTraineeManagement/GymAdminTraineeManagement";
import GymAdminTraineeViewModal from "../../Components/UI/Modal/GymAdminTraineeManagement/GymAdminTraineeView";
import GymAdminTraineeBlock from "../../Components/UI/Modal/GymAdminTraineeManagement/GymAdminTraineeBlock";
import { Button } from "antd";
import { FaPlus } from "react-icons/fa6";
import GymAdminAddTrainee from "../../Components/UI/Modal/GymAdminTraineeManagement/GymAdminAddTrainee";
import { useGetAllTraineeQuery } from "../../redux/features/trainee/traineeApi";
import GymAdminTraineeUnBlockModal from "../../Components/UI/Modal/GymAdminTraineeManagement/GymAdminUnblockTraineeModal";
import GymAdminEditTrainee from "../../Components/UI/Modal/GymAdminTraineeManagement/GymAdminEditTrainee";

const GymAdminTraineeManagement = () => {
  const [page, setPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  const limit = 12;

  const { data, isFetching } = useGetAllTraineeQuery({
    page,
    limit,
    search: searchText,
  });

  const traineeData = data?.data;
  const totalTrainee = data?.totalResults;

  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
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

  const handleEditModalCancel = () => {
    setIsEditModalVisible(false);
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

  return (
    <div className="mt-10">
      {" "}
      <div className="flex justify-end">
        <Button
          onClick={showAddModal}
          className="!bg-secondary-color !text-primary-color !border-none flex items-center py-5"
        >
          <FaPlus className="mr-2" />
          <span>Add Trainee</span>
        </Button>
      </div>
      <div className="mt-5 bg-white rounded-xl p-4 min-h-[87vh]">
        <div className=" flex items-center justify-between my-5">
          <p className="text-4xl mb-2 font-semibold text-base-color">
            Trainee Management
          </p>

          <SearchInput
            placeholder="Search ..."
            search={searchText}
            setSearch={setSearchText}
            setPage={setPage}
          />
        </div>

        <GymAdminAddTrainee
          isAddModalVisible={isAddModalVisible}
          handleAddModalCancel={handleAddModalCancel}
        />
        <GymAdminEditTrainee
          isEditModalVisible={isEditModalVisible}
          handleEditModalCancel={handleEditModalCancel}
          currentRecord={currentRecord}
        />

        <GymAdminTraineeTable
          loading={isFetching}
          data={traineeData?.data}
          showViewModal={showViewModal}
          showEditModal={showEditModal}
          showBlockModal={showBlockModal}
          showUnBlockModal={showUnBlockModal}
          setPage={setPage}
          total={totalTrainee}
          limit={limit}
          page={page}
        />
        <GymAdminTraineeViewModal
          isViewModalVisible={isViewModalVisible}
          handleViewCancel={handleViewCancel}
          currentRecord={currentRecord}
        />
        <GymAdminTraineeBlock
          isBlockModalVisible={isBlockModalVisible}
          handleBlockCancel={handleBlockCancel}
          currentRecord={currentRecord}
        />
        <GymAdminTraineeUnBlockModal
          isUnBlockModalVisible={isUnBlockModalVisible}
          handleUnBlockCancel={handleUnBlockCancel}
          currentRecord={currentRecord}
        />
      </div>
    </div>
  );
};

export default GymAdminTraineeManagement;
