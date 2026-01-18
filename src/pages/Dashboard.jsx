// pages/DashboardPage.jsx
const DashboardPage = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
      <div className="grid grid-cols-4 gap-4">
        <div className="p-4 bg-white shadow rounded">Total Users: 1,200</div>
        <div className="p-4 bg-white shadow rounded">Total Orders: 320</div>
        <div className="p-4 bg-white shadow rounded">Revenue: ₹75,000</div>
        <div className="p-4 bg-white shadow rounded">Active Users: 890</div>
      </div>
    </div>
  );
};
export default DashboardPage;
