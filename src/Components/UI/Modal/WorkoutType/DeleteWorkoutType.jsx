import { Button, Modal } from "antd";
import tryCatchWrapper from "../../../../utils/tryCatchWraper";
import { useRemoveWorkoutTypeMutation } from "../../../../redux/features/workoutType/workoutTypeApi";

const DeleteWorkoutType = ({
  isDeleteModalOpen,
  handleCancelDeleteModal,
  currentRecord,
}) => {
  const [remove] = useRemoveWorkoutTypeMutation();
  const handleDelete = async (data) => {
    const res = await tryCatchWrapper(
      remove,
      { params: data?._id },
      "Deleting..."
    );
    if (res.statusCode === 200) {
      handleCancelDeleteModal();
    }
  };
  return (
    <Modal
      // title="Confirm Delete"
      open={isDeleteModalOpen}
      onOk={handleDelete}
      onCancel={() => handleCancelDeleteModal()}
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
            onClick={() => handleCancelDeleteModal()}
            style={{
              marginRight: 12,
              background: "rgba(221, 221, 221, 1)",
              color: "black",
            }}
          >
            Cancel
          </Button>
          <Button
            className="text-xl py-5 px-8"
            type="primary"
            style={{ background: "#FA4A0D" }}
            onClick={() => handleDelete(currentRecord)}
          >
            Delete
          </Button>
        </div>
      }
    >
      <p className="text-3xl font-semibold pt-10 pb-4">
        Do you want to Delete this Muscle Group?
      </p>
    </Modal>
  );
};

export default DeleteWorkoutType;
