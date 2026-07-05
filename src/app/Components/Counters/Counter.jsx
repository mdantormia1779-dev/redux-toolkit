"use client";

import { decrement, increment } from "@/app/Features/Counters/CounterSlice";
import { useSelector, useDispatch } from "react-redux";

export default function Counter() {
  const counters = useSelector((state) => state.counters);
  const dispatch = useDispatch();

  // 🔥 total calculate
  const total = counters.reduce((sum, c) => sum + c.value, 0);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-xl p-6 w-85">
        <h1 className="text-2xl font-bold text-center mb-6">
          Counter App
        </h1>

        {counters.map((c) => (
          <div
            key={c.id}
            className="flex items-center justify-between mb-4 p-3 border rounded-lg"
          >
            <h2 className="text-xl font-semibold">{c.value}</h2>

            <div className="flex gap-2">
              <button
                onClick={() => dispatch(increment(c.id))}
                className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded"
              >
                +
              </button>

              <button
                onClick={() => dispatch(decrement(c.id))}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
              >
                -
              </button>
            </div>
          </div>
        ))}

        {/* 🔥 Total Section */}
        <div className="mt-6 pt-4 border-t text-center">
          <h2 className="text-lg font-bold">
            Total: <span className="text-blue-600">{total}</span>
          </h2>
        </div>
      </div>
    </div>
  );
}