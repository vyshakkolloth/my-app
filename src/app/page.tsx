"use client";

import Board from "../components/Board";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div className="flex flex-col items-center gap-4">
        <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-200">
          Drag & Drop Board
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Move the cards below to reorder them.
        </p>
        <div className="w-full max-w-md">
          <Board />
        </div>
      </div>
    </div>
  );
}
