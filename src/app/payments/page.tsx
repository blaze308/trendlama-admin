import { Payment,columns } from "./columns";
import { DataTable } from "./data-table";

import paymentsData from "@/data/payments.json";

const getData = async (): Promise<Payment[]> => {
  return paymentsData as Payment[];
};

const PaymentsPage = async () => {
  const data = await getData();
  return (
    <div className="">
      <div className="mb-8 px-4 py-2 bg-secondary rounded-md">
        <h1 className="font-semibold">All Payments</h1>
      </div>
      <DataTable columns={columns} data={data}/>
    </div>
  );
};

export default PaymentsPage;
