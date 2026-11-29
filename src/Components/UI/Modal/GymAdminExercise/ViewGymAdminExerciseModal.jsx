/* eslint-disable react/prop-types */
import { Button, Modal } from "antd";
import { AllImages } from "../../../../../public/images/AllImages";

const GymAdminExerciseViewModal = ({
  isViewModalVisible,
  handleViewCancel,
  currentRecord,
  showDeleteModal,
}) => {
  return (
    <Modal
      open={isViewModalVisible}
      onCancel={handleViewCancel}
      footer={null}
      centered
      className="lg:!w-[700px]"
    >
      <div className="p-5 mt-5">
        <div>
          <video
            src="/public/video/exercise.mp4"
            autoPlay
            controls
            controlsList="nodownload "
            className="w-full rounded"
          ></video>
        </div>
        <div className="mt-5">
          <p className="text-lg sm:text-xl lg:text-2xl font-semibold mb-3 text-secondary-color">
            Target Muscles
          </p>
          <div className="flex items-center gap-2">
            <img
              src={AllImages.muscle}
              alt="targetMuscle"
              className="w-16 h-full rounded"
            />
            <img
              src={AllImages.muscle}
              alt="targetMuscle"
              className="w-16 h-full rounded"
            />
            <img
              src={AllImages.muscle}
              alt="targetMuscle"
              className="w-16 h-full rounded"
            />
            <img
              src={AllImages.muscle}
              alt="targetMuscle"
              className="w-16 h-full rounded"
            />
          </div>
        </div>
        <div className="mt-5">
          <p className="text-lg sm:text-xl lg:text-2xl font-semibold mb-3 text-secondary-color">
            Equipment
          </p>
          <div className="flex items-center gap-2">
            <img
              src={AllImages.equipment}
              alt="targetMuscle"
              className="w-20 h-full rounded"
            />
          </div>
        </div>
        <div className="mt-5">
          <p className="text-lg sm:text-xl lg:text-2xl  mb-3 text-secondary-color">
            <span className="font-semibold"> Station:</span>{" "}
            {currentRecord?.Station}
          </p>
        </div>
        <div className="mt-5 mx-auto text-center flex flex-col gap-3">
          <Button
            onClick={() => showDeleteModal(currentRecord)}
            className="w-full !bg-secondary-color !border-none !text-primary-color text-lg font-semibold py-5"
          >
            Remove
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default GymAdminExerciseViewModal;
