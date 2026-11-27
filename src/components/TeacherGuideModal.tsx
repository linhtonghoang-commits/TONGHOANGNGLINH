import React from 'react';
import { MonitorPlay, Users } from 'lucide-react';
import { TEACHER_GUIDE } from '../data/lessonData';

export const TeacherGuideModal: React.FC = () => {
  return (
    <div className="w-full h-full overflow-y-auto custom-scroll bg-slate-950 p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="pb-4 border-b border-slate-800">
          <div className="text-xs font-medium text-amber-400">
            Tài liệu dành cho Giáo viên Ngữ văn 6
          </div>
          <h2 className="font-display text-2xl font-bold text-white mt-1">
            Hướng dẫn tổ chức hoạt động học tập tương tác 3D trên lớp
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Tối ưu cho trình chiếu Tivi 16:9 tại lớp học hoặc thực hành nhóm trên phòng máy tính.
          </p>
        </div>

        {/* Objectives */}
        <section className="bg-slate-900/90 border border-slate-800 rounded-lg p-5 space-y-3">
          <h3 className="font-display text-lg font-bold text-amber-300 flex items-center gap-2">
            <Users className="w-4 h-4" aria-hidden="true" />
            <span>Mục tiêu phát triển năng lực & phẩm chất</span>
          </h3>
          <ul className="space-y-2 text-sm text-slate-200 list-disc pl-5">
            {TEACHER_GUIDE.objectives.map((obj, idx) => (
              <li key={idx} className="leading-relaxed">
                {obj}
              </li>
            ))}
          </ul>
        </section>

        {/* Pacing */}
        <section className="bg-slate-900/90 border border-slate-800 rounded-lg p-5 space-y-4">
          <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
            <MonitorPlay className="w-4 h-4 text-amber-400" aria-hidden="true" />
            <span>Tiến trình gợi ý (1 tiết 45 phút trên Tivi / Máy tính)</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TEACHER_GUIDE.pacing45Min.map((item, idx) => (
              <div key={idx} className="p-4 rounded-md bg-slate-950 border border-slate-800 space-y-1.5">
                <div className="text-xs font-semibold text-amber-300">{item.step}</div>
                <p className="text-xs text-slate-300 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Practical Classroom Tips */}
        <section className="bg-slate-900/90 border border-slate-800 rounded-lg p-5 space-y-2.5">
          <h3 className="font-display text-base font-bold text-emerald-300">
            Lưu ý điều phối thảo luận lớp học
          </h3>
          <ul className="space-y-2 text-xs text-slate-300 list-disc pl-5">
            {TEACHER_GUIDE.tips.map((tip, i) => (
              <li key={i} className="leading-relaxed">
                {tip}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
};
