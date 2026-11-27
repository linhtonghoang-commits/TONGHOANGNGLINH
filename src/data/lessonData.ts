import {
  CriticalPrompt,
  KnowledgeSection,
  LiteraryHotspot,
  Situation,
  TuLayChallenge,
  WordPracticeItem,
} from '../types/lesson';

export const LESSON_META = {
  subject: 'Ngữ văn 6 · Tập 1 (Chân trời sáng tạo)',
  unitTitle: 'Bài 1: Tôi và Các Bạn',
  epigraph: '– Hạnh phúc đi đâu đấy? – Đến chỗ có tình bạn!',
  epigraphSource: 'Ngạn ngữ phương Tây (Trang 10)',
};

export const SITUATIONS: Situation[] = [
  {
    id: 1,
    title: 'Tình huống 1: Tự ngắm mình bên bờ cỏ',
    textSource: 'Văn bản 1: Bài học đường đời đầu tiên (Tô Hoài)',
    pageRef: 'Trang 12 – 14',
    worldZone: 'meadow',
    cameraPreset: {
      position: [-2.4, 2.2, 5.2],
      target: [-1.2, 0.7, 0.2],
    },
    isOpenEnded: false,
    contextPrompt:
      'Dế Mèn mới lớn, ăn uống điều độ nên trở thành chàng dế thanh niên cường tráng: đôi càng mẫm bóng, những cái vuốt nhọn hoắt, đôi cánh dài kín tận chấm đuôi. Trước bà con hàng xóm (chị Cào Cào, anh Gọng Vó), em nhập vai Dế Mèn trong ngôi kể thứ nhất.',
    dialogues: [
      {
        speaker: 'Dế Mèn (ngôi kể thứ nhất)',
        role: 'narrator',
        text: 'Tôi đi đứng oai vệ. Mỗi bước đi, tôi làm điệu dún dẩy các khoeo chân, rung lên rung xuống hai chiếc râu. Tôi tợn lắm. Dám cà khịa với tất cả mọi bà con trong xóm.',
      },
      {
        speaker: 'Dế Mèn (tự nhủ)',
        role: 'character',
        text: 'Không nói, có lẽ họ nể hơn là sợ. Nhưng tôi lại tưởng thế là không ai dám ho he. Tôi càng tưởng tôi là tay ghê gớm, có thể sắp đứng đầu thiên hạ rồi!',
      },
    ],
    rolePrompt:
      'Nhập vai Dế Mèn lúc mới lớn cường tráng bên bờ cỏ: Em sẽ chọn cách ứng xử nào với chị Cào Cào và anh Gọng Vó?',
    choices: [
      {
        id: 's1_c1',
        label: 'Quát mấy chị Cào Cào, ngứa chân ghẹo anh Gọng Vó cho ra oai (Theo nguyên tác)',
        shortTag: 'Kiêu căng · Nguyên tác',
        isCanonical: true,
        tone: 'cautionary',
        outcomeTitle: 'Diễn biến nguyên tác: Sự ngộ nhận tai hại',
        outcomeNarrative:
          'Chị Cào Cào phải núp khuôn mặt trái xoan dưới nhánh cỏ, anh Gọng Vó lấm láp ngơ ngác. Dế Mèn tưởng mọi người sợ mình là tài ba, nhưng chính sự im lặng nhường nhịn của bà con lại che mắt chàng dế xốc nổi.',
        causeEffectAnalysis: {
          cause: 'Tự đắc về ngoại hình cường tráng, nhầm lẫn giữa sự nể nhịn của hàng xóm với nỗi sợ hãi.',
          effect: 'Hình thành thói hung hăng, cà khịa, tự cô lập mình khỏi tình cảm chân thành của xóm giềng.',
          literaryMeaning:
            'Tác giả dùng ngôi kể thứ nhất ("tôi") cùng loạt từ láy gợi hình, gợi thanh (dún dẩy, phành phạch, giòn giã, ngoàm ngoạp) để vừa khắc họa vẻ đẹp khỏe khoắn, vừa bộc lộ nét kiêu ngạo trẻ con của Dế Mèn.',
        },
        relationshipShift: {
          targetPair: 'Dế Mèn ↔ Hàng xóm bờ cỏ',
          statusLabel: 'E dè, xa lánh vì thói cà khịa',
          delta: -1,
        },
        competencyFocus: 'Khiêm tốn',
        sceneAnimation: 'de_men_strut',
      },
      {
        id: 's1_c2',
        label: 'Dùng sức khỏe dẻo dai mở lối cỏ, chào hỏi chan hòa với chị Cào Cào và anh Gọng Vó',
        shortTag: 'Khiêm tốn · Giả định tích cực',
        tone: 'constructive',
        outcomeTitle: 'Hướng rẽ giả định: Sức mạnh đi cùng khiêm nhường',
        outcomeNarrative:
          'Chị Cào Cào vui vẻ trò chuyện, anh Gọng Vó sẵn lòng chia sẻ những câu chuyện dưới đầm nước. Sức trẻ của Dế Mèn không mất đi vẻ oai phong, mà trở thành điểm tựa đáng mến cho cả xóm.',
        causeEffectAnalysis: {
          cause: 'Biết tự hào về sức khỏe nhưng không lấy thế làm cớ bắt nạt kẻ yếu hơn.',
          effect: 'Xây dựng được mạng lưới hàng xóm tin cậy, tránh được tâm lý tự phụ mù quáng.',
          literaryMeaning:
            'So sánh với nguyên tác cho thấy: Tô Hoài cố ý để Dế Mèn mang tính cách xốc nổi ở chương 1 nhằm tạo tiền đề cho sự thức tỉnh và trưởng thành sau biến cố.',
        },
        relationshipShift: {
          targetPair: 'Dế Mèn ↔ Hàng xóm bờ cỏ',
          statusLabel: 'Gắn kết, quý mến lẫn nhau',
          delta: 2,
        },
        competencyFocus: 'Khiêm tốn',
        sceneAnimation: 'de_men_help',
      },
      {
        id: 's1_c3',
        label: 'Chỉ lặng lẽ tập luyện vuốt chân ở bãi cỏ riêng, không giao tiếp với ai',
        shortTag: 'Khép kín · Quan sát',
        tone: 'reflective',
        outcomeTitle: 'Hướng rẽ giả định: Độc lập nhưng thiếu kết nối',
        outcomeNarrative:
          'Dế Mèn không làm phiền bà con, nhưng cũng không hiểu cuộc sống xung quanh. Cuộc sống trở nên đơn điệu vì thiếu sự sẻ chia.',
        causeEffectAnalysis: {
          cause: 'Tránh va chạm nhưng lại khép mình, chưa biết mở lòng với bạn bè.',
          effect: 'Tuy không gây họa ngay nhưng dễ trở nên vô tâm trước khó khăn của người khác.',
          literaryMeaning:
            'Gợi liên hệ tới thông điệp chung của Bài 1: Hạnh phúc đến từ chỗ có tình bạn và sự quan tâm chân thành.',
        },
        relationshipShift: {
          targetPair: 'Dế Mèn ↔ Hàng xóm bờ cỏ',
          statusLabel: 'Xã giao, giữ khoảng cách',
          delta: 0,
        },
        competencyFocus: 'Thấu cảm',
        sceneAnimation: 'default',
      },
    ],
    criticalQuestion:
      'Tại sao Dế Mèn trong phần đầu vừa đáng trách lại vừa có nét đáng thương dưới góc nhìn người kể chuyện ngôi thứ nhất?',
  },
  {
    id: 2,
    title: 'Tình huống 2: Trước hang nông của Dế Choắt',
    textSource: 'Văn bản 1: Bài học đường đời đầu tiên (Tô Hoài)',
    pageRef: 'Trang 14 – 15',
    worldZone: 'meadow',
    cameraPreset: {
      position: [1.6, 1.9, 4.6],
      target: [0.6, 0.55, -0.4],
    },
    isOpenEnded: false,
    contextPrompt:
      'Bên hàng xóm có cái hang của Dế Choắt — chàng dế gầy gò, dài lêu nghêu, cánh ngắn đến giữa lưng như người cởi trần mặc áo gi-lê, ốm đau luôn nên chỉ bới được cái hang nông sát mặt đất. Khi sang chơi, Dế Choắt khẩn khoản nhờ em giúp đỡ.',
    dialogues: [
      {
        speaker: 'Dế Choắt',
        role: 'character',
        text: 'Thưa anh, em cũng muốn khôn nhưng khôn không được. Đụng đến việc là em thở rồi... Anh đã nghĩ thương em như thế thì hay là anh đào giúp cho em một cái ngách sang bên nhà anh, phòng khi tắt lửa tối đèn có đứa nào đến bắt nạt thì em chạy sang...',
      },
      {
        speaker: 'Dế Mèn (ngôi kể thứ nhất)',
        role: 'narrator',
        text: 'Chưa nghe hết câu, tôi đã hếch răng lên, xì một hơi rõ dài. Rồi, với điệu bộ khinh khỉnh...',
      },
    ],
    rolePrompt:
      'Trước lời cầu cứu chân thành của người bạn yếu đuối, em nhập vai Dế Mèn chọn phản ứng nào?',
    choices: [
      {
        id: 's2_c1',
        label: 'Mắng khinh khỉnh: "Chú mày hôi như cú mèo thế này... Đào tổ nông thì cho chết!" (Nguyên tác)',
        shortTag: 'Vô cảm · Nguyên tác',
        isCanonical: true,
        tone: 'cautionary',
        outcomeTitle: 'Diễn biến nguyên tác: Lời từ chối phũ phàng',
        outcomeNarrative:
          'Dế Mèn bỏ về không một chút bận tâm. Dế Choắt ngậm ngùi thu mình trong cái hang nông nguy hiểm. Sự tự đắc khiến Dế Mèn "miệng mình nói tai mình nghe chứ không biết nghe ai".',
        causeEffectAnalysis: {
          cause: 'Tính tự đắc, trịch thượng, chỉ nhìn vào khuyết điểm bề ngoài của bạn mà không thấu cảm hoàn cảnh ốm yếu.',
          effect: 'Dế Choắt mất đi chỗ dựa sinh tồn khi hoạn nạn; còn Dế Mèn lún sâu vào sự ích kỉ.',
          literaryMeaning:
            'Thành ngữ "tắt lửa tối đèn" và "hôi như cú mèo" đối lập hai thái độ sống: tình nghĩa láng giềng chân thành >< sự khinh miệt lạnh lùng.',
        },
        relationshipShift: {
          targetPair: 'Dế Mèn ↔ Dế Choắt',
          statusLabel: 'Khinh thường · Rạn nứt',
          delta: -2,
        },
        competencyFocus: 'Thấu cảm',
        sceneAnimation: 'de_men_strut',
      },
      {
        id: 's2_c2',
        label: 'Lắng nghe hết câu và dùng đôi càng khỏe đào giúp Dế Choắt một ngách thông hang an toàn',
        shortTag: 'Nhân ái · Tương trợ',
        tone: 'constructive',
        outcomeTitle: 'Hướng rẽ giả định: Ngách thông của tình bạn',
        outcomeNarrative:
          'Chỉ mất một buổi chiều, chiếc ngách nối liền hai hang hoàn thành. Dế Choắt rưng rưng cảm ơn, còn Dế Mèn lần đầu cảm nhận niềm vui khi dùng sức mạnh giúp đỡ người yếu thế.',
        causeEffectAnalysis: {
          cause: 'Biết lắng nghe và sẻ chia với hoàn cảnh "nghèo sức" của bạn hàng xóm.',
          effect: 'Tạo nên lối thoát hiểm an toàn cho cả hai trước các mối nguy trên bãi cỏ (chim Cắt, chị Cốc).',
          literaryMeaning:
            'Thể hiện trực tiếp phẩm chất nhân ái, tôn trọng sự khác biệt trong mục tiêu Bài 1.',
        },
        relationshipShift: {
          targetPair: 'Dế Mèn ↔ Dế Choắt',
          statusLabel: 'Tin cậy · Đùm bọc',
          delta: 2,
        },
        competencyFocus: 'Thấu cảm',
        sceneAnimation: 'de_men_help',
      },
      {
        id: 's2_c3',
        label: 'Chưa đào thông sang nhà mình ngay nhưng hướng dẫn và cùng Choắt gia cố cửa hang sâu hơn',
        shortTag: 'Thận trọng · Hỗ trợ vừa sức',
        tone: 'reflective',
        outcomeTitle: 'Hướng rẽ giả định: Giúp bạn tự lập an toàn',
        outcomeNarrative:
          'Dế Mèn giữ không gian riêng nhưng vẫn tận tình chỉ cách khoét ngách phụ và che chắn cửa hang bằng cỏ khô. Dế Choắt thấy ấm lòng vì được tôn trọng.',
        causeEffectAnalysis: {
          cause: 'Góp ý thẳng thắn về mối nguy hiểm nhưng kèm hành động hỗ trợ thực tế thay vì chế giễu.',
          effect: 'Giúp bạn cải thiện nơi ở và giữ được lòng tự trọng.',
          literaryMeaning:
            'Cho thấy lời khuyên chỉ có giá trị khi đi kèm thái độ tôn trọng và thiện chí giúp đỡ.',
        },
        relationshipShift: {
          targetPair: 'Dế Mèn ↔ Dế Choắt',
          statusLabel: 'Tôn trọng · Hòa nhã',
          delta: 1,
        },
        competencyFocus: 'Trách nhiệm',
        sceneAnimation: 'de_men_help',
      },
    ],
    criticalQuestion:
      'Vì sao lời khuyên đúng của Dế Mèn ("hang nông rất nguy hiểm") lại trở nên đáng ghét trong mắt người đọc?',
  },
  {
    id: 3,
    title: 'Tình huống 3: Chiều bên đầm nước — Bóng chị Cốc',
    textSource: 'Văn bản 1: Bài học đường đời đầu tiên (Tô Hoài)',
    pageRef: 'Trang 16 – 18',
    worldZone: 'meadow',
    cameraPreset: {
      position: [0.2, 2.6, 5.8],
      target: [0.2, 0.9, -1.2],
    },
    isOpenEnded: false,
    contextPrompt:
      'Một buổi chiều sau trận mưa lớn, chị Cốc từ dưới mặt nước bay lên đậu gần hang. Dế Mèn nổi tính nghịch ranh rủ Dế Choắt trêu chị Cốc. Dế Choắt hoảng hốt van xin: "Em xin vái cả sáu tay. Anh đừng trêu vào... Anh phải sợ..."',
    dialogues: [
      {
        speaker: 'Dế Choắt',
        role: 'character',
        text: 'Thôi thôi... hừ hừ... Em xin vái cả sáu tay. Anh đừng trêu vào... Anh phải sợ...',
      },
      {
        speaker: 'Dế Mèn',
        role: 'character',
        text: 'Sợ gì? Mày bảo tao sợ cái gì? Mày bảo tao còn biết sợ ai hơn tao nữa! Giương mắt ra xem tao trêu con mụ Cốc đây này.',
      },
    ],
    rolePrompt:
      'Giây phút quyết định bên bờ đầm: Khi Dế Choắt đã can ngăn hết lời, em nhập vai Dế Mèn làm gì tiếp theo?',
    choices: [
      {
        id: 's3_c1',
        label: 'Hát véo von "Vặt lông cái Cốc cho tao..." rồi chui tọt vào hang nằm khểnh (Nguyên tác)',
        shortTag: 'Trò nghịch ranh · Nguyên tác',
        isCanonical: true,
        tone: 'cautionary',
        outcomeTitle: 'Bi kịch nguyên tác: Cái giá của sự ngông cuồng',
        outcomeNarrative:
          'Chị Cốc nổi giận, không thấy Dế Mèn nhưng thấy Dế Choắt loay hoay ở cửa hang. Mỏ sắt giáng xuống khiến Dế Choắt quẹo xương sống, thoi thóp. Trước khi mất, Choắt nhắn nhủ: "Ở đời mà có thói hung hăng bậy bạ, có óc mà không biết nghĩ, sớm muộn rồi cũng mang vạ vào mình đấy."',
        causeEffectAnalysis: {
          cause: 'Tính nghịch ranh bất chấp hậu quả và hành động ích kỉ chui tọt vào hang trốn tránh trách nhiệm.',
          effect: 'Gây ra cái chết thương tâm cho Dế Choắt vô tội; để lại nỗi ân hận suốt đời cho Dế Mèn.',
          literaryMeaning:
            'Đây là bước ngoặt thức tỉnh lương tâm của Dế Mèn. Đứng lặng bên nấm mộ cỏ bùm tum, Mèn mới thật sự hiểu thế nào là "bài học đường đời đầu tiên".',
        },
        relationshipShift: {
          targetPair: 'Dế Mèn ↔ Dế Choắt',
          statusLabel: 'Ân hận muộn màng trước nấm mộ',
          delta: -2,
        },
        competencyFocus: 'Trách nhiệm',
        sceneAnimation: 'chi_coc_strike',
      },
      {
        id: 's3_c2',
        label: 'Chợt tỉnh ngộ trước lời can của Choắt, bỏ ý định trêu chọc và cùng bạn rút vào hang an toàn',
        shortTag: 'Biết dừng đúng lúc · Tôn trọng lời khuyên',
        tone: 'constructive',
        outcomeTitle: 'Hướng rẽ giả định: Lắng nghe cứu một sinh mạng',
        outcomeNarrative:
          'Chị Cốc rỉa lông cánh xong rồi lặng lẽ bay xuống đầm nước. Cả Dế Mèn và Dế Choắt đều bình an. Mèn nhận ra sự can ngăn của Choắt không phải nhút nhát, mà là sự khôn ngoan biết lượng sức.',
        causeEffectAnalysis: {
          cause: 'Biết kiềm chế cái tôi hiếu thắng và lắng nghe lời cảnh báo của người khác.',
          effect: 'Ngăn chặn hoàn toàn tai họa thảm khốc, giữ trọn tình bạn và sinh mạng.',
          literaryMeaning:
            'Nhắc ta nhớ bài học trong văn bản: "có óc mà phải biết nghĩ" trước khi hành động.',
        },
        relationshipShift: {
          targetPair: 'Dế Mèn ↔ Dế Choắt',
          statusLabel: 'Bình an · Biết lắng nghe nhau',
          delta: 2,
        },
        competencyFocus: 'Trách nhiệm',
        sceneAnimation: 'de_men_apologize',
      },
      {
        id: 's3_c3',
        label: 'Nếu đã lỡ cất tiếng trêu khiến chị Cốc giận, dũng cảm đứng ra nhận lỗi thay vì đẩy họa cho bạn',
        shortTag: 'Dám làm dám chịu',
        tone: 'reflective',
        outcomeTitle: 'Hướng rẽ giả định: Đứng ra nhận trách nhiệm',
        outcomeNarrative:
          'Dế Mèn không trốn vào hang mà vội lên tiếng xin lỗi và nhận phần lỗi về mình để bảo vệ Dế Choắt khỏi cơn giận của chị Cốc. Dù gặp nguy hiểm, Mèn giữ được danh dự và sự trung thực.',
        causeEffectAnalysis: {
          cause: 'Nhận thức được sai lầm ngay lập tức và không hèn nhát trốn tránh để bạn chịu trận thay.',
          effect: 'Bảo vệ bạn vô tội, thể hiện trách nhiệm với hành vi mình gây ra.',
          literaryMeaning:
            'Đối chiếu sắc nét với câu văn trong SGK: "Một tai họa đến mà đứa ích kỉ thì không thể biết trước được."',
        },
        relationshipShift: {
          targetPair: 'Dế Mèn ↔ Dế Choắt',
          statusLabel: 'Bảo vệ bạn · Có trách nhiệm',
          delta: 1,
        },
        competencyFocus: 'Trách nhiệm',
        sceneAnimation: 'de_men_apologize',
      },
    ],
    criticalQuestion:
      'Vì sao trước khi nhắm mắt, Dế Choắt không trách móc mà lại khuyên Dế Mèn bằng sự bao dung?',
  },
  {
    id: 4,
    title: 'Tình huống 4: Dưới cây táo — Bí mật của sự "cảm hoá"',
    textSource: 'Văn bản 2: Nếu cậu muốn có một người bạn... (Saint-Exupéry)',
    pageRef: 'Trang 21 – 23',
    worldZone: 'wheatfield',
    cameraPreset: {
      position: [0.5, 2.2, 5.8],
      target: [0.0, 0.9, 0.0],
    },
    isOpenEnded: false,
    contextPrompt:
      'Trên Trái Đất, Hoàng tử bé buồn bã vì tưởng bông hồng của mình chỉ là một bông hoa tầm thường giữa vườn hồng. Đúng lúc ấy, một con cáo xuất hiện dưới cây táo bên đồng lúa mì vàng óng và xin cậu: "Bạn làm ơn... cảm hoá mình đi!"',
    dialogues: [
      {
        speaker: 'Hoàng tử bé',
        role: 'character',
        text: 'Mình muốn lắm, nhưng mình không có thời gian. Mình còn phải đi kiếm bạn bè và tìm hiểu nhiều thứ. Cần phải làm sao?',
      },
      {
        speaker: 'Con cáo',
        role: 'character',
        text: 'Người ta chỉ hiểu những gì họ đã cảm hoá. Cần phải rất kiên nhẫn. Lời nói là nguồn gốc của mọi sự hiểu lầm...',
      },
    ],
    rolePrompt:
      'Nhập vai Hoàng tử bé muốn kết bạn với Con cáo: Em sẽ làm theo cách nào để "cảm hoá" người bạn mới?',
    choices: [
      {
        id: 's4_c1',
        label: 'Ngồi xa một chút trên cỏ, lặng lẽ không nói gì, mỗi ngày lại xích lại gần hơn (Nguyên tác)',
        shortTag: 'Kiên nhẫn · Cảm hoá',
        isCanonical: true,
        tone: 'constructive',
        outcomeTitle: 'Phép màu của sự kiên nhẫn',
        outcomeNarrative:
          'Mỗi ngày qua đi, khoảng cách thu hẹp dần. Cáo không còn trốn vào hang khi nghe tiếng bước chân của cậu, mà thấy tiếng bước chân ấy "như là tiếng nhạc" và yêu thêm sắc vàng của đồng lúa mì vì nó gợi nhớ mái tóc vàng óng của Hoàng tử bé.',
        causeEffectAnalysis: {
          cause: 'Dành thời gian, sự tôn trọng không gian riêng và sự kiên nhẫn chân thành.',
          effect: 'Hai cá thể xa lạ giữa "trăm nghìn cậu bé" và "trăm nghìn con cáo" trở thành duy nhất trên đời của nhau.',
          literaryMeaning:
            '"Cảm hoá" (apprivoisé) trong tác phẩm là làm cho gần gũi hơn, tạo nên sự gắn kết sâu sắc bằng tình cảm tự nguyện và kiên trì.',
        },
        relationshipShift: {
          targetPair: 'Hoàng tử bé ↔ Con cáo',
          statusLabel: 'Cảm hoá · Duy nhất trên đời',
          delta: 2,
        },
        competencyFocus: 'Thấu cảm',
        sceneAnimation: 'fox_approach',
      },
      {
        id: 's4_c2',
        label: 'Chạy ùa tới vuốt ve ngay và hỏi dồn dập thật nhiều câu để nhanh chóng thân thiết',
        shortTag: 'Nóng vội · Thiếu kiên nhẫn',
        tone: 'cautionary',
        outcomeTitle: 'Khi vội vàng gây hiểu lầm',
        outcomeNarrative:
          'Con cáo giật mình thụt lùi về phía bụi cây. Giống như tiếng bước chân của thợ săn, sự vội vã không chờ đợi khiến cáo cảnh giác và thu mình lại.',
        causeEffectAnalysis: {
          cause: 'Nóng vội, chỉ muốn nhận kết quả tình bạn ngay mà không bỏ thời gian lắng nghe.',
          effect: 'Tạo ra rào cản sợ hãi; đúng như cáo nói: "Lời nói là nguồn gốc của mọi sự hiểu lầm".',
          literaryMeaning:
            'Tình bạn đích thực không thể cưỡng ép hay đốt cháy giai đoạn; nó cần thời gian nuôi dưỡng.',
        },
        relationshipShift: {
          targetPair: 'Hoàng tử bé ↔ Con cáo',
          statusLabel: 'Cảnh giác · Xa cách',
          delta: -1,
        },
        competencyFocus: 'Khiêm tốn',
        sceneAnimation: 'fox_retreat',
      },
      {
        id: 's4_c3',
        label: 'Từ chối vì bận đi tìm thật nhiều người bạn khác cho đủ số đông',
        shortTag: 'Bỏ lỡ · Hời hợt',
        tone: 'reflective',
        outcomeTitle: 'Đi qua trăm người mà vẫn cô đơn',
        outcomeNarrative:
          'Hoàng tử bé tiếp tục hành trình nhưng vẫn thấy lạc lõng giữa vườn năm nghìn bông hồng giống hệt nhau, không hiểu điều gì khiến bông hồng ở hành tinh mình trở nên đặc biệt.',
        causeEffectAnalysis: {
          cause: 'Chạy theo số lượng mối quan hệ bề nổi thay vì chiều sâu gắn kết.',
          effect: 'Không khám phá được bí mật "chính thời gian bạn bỏ ra cho bông hồng mới làm nó quan trọng".',
          literaryMeaning:
            'Làm nổi bật triết lí của Saint-Exupéry: Giá trị của tình bạn nằm ở chất lượng sự gắn bó, không phải số lượng.',
        },
        relationshipShift: {
          targetPair: 'Hoàng tử bé ↔ Con cáo',
          statusLabel: 'Người dưng thoáng qua',
          delta: 0,
        },
        competencyFocus: 'Tư duy phản biện',
        sceneAnimation: 'default',
      },
    ],
    criticalQuestion:
      'Vì sao con cáo lại nói: "Lời nói là nguồn gốc của mọi sự hiểu lầm"? Điều đó có đúng trong giao tiếp bạn bè hàng ngày không?',
  },
  {
    id: 5,
    title: 'Tình huống 5: Giờ chia tay — Điều cốt lõi vô hình',
    textSource: 'Văn bản 2: Nếu cậu muốn có một người bạn... (Saint-Exupéry)',
    pageRef: 'Trang 24 – 25',
    worldZone: 'wheatfield',
    cameraPreset: {
      position: [-1.8, 1.9, 4.9],
      target: [0.0, 0.85, 0.0],
    },
    isOpenEnded: true,
    contextPrompt:
      'Tình huống mở (Nhiều cách lập luận hợp lí): Sau khi được cảm hoá, đến lúc Hoàng tử bé phải lên đường. Con cáo nói: "A!... Mình sẽ khóc mất." Khi Hoàng tử bé lo mình làm bạn đau lòng và hỏi bạn có được gì không, cáo đáp: "Mình được chứ, bởi vì còn có màu lúa mì."',
    dialogues: [
      {
        speaker: 'Con cáo',
        role: 'character',
        text: 'Đây là bí mật của mình. Rất đơn giản: người ta chỉ thấy rõ với trái tim. Điều cốt lõi vô hình trong mắt trần.',
      },
      {
        speaker: 'Con cáo',
        role: 'character',
        text: 'Bạn có trách nhiệm mãi mãi với những gì bạn đã cảm hoá. Bạn có trách nhiệm với bông hồng của bạn...',
      },
    ],
    rolePrompt:
      'Theo góc nhìn suy ngẫm của em, vì sao Con cáo không hề hối tiếc khi được cảm hoá dù biết chắc sẽ phải khóc lúc chia tay?',
    choices: [
      {
        id: 's5_c1',
        label: 'Vì từ nay thế giới quanh cáo có thêm ý nghĩa: màu lúa mì vàng luôn gợi nhắc kí ức đẹp về bạn',
        shortTag: 'Góc nhìn 1 · Sắc màu kí ức',
        tone: 'constructive',
        outcomeTitle: 'Cách lí giải hợp lí: Đời sống được chiếu sáng',
        outcomeNarrative:
          'Trước kia đồng lúa mì chẳng có ích gì với cáo vì cáo không ăn bánh mì. Nay nhìn lúa mì vàng óng, cáo nghe tiếng gió hát và nhớ tới mái tóc vàng của Hoàng tử bé. Kỉ niệm đẹp làm cuộc sống phong phú mãi mãi.',
        causeEffectAnalysis: {
          cause: 'Tình bạn thổi hồn và ý nghĩa vào những sự vật bình dị xung quanh.',
          effect: 'Dù bạn đi xa, niềm vui từng có vẫn hiện diện trong từng cảnh vật quen thuộc.',
          literaryMeaning:
            'Phản ánh trực tiếp câu nói trong SGK: "nếu bạn cảm hoá mình, xem như đời mình đã được chiếu sáng."',
        },
        relationshipShift: {
          targetPair: 'Hoàng tử bé ↔ Con cáo',
          statusLabel: 'Tri kỉ qua sắc màu lúa mì',
          delta: 2,
        },
        competencyFocus: 'Tư duy phản biện',
        sceneAnimation: 'fox_approach',
      },
      {
        id: 's5_c2',
        label: 'Vì nhờ cảm hoá, cả hai học được cách "nhìn bằng trái tim" và hiểu giá trị của trách nhiệm',
        shortTag: 'Góc nhìn 2 · Trái tim & Trách nhiệm',
        tone: 'reflective',
        outcomeTitle: 'Cách lí giải hợp lí: Trưởng thành từ sự gắn kết',
        outcomeNarrative:
          'Hoàng tử bé nhận ra bông hồng ở hành tinh mình là duy nhất không phải vì hình dáng, mà vì cậu đã chăm sóc nó. Nỗi buồn chia li giúp nhận thức sâu sắc hơn về trách nhiệm với người mình yêu thương.',
        causeEffectAnalysis: {
          cause: 'Nhìn nhận giá trị con người và tình bạn bằng sự thấu hiểu từ trái tim chứ không bằng "mắt trần".',
          effect: 'Biến tình cảm thoáng qua thành trách nhiệm lâu dài với người thân, bạn bè.',
          literaryMeaning:
            'Khắc sâu câu nói mà Hoàng tử bé lặp lại "để cho nhớ": "Điều cốt lõi vô hình trong mắt trần" và "Mình có trách nhiệm với bông hồng của mình".',
        },
        relationshipShift: {
          targetPair: 'Hoàng tử bé ↔ Bông hồng & Cáo',
          statusLabel: 'Thức tỉnh trách nhiệm yêu thương',
          delta: 2,
        },
        competencyFocus: 'Trách nhiệm',
        sceneAnimation: 'fox_approach',
      },
      {
        id: 's5_c3',
        label: 'Vì nỗi buồn khi chia tay chứng tỏ tình bạn ấy là thật, đáng giá hơn cuộc sống đơn điệu vô cảm',
        shortTag: 'Góc nhìn 3 · Vượt lên sự đơn điệu',
        tone: 'constructive',
        outcomeTitle: 'Cách lí giải hợp lí: Hạnh phúc đích thực',
        outcomeNarrative:
          'Trước khi gặp Hoàng tử bé, cáo sống đơn điệu: săn gà, bị con người săn, ngày nào cũng giống ngày nào. Giọt nước mắt lúc chia tay chính là bằng chứng rằng cáo đã sống một tình bạn chân thật và ý nghĩa.',
        causeEffectAnalysis: {
          cause: 'Chấp nhận cả niềm vui lẫn nỗi buồn của sự gắn bó thay vì khép lòng để khỏi đau.',
          effect: 'Tâm hồn trở nên sâu sắc và nhân hậu hơn.',
          literaryMeaning:
            'Cả 3 cách lập luận trên đều bám sát văn bản và được khuyến khích thảo luận cởi mở trong giờ Ngữ văn!',
        },
        relationshipShift: {
          targetPair: 'Hoàng tử bé ↔ Con cáo',
          statusLabel: 'Gắn kết sâu sắc vượt khoảng cách',
          delta: 2,
        },
        competencyFocus: 'Thấu cảm',
        sceneAnimation: 'fox_approach',
      },
    ],
    criticalQuestion:
      'Trong cuộc sống hiện đại, điều gì giúp một người bạn trở nên "duy nhất" đối với em dù xung quanh có rất nhiều người?',
  },
  {
    id: 6,
    title: 'Tình huống 6: Góc sân trường — Khi thấy bạn bị bắt nạt',
    textSource: 'Văn bản 3: Bắt nạt (Thơ Nguyễn Thế Hoàng Linh)',
    pageRef: 'Trang 27 – 28',
    worldZone: 'porch',
    cameraPreset: {
      position: [-2.6, 2.0, 5.4],
      target: [-0.8, 0.85, 0.0],
    },
    isOpenEnded: true,
    contextPrompt:
      'Trong giờ ra chơi ở sân trường, một bạn nhỏ nhút nhát ("giống thỏ non") đang bị nhóm bạn lớn hơn vây quanh trêu chọc, giấu cặp sách. Em nhớ tới giọng thơ hồn nhiên mà thẳng thắn của nhân vật "tớ" trong bài thơ Bắt nạt.',
    dialogues: [
      {
        speaker: 'Nhân vật "tớ" (Bài thơ Bắt nạt)',
        role: 'character',
        text: 'Những bạn nào nhút nhát / Thì là giống thỏ non / Trông đáng yêu đấy chứ / Sao không yêu, lại còn...?',
      },
      {
        speaker: 'Nhân vật "tớ" (Bài thơ Bắt nạt)',
        role: 'character',
        text: 'Sao không ăn mù tạt / Đối diện thử thách đi? / Thử kẻ yếu làm gì / Sao không trêu mù tạt?',
      },
    ],
    rolePrompt:
      'Nhập vai nhân vật "tớ" chứng kiến cảnh bạn bị bắt nạt: Em chọn cách ứng xử nào để vừa an toàn, vừa bảo vệ lẽ phải?',
    choices: [
      {
        id: 's6_c1',
        label: 'Lên tiếng thẳng thắn mà hài hước để bênh vực bạn, nhắc nhóm bạn bắt nạt dừng lại',
        shortTag: 'Thẳng thắn · Bao dung',
        tone: 'constructive',
        outcomeTitle: 'Tiếng nói dũng cảm và nhân ái',
        outcomeNarrative:
          'Không dùng bạo lực đáp trả bạo lực, thái độ điềm tĩnh, hài hước mà kiên quyết ("Bắt nạt là xấu lắm... Nếu cần bắt nạt thì đến gặp tớ ngay!") giúp giải tỏa căng thẳng và khiến nhóm trêu chọc tự thấy xấu hổ.',
        causeEffectAnalysis: {
          cause: 'Dám đứng về phía người yếu thế bằng thái độ văn minh, không hùa theo đám đông.',
          effect: 'Bạn nhút nhát thấy được chở che; bầu không khí sân trường trở nên an toàn hơn.',
          literaryMeaning:
            'Điệp ngữ "Đừng bắt nạt" lặp lại nhiều lần trong bài thơ như một lời nhắc nhở thiết tha trên khắp trái đất tròn.',
        },
        relationshipShift: {
          targetPair: 'Nhân vật "tớ" ↔ Bạn nhút nhát (Thỏ non)',
          statusLabel: 'Bảo vệ · Sát cánh bên nhau',
          delta: 2,
        },
        competencyFocus: 'Trách nhiệm',
        sceneAnimation: 'empathy_circle',
      },
      {
        id: 's6_c2',
        label: 'Kéo bạn nhút nhát ra khỏi vòng vây, rủ tham gia chơi hát/nhảy vui vẻ và báo thầy cô nếu sự việc tái diễn',
        shortTag: 'Khéo léo · Kết nối cộng đồng',
        tone: 'constructive',
        outcomeTitle: 'Giải pháp an toàn và bền vững',
        outcomeNarrative:
          'Thay vì đối đầu tay đôi nguy hiểm, em nhanh trí tách bạn ra khỏi tình huống xấu, rủ bạn tham gia hoạt động lành mạnh ("học hát, nhảy híp-hóp cho hay") và nhờ sự hỗ trợ của thầy cô giáo.',
        causeEffectAnalysis: {
          cause: 'Kết hợp sự quan tâm bạn bè với giải pháp bảo vệ an toàn học đường đúng cách.',
          effect: 'Bạn nhút nhát tự tin hòa nhập, đồng thời hành vi bắt nạt được ngăn chặn tận gốc.',
          literaryMeaning:
            'Bài thơ gợi mở lối sống tích cực: dùng thời gian để học hỏi, vui chơi lành mạnh thay vì "bắt nạt dễ lây".',
        },
        relationshipShift: {
          targetPair: 'Nhân vật "tớ" ↔ Bạn nhút nhát (Thỏ non)',
          statusLabel: 'Tin tưởng · Hòa nhập',
          delta: 2,
        },
        competencyFocus: 'Thấu cảm',
        sceneAnimation: 'empathy_circle',
      },
      {
        id: 's6_c3',
        label: 'Im lặng bỏ đi hoặc đứng cười cho qua chuyện vì nghĩ không liên quan đến mình',
        shortTag: 'Thờ ơ · Bàng quan',
        tone: 'cautionary',
        outcomeTitle: 'Khi sự im lặng tiếp tay cho thói xấu',
        outcomeNarrative:
          'Bạn nhỏ nhút nhát càng thu mình sợ hãi hơn. Nhóm bắt nạt thấy không ai phản đối nên tiếp tục lấn tới. "Bắt nạt rất hôi" và dễ lây lan khi mọi người đều im lặng.',
        causeEffectAnalysis: {
          cause: 'Tâm lý e ngại, thờ ơ trước nỗi đau của bạn bè xung quanh.',
          effect: 'Làm tổn thương bạn và khiến môi trường lớp học thiếu an toàn.',
          literaryMeaning:
            'Gợi nhớ bài học từ Dế Mèn: Sự vô tâm trước nỗi sợ của kẻ yếu có thể dẫn tới hậu quả khôn lường.',
        },
        relationshipShift: {
          targetPair: 'Nhân vật "tớ" ↔ Bạn nhút nhát (Thỏ non)',
          statusLabel: 'Cô lập · Tổn thương',
          delta: -2,
        },
        competencyFocus: 'Trách nhiệm',
        sceneAnimation: 'default',
      },
    ],
    criticalQuestion:
      'Tại sao tác giả Nguyễn Thế Hoàng Linh lại nói về một vấn đề buồn (bắt nạt) bằng giọng điệu hài hước, ngộ nghĩnh ("ăn mù tạt", "nhảy híp-hóp", "rất hôi")?',
  },
  {
    id: 7,
    title: 'Tình huống 7: Dưới mái tôn ngày mưa — Nắng sau những ngày mưa',
    textSource: 'Thực hành đọc: Những người bạn (Trích Tôi là Bê-tô, Nguyễn Nhật Ánh)',
    pageRef: 'Trang 34 – 37',
    worldZone: 'porch',
    cameraPreset: {
      position: [2.2, 1.85, 5.2],
      target: [1.0, 0.75, -0.3],
    },
    isOpenEnded: true,
    contextPrompt:
      'Chú chó Bê-tô có hai người bạn rất khác nhau: Lai-ca nghịch ngợm (rủ gặm dép, ăn cắp xà phòng, nhảy chồm chồm khiến Bê-tô hay bị mắng) và Bi-nô thông thái (dẫn Bê-tô chui dưới chạn thức ăn nghe mưa mái tôn "Rầm rầm" rồi ngắm nắng ló rạng sau mưa).',
    dialogues: [
      {
        speaker: 'Bi-nô',
        role: 'character',
        text: 'Mày sao thế? Sợ à? Sợ nhưng mà thích chứ? Ngay cả trong những ngày mưa, nếu ta chịu mở ra mọi giác quan như một ngôi nhà mở tung các cửa sổ, ta cũng sẽ đón nhận được những cảm xúc tuyệt vời!',
      },
      {
        speaker: 'Bê-tô (ngôi kể thứ nhất)',
        role: 'narrator',
        text: 'Một đứa bạn như Lai-ca là một đứa bạn hấp dẫn. Nhưng một đứa bạn thông thái cũng hấp dẫn không kém. Lúc đó, hẳn là bạn cũng đang nhìn thấy nắng sau những ngày mưa.',
      },
    ],
    rolePrompt:
      'Tổng kết hành trình tình bạn: Khi bạn bè quanh ta có tính cách khác biệt nhau (người sôi nổi nghịch ngợm, người trầm tĩnh sâu sắc), em chọn cách nhìn nhận nào?',
    choices: [
      {
        id: 's7_c1',
        label: 'Trân trọng cả hai: Lai-ca đem lại niềm vui hồn nhiên, Bi-nô mở ra chiều sâu cảm nhận cuộc sống',
        shortTag: 'Tôn trọng sự khác biệt',
        tone: 'constructive',
        outcomeTitle: 'Bức tranh tình bạn đa sắc màu',
        outcomeNarrative:
          'Mưa tạnh, mặt trời ló ra sau áng mây như gương mặt rực rỡ. Bê-tô nhận ra mỗi người bạn là một thế giới riêng: ngay cả khi hình ảnh hoàn hảo về Lai-ca có sứt mẻ vì trò nghịch ngợm, Bê-tô vẫn "không tìm thấy lí do gì để không yêu những mảnh vỡ đó".',
        causeEffectAnalysis: {
          cause: 'Biết đón nhận cả ưu điểm lẫn nét ngây ngô khác biệt của từng người bạn.',
          effect: 'Tâm hồn trở nên rộng mở, thấy hạnh phúc từ những điều giản dị nhất như tiếng chim gù hay mùi đất ẩm sau mưa.',
          literaryMeaning:
            'Khép lại trọn vẹn chủ đề Bài 1: "Nhân ái, chan hoà, khiêm tốn; trân trọng tình bạn, tôn trọng sự khác biệt."',
        },
        relationshipShift: {
          targetPair: 'Bê-tô ↔ Lai-ca & Bi-nô',
          statusLabel: 'Gắn bó · Đa sắc màu',
          delta: 2,
        },
        competencyFocus: 'Thấu cảm',
        sceneAnimation: 'rain_to_sun',
      },
      {
        id: 's7_c2',
        label: 'Chỉ kết bạn với những người thông thái giống Bi-nô, tránh xa những bạn tinh nghịch như Lai-ca',
        shortTag: 'Kén chọn · Thiên lệch',
        tone: 'reflective',
        outcomeTitle: 'Đánh mất một góc tuổi thơ hồn nhiên',
        outcomeNarrative:
          'Cuộc sống có thêm những suy tư sâu lắng nhưng thiếu đi tiếng cười rộn rã và sự đồng điệu tự nhiên thuở ban đầu. Không ai hoàn hảo tuyệt đối, và tình bạn cần sự bao dung.',
        causeEffectAnalysis: {
          cause: 'Đòi hỏi bạn bè phải tuân theo một khuôn mẫu duy nhất.',
          effect: 'Thu hẹp cơ hội giao tiếp và học cách bao dung với khuyết điểm nhỏ của bạn.',
          literaryMeaning:
            'So sánh với Hoàng tử bé: Ngay cả bông hồng kiêu kì hay chú cún Lai-ca tinh nghịch vẫn xứng đáng được yêu thương bằng trái tim.',
        },
        relationshipShift: {
          targetPair: 'Bê-tô ↔ Lai-ca & Bi-nô',
          statusLabel: 'Thân Bi-nô · Xa Lai-ca',
          delta: 0,
        },
        competencyFocus: 'Tư duy phản biện',
        sceneAnimation: 'rain_to_sun',
      },
      {
        id: 's7_c3',
        label: 'Học hỏi sự sâu sắc của Bi-nô để đồng thời giúp Lai-ca nhận ra giới hạn của những trò nghịch ngợm',
        shortTag: 'Cân bằng · Cùng tiến bộ',
        tone: 'constructive',
        outcomeTitle: 'Tình bạn giúp nhau hoàn thiện',
        outcomeNarrative:
          'Bê-tô vừa giữ trọn thiện cảm dành cho Lai-ca, vừa biết rủ Lai-ca cùng lắng nghe thiên nhiên sau mưa bên cạnh Bi-nô. Cả ba cùng trưởng thành và mang lại niềm vui cho nhau.',
        causeEffectAnalysis: {
          cause: 'Biết tiếp thu điều hay từ mỗi người bạn để tự hoàn thiện bản thân và lan tỏa tích cực.',
          effect: 'Tạo nên nhóm bạn bổ trợ lẫn nhau hài hòa.',
          literaryMeaning:
            'Liên hệ câu hỏi trang 33 SGK: "Hãy kể về một thay đổi tích cực của bản thân mà em có được nhờ tình bạn."',
        },
        relationshipShift: {
          targetPair: 'Bê-tô ↔ Lai-ca & Bi-nô',
          statusLabel: 'Cùng trưởng thành',
          delta: 2,
        },
        competencyFocus: 'Khiêm tốn',
        sceneAnimation: 'rain_to_sun',
      },
    ],
    criticalQuestion:
      'Cụm từ "nhìn thấy nắng sau những ngày mưa" trong đoạn trích Tôi là Bê-tô mang ý nghĩa gì đối với tâm hồn tuổi thơ?',
  },
];

export const LITERARY_HOTSPOTS: LiteraryHotspot[] = [
  {
    id: 'hs_de_men',
    worldZone: 'meadow',
    situationIds: [1, 2, 3],
    title: 'Dế Mèn — Hình dáng & Ngôn ngữ kể chuyện',
    category: 'Nhân vật truyện đồng thoại',
    position: [-1.2, 1.35, 0.2],
    quote:
      '"Đôi càng tôi mẫm bóng. Những cái vuốt ở chân, ở khoeo cứ cứng dần và nhọn hoắt... Hai cái răng đen nhánh lúc nào cũng nhai ngoàm ngoạp như hai lưỡi liềm máy làm việc."',
    analysis:
      'Tô Hoài kết hợp quan sát tinh tế đặc tính loài vật với nhân hoá (điệu bộ "trịnh trọng và khoan thai đưa cả hai chân lên vuốt râu", "cho ra kiểu cách con nhà võ"). Người kể chuyện ngôi thứ nhất ("tôi") giúp bộc lộ trực tiếp tâm lí tự đắc ban đầu và nỗi ân hận chân thành về sau.',
    languageNote: 'Từ láy giàu sức gợi: mẫm bóng, phành phạch, giòn giã, dún dẩy, ngoàm ngoạp.',
  },
  {
    id: 'hs_de_choat',
    worldZone: 'meadow',
    situationIds: [1, 2, 3],
    title: 'Dế Choắt & Cái hang nông sát đất',
    category: 'Chi tiết tương phản',
    position: [1.1, 1.0, -0.45],
    quote:
      '"Cánh chỉ ngắn củn đến giữa lưng, hở cả mạng sườn như người cởi trần mặc áo gi-lê. Đôi càng bè bè, nặng nề... có một cái hang ở cũng chỉ bới nông sát mặt đất."',
    analysis:
      'Chi tiết chiếc áo gi-lê và cái hang nông khắc họa số phận yếu ớt, tội nghiệp của Dế Choắt — đối lập hoàn toàn với Dế Mèn. Tuy yếu ớt về thể chất, Choắt lại tỉnh táo, biết lo xa và giàu lòng vị tha.',
    languageNote: 'Biện pháp tu từ so sánh: "như người cởi trần mặc áo gi-lê", "như một gã nghiện thuốc phiện".',
  },
  {
    id: 'hs_chi_coc',
    worldZone: 'meadow',
    situationIds: [3],
    title: 'Chị Cốc & Chiếc mỏ như cái dùi sắt',
    category: 'Nút thắt cốt truyện',
    position: [0.4, 2.05, -2.1],
    quote:
      '"Mỗi câu \'Chối này\' chị Cốc lại giáng một mỏ xuống. Mỏ Cốc như cái dùi sắt, chọc xuyên cả đất."',
    analysis:
      'Phép so sánh "mỏ Cốc như cái dùi sắt" tô đậm sức mạnh hung dữ và hậu quả khủng khiếp do trò đùa ác ý của Dế Mèn gây ra cho người bạn hàng xóm.',
    languageNote: 'Lời nói trực tiếp của nhân vật kết hợp miêu tả hành động dồn dập tạo kịch tính cao trào.',
  },
  {
    id: 'hs_wheat',
    worldZone: 'wheatfield',
    situationIds: [4, 5],
    title: 'Cánh đồng lúa mì vàng óng',
    category: 'Biểu tượng nghệ thuật',
    position: [2.2, 1.45, -1.0],
    quote:
      '"Nhưng bạn có mái tóc vàng óng. Nếu bạn cảm hoá mình thì thật là tuyệt vời! Lúa mì vàng óng ả sẽ làm mình nhớ đến bạn. Và mình sẽ thấy thích tiếng gió trên đồng lúa mì..."',
    analysis:
      'Cánh đồng lúa mì vốn vô nghĩa với con cáo (vì cáo không ăn bánh mì), bỗng trở thành biểu tượng của kí ức và tình bạn sau khi được "cảm hoá".',
    languageNote: 'Biện pháp so sánh: "bước chân của bạn sẽ gọi mình ra khỏi hang, như là tiếng nhạc."',
  },
  {
    id: 'hs_fox_prince',
    worldZone: 'wheatfield',
    situationIds: [4, 5],
    title: 'Khoảng cách & Sự "Cảm hoá"',
    category: 'Thông điệp cốt lõi',
    position: [-0.8, 1.65, 0.2],
    quote:
      '"Người ta chỉ thấy rõ với trái tim. Điều cốt lõi vô hình trong mắt trần."',
    analysis:
      'Chi tiết Hoàng tử bé mỗi ngày ngồi xích lại gần con cáo hơn thể hiện quá trình xây dựng niềm tin chậm rãi, kiên nhẫn. Sự lặp lại các câu thoại ("Cảm hoá nghĩa là gì?", "Điều cốt lõi vô hình...") giúp nhân vật khắc sâu chân lí tình bạn.',
    languageNote: 'Yếu tố "hoá" trong "cảm hoá" mang nghĩa làm cho trở thành tính chất trước đó chưa có.',
  },
  {
    id: 'hs_tin_porch',
    worldZone: 'porch',
    situationIds: [6, 7],
    title: 'Mái tôn & Chạn thức ăn ngày mưa',
    category: 'Không gian trải nghiệm',
    position: [1.3, 1.85, -0.5],
    quote:
      '"Rầm rầm. Rầm rầm. Rầm rầm. Nghe như có hàng ngàn con ngựa phi ngay trên đầu... Khi nỗi sợ qua đi, tôi sung sướng bắt gặp mình nằm dán vào bộ lông dày và ấm của Bi-nô."',
    analysis:
      'Từ nỗi sợ hãi tiếng mưa gõ trên mái tôn ("cụp đuôi vào giữa hai chân"), Bê-tô được Bi-nô dẫn dắt để cảm nhận vẻ đẹp kỳ diệu của thiên nhiên và sự ấm áp của tình bạn.',
    languageNote: 'Từ láy tượng thanh & gợi hình: rầm rầm, lộp độp, lướt thướt, chồm chồm, bần bật.',
  },
];

export const KNOWLEDGE_SECTIONS: KnowledgeSection[] = [
  {
    id: 'k_dong_thoai',
    title: '1. Truyện đồng thoại & Yếu tố tự sự',
    pageRef: 'Trang 11',
    summary:
      'Hệ thống khái niệm nền tảng giúp đọc hiểu Bài học đường đời đầu tiên, Nếu cậu muốn có một người bạn..., và Những người bạn.',
    keyPoints: [
      {
        heading: 'Truyện đồng thoại',
        detail:
          'Là truyện viết cho trẻ em, có nhân vật thường là loài vật hoặc đồ vật được nhân cách hoá — vừa mang đặc tính vốn có của loài vật, vừa mang đặc điểm tâm lí, ngôn ngữ của con người.',
        example: 'Dế Mèn có đôi càng mẫm bóng, vuốt nhọn (đặc tính dế) nhưng lại biết đi đứng oai vệ, cà khịa, ân hận (đặc điểm con người).',
      },
      {
        heading: 'Người kể chuyện ngôi thứ nhất',
        detail:
          'Người kể chuyện trực tiếp xuất hiện trong tác phẩm, xưng "tôi", kể lại những gì mình chứng kiến hoặc tham gia.',
        example: 'Dế Mèn xưng "tôi" trong Bài học đường đời đầu tiên; Bê-tô xưng "tôi" trong Những người bạn.',
      },
      {
        heading: 'Lời người kể chuyện & Lời nhân vật',
        detail:
          'Lời người kể chuyện thuật lại sự việc, bối cảnh không gian, thời gian. Lời nhân vật là lời nói trực tiếp (đối thoại hoặc độc thoại).',
      },
    ],
  },
  {
    id: 'k_tu_don_phuc',
    title: '2. Từ đơn và Từ phức (Từ ghép, Từ láy)',
    pageRef: 'Trang 11 & 20',
    summary:
      'Phân biệt cấu tạo từ tiếng Việt và hiểu tác dụng biểu cảm của từ láy trong văn miêu tả.',
    keyPoints: [
      {
        heading: 'Từ đơn',
        detail: 'Là từ chỉ gồm một tiếng có nghĩa.',
        example: 'tôi, dế, đi, mưa, bạn.',
      },
      {
        heading: 'Từ ghép',
        detail: 'Là từ phức do hai hay nhiều tiếng có quan hệ với nhau về nghĩa tạo thành.',
        example: 'nhọn hoắt, cá đuôi cờ, giòn giã, ưa nhìn, cẩu thả.',
      },
      {
        heading: 'Từ láy',
        detail:
          'Là từ phức mà các tiếng chỉ có quan hệ với nhau về âm (lặp lại âm đầu, vần, hoặc cả âm đầu và vần). Giúp gợi tả sinh động hình dáng, âm thanh, trạng thái.',
        example: 'ngơ ngác (lặp âm đầu), lêu nghêu (lặp vần), bè bè (lặp cả âm đầu và vần), phành phạch, dún dẩy, ngoàm ngoạp.',
      },
    ],
  },
  {
    id: 'k_tu_tu',
    title: '3. Nghĩa của từ ngữ & Biện pháp tu từ so sánh',
    pageRef: 'Trang 20 & 26',
    summary:
      'Cách dùng từ sáng tạo trong ngữ cảnh văn học và tác dụng của phép so sánh.',
    keyPoints: [
      {
        heading: 'Nghĩa từ ngữ trong văn cảnh',
        detail:
          'Ví dụ: "nghèo" trong "nghèo sức" chỉ sự yếu đuối, thiếu sức lực; "mưa dầm sùi sụt" tả giọng than vãn kéo dài; yếu tố "hoá" trong "cảm hoá" nghĩa là làm cho trở thành tính chất mới.',
      },
      {
        heading: 'Biện pháp tu từ so sánh',
        detail:
          'Đối chiếu sự vật này với sự vật khác có nét tương đồng để tăng sức gợi hình, gợi cảm.',
        example: '"Bước chân của bạn sẽ gọi mình ra khỏi hang, như là tiếng nhạc" — diễn tả niềm vui háo hức khi đón chờ người bạn thân.',
      },
    ],
  },
  {
    id: 'k_viet_noi',
    title: '4. Viết & Nói – Nghe: Kể lại một trải nghiệm',
    pageRef: 'Trang 29 – 33',
    summary:
      'Quy trình kể lại một kỉ niệm đáng nhớ của bản thân (vui, buồn nuối tiếc, hoặc trải nghiệm giúp em thay đổi, hoàn thiện mình).',
    keyPoints: [
      {
        heading: '4 yêu cầu cốt lõi',
        detail:
          '(1) Kể từ người kể chuyện ngôi thứ nhất ("tôi" hoặc "em"); (2) Giới thiệu được trải nghiệm đáng nhớ; (3) Tập trung vào sự việc đã xảy ra (không gian, thời gian, nhân vật, diễn biến); (4) Thể hiện cảm xúc của người viết.',
      },
      {
        heading: 'Lưu ý khi trình bày nói',
        detail:
          'Điều chỉnh âm lượng, tốc độ, cao độ giọng nói; kết hợp ánh mắt giao tiếp với người nghe và cử chỉ, điệu bộ tự nhiên, tôn trọng góp ý của bạn bè.',
      },
    ],
  },
];

export const WORD_PRACTICE_ITEMS: WordPracticeItem[] = [
  { word: 'tôi', type: 'don', explanation: 'Chỉ có 1 tiếng → Từ đơn.' },
  { word: 'ngơ ngác', type: 'lay', explanation: 'Lặp lại âm đầu "ng-" → Từ láy.' },
  { word: 'nhọn hoắt', type: 'ghep', explanation: 'Các tiếng có quan hệ về nghĩa (nhọn + hoắt: rất nhọn) → Từ ghép.' },
  { word: 'bè bè', type: 'lay', explanation: 'Lặp lại cả âm đầu và vần → Từ láy.' },
  { word: 'lêu nghêu', type: 'lay', explanation: 'Lặp lại phần vần "-êu" → Từ láy.' },
  { word: 'ưa nhìn', type: 'ghep', explanation: 'Các tiếng có quan hệ nghĩa (ưa + nhìn: dễ nhìn) → Từ ghép.' },
  { word: 'dún dẩy', type: 'lay', explanation: 'Lặp lại âm đầu "d-" → Từ láy gợi dáng vẻ nhịp nhàng.' },
  { word: 'phành phạch', type: 'lay', explanation: 'Lặp lại âm đầu "ph-" mô phỏng âm thanh vỗ cánh → Từ láy.' },
];

export const TU_LAY_CHALLENGES: TuLayChallenge[] = [
  {
    id: 'dun_day',
    sentenceBefore: 'Mỗi bước đi, tôi làm điệu',
    sentenceAfter: 'các khoeo chân, rung lên rung xuống hai chiếc râu.',
    correctWord: 'dún dẩy',
    options: ['dún dẩy', 'vững chãi', 'lững thững'],
    characterFocus: 'Dế Mèn',
    layType: 'Từ láy lặp âm đầu "d-"',
    effectNote: 'Gợi tả dáng đi nhịp nhàng, tự đắc, làm bộ ra oai của chàng dế thanh niên.',
    pageRef: 'Trang 13',
  },
  {
    id: 'phanh_phach',
    sentenceBefore: 'Thỉnh thoảng, tôi ngứa chân đá một cái, nghe đánh',
    sentenceAfter: 'giòn giã vào ngọn cỏ.',
    correctWord: 'phành phạch',
    options: ['rì rào', 'phành phạch', 'xào xạc'],
    characterFocus: 'Dế Mèn',
    layType: 'Từ láy tượng thanh lặp âm đầu "ph-"',
    effectNote: 'Mô phỏng tiếng cánh và càng bật mạnh vào ngọn cỏ, tô đậm sức khỏe cường tráng.',
    pageRef: 'Trang 13',
  },
  {
    id: 'ngoam_ngoap',
    sentenceBefore: 'Hai cái răng đen nhánh lúc nào cũng nhai',
    sentenceAfter: 'như hai lưỡi liềm máy làm việc.',
    correctWord: 'ngoàm ngoạp',
    options: ['chậm rãi', 'nhỏ nhẹ', 'ngoàm ngoạp'],
    characterFocus: 'Dế Mèn',
    layType: 'Từ láy lặp âm đầu "ng-"',
    effectNote: 'Tả động tác nhai cỏ mạnh mẽ, nhanh và đầy sinh lực kết hợp phép so sánh giàu hình ảnh.',
    pageRef: 'Trang 13',
  },
  {
    id: 'leu_ngheu',
    sentenceBefore: 'Chú Dế Choắt mới trạc tuổi tôi, nhưng người gầy gò và dài',
    sentenceAfter: 'như một gã nghiện thuốc phiện.',
    correctWord: 'lêu nghêu',
    options: ['lêu nghêu', 'mẫm bóng', 'vạm vỡ'],
    characterFocus: 'Dế Choắt',
    layType: 'Từ láy lặp vần "-êu"',
    effectNote: 'Khắc họa vóc dáng cao gầy, yếu ớt, thiếu cân đối, tương phản rõ rệt với Dế Mèn.',
    pageRef: 'Trang 14',
  },
  {
    id: 'ngo_ngac',
    sentenceBefore: 'Mỗi khi thấy động, anh Gọng Vó và Dế Choắt lại giương mắt',
    sentenceAfter: 'nhìn quanh đầy vẻ lo âu.',
    correctWord: 'ngơ ngác',
    options: ['bình thản', 'ngơ ngác', 'kiêu hãnh'],
    characterFocus: 'Dế Choắt',
    layType: 'Từ láy lặp âm đầu "ng-"',
    effectNote: 'Thể hiện trạng thái ngạc nhiên, rụt rè, lúng túng trước sự hung hăng xung quanh.',
    pageRef: 'Trang 14',
  },
];

export const CRITICAL_PROMPTS: CriticalPrompt[] = [
  {
    id: 'cp_1',
    title: 'Đối thoại giữa hai bài học: Dế Mèn và Hoàng tử bé',
    textRef: 'Liên kết Văn bản 1 & Văn bản 2',
    question:
      'Dế Mèn nhận ra bài học tình bạn sau một biến cố đau lòng, còn Hoàng tử bé nhận ra giá trị của bông hồng qua sự kiên nhẫn "cảm hoá" con cáo. Theo em, điểm chung sâu xa nhất mà cả hai nhân vật cùng chạm tới là gì?',
    perspectives: [
      'Đều phải bước qua cái tôi ích kỉ / góc nhìn hời hợt ("mắt trần") để thật sự thấu hiểu người khác.',
      'Đều nhận ra trách nhiệm đối với những sinh linh ở bên cạnh mình.',
      'Tình bạn không tự nhiên có mà phải được xây dựng từ sự tôn trọng và thời gian chân thành.',
    ],
  },
  {
    id: 'cp_2',
    title: 'Đặt mình vào vị trí Dế Choắt & Thỏ Non',
    textRef: 'Liên kết Văn bản 1 & Văn bản 3',
    question:
      'Nếu trong lớp em có một bạn rụt rè như "thỏ non" hoặc sức khỏe yếu như Dế Choắt, cả lớp cần làm gì để bạn không bị cô lập hay bắt nạt?',
    perspectives: [
      'Không lấy điểm yếu hay sự khác biệt ngoại hình ra làm trò đùa hoặc đặt biệt danh chế giễu.',
      'Chủ động mời bạn tham gia hoạt động nhóm phù hợp khả năng, lắng nghe khi bạn chia sẻ.',
      'Kiên quyết nói "Không" với hành vi bắt nạt và báo ngay cho thầy cô khi thấy bạn bị đe dọa.',
    ],
  },
  {
    id: 'cp_3',
    title: 'Nhìn thấy nắng sau những ngày mưa',
    textRef: 'Liên kết Văn bản 4 (Tôi là Bê-tô)',
    question:
      'Có phải lúc nào bạn thân cũng phải giống hệt nhau về tính cách như Bê-tô và Lai-ca buổi đầu không? Vì sao?',
    perspectives: [
      'Sự giống nhau tạo cảm giác đồng điệu ban đầu rất vui, nhưng sự khác biệt (như Bi-nô) giúp ta mở mang tầm mắt và trưởng thành.',
      'Điều quan trọng nhất không phải giống hệt nhau, mà là biết tôn trọng nét riêng và chân thành với nhau.',
    ],
  },
];

export const TEACHER_GUIDE = {
  objectives: [
    'Giúp HS nhập vai trực tiếp vào các nhân vật đồng thoại (Dế Mèn, Hoàng tử bé, nhân vật "tớ" trong Bắt nạt, Bê-tô) để hiểu tâm lí nhân vật và ý nghĩa tình huống.',
    'Rèn luyện năng lực phân tích chi tiết nghệ thuật (hình dáng, cử chỉ, lời thoại, từ láy, phép so sánh) ngay trong không gian 3D trực quan.',
    'Khuyến khích tư duy phản biện đa chiều cho các tình huống mở (Tình huống 5, 6, 7), tuyệt đối không áp đặt một đáp án duy nhất cho câu hỏi cảm thụ mở.',
  ],
  pacing45Min: [
    {
      step: 'Hoạt động 1 (8 phút) · Khởi động & Khám phá bối cảnh 3D',
      detail:
        'GV chiếu màn hình 16:9 lên Tivi/Máy chiếu (bật chế độ Toàn cảnh). Cho HS quan sát không gian Bờ cỏ & Đầm nước, nhấn vào 2 điểm nóng 3D (Dế Mèn, Dế Choắt) để tìm từ láy và phép so sánh.',
    },
    {
      step: 'Hoạt động 2 (18 phút) · Nhập vai & Thảo luận Tình huống 1 – 3 (Bài học đường đời đầu tiên)',
      detail:
        'Chia nhóm nhỏ thảo luận lựa chọn cho Dế Mèn. GV thử nghiệm cả phương án nguyên tác lẫn phương án giả định trên mô hình 3D để HS phân tích nguyên nhân – hệ quả và khắc sâu ý nghĩa "bài học đường đời đầu tiên".',
    },
    {
      step: 'Hoạt động 3 (12 phút) · Cảm hoá & Trách nhiệm (Hoàng tử bé, Bắt nạt, Tôi là Bê-tô)',
      detail:
        'Chuyển sang bối cảnh Đồng lúa mì và Mái hiên mưa. Thực hành Tình huống 4 (quan sát khoảng cách giữa Hoàng tử bé và Cáo thay đổi khi chọn đúng cách tiếp cận) và thảo luận mở Tình huống 5 – 7.',
    },
    {
      step: 'Hoạt động 4 (7 phút) · Tổng kết Sơ đồ Quan hệ & Giao nhiệm vụ viết',
      detail:
        'Mở tab "Sơ đồ Quan hệ" đối chiếu sự chuyển biến tình cảm nhân vật, kiểm tra nhanh mục "Từ đơn & Từ phức", và giao nhiệm vụ viết đoạn văn 5–7 câu kể lại trải nghiệm ở phần "Phản biện & Vận dụng".',
    },
  ],
  tips: [
    'Với màn hình Tivi lớp học, nhấn nút "Thu gọn bảng" (hoặc phím H) để xoay 360° cho HS quan sát kỹ từng nhân vật 3D.',
    'Luôn hỏi thêm câu "Vì sao em chọn phương án này?" trước khi bấm xác nhận để kích hoạt thảo luận nhóm.',
  ],
};
