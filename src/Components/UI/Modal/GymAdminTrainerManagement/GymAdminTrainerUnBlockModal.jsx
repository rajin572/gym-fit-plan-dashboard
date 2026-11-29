import { Button, Modal } from "antd";
import { useUnBlockUserMutation } from "../../../../redux/features/user/userApi";
import tryCatchWrapper from "../../../../utils/tryCatchWraper";

const GymAdminTrainerUnBlockModal = ({
  isUnBlockModalVisible,
  handleUnBlockCancel,
  currentRecord,
}) => {
  const [unblock] = useUnBlockUserMutation();
  const handleUnBlock = async (currentRecord) => {
    const res = await tryCatchWrapper(
      unblock,
      { params: currentRecord?._id },
      "Blocking..."
    );
    if (res.statusCode === 200) {
      handleUnBlockCancel();
    }
  };
  return (
    <Modal
      // title="Confirm Delete"
      open={isUnBlockModalVisible}
      onOk={handleUnBlock}
      onCancel={handleUnBlockCancel}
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
            onClick={handleUnBlockCancel}
            style={{
              marginRight: 12,
              background: "rgba(221, 221, 221, 1)",
            }}
          >
            Cancel
          </Button>
          <Button
            className="text-xl py-5 px-8 !bg-green-500 !text-primary-color"
            type="primary"
            onClick={() => handleUnBlock(currentRecord)}
          >
            Unblock
          </Button>
        </div>
      }
    >
      <p className="text-3xl font-semibold pt-10 pb-0">
        Do you want to Unblock {currentRecord?.Name}?
      </p>
    </Modal>
  );
};

export default GymAdminTrainerUnBlockModal;
