/* eslint-disable react/prop-types */
import { Modal } from "antd";
import TrainerManagementAllTraineeTable from "../../Tables/TrainerManagement/TrainerManagementAllTraineeTable";
import { useState } from "react";
import { useGetTraineeByTrainerIdQuery } from "../../../../redux/features/trainer/tarinerApi";

const TrainerManagementTraineeModal = ({
  isViewListModalVisible,
  handleViewListCancel,
  currentRecord,
}) => {
  const [page, setPage] = useState(1);
  const limit = 10;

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

  return (
    <Modal
      open={isViewListModalVisible}
      onCancel={handleViewListCancel}
      footer={null}
      centered
      className="lg:!w-[90%]"
    >
      <TrainerManagementAllTraineeTable
        loading={isFetching}
        traineeData={trainee}
        setPage={setPage}
        total={totalTrainee}
        limit={limit}
        page={page}
      />
    </Modal>
  );
};

export default TrainerManagementTraineeModal;
