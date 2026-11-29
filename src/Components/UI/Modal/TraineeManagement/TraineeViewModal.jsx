/* eslint-disable react/prop-types */
import { Button, Modal } from "antd";
import { getImageUrl } from "../../../../helpers/config/envConfig";
import { formatDate } from "../../../../utils/dateFormet";

const TraineeViewModal = ({
  isViewModalVisible,
  handleViewCancel,
  currentRecord,
  showDeleteModal,
  showUnblockModal,
}) => {
  const imageApiUrl = getImageUrl();
  return (
    <Modal
      open={isViewModalVisible}
      onCancel={handleViewCancel}
      footer={null}
      centered
      className="lg:!w-[500px]"
    >
      <div className="p-5">
        <div className="">
          <div className="text-center">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold mb-3 text-secondary-color">
              Trainee Details
            </h3>
            <p className="text-[#022940CC] sm:text-lg lg:text-xl ">
              See all details about {currentRecord?.fullName}
            </p>
          </div>
          <div className="flex flex-col justify-center items-center p-4 gap-3">
            {/* Avatar */}
            <img
              src={imageApiUrl + currentRecord?.image}
              alt={currentRecord?.fullName}
              className="w-40 h-auto sm:w-40 rounded-lg"
            />
            <h1 className="text-lg sm:text-xl lg:text-2xl text-secondary-color font-bold">
              {currentRecord?.fullName}
            </h1>
          </div>

          <div className="mt-2 w-[90%] sm:w-[80%] lg:w-[70%] mx-auto">
            <div className="text-lg start">
              <div className="flex   items-center gap-2 mb-2">
                <div className="font-semibold">Join Date: </div>
                <div className="">{formatDate(currentRecord?.JoinDate)}</div>
              </div>
            </div>

            <div className="text-lg start">
              <div className="flex   items-center gap-2 mb-2">
                <div className="font-semibold">Email: </div>
                <div className="">{currentRecord?.email}</div>
              </div>
            </div>

            <div className="text-lg start">
              <div className="flex   items-center gap-2 mb-2">
                <div className="font-semibold">Assigned Gym: </div>
                <div className="">{currentRecord?.branch?.branch_name}</div>
              </div>
            </div>
            <div className="text-lg start">
              <div className="flex   items-center gap-2 mb-2">
                <div className="font-semibold">Assigned Trainer: </div>
                <div className="">{currentRecord?.trainerName}</div>
              </div>
            </div>

            <div className="text-lg start">
              <div className="flex   items-center gap-2 mb-2">
                <div className="font-semibold">Workout Complete: </div>
                <div className="">{currentRecord?.workoutCompleted}</div>
              </div>
            </div>
          </div>
          <div className="w-[90%] sm:w-[80%] lg:w-[70%] mt-5 mx-auto text-center">
            {currentRecord?.isBanned ? (
              <Button
                onClick={() => showUnblockModal(currentRecord)}
                className="w-full !bg-green-500 !border-none !text-primary-color text-lg font-semibold py-5"
              >
                Unblock
              </Button>
            ) : (
              <Button
                onClick={() => showDeleteModal(currentRecord)}
                className="w-full !bg-red-500 !border-none !text-primary-color text-lg font-semibold py-5"
              >
                Block
              </Button>
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default TraineeViewModal;
