function MainDashboard({ boards }) {
  return (
    <main className="max-w-6xl mx-auto px-4 py-6">
      <h2 className="text-2xl font-bold text-white mb-4">Мои доски</h2>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {boards.map((board) => (
          <div
            key={board.id}
            className="bg-slate-800 border border-slate-700 rounded-xl p-4 flex flex-col hover:border-blue-500 hover:shadow-lg transition"
          >
            <h3 className="text-lg font-semibold text-white">{board.title}</h3>
            <p className="text-gray-400 mt-2">{board.description}</p>
          </div>
        ))}
      </div>
    </main>
  );
}

export default MainDashboard;
