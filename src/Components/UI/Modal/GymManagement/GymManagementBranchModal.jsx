/* eslint-disable react/prop-types */
import { Button, Modal } from "antd";
import { useState } from "react";
import GymManagementBranchesTable from "../../Tables/GymManagement/GymManagementBranchesTable";
import { useGetAllBranchByGymIDQuery } from "../../../../redux/features/branch/branchApi";
import { FaPlus } from "react-icons/fa6";
import AddBranchModal from "./AddBranchesModal";
import EditBranchModal from "./EditBranchModal";

const GymManagementBranchModal = ({
  isViewListModalVisible,
  handleViewListCancel,
  currentRecord,
}) => {
  const { data: branch, isFetching: branchFetching } =
    useGetAllBranchByGymIDQuery(
      {
        page: 1,
        limit: 999999,
        id: currentRecord?._id,
      },
      {
        skip: !isViewListModalVisible,
      }
    );

  const branchAllData = branch?.data?.attributes?.branch;
  const totalBrancAllData = branch?.data?.attributes?.pagination?.totalResults;

  const [isAddModalVisible, setIsAddModalVisible] = useState(false);

  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [currentBranch, setCurrentBranch] = useState(null);

  const showAddModal = () => {
    setIsAddModalVisible(true);
  };

  const showEditModal = (branch) => {
    setCurrentBranch(branch);
    setIsEditModalVisible(true);
  };

  const handleCancel = () => {
    setIsAddModalVisible(false);
    setIsEditModalVisible(false);
    setCurrentBranch(null);
  };

  const [page, setPage] = useState(1);
  const limit = 12;
  return (
    <Modal
      open={isViewListModalVisible}
      onCancel={handleViewListCancel}
      footer={null}
      centered
      className="lg:!w-[90%]"
    >
      <div className=" flex items-center justify-between my-5">
        <p className="text-4xl mb-2 font-semibold text-base-color">
          {currentRecord?.gym_name} Branches
        </p>
        <Button
          className="!bg-secondary-color !border-secondary-color !text-primary-color !text-lg !font-semibold !rounded-md !px-6 !py-5"
          type="primary"
          onClick={showAddModal}
        >
          <FaPlus className="mr-1" /> Add Branch
        </Button>
      </div>

      <GymManagementBranchesTable
        showEditModal={showEditModal}
        loading={branchFetching}
        branches={branchAllData}
        setPage={setPage}
        total={totalBrancAllData}
        limit={limit}
        page={page}
      />
      <AddBranchModal
        isAddModalVisible={isAddModalVisible}
        handleCancle={handleCancel}
        currentRecord={currentRecord}
      />
      <EditBranchModal
        isEditModalVisible={isEditModalVisible}
        handleCancle={handleCancel}
        currentBranch={currentBranch}
      />
    </Modal>
  );
};

export default GymManagementBranchModal;
