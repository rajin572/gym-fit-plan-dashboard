import { PlusOutlined } from "@ant-design/icons";
import {
  Button,
  Collapse,
  ConfigProvider,
  Form,
  Input,
  Modal,
  Typography,
} from "antd";
import { useState, useEffect } from "react";
import { MdDelete } from "react-icons/md";
import tryCatchWrapper from "../../../../utils/tryCatchWraper";
import { useAddGymMutation } from "../../../../redux/features/gymManagement/gymManagementApi";

const GymManagementAddModal = ({ isAddModalVisible, handleAddModalCancel }) => {
  const [addGym] = useAddGymMutation();
  const { Panel } = Collapse;
  const [form] = Form.useForm();

  const [branchList, setBranchList] = useState([
    {
      branch_name: "",
      branch_location: "",
      branchManagerName: "",
      branchManagerEmail: "",
      branchManagerPhoneNumber: "",
      branchDetails: "",
    },
  ]); // Initial branch with branchDetails

  const [activeKey, setActiveKey] = useState([0]); // Track the active panel

  useEffect(() => {
    // Update the branches field whenever branchList changes
    form.setFieldsValue({ branches: branchList });
  }, [branchList, form]);

  const handleAddBranch = async () => {
    try {
      await form.validateFields(); // Validate all fields before adding new branch
      const newBranchList = [
        ...branchList,
        {
          branch_name: "",
          branch_location: "",
          branchManagerName: "",
          branchManagerEmail: "",
          branchManagerPhoneNumber: "",
          branchDetails: "",
        },
      ];
      setBranchList(newBranchList);
      setActiveKey([newBranchList.length - 1]); // Set the new panel as active
    } catch (error) {
      // Validation failed, do nothing or notify user if needed
    }
  };

  const handleBranchChange = (index, field, value) => {
    const newBranchList = [...branchList];
    newBranchList[index][field] = value;
    setBranchList(newBranchList);
  };

  const handleRemoveBranch = (index) => {
    const newBranchList = branchList.filter((_, i) => i !== index);
    setBranchList(newBranchList);

    // Adjust active key if the removed branch was the active one
    if (index === activeKey[0]) {
      setActiveKey([newBranchList.length - 1]);
    }
  };

  const handleSave = async () => {
    const values = await form.validateFields();
    const res = await tryCatchWrapper(
      addGym,
      { body: values },
      "Adding Gym..."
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
      width={800}
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{
          facilities: ["Boost voucher to popular"],
          branches: branchList,
        }}
        onFinish={handleSave}
        className="p-4 mt-5"
      >
        {/* Gym fields */}
        <Typography.Title level={5}>Gym Name</Typography.Title>
        <Form.Item
          name="gym_name"
          rules={[{ required: true, message: "Please input the gym name!" }]}
          style={{ fontWeight: "500" }}
        >
          <Input
            placeholder="Enter gym name"
            className="font-medium h-12  !text-base-color  placeholder:text-gray-500 border !border-[#3a3a3a] rounded-md text-xl !bg-transparent"
          />
        </Form.Item>

        <Typography.Title level={5}>Gym Location</Typography.Title>
        <Form.Item
          name="gym_location"
          rules={[
            { required: true, message: "Please input the gym location!" },
          ]}
          style={{ fontWeight: "500" }}
        >
          <Input
            placeholder="Enter gym location"
            className="font-medium h-12  !text-base-color  placeholder:text-gray-500 border !border-[#3a3a3a] rounded-md text-xl !bg-transparent"
          />
        </Form.Item>

        <Typography.Title level={5}>Manager Name</Typography.Title>
        <Form.Item
          name="managerName"
          rules={[
            { required: true, message: "Please input the manager name!" },
          ]}
          style={{ fontWeight: "500" }}
        >
          <Input
            placeholder="Enter manager name"
            className="font-medium h-12  !text-base-color  placeholder:text-gray-500 border !border-[#3a3a3a] rounded-md text-xl !bg-transparent"
          />
        </Form.Item>

        <Typography.Title level={5}>Manager Email</Typography.Title>
        <Form.Item
          name="managerEmail"
          rules={[
            { required: true, message: "Please input the Manager Email!" },
            { type: "email", message: "Please enter a valid email!" },
          ]}
          style={{ fontWeight: "500" }}
        >
          <Input
            type="email"
            placeholder="Enter Manager Email"
            className="font-medium h-12  !text-base-color  placeholder:text-gray-500 border !border-[#3a3a3a] rounded-md text-xl !bg-transparent"
          />
        </Form.Item>

        <Typography.Title level={5}>Manager Phone</Typography.Title>
        <Form.Item
          name="managerPhoneNumber"
          rules={[
            { required: true, message: "Please input the Manager Phone!" },
          ]}
          style={{ fontWeight: "500" }}
        >
          <Input
            placeholder="Enter Manager Phone"
            className="font-medium h-12  !text-base-color  placeholder:text-gray-500 border !border-[#3a3a3a] rounded-md text-xl !bg-transparent"
          />
        </Form.Item>

        {/* Branches section */}
        <Form.Item name="branches" style={{ fontWeight: "500" }}>
          <ConfigProvider
            theme={{
              components: {
                Collapse: {
                  colorTextHeading: "#222222",
                  colorText: "#222222",
                  borderRadiusLG: 0,
                  headerPadding: "5px 10px",
                  contentBg: "rgb(255,255,255)",
                  headerBg: "rgb(255,255,255)",
                },
              },
            }}
          >
            <Collapse
              accordion
              activeKey={activeKey}
              onChange={setActiveKey}
              className="bg-primary-color mb-5"
            >
              {branchList.map((brn, index) => (
                <Panel
                  header={`Branch ${index + 1}`}
                  key={index}
                  className="!text-base-color bg-primary-color flex flex-col gap-1"
                  extra={
                    branchList.length > 1 && (
                      <button
                        className="text-red-500 hover:text-red-700"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemoveBranch(index);
                        }}
                      >
                        <MdDelete className="size-4" />
                      </button>
                    )
                  }
                >
                  <div className="flex flex-col ">
                    {/* Branch Name */}
                    <Typography.Title level={5}>Branch Name</Typography.Title>
                    <Form.Item
                      name={["branches", index, "branch_name"]}
                      rules={[
                        { required: true, message: "Branch name is required" },
                      ]}
                    >
                      <Input
                        value={brn.branch_name}
                        placeholder="Type your branch"
                        onChange={(e) =>
                          handleBranchChange(
                            index,
                            "branch_name",
                            e.target.value
                          )
                        }
                        className="h-12 border  !text-base-color placeholder:text-gray-600"
                      />
                    </Form.Item>

                    {/* Branch Location */}
                    <Typography.Title level={5}>
                      Branch Location
                    </Typography.Title>
                    <Form.Item
                      name={["branches", index, "branch_location"]}
                      rules={[
                        {
                          required: true,
                          message: "Branch location is required",
                        },
                      ]}
                    >
                      <Input
                        value={brn.branch_location}
                        placeholder="Type your branch location"
                        onChange={(e) =>
                          handleBranchChange(
                            index,
                            "branch_location",
                            e.target.value
                          )
                        }
                        className="h-12 border  !text-base-color placeholder:text-gray-600"
                      />
                    </Form.Item>

                    {/* Branch Manager Name */}
                    <Typography.Title level={5}>
                      Branch Manager Name
                    </Typography.Title>
                    <Form.Item
                      name={["branches", index, "branchManagerName"]}
                      rules={[
                        { required: true, message: "Manager name is required" },
                      ]}
                    >
                      <Input
                        value={brn.branchManagerName}
                        placeholder="Type branch manager name"
                        onChange={(e) =>
                          handleBranchChange(
                            index,
                            "branchManagerName",
                            e.target.value
                          )
                        }
                        className="h-12 border  !text-base-color placeholder:text-gray-600"
                      />
                    </Form.Item>

                    {/* Branch Manager Email */}
                    <Typography.Title level={5}>
                      Branch Manager Email
                    </Typography.Title>
                    <Form.Item
                      name={["branches", index, "branchManagerEmail"]}
                      rules={[
                        {
                          required: true,
                          message: "Manager email is required",
                        },
                        {
                          type: "email",
                          message: "Please enter a valid email",
                        },
                      ]}
                    >
                      <Input
                        type="email"
                        value={brn.branchManagerEmail}
                        placeholder="Type branch manager email"
                        onChange={(e) =>
                          handleBranchChange(
                            index,
                            "branchManagerEmail",
                            e.target.value
                          )
                        }
                        className="h-12 border  !text-base-color placeholder:text-gray-600"
                      />
                    </Form.Item>

                    {/* Branch Manager Phone Number */}
                    <Typography.Title level={5}>
                      Branch Manager Phone Number
                    </Typography.Title>
                    <Form.Item
                      name={["branches", index, "branchManagerPhoneNumber"]}
                      rules={[
                        {
                          required: true,
                          message: "Manager phone is required",
                        },
                      ]}
                    >
                      <Input
                        value={brn.branchManagerPhoneNumber}
                        placeholder="Type branch manager phone number"
                        onChange={(e) =>
                          handleBranchChange(
                            index,
                            "branchManagerPhoneNumber",
                            e.target.value
                          )
                        }
                        className="h-12 border  !text-base-color placeholder:text-gray-600"
                      />
                    </Form.Item>

                    {/* Branch Details */}
                    <Typography.Title level={5}>
                      Branch Details
                    </Typography.Title>
                    <Form.Item
                      name={["branches", index, "branchDetails"]}
                      rules={[
                        {
                          required: true,
                          message: "Please input branch details!",
                        },
                      ]}
                    >
                      <Input.TextArea
                        rows={3}
                        value={brn.branchDetails}
                        placeholder="Enter branch details"
                        onChange={(e) =>
                          handleBranchChange(
                            index,
                            "branchDetails",
                            e.target.value
                          )
                        }
                        className="!text-base-color placeholder:text-gray-600 border rounded-md"
                      />
                    </Form.Item>
                  </div>
                </Panel>
              ))}
            </Collapse>
          </ConfigProvider>

          <Button
            block
            onClick={handleAddBranch}
            style={{
              padding: "1px",
              fontSize: "16px",
              fontWeight: "500",
              color: "#222222",
              background: "transparent",
              height: "40px",
              border: "1px solid #999999",
            }}
          >
            <PlusOutlined />
            Add More branches
          </Button>
        </Form.Item>

        <Form.Item>
          <Button
            htmlType="submit"
            className="w-full h-12 !bg-secondary-color !border-none !border-secondary-color !text-primary-color text-base sm:text-lg font-bold"
          >
            Save
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default GymManagementAddModal;
