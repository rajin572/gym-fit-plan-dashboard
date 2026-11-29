import { Button, Form, Modal, Typography, Select } from "antd";
import tryCatchWrapper from "../../../../utils/tryCatchWraper";
import {
  useGetAllTrainerQuery,
  useReassignTrainerMutation,
} from "../../../../redux/features/trainer/tarinerApi";
import { FadeLoader } from "react-spinners";
import { useEffect } from "react";

const { Option } = Select;

const ReassignAllTraineeModal = ({
  isModalVisible,
  handleModalCancel,
  currentTrainerRecord,
  handleViewListCancel,
}) => {
  console.log("currentTrainerRecord", currentTrainerRecord);
  const [form] = Form.useForm();

  const { data, isFetching } = useGetAllTrainerQuery(
    {
      page: 1,
      limit: 99999,
    },
    { skip: !isModalVisible }
  );

  const trainerData = data?.data;

  const [reassignTrainer] = useReassignTrainerMutation();

  // Pre-populate the form if currentTrainerRecord exists (i.e., for editing)
  useEffect(() => {
    if (currentTrainerRecord) {
      form.setFieldsValue({
        trainer: currentTrainerRecord?._id,
      });
    }
  }, [currentTrainerRecord, form]);

  const handleSave = async (values) => {
    // Update existing admin if currentTrainerRecord is passed
    const res = await tryCatchWrapper(
      reassignTrainer,
      {
        body: { trainerId: values.trainer },
        params: currentTrainerRecord?._id,
      },
      "Updating Trainee..."
    );

    if (res.statusCode === 200) {
      form.resetFields();
      // handleViewListCancel();
      handleModalCancel();
      setTimeout(() => {
        handleViewListCancel();
      }, 100);
    }
  };

  return (
    <Modal
      open={isModalVisible}
      onCancel={() => handleModalCancel()}
      footer={null}
      centered
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSave}
        className="p-4 mt-5"
      >
        <h3 className="text-2xl font-bold mb-4">
          Reassign All Trainee to New Trainer
        </h3>

        <Typography.Title level={5}>Assigned Trainer</Typography.Title>
        {isFetching ? (
          <div className="flex justify-center items-center py-10">
            <FadeLoader color="#19363D" />
          </div>
        ) : (
          <Form.Item
            name="trainer"
            rules={[{ required: true, message: "Please select a Trainer!" }]}
          >
            <Select
              className="h-10 !outline-none !ring-0 !border-secondary-color"
              placeholder="Select a Trainer"
            >
              {trainerData?.map((trainer) => (
                <Option key={trainer._id} value={trainer._id}>
                  {trainer?.fullName}
                </Option>
              ))}
            </Select>
          </Form.Item>
        )}

        <Form.Item>
          <Button
            htmlType="submit"
            className="w-full h-12 !bg-secondary-color !border-none !border-secondary-color !text-primary-color text-base sm:text-lg font-bold"
          >
            Reassign All Trainee
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ReassignAllTraineeModal;
