/* eslint-disable react/prop-types */
import { Button, Modal } from "antd";
import { AllImages } from "../../../../../public/images/AllImages";

const GymAdminEquipmentViewModal = ({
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
      className="lg:!w-[500px]"
    >
      <div className="p-5">
        <div className="">
          <div className="text-center">
            <img
              src={AllImages.equipment}
              alt={currentRecord?.EquipmentName}
              className="w-auto h-40 mx-auto rounded-lg object-cover"
            />
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold mb-3 text-secondary-color my-5">
              {currentRecord?.EquipmentName}
            </h3>
          </div>

          <div className="mt-2 w-[90%] sm:w-[80%] lg:w-[70%] mx-auto">
            <div className="text-lg start">
              <div className="flex   items-center gap-2 mb-2">
                <div className="font-semibold">Equipment Type: </div>
                <div className="">{currentRecord?.EquipmentType}</div>
              </div>
            </div>

            <div className="text-lg start">
              <div className="flex   items-center gap-2 mb-2">
                <div className="font-semibold">Muscle Group: </div>
                <div className="">{currentRecord?.MuscleGroup}</div>
              </div>
            </div>
          </div>
          <div className="w-[90%] sm:w-[80%] lg:w-[70%] mt-5 mx-auto text-center flex flex-col gap-3">
            <Button
              onClick={() => showDeleteModal(currentRecord)}
              className="w-full !bg-secondary-color !border-none !text-primary-color text-lg font-semibold py-5"
            >
              Remove
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default GymAdminEquipmentViewModal;
