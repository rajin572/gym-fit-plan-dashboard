import { useState } from "react";
import TraineeTable from "../../UI/Tables/TraineeManagement/TraineeTable";
import TraineeViewModal from "../../UI/Modal/TraineeManagement/TraineeViewModal";
import TraineeBlockModal from "../../UI/Modal/TraineeManagement/TraineeBlockModal";
import {
  useGetAllUsersQuery,
  useUnBlockUserMutation,
} from "../../../redux/features/user/userApi";
import UnblockModal from "../../UI/Modal/UnblockModal";
import tryCatchWrapper from "../../../utils/tryCatchWraper";

const RecentTrainee = () => {
  const { data, isFetching } = useGetAllUsersQuery({
    page: 1,
    limit: 6,
    role: "trainee",
  });

  const recentTrainee = data?.data?.attributes?.userList;

  const [isViewModalVisible, setIsViewModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState(null);
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);
  const [isUnblockModalVisible, setIsUnblockModalVisible] = useState(false);

  const showViewModal = (record) => {
    setCurrentRecord(record);
    setIsViewModalVisible(true);
  };

  const handleViewCancel = () => {
    setIsViewModalVisible(false);
    setCurrentRecord(null);
  };

  const showDeleteModal = (record) => {
    setCurrentRecord(record);
    setIsDeleteModalVisible(true);
    setIsViewModalVisible(false);
  };
  const showUnblockModal = (record) => {
    setCurrentRecord(record);
    setIsUnblockModalVisible(true);
    setIsViewModalVisible(false);
  };

  const handleDeleteCancel = () => {
    setIsDeleteModalVisible(false);
    setIsUnblockModalVisible(false);
    setCurrentRecord(null);
  };
  const [unblock] = useUnBlockUserMutation();
  const handleUnBlock = async (currentRecord) => {
    const res = await tryCatchWrapper(
      unblock,
      { params: currentRecord?._id },
      "Blocking..."
    );
    if (res.statusCode === 200) {
      handleDeleteCancel();
    }
  };
  return (
    <div className="mt-10 bg-white rounded-xl py-4">
      <div className="flex justify-between items-center mx-3 py-2">
        <p className="text-xl sm:text-2xl lg:text-3xl mb-2 font-bold text-base-color">
          Recent Trainee&apos;s
        </p>
      </div>

      <TraineeTable
        loading={isFetching}
        traineeData={recentTrainee}
        showViewModal={showViewModal}
        showFilters={false}
      />
      <TraineeViewModal
        isViewModalVisible={isViewModalVisible}
        handleViewCancel={handleViewCancel}
        currentRecord={currentRecord}
        showDeleteModal={showDeleteModal}
        showUnblockModal={showUnblockModal}
      />
      <TraineeBlockModal
        isDeleteModalVisible={isDeleteModalVisible}
        handleDeleteCancel={handleDeleteCancel}
        currentRecord={currentRecord}
      />
      <UnblockModal
        isUnblockModalVisible={isUnblockModalVisible}
        handleCancel={handleDeleteCancel}
        currentRecord={currentRecord}
        handleUnblock={handleUnBlock}
      />
    </div>
  );
};

export default RecentTrainee;
