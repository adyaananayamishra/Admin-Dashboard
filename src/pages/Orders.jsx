import Table from "../components/Table";

const Orders = () => {
  const columns = ["Order ID", "Customer", "Status"];
  const data = [
    { id: "#1001", customer: "Rahul", status: "Delivered" },
    { id: "#1002", customer: "Anita", status: "Pending" },
  ];

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Orders</h1>
      <Table columns={columns} data={data} />
    </div>
  );
};

export default Orders;
