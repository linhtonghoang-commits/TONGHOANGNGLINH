import React from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CloudRain,
  Compass,
  Gamepad2,
  HeartHandshake,
  Keyboard,
  MousePointerClick,
  PenLine,
  Sparkles,
  Volume2,
} from 'lucide-react';

interface StudentGuideModalProps {
  onStartPlaying: () => void;
}

const STAGE_STEPS = [
  {
    part: 'Phần 1',
    title: 'Bờ cỏ Dế Mèn (Tình huống 1 – 3)',
    detail:
      'Đọc bối cảnh và lời thoại trong Bài học đường đời đầu tiên, chọn cách ứng xử cho Dế Mèn. Xem phân tích Nguyên nhân – Hệ quả rồi mới mở khóa sang tình huống tiếp theo.',
    tip: 'Em có thể bấm "Thử phương án khác" để so sánh giữa diễn biến nguyên tác và hướng rẽ tích cực.',
  },
  {
    part: 'Phần 2',
    title: 'Trò chơi Ghép Từ Láy 3D (5 câu)',
    detail:
      'Xuất hiện sau khi xong Tình huống 3. Chọn đúng từ láy (dún dẩy, phành phạch, ngoàm ngoạp, lêu nghêu, ngơ ngác) để kích hoạt mô hình 3D Dế Mèn và Dế Choắt diễn hoạt ngay trước mắt.',
    tip: 'Mỗi câu đúng cộng +2 điểm (tối đa 10 điểm). Bấm "Xem lại động tác 3D" nếu muốn quan sát kỹ hơn.',
  },
  {
    part: 'Phần 3',
    title: 'Đồng lúa mì Hoàng tử bé (Tình huống 4)',
    detail:
      'Nhập vai Hoàng tử bé dưới cây táo bên đồng lúa mì vàng óng để tìm hiểu ý nghĩa của sự "cảm hoá" trong cuộc trò chuyện với Con cáo.',
    tip: 'Hoàn tất Tình huống 4 để mở khóa thử thách thực hành ở Phần 4.',
  },
  {
    part: 'Phần 4',
    title: 'Mini-game Cảm hoá Con cáo (4 bước)',
    detail:
      'Quan sát trạng thái Con cáo trên đồng 3D: khi cáo "Đang cảnh giác", bấm "Ngồi lặng yên" trước; khi cáo "Đang thư giãn", bấm "Xích lại gần" để tiến 1 bước. Đạt 4/4 bước để cáo ngồi cạnh Hoàng tử bé (+6 điểm).',
    tip: 'Đừng bấm "Xích lại gần" lúc cáo đang cảnh giác và đừng bấm "Hỏi dồn dập" kẻo cáo giật mình nhảy lùi lại!',
  },
  {
    part: 'Phần 5',
    title: 'Chia tay, Sân trường & Mái hiên mưa (Tình huống 5 – 7)',
    detail:
      'Khám phá các tình huống mở đa góc nhìn (Giờ chia tay, Bắt nạt, Tôi là Bê-tô). Sau Tình huống 7, bấm "Hoàn thành hành trình 3D · Ăn mừng!" để ngắm pháo hoa 3D rực rỡ.',
    tip: 'Tình huống mở khuyến khích nhiều cách lập luận hợp lí theo SGK, không gò ép một đáp án.',
  },
];

const SCORE_SUMMARY = [
  { label: 'Nhập vai 7 tình huống 3D', max: '56 điểm', note: '5–8 điểm mỗi tình huống' },
  { label: '2 Mini-game 3D (Từ láy & Cảm hoá Cáo)', max: '16 điểm', note: '10đ Từ láy + 6đ Cảm hoá Cáo' },
  { label: 'Khám phá 6 Điểm chạm Nghệ thuật 3D', max: '12 điểm', note: '+2đ mỗi điểm chạm trên cảnh 3D' },
  { label: 'Thực hành Từ đơn · Từ ghép · Từ láy', max: '8 điểm', note: '+1đ mỗi từ ở mục Tri thức SGK' },
  { label: 'Câu hỏi phản biện & Viết đoạn văn', max: '8 điểm', note: '3đ ghi chú phản biện + 5đ đoạn văn' },
];

export const StudentGuideModal: React.FC<StudentGuideModalProps> = ({ onStartPlaying }) => {
  return (
    <div className="w-full h-full overflow-y-auto custom-scroll bg-slate-950 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 pb-4 border-b border-slate-800">
          <div>
            <div className="text-xs font-medium text-amber-400">
              Cẩm nang dành cho Học sinh · Ngữ văn 6 · Bài 1: Tôi và Các Bạn
            </div>
            <h2 className="font-display text-2xl font-bold text-white mt-1">
              Hướng dẫn chơi & Chinh phục Thế giới Văn học 3D
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Làm quen các thao tác chuột, phím tắt, luật chơi 5 phần tuần tự và bí quyết đạt trọn 100 điểm.
            </p>
          </div>
          <button
            type="button"
            onClick={onStartPlaying}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-amber-400 hover:bg-amber-300 text-xs font-semibold text-slate-950 transition-colors cursor-pointer shrink-0"
          >
            <span>Vào Không gian 3D ngay</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Section 1: Controls & World Tools */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-lg p-5 space-y-4">
            <h3 className="font-display text-lg font-bold text-amber-300 flex items-center gap-2">
              <MousePointerClick className="w-4 h-4" aria-hidden="true" />
              <span>1. Cách điều khiển màn hình 3D & Tìm chi tiết ẩn</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-md bg-slate-950 border border-slate-800 space-y-1">
                <div className="font-semibold text-white">Xoay góc nhìn 360°</div>
                <p className="text-slate-300 leading-relaxed">
                  Nhấn giữ <strong>chuột trái</strong> rồi kéo sang trái/phải/lên/xuống để ngắm Dế Mèn, Hoàng tử bé, Con cáo hay chú chó Bê-tô từ mọi phía.
                </p>
              </div>
              <div className="p-3.5 rounded-md bg-slate-950 border border-slate-800 space-y-1">
                <div className="font-semibold text-white">Phóng to · Thu nhỏ · Dịch chuyển</div>
                <p className="text-slate-300 leading-relaxed">
                  Lăn <strong>con lăn chuột</strong> để lại gần nhân vật; nhấn giữ <strong>chuột phải</strong> và kéo để dịch chuyển vùng quan sát.
                </p>
              </div>
              <div className="p-3.5 rounded-md bg-slate-950 border border-slate-800 space-y-1">
                <div className="font-semibold text-emerald-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Mở 6 Điểm chạm Nghệ thuật (+12đ)</span>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  Nhấn trực tiếp vào các khối phát sáng hoặc thẻ nhãn có biểu tượng tia sáng trên sân khấu 3D để đọc trích dẫn SGK và phân tích từ láy, phép so sánh.
                </p>
              </div>
              <div className="p-3.5 rounded-md bg-slate-950 border border-slate-800 space-y-1">
                <div className="font-semibold text-sky-300 flex items-center gap-1.5">
                  <Keyboard className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Phím tắt & Nút tiện ích góc phải</span>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  Nhấn phím <strong>H</strong> (hoặc nút <em>Chiếu toàn cảnh 3D</em>) để ẩn/hiện bảng câu hỏi; phím <strong>← / →</strong> để lùi hoặc tiến bước.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-lg p-5 space-y-3">
            <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
              <CloudRain className="w-4 h-4 text-sky-300" aria-hidden="true" />
              <span>2. Thời tiết & Âm thanh bối cảnh</span>
            </h3>
            <div className="space-y-2.5 text-xs">
              <div className="p-3 rounded-md bg-slate-950 border border-slate-800 space-y-1">
                <div className="font-semibold text-amber-300">Nút Thời tiết (Góc trên bên phải)</div>
                <p className="text-slate-300 leading-relaxed">
                  Chuyển đổi giữa 4 chế độ: <strong>Tự động</strong> theo từng văn bản, <strong>Nắng ban mai</strong> (tia nắng và hạt bụi sáng), <strong>Nắng chiều vàng</strong>, và <strong>Mưa & Sương</strong>.
                </p>
              </div>
              <div className="p-3 rounded-md bg-slate-950 border border-slate-800 space-y-1">
                <div className="font-semibold text-emerald-300 flex items-center gap-1.5">
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Âm thanh tự nhiên theo từng cảnh</span>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  Khi em chạm vào màn hình, tiếng gió đồng cỏ và dế gáy (Bờ cỏ), tiếng gió lúa mì, hoặc tiếng mưa trên mái tôn sẽ tự động phát nhẹ nhàng. Có thể bấm biểu tượng Loa để bật/tắt bất cứ lúc nào.
                </p>
              </div>
              <div className="p-3 rounded-md bg-slate-950 border border-slate-800 space-y-1">
                <div className="font-semibold text-slate-100">Nút Hiện / Ẩn nhãn 3D</div>
                <p className="text-slate-300 leading-relaxed">
                  Giúp ẩn tên nhân vật khi em muốn tự thử thách nhận diện nhân vật hoặc chụp màn hình cảnh 3D đẹp mắt.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Sequential 5-Part Journey */}
        <section className="bg-slate-900/90 border border-slate-800 rounded-lg p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
              <Gamepad2 className="w-5 h-5 text-amber-400" aria-hidden="true" />
              <span>3. Lộ trình 5 Phần chơi tuần tự (Hết phần này mới mở phần sau)</span>
            </h3>
            <span className="text-xs text-slate-400">
              Hoàn thành đúng thứ tự từ Phần 1 → Phần 5 để kích hoạt Pháo hoa ăn mừng
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
            {STAGE_STEPS.map((st) => (
              <div
                key={st.part}
                className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 flex flex-col justify-between gap-2.5"
              >
                <div className="space-y-1.5">
                  <div className="text-xs font-mono-nums font-bold text-amber-400">{st.part}</div>
                  <div className="text-xs sm:text-sm font-bold text-white leading-snug">
                    {st.title}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{st.detail}</p>
                </div>
                <div className="pt-2 border-t border-slate-800/80 text-[11px] text-emerald-300 leading-relaxed">
                  <strong className="text-emerald-200">Mẹo: </strong>
                  {st.tip}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: Other Tabs & 100-Point Guide */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-6 bg-slate-900/90 border border-slate-800 rounded-lg p-5 space-y-3">
            <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
              <Compass className="w-4 h-4 text-amber-400" aria-hidden="true" />
              <span>4. Cách dùng các mục học tập trên thanh tiêu đề</span>
            </h3>
            <div className="space-y-2.5 text-xs">
              <div className="p-3 rounded-md bg-slate-950 border border-slate-800 flex items-start gap-2.5">
                <HeartHandshake className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="font-semibold text-white">Sơ đồ Quan hệ</div>
                  <p className="text-slate-300 leading-relaxed mt-0.5">
                    Sau mỗi tình huống, mở mục này để xem các sợi dây tình cảm giữa Dế Mèn – Dế Choắt, Hoàng tử bé – Con cáo, Bê-tô – Lai-ca – Bi-nô chuyển sắc (gắn kết hay rạn nứt) tùy theo lựa chọn của em.
                  </p>
                </div>
              </div>
              <div className="p-3 rounded-md bg-slate-950 border border-slate-800 flex items-start gap-2.5">
                <BookOpen className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="font-semibold text-white">Tri thức SGK (+8 điểm)</div>
                  <p className="text-slate-300 leading-relaxed mt-0.5">
                    Tra cứu nhanh khái niệm Truyện đồng thoại, Ngôi kể thứ nhất, Biện pháp so sánh và hoàn thành bài tập phân loại 8 từ (Từ đơn – Từ ghép – Từ láy).
                  </p>
                </div>
              </div>
              <div className="p-3 rounded-md bg-slate-950 border border-slate-800 flex items-start gap-2.5">
                <PenLine className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="font-semibold text-white">Phản biện & Vận dụng (+8 điểm)</div>
                  <p className="text-slate-300 leading-relaxed mt-0.5">
                    Xem bảng tổng điểm chi tiết, viết ghi chú phản biện (từ 15 ký tự), soạn đoạn văn 5–7 câu kể trải nghiệm của em, tích chọn ít nhất 3 tiêu chí tự rà soát rồi bấm <strong>Tải xuống bài làm (.txt)</strong>.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-slate-900/90 border border-slate-800 rounded-lg p-5 space-y-3">
            <h3 className="font-display text-lg font-bold text-amber-300 flex items-center gap-2">
              <Award className="w-4 h-4" aria-hidden="true" />
              <span>5. Bí quyết đạt tối đa 100 điểm hoạt động</span>
            </h3>
            <div className="space-y-2">
              {SCORE_SUMMARY.map((row) => (
                <div
                  key={row.label}
                  className="p-2.5 rounded-md bg-slate-950 border border-slate-800 flex items-center justify-between gap-3 text-xs"
                >
                  <div>
                    <div className="font-semibold text-slate-100">{row.label}</div>
                    <div className="text-[11px] text-slate-400">{row.note}</div>
                  </div>
                  <span className="font-mono-nums font-bold text-emerald-300 shrink-0">
                    {row.max}
                  </span>
                </div>
              ))}
            </div>
            <div className="pt-1 flex items-center justify-between text-xs text-slate-300">
              <span>Tổng điểm tối đa toàn bài học:</span>
              <strong className="font-mono-nums text-sm text-amber-300">100 / 100 điểm</strong>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
