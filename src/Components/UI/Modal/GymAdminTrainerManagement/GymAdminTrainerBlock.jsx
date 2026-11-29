import { Button, Modal } from "antd";
import { useBlockUserMutation } from "../../../../redux/features/user/userApi";
import tryCatchWrapper from "../../../../utils/tryCatchWraper";

const GymAdminTraineeBlock = ({
  isBlockModalVisible,
  handleBlockCancel,
  currentRecord,
}) => {
  const [block] = useBlockUserMutation();
  const handleBlock = async (currentRecord) => {
    const res = await tryCatchWrapper(
      block,
      { params: currentRecord?._id },
      "Blocking..."
    );
    if (res.statusCode === 200) {
      handleBlockCancel();
    }
  };

  return (
    <Modal
      // title="Confirm Delete"
      open={isBlockModalVisible}
      onOk={handleBlock}
      onCancel={handleBlockCancel}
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
            onClick={handleBlockCancel}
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
            Block
          </Button>
        </div>
      }
    >
      <p className="text-3xl font-semibold pt-10 pb-0">
        Do you want to Block {currentRecord?.Name}?
      </p>
    </Modal>
  );
};

export default GymAdminTraineeBlock;
