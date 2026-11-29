/* eslint-disable react/prop-types */
import { Button, Modal } from "antd";
import { getImageUrl } from "../../../../helpers/config/envConfig";

const EquipmentViewModal = ({
  isViewModalVisible,
  handleViewCancel,
  currentRecord,
  showDeleteModal,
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
      <div className="pt-5">
        <div className="">
          <div className="text-center">
            <img
              src={imageApiUrl + currentRecord?.image}
              alt={currentRecord?.equipmentName}
              className="w-auto h-40 mx-auto rounded-lg object-cover"
            />
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold mb-3 text-secondary-color my-5">
              {currentRecord?.equipmentName}
            </h3>
          </div>

          <div className="mt-2 ">
            <div className="text-lg start">
              <div className="flex   items-start gap-2 mb-2">
                <div className="font-semibold">Details: </div>
                <div className="">{currentRecord?.description}</div>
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

export default EquipmentViewModal;
