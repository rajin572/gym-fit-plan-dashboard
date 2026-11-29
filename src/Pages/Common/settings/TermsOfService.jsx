import { Button } from "antd";
import JoditEditor from "jodit-react";
import { useEffect, useRef, useState } from "react";
import {
  useAddStaticContentMutation,
  useGetStaticContentQuery,
} from "../../../redux/features/statiContent/statiContentApi";
import { toast } from "sonner";
import Loading from "../../../Components/UI/Loading";

const TermsOfService = () => {
  const [addStaticContent] = useAddStaticContentMutation();
  const editor = useRef(null);
  const [content, setContent] = useState("");

  const { data, isFetching } = useGetStaticContentQuery({
    type: "terms-of-condition",
  });

  useEffect(() => {
    if (data) {
      setContent(data?.data?.attributes?.content);
    }
  }, [data]);

  const handleOnSave = async () => {
    const data = {
      type: "terms-of-condition",
      content,
    };
    const toastId = toast.loading("Updating Terms of Service...");

    try {
      const res = await addStaticContent(data).unwrap();
      toast.success(res?.message, { id: toastId, duration: 2000 });
      setContent("");
    } catch (error) {
      toast.error(error?.data?.message || "Failed to update privacy policy", {
        id: toastId,
        duration: 2000,
      });
    }
  };

  if (isFetching) {
    return <Loading />;
  }

  return (
    <div
      className=" min-h-[90vh]  rounded-xl"
      style={{ boxShadow: "0px 0px 5px  rgba(0, 0, 0, 0.25)" }}
    >
      <div className="bg-secondary-color w-full flex items-center p-5 mb-10  rounded-tl-xl rounded-tr-xl">
        <p className="text-2xl text-primary-color font-semibold">
          Terms & Conditions
        </p>
      </div>
      <div className=" flex justify-center items-center">
        <div className="w-[95%]">
          <div className="">
            <JoditEditor
              ref={editor}
              value={content}
              config={{ height: 500, theme: "light", readonly: false }}
              onBlur={(newContent) => setContent(newContent)}
            />
          </div>
          <Button
            onClick={handleOnSave}
            className="w-full py-6 border !border-secondary-color hover:border-secondary-color text-xl !text-primary-color bg-secondary-color hover:!bg-secondary-color font-semibold rounded-2xl mt-8"
          >
            Save
          </Button>
        </div>
      </div>
    </div>
  );
};
export default TermsOfService;
