import { Button, Modal } from "antd";
import tryCatchWrapper from "../../../../utils/tryCatchWraper";
import { useDeleteMeasurementMutation } from "../../../../redux/features/measurement/measurementAPi";

const DeleteMeasurement = ({
  isDeleteModalVisible,
  handleCancel,
  currentRecord,
}) => {
  const [block] = useDeleteMeasurementMutation();
  const handleBlock = async (currentRecord) => {
    const res = await tryCatchWrapper(
      block,
      { params: currentRecord?._id },
      "Deleting..."
    );
    if (res.statusCode === 200) {
      handleCancel();
    }
  };
  return (
    <Modal
      // title="Confirm Delete"
      open={isDeleteModalVisible}
      onOk={handleBlock}
      onCancel={handleCancel}
      okText="Block"
      cancelText="Cancel"
      centered
      style={{ textAlign: "center" }}
      // styles.body={{ textAlign: "center" }}
      footer={
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            paddingBottom: "40px",
            marginTop: "30px",
          }}
        >
          <Button
            className="text-xl py-5 px-8 !text-base-color"
            type="primary"
            onClick={handleCancel}
            style={{
              marginRight: 12,
              background: "rgba(221, 221, 221, 1)",
            }}
          >
            Cancel
          </Button>
          <Button
            className="text-xl py-5 px-8"
            type="primary"
            style={{ background: "#F5382C" }}
            onClick={() => handleBlock(currentRecord)}
          >
            Delete
          </Button>
        </div>
      }
    >
      <p className="text-3xl font-semibold pt-10 pb-0">
        Do you want to Delete This Measurement?
      </p>
    </Modal>
  );
};

export default DeleteMeasurement;
