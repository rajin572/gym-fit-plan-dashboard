/* eslint-disable react/prop-types */
import { Button, Modal } from "antd";
import TrainerManagementAllTraineeTable from "../../Tables/TrainerManagement/TrainerManagementAllTraineeTable";
import { useState } from "react";
import { useGetTraineeByTrainerIdQuery } from "../../../../redux/features/trainer/tarinerApi";
import ReassignAllTraineeModal from "./ReassignAllTraineeModal";

const GymAdminTrainerViewTrainee = ({
  isViewListModalVisible,
  handleViewListCancel,
  currentRecord,
}) => {
  const [isReassignModalVisible, setIsReassignModalVisible] = useState(false);
  const [currentTrainerRecord, setCurrentTrainerRecord] = useState(null);
  const [page, setPage] = useState(1);
  const limit = 5;

  const { data, isFetching } = useGetTraineeByTrainerIdQuery(
    {
      id: currentRecord?._id,
      page,
      limit,
    },
    {
      skip: !isViewListModalVisible,
    }
  );
  const trainee = data?.data?.attributes?.trainees;
  const totalTrainee = data?.data?.attributes?.paginations?.totalResults;

  const showReassignModal = (record) => {
    setIsReassignModalVisible(true);
    setCurrentTrainerRecord(record);
  };

  const handleReassignModalCancel = () => {
    setIsReassignModalVisible(false);
    setCurrentTrainerRecord(null);
  };

  return (
    <Modal
      open={isViewListModalVisible}
      onCancel={handleViewListCancel}
      footer={null}
      centered
      className="lg:!w-[90%]"
    >
      <div className=" !pt-10">
        <Button
          className="!bg-secondary-color !text-primary-color !border-secondary-color mb-4 !ml-auto !block"
          onClick={() => showReassignModal(currentRecord)}
        >
          Realise and Reasign All Trainees
        </Button>
        <TrainerManagementAllTraineeTable
          loading={isFetching}
          traineeData={trainee}
          setPage={setPage}
          total={totalTrainee}
          limit={limit}
          page={page}
        />
      </div>
      <ReassignAllTraineeModal
        isModalVisible={isReassignModalVisible}
        handleModalCancel={handleReassignModalCancel}
        currentTrainerRecord={currentTrainerRecord}
        handleViewListCancel={handleViewListCancel}
      />
    </Modal>
  );
};

export default GymAdminTrainerViewTrainee;
