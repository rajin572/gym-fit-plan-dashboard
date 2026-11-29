import { useState } from "react";
import { Button } from "antd";
import SearchInput from "../../utils/SearchInput";
import { FaPlus } from "react-icons/fa6";
import GymManagementTable from "../../Components/UI/Tables/GymManagement/GymManagementTable";
import GymManagementEditModal from "../../Components/UI/Modal/GymManagement/GymManagementEditModal";
import GymManagementBlockModal from "../../Components/UI/Modal/GymManagement/GymManagementBlockModal";
import GymManagementBranchModal from "../../Components/UI/Modal/GymManagement/GymManagementBranchModal";
import GymManagementAddModal from "../../Components/UI/Modal/GymManagement/GymManagementAddModal";
import {
  useGetAllGymQuery,
  useUnblockGymMutation,
} from "../../redux/features/gymManagement/gymManagementApi";
import tryCatchWrapper from "../../utils/tryCatchWraper";
import UnblockModal from "../../Components/UI/Modal/UnblockModal";

const GymManagement = () => {
  const [page, setPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  const limit = 12;

  const { data, isFetching } = useGetAllGymQuery({
    page,
    limit,
    search: searchText,
  });

  const gymAllData = data?.data?.attributes?.gyms;
  const totalGymAllData = data?.data?.attributes?.pagination?.totalResults;

  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [isViewListModalVisible, setIsViewListModalVisible] = useState(false);
  const [isViewModalVisible, setIsViewModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState(null);
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);
  const [isUnblockModalVisible, setIsUnblockModalVisible] = useState(false);

  const showAddModal = () => {
    setIsAddModalVisible(true);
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

  const handleDeleteCancel = () => {
    setIsDeleteModalVisible(false);
    setCurrentRecord(null);
    setIsUnblockModalVisible(false);
  };

  const showViewListModal = (record) => {
    setIsViewListModalVisible(true);
    setCurrentRecord(record);
  };

  const handleViewListCancel = () => {
    setIsViewListModalVisible(false);
    setCurrentRecord(null);
  };

  const [unblock] = useUnblockGymMutation();
  const handleUnBlock = async (currentRecord) => {
    const res = await tryCatchWrapper(
      unblock,
      { params: currentRecord?._id },
      "Blocking..."
    );
    if (res.statusCode === 201) {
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
          <span>Add New Gym</span>
        </Button>
      </div>
      <div className="mt-5 bg-white rounded-xl p-4 min-h-[87vh]">
        <div className=" flex items-center justify-between my-5">
          <p className="text-4xl mb-2 font-semibold text-base-color">
            Gym Management
          </p>

          <SearchInput
            placeholder="Search ..."
            search={searchText}
            setSearch={setSearchText}
            setPage={setPage}
          />
        </div>
        {isAddModalVisible && (
          <GymManagementAddModal
            isAddModalVisible={isAddModalVisible}
            handleAddModalCancel={handleAddModalCancel}
          />
        )}
        <GymManagementTable
          loading={isFetching}
          gymAllData={gymAllData}
          showViewListModal={showViewListModal}
          showViewModal={showViewModal}
          showDeleteModal={showDeleteModal}
          showUnblockModal={showUnblockModal}
          setPage={setPage}
          total={totalGymAllData}
          limit={limit}
          page={page}
        />
        <GymManagementEditModal
          isViewModalVisible={isViewModalVisible}
          handleViewCancel={handleViewCancel}
          currentRecord={currentRecord}
        />
        <GymManagementBlockModal
          isDeleteModalVisible={isDeleteModalVisible}
          handleDeleteCancel={handleDeleteCancel}
          currentRecord={currentRecord}
        />
        <GymManagementBranchModal
          isViewListModalVisible={isViewListModalVisible}
          handleViewListCancel={handleViewListCancel}
          currentRecord={currentRecord}
        />
        <UnblockModal
          isUnblockModalVisible={isUnblockModalVisible}
          handleCancel={handleDeleteCancel}
          currentRecord={currentRecord}
          handleUnblock={handleUnBlock}
        />
      </div>
    </div>
  );
};

export default GymManagement;
