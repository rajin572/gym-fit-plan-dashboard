import { useState } from "react";
import SearchInput from "../../utils/SearchInput";
import TrainerManagementTable from "../../Components/UI/Tables/TrainerManagement/TrainerManagementTable";
import TrainerManagementViewModal from "../../Components/UI/Modal/TrainerManagement/TrainerManagementViewModal";
import TrainerManagementBlockModal from "../../Components/UI/Modal/TrainerManagement/TrainerManagementBlockModal";
import TrainerManagementTraineeModal from "../../Components/UI/Modal/TrainerManagement/TrainerManagementTraineeModal";
import {
  useGetAllUsersQuery,
  useUnBlockUserMutation,
} from "../../redux/features/user/userApi";
import UnblockModal from "../../Components/UI/Modal/UnblockModal";
import tryCatchWrapper from "../../utils/tryCatchWraper";
import ResetPasswordModal from "../../Components/UI/Modal/ResetPasswordModal";

const TrainerManagement = () => {
  const [page, setPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  const limit = 12;

  const { data, isFetching } = useGetAllUsersQuery({
    page,
    limit,
    search: searchText,
    role: "trainer",
  });

  const trainer = data?.data?.attributes?.userList;
  const totalTrainer = data?.data?.attributes?.pagination?.totalResults;

  const [isViewListModalVisible, setIsViewListModalVisible] = useState(false);
  const [isViewModalVisible, setIsViewModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState(null);
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);
  const [isUnblockModalVisible, setIsUnblockModalVisible] = useState(false);
  const [isResetModalVisible, setIsResetModalVisible] = useState(false);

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

  const showResetModal = (record) => {
    setCurrentRecord(record);
    setIsResetModalVisible(true);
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

  const showViewListModal = (record) => {
    setIsViewListModalVisible(true);
    setCurrentRecord(record);
  };

  const handleViewListCancel = () => {
    setIsViewListModalVisible(false);
    setCurrentRecord(null);
  };

  const handleResetCancel = () => {
    setIsResetModalVisible(false);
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
    <div className="mt-10 bg-white rounded-xl p-4 min-h-[87vh]">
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

      <TrainerManagementTable
        loading={isFetching}
        trainerData={trainer}
        showViewListModal={showViewListModal}
        showViewModal={showViewModal}
        showResetModal={showResetModal}
        setPage={setPage}
        total={totalTrainer}
        limit={limit}
        page={page}
      />
      <TrainerManagementViewModal
        isViewModalVisible={isViewModalVisible}
        handleViewCancel={handleViewCancel}
        currentRecord={currentRecord}
        showDeleteModal={showDeleteModal}
        showUnblockModal={showUnblockModal}
      />
      <TrainerManagementBlockModal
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
      <TrainerManagementTraineeModal
        isViewListModalVisible={isViewListModalVisible}
        handleViewListCancel={handleViewListCancel}
        currentRecord={currentRecord}
      />
      <ResetPasswordModal
        isResetModalVisible={isResetModalVisible}
        handleCancel={handleResetCancel}
        currentRecord={{
          name: currentRecord?.fullName,
          id: currentRecord?._id,
        }}
      />
    </div>
  );
};

export default TrainerManagement;
