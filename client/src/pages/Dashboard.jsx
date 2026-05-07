import Sidebar from "../components/Sidebar";

function Dashboard() {
  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 p-10 bg-gray-100 min-h-screen">
        <h1 className="text-4xl font-bold mb-8">
          Dashboard
        </h1>

        <div className="grid grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-xl font-semibold">
              Total Tasks
            </h2>

            <p className="text-3xl mt-4">
              12
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-xl font-semibold">
              Completed
            </h2>

            <p className="text-3xl mt-4 text-green-600">
              8
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-xl font-semibold">
              Pending
            </h2>

            <p className="text-3xl mt-4 text-red-600">
              4
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;