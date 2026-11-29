import { useState } from "react";
import GymAdminTraineeTable from "../../../UI/Tables/GymAdminTraineeManagement/GymAdminTraineeManagement";
import GymAdminTraineeBlock from "../../../UI/Modal/GymAdminTraineeManagement/GymAdminTraineeBlock";
import GymAdminTraineeViewModal from "../../../UI/Modal/GymAdminTraineeManagement/GymAdminTraineeView";
import { useGetAllTraineeQuery } from "../../../../redux/features/trainee/traineeApi";
import GymAdminTraineeUnBlockModal from "../../../UI/Modal/GymAdminTraineeManagement/GymAdminUnblockTraineeModal";

const GymAdminRecentTrainee = () => {
  const { data, isFetching } = useGetAllTraineeQuery({
    page: 1,
    limit: 6,
    search: "",
  });

  const traineeData = data?.data;
  const totalTrainee = data?.totalResults;

  const [isViewModalVisible, setIsViewModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState(null);
  const [isBlockModalVisible, setIsBlockModalVisible] = useState(false);
  const [isUnBlockModalVisible, setIsUnBlockModalVisible] = useState(false);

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

  return (
    <div className="mt-10 bg-white rounded-xl py-4">
      <div className="flex justify-between items-center mx-3 py-2">
        <p className="text-xl sm:text-2xl lg:text-3xl mb-2 font-bold text-base-color">
          Recent Trainee&apos;s
        </p>
      </div>

      <GymAdminTraineeTable
        loading={isFetching}
        data={traineeData?.data}
        showViewModal={showViewModal}
        showBlockModal={showBlockModal}
        showUnBlockModal={showUnBlockModal}
        total={totalTrainee}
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
  );
};

export default GymAdminRecentTrainee;
