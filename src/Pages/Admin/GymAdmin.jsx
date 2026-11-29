import { useState } from "react";
import { FaPlus } from "react-icons/fa6";
import SearchInput from "../../utils/SearchInput";
import GymAdminTable from "../../Components/UI/Tables/GymAdmin/GymAdminTable";
import GymAdminViewModal from "../../Components/UI/Modal/GymAdmin/GymAdminViewModal";
import GymAdminBlockModal from "../../Components/UI/Modal/GymAdmin/GymAdminBlockModal";
import { Button } from "antd";
import GymAdminRemoveModal from "../../Components/UI/Modal/GymAdmin/GymAdminRemoveModal";
import GymAdminAddModal from "../../Components/UI/Modal/GymAdmin/GymAdminAddModal";
import {
  useGetAllUsersQuery,
  useUnBlockUserMutation,
} from "../../redux/features/user/userApi";
import tryCatchWrapper from "../../utils/tryCatchWraper";
import UnblockModal from "../../Components/UI/Modal/UnblockModal";
import GymAdminEditModal from "../../Components/UI/Modal/GymAdmin/GymAdminEditModal";
import ResetPasswordModal from "../../Components/UI/Modal/ResetPasswordModal";

const GymAdmin = () => {
  const [page, setPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  const limit = 12;

  const { data, isFetching } = useGetAllUsersQuery({
    page,
    limit,
    search: searchText,
    role: "admin",
  });

  const gymAdmin = data?.data?.attributes?.userList;
  const totalGymAdmin = data?.data?.attributes?.pagination?.totalResults;

  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [isViewModalVisible, setIsViewModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState(null);
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);
  const [isRemoveModalVisible, setIsRemoveModalVisible] = useState(false);
  const [isUnblockModalVisible, setIsUnblockModalVisible] = useState(false);
  const [isResetModalVisible, setIsResetModalVisible] = useState(false);

  const showAddModal = () => {
    setIsAddModalVisible(true);
  };

  const showEditModal = (record) => {
    setIsEditModalVisible(true);
    setCurrentRecord(record);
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

  const showResetModal = (record) => {
    setCurrentRecord(record);
    setIsResetModalVisible(true);
    setIsViewModalVisible(false);
  };

  const handleDeleteCancel = () => {
    setIsDeleteModalVisible(false);
    setIsUnblockModalVisible(false);
    setCurrentRecord(null);
  };

  const showRemoveModal = (record) => {
    setCurrentRecord(record);
    setIsRemoveModalVisible(true);
    setIsViewModalVisible(false);
  };

  const handleRemoveCancel = () => {
    setIsRemoveModalVisible(false);
    setCurrentRecord(null);
  };

  const handleEditModalCancel = () => {
    setIsEditModalVisible(false);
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
    <div className="mt-10">
      <div className="flex justify-end">
        <Button
          onClick={showAddModal}
          className="!bg-secondary-color !text-primary-color !border-none flex items-center py-5"
        >
          <FaPlus className="mr-2" />
          <span>Add Gym Admin</span>
        </Button>
      </div>
      <div className="mt-5 bg-white rounded-xl p-4">
        <div className=" flex items-center justify-between my-5">
          <p className="text-4xl mb-2 font-semibold text-base-color">
            Gym Admins
          </p>

          <SearchInput
            placeholder="Search ..."
            search={searchText}
            setSearch={setSearchText}
            setPage={setPage}
          />
        </div>
        {isAddModalVisible && (
          <GymAdminAddModal
            isAddModalVisible={isAddModalVisible}
            handleAddModalCancel={handleAddModalCancel}
          />
        )}
        <GymAdminEditModal
          isEditModalVisible={isEditModalVisible}
          handleEditModalCancel={handleEditModalCancel}
          currentRecord={currentRecord}
        />
        <GymAdminTable
          loading={isFetching}
          traineeData={gymAdmin}
          showViewModal={showViewModal}
          showEditModal={showEditModal}
          showResetModal={showResetModal}
          showFilters={false}
          setPage={setPage}
          total={totalGymAdmin}
          limit={limit}
          page={page}
        />
        <GymAdminViewModal
          isViewModalVisible={isViewModalVisible}
          handleViewCancel={handleViewCancel}
          currentRecord={currentRecord}
          showDeleteModal={showDeleteModal}
          showRemoveModal={showRemoveModal}
          showUnblockModal={showUnblockModal}
        />
        <GymAdminBlockModal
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
        <GymAdminRemoveModal
          isRemoveModalVisible={isRemoveModalVisible}
          handleRemoveCancel={handleRemoveCancel}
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
    </div>
  );
};

export default GymAdmin;
