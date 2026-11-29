/* eslint-disable react/prop-types */
import { Modal } from "antd";
import { getImageUrl } from "../../../../helpers/config/envConfig";

const ExercisesViewModal = ({
  isViewModalVisible,
  handleViewCancel,
  currentRecord,
}) => {
  const videoApiUrl = getImageUrl();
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
            src={videoApiUrl + currentRecord?.exerciseVideo}
            autoPlay
            controls
            controlsList="nodownload "
            className="w-full rounded"
          ></video>
          <p className="text-lg sm:text-xl lg:text-2xl font-semibold mb-3 text-secondary-color mt-5">
            {currentRecord?.name}
          </p>
        </div>
        <div className="mt-5">
          <p className="text-base sm:text-lg lg:text-xl font-semibold mb-1 text-secondary-color">
            Description:
          </p>
          <p className="text-base sm:text-lg lg:text-xl ">
            {currentRecord?.description}
          </p>
        </div>
        <div className="mt-5">
          <p className="text-base sm:text-lg lg:text-xl font-semibold mb-1 text-secondary-color">
            Instructions:
          </p>
          <p className="text-base sm:text-lg lg:text-xl ">
            {currentRecord?.instructions}
          </p>
        </div>
        <div className="mt-5">
          <p className="text-lg sm:text-xl lg:text-2xl font-semibold mb-3 text-secondary-color">
            Equipment:
          </p>

          <div
            key={currentRecord?.equipment?._id}
            className="flex flex-col border border-secondary-color rounded p-3 items-center gap-2 w-fit"
          >
            <img
              src={videoApiUrl + currentRecord?.equipment?.image}
              alt="targetMuscle"
              className="w-14 h-full rounded"
            />
            <p className="text-base sm:text-lg lg:text-xl ">
              {currentRecord?.equipment?.equipmentName}
            </p>
          </div>
        </div>
        <div className="mt-5">
          <p className="text-lg sm:text-xl lg:text-2xl font-semibold mb-3 text-secondary-color">
            Muscle Group:
          </p>

          {currentRecord?.muscleGroup?.map((muscle) => (
            <div
              key={muscle?._id}
              className="flex flex-col border border-secondary-color rounded p-3 items-center gap-2 w-fit"
            >
              <img
                src={videoApiUrl + muscle?.mgImage}
                alt="targetMuscle"
                className="w-14 h-full rounded"
              />
              <p className="text-base sm:text-lg lg:text-xl ">
                {muscle?.mgName}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-5">
          <p className="text-lg sm:text-xl lg:text-2xl font-semibold mb-3 text-secondary-color">
            Wrokout Type:
          </p>

          <div className="flex flex-wrap gap-3">
            {currentRecord?.workoutType?.map((wrokout) => (
              <div
                key={wrokout?._id}
                className="flex flex-col border border-secondary-color rounded p-3 items-center gap-2 w-fit"
              >
                <img
                  src={videoApiUrl + wrokout?.image}
                  alt="targetMuscle"
                  className="w-14 h-full rounded"
                />
                <p className="text-base sm:text-lg lg:text-xl ">
                  {wrokout?.name}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-5">
          <p className="text-lg sm:text-xl lg:text-2xl font-semibold mb-3 text-secondary-color">
            Measurement:
          </p>

          <div className="flex flex-col gap-3">
            {currentRecord?.measurement?.map((measure, index) => (
              <p key={index} className="text-base sm:text-lg lg:text-xl ">
                {measure?.name}: {measure?.value}
              </p>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default ExercisesViewModal;
