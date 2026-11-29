import { useState } from "react";
import AdminRequestTable from "../../Components/UI/Tables/AdminRequest/AdminRquestTable";
import { useGetAllRequestQuery } from "../../redux/features/request/requestApi";

const AdminRequest = () => {
  //   const subscriptionData = subscription;
  const [page, setPage] = useState(1);
  const limit = 12;

  const { data, isFetching } = useGetAllRequestQuery({
    page,
    limit,
  });

  const Request = data?.data?.attributes?.requestForEquipment;
  const totalRequest = data?.data?.attributes?.pagination?.totalResults;

  return (
    <div className="mt-5 bg-primary-color rounded-xl pb-16 min-h-[88vh]">
      <div className="py-10">
        <div className=" flex items-center justify-between my-5">
          <p className="text-4xl mb-2 font-semibold text-base-color">Request</p>
        </div>
      </div>
      <AdminRequestTable
        loading={isFetching}
        data={Request}
        setPage={setPage}
        total={totalRequest}
        limit={limit}
        page={page}
      />
    </div>
  );
};

export default AdminRequest;
