import Table from "../components/Table";

const Users = () => {
  const columns = ["Name", "Email", "Status"];
  const data = [
    { name: "Rahul", email: "rahul@gmail.com", status: "Active" },
    { name: "Anita", email: "anita@gmail.com", status: "Inactive" },
  ];

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Users</h1>
      <Table columns={columns} data={data} />
    </div>
  );
};

export default Users;
