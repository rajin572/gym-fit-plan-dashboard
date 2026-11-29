import { Button, Form, Input, Modal, Select, Typography } from "antd";
import { useState, useEffect } from "react";
import { useGetAllGymQuery } from "../../../../redux/features/gymManagement/gymManagementApi";
import { useGetAllBranchByGymIDQuery } from "../../../../redux/features/branch/branchApi";
import { FadeLoader } from "react-spinners";
import tryCatchWrapper from "../../../../utils/tryCatchWraper";
import { useAddAdminMutation } from "../../../../redux/features/user/userApi";

const GymAdminAddModal = ({ isAddModalVisible, handleAddModalCancel }) => {
  const [addAdmin] = useAddAdminMutation();
  const { Option } = Select;
  const [form] = Form.useForm();
  const [selectedGym, setSelectedGym] = useState(null);
  const { data, isFetching: gymFetching } = useGetAllGymQuery(
    {
      page: 1,
      limit: 999999,
    },
    {
      skip: !isAddModalVisible,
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

  // Reset the branch when the gym changes
  useEffect(() => {
    form.setFieldsValue({ branch: undefined });
  }, [selectedGym, form]);

  const handleSave = async () => {
    const values = await form.validateFields();
    const res = await tryCatchWrapper(
      addAdmin,
      { body: values },
      "Adding Admin..."
    );
    if (res.statusCode === 201) {
      form.resetFields();
      handleAddModalCancel();
    }
  };

  return (
    <Modal
      open={isAddModalVisible}
      onCancel={() => handleAddModalCancel()}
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
              name="userName"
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
                onChange={(value) => {
                  setSelectedGym(value); // Set the selected gym
                }}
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
                Save
              </Button>
            </Form.Item>
          </Form>
        )}
      </div>
    </Modal>
  );
};

export default GymAdminAddModal;
