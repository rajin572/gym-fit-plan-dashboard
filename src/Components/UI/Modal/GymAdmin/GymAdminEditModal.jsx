import { Button, Form, Input, Modal, Select, Typography } from "antd";
import { useState, useEffect } from "react";
import { useGetAllGymQuery } from "../../../../redux/features/gymManagement/gymManagementApi";
import { useGetAllBranchByGymIDQuery } from "../../../../redux/features/branch/branchApi";
import { FadeLoader } from "react-spinners";
import tryCatchWrapper from "../../../../utils/tryCatchWraper";
import { useUpdateProfileMutation } from "../../../../redux/features/profile/profileApi";

const GymAdminEditModal = ({
  isEditModalVisible,
  handleEditModalCancel,
  currentRecord,
}) => {
  const [updateGymAdmin] = useUpdateProfileMutation();
  //   const [updateAdmin] = useUpdateAdminMutation(); // New mutation to update admin
  const { Option } = Select;
  const [form] = Form.useForm();
  const [selectedGym, setSelectedGym] = useState(null);
  const { data, isFetching: gymFetching } = useGetAllGymQuery(
    {
      page: 1,
      limit: 999999,
    },
    {
      skip: !isEditModalVisible,
    }
  );

  const gymAllData = data?.data?.attributes?.gyms;

  const { data: branch, isFetching: branchFetching } =
    useGetAllBranchByGymIDQuery(
      {
        page: 1,
        limit: 999999,
        id: selectedGym,
      },
      {
        skip: !selectedGym,
      }
    );

  const branchAllData = branch?.data?.attributes?.branch;

  // Populate form fields if editing
  useEffect(() => {
    if (currentRecord) {
      setSelectedGym(currentRecord.gym); // Pre-select the gym if editing

      form.setFieldsValue({
        fullName: currentRecord.fullName,
        email: currentRecord.email,
        gym: currentRecord.gym,
        branch: currentRecord.branch._id, // Assuming branch is an object
      });
    }
  }, [currentRecord, form]);

  // Reset the branch when the gym changes
  useEffect(() => {
    form.setFieldsValue({
      branch:
        currentRecord?.gym === selectedGym ? currentRecord.branch._id : null,
    });
  }, [currentRecord, selectedGym, form]);

  const handleSave = async () => {
    const fromData = new FormData();
    const values = await form.validateFields();

    fromData.append(
      "data",
      JSON.stringify({ ...values, userId: currentRecord?._id })
    );

    // Update existing admin if currentRecord is passed
    const res = await tryCatchWrapper(
      updateGymAdmin,
      { body: fromData },
      "Updating Admin..."
    );

    if (res.statusCode === 200) {
      form.resetFields();
      handleEditModalCancel();
    }
  };

  return (
    <Modal
      open={isEditModalVisible}
      onCancel={() => handleEditModalCancel()}
      footer={null}
      centered
    >
      <div>
        {gymFetching ? (
          <div className="text-center h-40 flex justify-center items-center">
            <FadeLoader color="#022940" />
          </div>
        ) : (
          <Form
            form={form}
            layout="vertical"
            onFinish={handleSave}
            className="p-4 mt-5"
          >
            <Typography.Title level={5}>Admin User Name</Typography.Title>
            <Form.Item
              name="fullName"
              rules={[
                { required: true, message: "Please input the Admin name!" },
              ]}
              style={{ fontWeight: "500" }}
            >
              <Input
                placeholder="Enter Admin name"
                className="font-medium h-12 !text-lg"
              />
            </Form.Item>

            <Typography.Title level={5}>Email</Typography.Title>
            <Form.Item
              name="email"
              rules={[{ required: true, message: "Please input the Email!" }]}
              style={{ fontWeight: "500" }}
            >
              <Input
                placeholder="Enter Email"
                className="font-medium h-12 !text-lg"
              />
            </Form.Item>

            <Typography.Title level={5}>Assign Gym</Typography.Title>
            <Form.Item
              name="gym"
              rules={[{ required: true, message: "Please input the Gym!" }]}
              style={{ fontWeight: "500" }}
            >
              <Select
                className="h-10 !text-lg"
                placeholder="Select a Gym"
                onChange={(value) => setSelectedGym(value)} // Set the selected gym
              >
                {gymAllData?.map((gym) => (
                  <Option key={gym?._id} value={gym?._id}>
                    {gym?.gym_name}
                  </Option>
                ))}
              </Select>
            </Form.Item>

            <Typography.Title level={5}>Assign Branch</Typography.Title>
            <Form.Item
              name="branch"
              rules={[{ required: true, message: "Please input the Branch!" }]}
              style={{ fontWeight: "500" }}
            >
              <Select
                loading={branchFetching}
                className="h-10 !text-lg"
                placeholder="Select a Branch"
              >
                {branchAllData?.map((branch) => (
                  <Option key={branch?._id} value={branch?._id}>
                    {branch?.branch_name}
                  </Option>
                ))}
              </Select>
            </Form.Item>

            <Form.Item>
              <Button
                htmlType="submit"
                className="w-full h-12 !bg-secondary-color !text-primary-color !text-lg"
              >
                {currentRecord ? "Save Changes" : "Add Admin"}{" "}
                {/* Dynamic button text */}
              </Button>
            </Form.Item>
          </Form>
        )}
      </div>
    </Modal>
  );
};

export default GymAdminEditModal;
