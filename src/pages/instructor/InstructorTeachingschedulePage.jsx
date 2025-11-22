import React, { useState, useEffect } from "react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { useScrollToTop } from "../../hooks/useScrollToTop";

// Mock data (sau này thay bằng API backend)
const mockSchedule = [
  {
    id: 1,
    weekday: 1, // Monday
    session: "Sáng",
    type: "theory",
    course: "ReactJS — Component & Props",
  },
  {
    id: 2,
    weekday: 3, // Wednesday
    session: "Chiều",
    type: "lab",
    course: "NodeJS — REST API",
  },
  {
    id: 3,
    weekday: 5,
    session: "Tối",
    type: "online",
    course: "Machine Learning cơ bản",
  },
];

// Màu block buổi học
// Màu block buổi học
const typeColor = {
  theory: "bg-gray-200 border border-gray-400",
  lab: "bg-green-300 border border-green-600",
  online: "bg-blue-300 border border-blue-600",
  exam: "bg-yellow-300 border border-yellow-600",
  stop: "bg-red-300 border border-red-600",
};

// Màu nền cho từng ca học
const sessionBg = {
  "Sáng": "bg-yellow-100",
  "Chiều": "bg-green-100",
  "Tối": "bg-purple-100",
};

export default function InstructorTeachingSchedulePage() {
  const sessions = ["Sáng", "Chiều", "Tối"];

  const weekdays = [
    { label: "Thứ 2", index: 1 },
    { label: "Thứ 3", index: 2 },
    { label: "Thứ 4", index: 3 },
    { label: "Thứ 5", index: 4 },
    { label: "Thứ 6", index: 5 },
    { label: "Thứ 7", index: 6 },
    { label: "Chủ nhật", index: 7 },
  ];

  const [weekStart, setWeekStart] = useState(null);

  // Lấy ngày Thứ 2 của tuần hiện tại
  useEffect(() => {
    const today = new Date();
    const monday = today.getDate() - today.getDay() + 1;
    setWeekStart(new Date(today.setDate(monday)));
  }, []);

  const nextWeek = () => {
    const next = new Date(weekStart);
    next.setDate(next.getDate() + 7);
    setWeekStart(next);
  };

  const prevWeek = () => {
    const prev = new Date(weekStart);
    prev.setDate(prev.getDate() - 7);
    setWeekStart(prev);
  };

  const getWeekDays = () => {
    const days = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(weekStart);
      d.setDate(d.getDate() + i);
      days.push(d);
    }
    return days;
  };

  if (!weekStart) return <p>Đang tải...</p>;
  const weekDays = getWeekDays();

  return (
    <div className="p-6">

      {/* HEADER */}
      <div className="flex items-center gap-3 mb-4">
        <CalendarDays className="w-8 h-8 text-blue-600" />
        <h2 className="text-2xl font-bold text-gray-800">Lịch học theo tuần</h2>
      </div>

      {/* Điều hướng tuần */}
      <div className="flex items-center gap-3 mb-5">
        <button
          onClick={prevWeek}
          className="px-3 py-2 bg-gray-200 rounded hover:bg-gray-300 flex items-center"
        >
          <ChevronLeft />
        </button>

        <div className="text-gray-700 font-semibold">
          {weekDays[0].toLocaleDateString("vi-VN")} —{" "}
          {weekDays[6].toLocaleDateString("vi-VN")}
        </div>

        <button
          onClick={nextWeek}
          className="px-3 py-2 bg-gray-200 rounded hover:bg-gray-300 flex items-center"
        >
          <ChevronRight />
        </button>
      </div>

      {/* Bảng chính */}
      <div className="border border-gray-300 rounded overflow-hidden bg-white shadow">

        {/* Hàng tiêu đề thứ trong tuần */}
        <div className="grid grid-cols-8 bg-gray-100 border-b border-gray-300">
          <div className="p-3 font-semibold text-gray-900">Ca học</div>

          {weekDays.map((d, i) => (
            <div
              key={i}
              className="p-3 font-semibold text-blue-600 text-center border-l border-gray-300"
            >
              {weekdays[i].label}
              <div className="text-sm text-gray-500">
                {d.toLocaleDateString("vi-VN")}
              </div>
            </div>
          ))}
        </div>

        {/* 3 hàng Sáng – Chiều – Tối */}
        {sessions.map((session) => (
          <div key={session} className="grid grid-cols-8 h-40">

            {/* Cột trái: tên ca */}
            <div
              className={`${sessionBg[session]} border-r border-gray-300 flex items-center justify-center font-bold text-gray-700`}
            >
              {session}
            </div>

            {/* 7 ngày trong tuần */}
            {weekdays.map((day) => {
              const item = mockSchedule.find(
                (x) => x.session === session && x.weekday === day.index
              );

              return (
                <div
                  key={day.index}
                  className="relative border-l border-gray-300 bg-[linear-gradient(90deg,#eee_1px,transparent_1px),linear-gradient(#eee_1px,transparent_1px)] bg-[size:40px_40px]"
                >
                  {item && (
                    <div
                      className={`absolute inset-2 rounded p-2 text-sm font-medium shadow ${typeColor[item.type]}`}
                    >
                      {item.course}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}

      </div>

      {/* Ghi chú */}
      <div className="flex gap-6 mt-5 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gray-200 border border-gray-400" />
          Lý thuyết
        </div>

        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-300 border border-green-600" />
          Thực hành
        </div>

        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-300 border border-blue-600" />
          Trực tuyến
        </div>

        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-yellow-300 border border-yellow-600" />
          Lịch thi
        </div>

        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-300 border border-red-600" />
          Tạm ngưng
        </div>
      </div>

    </div>
  );
}
