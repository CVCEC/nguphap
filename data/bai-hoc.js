/* Dữ liệu 37 bài Ngữ pháp tiếng Việt – sinh từ 3 bộ slide bài giảng (16-11-2026).
   Mỗi bài: Khởi động (cauHoi, mucTieu) · 4 thẻ Khám phá · 3 câu Luyện tập (hoi, dap) · Vận dụng.
   goiY: ghi chú dẫn dắt trên slide; từ 07-12-2026 hiện ở Sổ tay của cổng (#goc-nguphap, mục #goc-nguphap-bai-N), không còn nút trong bài.
   Sửa goiY thì chạy ở kho cổng: node tools/tao-goi-y-goc.js (sinh lại chung/goi-y-goc.js). */
window.NGU_PHAP = {
 "phan": [
  {
   "so": 1,
   "ten": "Tập 1",
   "phu": "Từ và từ loại",
   "en": "Part 1 · Words and word classes",
   "tu": 1,
   "den": 16
  },
  {
   "so": 2,
   "ten": "Tập 2",
   "phu": "Cụm từ và câu",
   "en": "Part 2 · Phrases and sentences",
   "tu": 17,
   "den": 34
  },
  {
   "so": 3,
   "ten": "Phần bổ sung",
   "phu": "Hiểu ý trong hội thoại",
   "en": "Extra · Understanding conversation",
   "tu": 35,
   "den": 37
  }
 ],
 "chuong": [
  {
   "id": "mo-dau",
   "ten": "Mở đầu",
   "en": "Getting started",
   "tu": 1,
   "den": 2,
   "phan": 1,
   "anh": "bia-tap-1"
  },
  {
   "id": "cau-tao-tu",
   "ten": "Cấu tạo từ",
   "en": "How words are built",
   "tu": 3,
   "den": 6,
   "phan": 1,
   "anh": "bai-04"
  },
  {
   "id": "tu-loai",
   "ten": "Từ loại",
   "en": "Word classes",
   "tu": 7,
   "den": 16,
   "phan": 1,
   "anh": "bai-08"
  },
  {
   "id": "cum-tu",
   "ten": "Cụm từ",
   "en": "Phrases",
   "tu": 17,
   "den": 21,
   "phan": 2,
   "anh": "bai-18"
  },
  {
   "id": "cau-don",
   "ten": "Câu đơn và câu trong văn bản",
   "en": "Simple sentences and sentences in a text",
   "tu": 22,
   "den": 27,
   "phan": 2,
   "anh": "bai-23"
  },
  {
   "id": "cau-ghep",
   "ten": "Câu ghép",
   "en": "Compound sentences",
   "tu": 28,
   "den": 30,
   "phan": 2,
   "anh": "bai-29"
  },
  {
   "id": "muc-dich-noi",
   "ten": "Mục đích nói và phủ định",
   "en": "Speech purposes and negation",
   "tu": 31,
   "den": 34,
   "phan": 2,
   "anh": "bai-32"
  },
  {
   "id": "hieu-y",
   "ten": "Hiểu ý trong hội thoại",
   "en": "Understanding meaning in conversation",
   "tu": 35,
   "den": 37,
   "phan": 3,
   "anh": "bai-35"
  }
 ],
 "bai": [
  {
   "so": 1,
   "chuong": "mo-dau",
   "ten": "Ngữ pháp quanh em",
   "cauHoi": "“Bà gọi cháu” hay “Cháu gọi bà”?",
   "mucTieu": "Giải thích vai trò của trật tự từ và phân biệt nghĩa từ vựng với nghĩa ngữ pháp.",
   "en": {
    "ten": "Grammar all around us",
    "mucTieu": "Explain why word order matters, and tell word meaning apart from grammatical meaning."
   },
   "anh": null,
   "trang": "tr. 4–14 (bản 2016)",
   "goiY": {
    "khoiDong": "Khởi động (5 phút). Đọc câu hỏi mở đầu. Cho các em suy nghĩ khoảng 20 giây rồi mời hai học sinh trả lời. Nếu có tranh, yêu cầu mỗi em nêu một điều quan sát được và liên hệ với câu hỏi.",
    "luyenTap": "Luyện tập (7 phút). Cho học sinh làm cá nhân trước. Yêu cầu các em đọc lại câu trả lời và giải thích từ hoặc dấu hiệu giúp các em lựa chọn.",
    "dapAn": "Chữa bài (4 phút). Cho học sinh tự đối chiếu từng câu. Với câu mở, chấp nhận các cách nói phù hợp, rồi mời một em giải thích vì sao cách dùng của mình tự nhiên.",
    "vanDung": "Vận dụng (5–8 phút). Cho học sinh chuẩn bị cá nhân hoặc theo cặp. Mời một hoặc hai em trình bày. Nhận xét theo yêu cầu trên slide, sau đó cho các em tự sửa một chỗ. Phần này cũng có thể giao về nhà."
   },
   "khamPha": [
    {
     "ten": "Quy tắc kết hợp",
     "cot": [
      "Người gọi",
      "Hành động",
      "Người được gọi"
     ],
     "hang": [
      [
       "Bà",
       "gọi",
       "cháu"
      ],
      [
       "Cháu",
       "gọi",
       "bà"
      ]
     ],
     "dam": [
      [
       true,
       false,
       false
      ],
      [
       true,
       false,
       false
      ]
     ],
     "giai": [
      "Cùng ba từ, đổi chỗ hai người thì người thực hiện hành động thay đổi."
     ],
     "goiY": "Khám phá (4–5 phút). Mời hai học sinh đóng vai. Mỗi em diễn một câu để cả lớp chỉ ra ai gọi ai."
    },
    {
     "ten": "Nghĩa từ vựng",
     "cot": [],
     "hang": [
      [
       "bút",
       "vở",
       "thước"
      ]
     ],
     "dam": [
      [
       false,
       false,
       false
      ]
     ],
     "giai": [
      "Mỗi từ gọi tên một đồ vật khác nhau. Đó là nghĩa từ vựng của từ."
     ],
     "goiY": "Khám phá (4–5 phút). Cho học sinh đưa một vật lên camera và nói tên. Hỏi vật đó dùng để làm gì."
    },
    {
     "ten": "Ý nghĩa ngữ pháp",
     "cot": [],
     "hang": [
      [
       "một cây bút"
      ],
      [
       "ba cây bút"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Từ “bút” vẫn gọi tên cùng một loại đồ vật.",
      "“Một” và “ba” cho biết số lượng khác nhau."
     ],
     "goiY": "Khám phá (4–5 phút). Thay bút bằng thước. So sánh “một cái thước” với “ba cái thước”. Cả “bút” và “thước” đều có đặc điểm ngữ pháp của danh từ."
    },
    {
     "ten": "Dạng thức ngữ pháp",
     "cot": [],
     "hang": [
      [
       "one book / two books"
      ],
      [
       "một quyển sách / hai quyển sách"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Trong ví dụ tiếng Anh, “book” đổi thành “books”.",
      "Trong tiếng Việt, từ “sách” giữ nguyên hình thức."
     ],
     "goiY": "Khám phá (4–5 phút). Dạng thức là hình thức gắn với ý nghĩa ngữ pháp. So sánh nếu lớp quen tiếng Anh. Với lớp học ngôn ngữ khác, chỉ dùng cặp câu tiếng Việt."
    }
   ],
   "luyenTap": [
    {
     "hoi": "Ai mở cửa trong “Em mở cửa cho chị”?",
     "dap": "Em là người mở cửa."
    },
    {
     "hoi": "Đổi người mở cửa thành chị.",
     "dap": "Chị mở cửa cho em."
    },
    {
     "hoi": "Cụm nào cho biết số nhiều, “một cái mũ” hay “ba cái mũ”?",
     "dap": "“Ba cái mũ” cho biết có ba chiếc."
    }
   ],
   "vanDung": "Nói hai câu về một đồ vật trước mặt em, mỗi câu dùng một số lượng khác nhau."
  },
  {
   "so": 2,
   "chuong": "mo-dau",
   "ten": "Cách tiếng Việt biểu đạt ý nghĩa",
   "cauHoi": "“Em đọc sách.” Em đọc lúc nào?",
   "mucTieu": "Chỉ ra tác dụng của từ đi kèm, trật tự và ngữ điệu. Phân biệt tiếng, từ, cụm từ và câu.",
   "en": {
    "ten": "How Vietnamese expresses meaning",
    "mucTieu": "See what helper words, word order and intonation do. Tell syllables, words, phrases and sentences apart."
   },
   "anh": null,
   "trang": "tr. 15–43 (bản 2016)",
   "goiY": {
    "khoiDong": "Khởi động (5 phút). Đọc câu hỏi mở đầu. Cho các em suy nghĩ khoảng 20 giây rồi mời hai học sinh trả lời. Nếu có tranh, yêu cầu mỗi em nêu một điều quan sát được và liên hệ với câu hỏi.",
    "luyenTap": "Luyện tập (7 phút). Cho học sinh làm cá nhân trước. Yêu cầu các em đọc lại câu trả lời và giải thích từ hoặc dấu hiệu giúp các em lựa chọn.",
    "dapAn": "Chữa bài (4 phút). Cho học sinh tự đối chiếu từng câu. Với câu mở, chấp nhận các cách nói phù hợp, rồi mời một em giải thích vì sao cách dùng của mình tự nhiên.",
    "vanDung": "Vận dụng (5–8 phút). Cho học sinh chuẩn bị cá nhân hoặc theo cặp. Mời một hoặc hai em trình bày. Nhận xét theo yêu cầu trên slide, sau đó cho các em tự sửa một chỗ. Phần này cũng có thể giao về nhà."
   },
   "khamPha": [
    {
     "ten": "Từ đi kèm",
     "cot": [],
     "hang": [
      [
       "đang đọc",
       "sẽ đọc",
       "chưa đọc"
      ]
     ],
     "dam": [
      [
       false,
       false,
       false
      ]
     ],
     "giai": [
      "“Đang” chỉ việc đang diễn ra. “Sẽ” hướng tới việc sau thời điểm nói. “Chưa” cho biết việc chưa xảy ra tính đến một mốc."
     ],
     "goiY": "Khám phá (4–5 phút). Đọc ba ví dụ rồi cho lớp ghép với “ngay lúc này”, “tối mai” và “tính đến bây giờ”. Có thể hiểu mốc thời gian nhờ ngữ cảnh, như “Hôm qua em đi học”."
    },
    {
     "ten": "Trật tự và ngữ điệu",
     "cot": [],
     "hang": [
      [
       "Em chờ mẹ.",
       "Mẹ chờ em.",
       "Em chờ mẹ?"
      ]
     ],
     "dam": [
      [
       false,
       false,
       false
      ]
     ],
     "giai": [
      "Trật tự đổi vai của người tham gia. Ngữ điệu có thể biến một lời kể thành câu hỏi xác nhận."
     ],
     "goiY": "Khám phá (4–5 phút). Đọc câu thứ nhất theo hai giọng, yêu cầu học sinh giơ tay khi nghe câu hỏi. Dấu câu ghi lại một phần khác biệt khi viết."
    },
    {
     "ten": "Phương thức và phạm trù",
     "cot": [],
     "hang": [
      [
       "ấm / ấm ấm"
      ],
      [
       "một bạn / các bạn"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Láy có thể làm đổi sắc thái.",
      "Từ đứng trước danh từ có thể biểu đạt số lượng."
     ],
     "goiY": "Khám phá (4–5 phút). Giới thiệu phương thức là cách biểu đạt. Phạm trù ngữ pháp nhóm các ý nghĩa đối lập có hệ thống, như số ít và số nhiều trong những ngôn ngữ có phạm trù số. Nêu thêm phụ tố “-s” trong tiếng Anh để đối chiếu."
    },
    {
     "ten": "Tiếng, từ, cụm từ và câu",
     "cot": [
      "Hai tiếng",
      "Một từ",
      "Một cụm từ"
     ],
     "hang": [
      [
       "học · sinh",
       "học sinh",
       "hai học sinh"
      ]
     ],
     "dam": [
      [
       true,
       false,
       false
      ]
     ],
     "giai": [
      "“Học sinh” có hai tiếng và là một từ. “Hai học sinh” là một cụm từ."
     ],
     "goiY": "Khám phá (4–5 phút). Cho lớp mở rộng thành câu “Hai học sinh đang đọc.” Từ pháp xem xét cấu tạo và hình thức của từ. Từ loại học xét các lớp từ. Cú pháp xét cách các đơn vị kết hợp."
    }
   ],
   "luyenTap": [
    {
     "hoi": "Thêm một từ để nói việc “đọc” đang diễn ra.",
     "dap": "“Đang đọc”."
    },
    {
     "hoi": "“Thư viện” có mấy tiếng và mấy từ?",
     "dap": "Hai tiếng, một từ."
    },
    {
     "hoi": "Đọc “Em về rồi” theo giọng kể và giọng hỏi.",
     "dap": "“Em về rồi.” và “Em về rồi?”"
    }
   ],
   "vanDung": "Thu âm hai câu về cùng một việc. Dùng “đang” trong câu đầu và “sẽ” trong câu sau."
  },
  {
   "so": 3,
   "chuong": "cau-tao-tu",
   "ten": "Từ đơn và cấu tạo từ ghép",
   "cauHoi": "“Sách”, “sách vở”, “sách giáo khoa” khác nhau thế nào?",
   "mucTieu": "Nhận diện từ đơn và giải thích hai quan hệ thường gặp trong từ ghép.",
   "en": {
    "ten": "Simple words and compound words",
    "mucTieu": "Recognise simple words and explain two common relationships inside compound words."
   },
   "anh": "bai-03",
   "trang": "tr. 44–57 (bản 2016)",
   "goiY": {
    "khoiDong": "Khởi động (5 phút). Đọc câu hỏi mở đầu. Cho các em suy nghĩ khoảng 20 giây rồi mời hai học sinh trả lời. Nếu có tranh, yêu cầu mỗi em nêu một điều quan sát được và liên hệ với câu hỏi.",
    "luyenTap": "Luyện tập (7 phút). Cho học sinh làm cá nhân trước. Yêu cầu các em đọc lại câu trả lời và giải thích từ hoặc dấu hiệu giúp các em lựa chọn.",
    "dapAn": "Chữa bài (4 phút). Cho học sinh tự đối chiếu từng câu. Với câu mở, chấp nhận các cách nói phù hợp, rồi mời một em giải thích vì sao cách dùng của mình tự nhiên.",
    "vanDung": "Vận dụng (5–8 phút). Cho học sinh chuẩn bị cá nhân hoặc theo cặp. Mời một hoặc hai em trình bày. Nhận xét theo yêu cầu trên slide, sau đó cho các em tự sửa một chỗ. Phần này cũng có thể giao về nhà."
   },
   "khamPha": [
    {
     "ten": "Từ đơn",
     "cot": [],
     "hang": [
      [
       "nhà",
       "bút",
       "mưa"
      ]
     ],
     "dam": [
      [
       false,
       false,
       false
      ]
     ],
     "giai": [
      "Mỗi ví dụ có một yếu tố cấu tạo từ. Nhiều từ đơn quen thuộc chỉ có một tiếng."
     ],
     "goiY": "Khám phá (4–5 phút). Đếm tiếng trước rồi phân tích yếu tố tạo từ. Dặn học sinh rằng với từ vay mượn nhiều tiếng, số tiếng có thể khác số yếu tố cấu tạo."
    },
    {
     "ten": "Ghép đẳng lập",
     "cot": [],
     "hang": [
      [
       "quần áo",
       "sách vở",
       "bàn ghế"
      ]
     ],
     "dam": [
      [
       false,
       false,
       false
      ]
     ],
     "giai": [
      "Các yếu tố có vai trò tương đối ngang nhau. Từ ghép có thể gọi chung cả một nhóm đồ vật."
     ],
     "goiY": "Khám phá (4–5 phút). Hỏi “Quần áo mùa đông” có nhất thiết chỉ hai món riêng lẻ không. Ví dụ mở rộng “chờ đợi” minh hoạ các yếu tố gần nghĩa."
    },
    {
     "ten": "Ghép chính phụ",
     "cot": [
      "Loại rộng",
      "Yếu tố phân loại"
     ],
     "hang": [
      [
       "xe",
       "đạp"
      ],
      [
       "xe",
       "điện"
      ]
     ],
     "dam": [
      [
       true,
       false
      ],
      [
       true,
       false
      ]
     ],
     "giai": [
      "“Xe” nêu loại rộng. Yếu tố đi sau giúp gọi tên từng loại xe."
     ],
     "goiY": "Khám phá (4–5 phút). Cho học sinh kéo thẻ “đạp”, “buýt”, “điện” vào sau “xe”. Một số từ ghép chính phụ tạo sắc thái, như “đỏ au”. Ở đó phần phụ làm rõ sắc thái của màu đỏ."
    },
    {
     "ten": "Trật tự trong từ ghép",
     "cot": [],
     "hang": [
      [
       "bàn ghế"
      ],
      [
       "ghế bàn"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "“Bàn ghế” là cách gọi quen dùng.",
      "Đổi trật tự có thể làm kết hợp kém tự nhiên."
     ],
     "goiY": "Khám phá (4–5 phút). So sánh “áo quần” và “quần áo”, đều gặp trong sử dụng. Không áp dụng một quy tắc đảo trật tự cho mọi từ ghép."
    }
   ],
   "luyenTap": [
    {
     "hoi": "Xếp “mũ”, “bàn ghế”, “xe điện” vào ba nhóm đã học.",
     "dap": "“mũ” là từ đơn, “bàn ghế” ghép đẳng lập, “xe điện” ghép chính phụ."
    },
    {
     "hoi": "Phần nào của “xe điện” chỉ loại rộng?",
     "dap": "“Xe” là yếu tố chính."
    },
    {
     "hoi": "Tìm một từ ghép có “áo” đứng trước.",
     "dap": "Ví dụ “áo mưa”, “áo khoác”."
    }
   ],
   "vanDung": "Nói ba điều em thấy trên bàn học. Dùng ít nhất một từ ghép và giải thích cách các tiếng kết hợp."
  },
  {
   "so": 4,
   "chuong": "cau-tao-tu",
   "ten": "Từ láy và sắc thái biểu đạt",
   "cauHoi": "“Mưa rơi” và “mưa rơi tí tách” gợi hình dung gì?",
   "mucTieu": "Nhận ra phần âm lặp lại, phân biệt kiểu láy và dùng từ láy để miêu tả.",
   "en": {
    "ten": "Reduplicative words and shades of meaning",
    "mucTieu": "Spot the repeated sounds, tell the kinds of reduplication apart and use these words to describe things."
   },
   "anh": "bai-04",
   "trang": "tr. 58–74 (bản 2016)",
   "goiY": {
    "khoiDong": "Khởi động (5 phút). Đọc câu hỏi mở đầu. Cho các em suy nghĩ khoảng 20 giây rồi mời hai học sinh trả lời. Nếu có tranh, yêu cầu mỗi em nêu một điều quan sát được và liên hệ với câu hỏi.",
    "luyenTap": "Luyện tập (7 phút). Cho học sinh làm cá nhân trước. Yêu cầu các em đọc lại câu trả lời và giải thích từ hoặc dấu hiệu giúp các em lựa chọn.",
    "dapAn": "Chữa bài (4 phút). Cho học sinh tự đối chiếu từng câu. Với câu mở, chấp nhận các cách nói phù hợp, rồi mời một em giải thích vì sao cách dùng của mình tự nhiên.",
    "vanDung": "Vận dụng (5–8 phút). Cho học sinh chuẩn bị cá nhân hoặc theo cặp. Mời một hoặc hai em trình bày. Nhận xét theo yêu cầu trên slide, sau đó cho các em tự sửa một chỗ. Phần này cũng có thể giao về nhà."
   },
   "khamPha": [
    {
     "ten": "Láy toàn bộ",
     "cot": [],
     "hang": [
      [
       "xanh xanh"
      ],
      [
       "đều đều"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Hai tiếng lặp lại gần như toàn bộ.",
      "Có trường hợp âm hoặc thanh biến đổi khi láy."
     ],
     "goiY": "Khám phá (4–5 phút). So sánh “xanh” với “xanh xanh”, rồi “đều” với “đều đều”. Nêu “đo đỏ” để minh hoạ láy có biến đổi thanh."
    },
    {
     "ten": "Láy âm đầu và láy vần",
     "cot": [],
     "hang": [
      [
       "lung linh"
      ],
      [
       "lác đác"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "“Lung linh” lặp âm đầu l.",
      "“Lác đác” lặp vần ac."
     ],
     "goiY": "Khám phá (4–5 phút). Đọc chậm rồi cho học sinh tô cùng màu các phần lặp. So sánh với “cây cỏ”, có quan hệ nghĩa rõ giữa các thành tố nên phân tích là từ ghép đẳng lập."
    },
    {
     "ten": "Số tiếng và bậc láy",
     "cot": [],
     "hang": [
      [
       "sạch sành sanh"
      ],
      [
       "lúng ta lúng túng"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Có tổ hợp láy ba tiếng hoặc bốn tiếng.",
      "Bậc láy xét số lần thực hiện phép láy."
     ],
     "goiY": "Khám phá (4–5 phút). Cho học sinh vỗ tay đếm tiếng. Với lớp khá, phân biệt phép đếm tiếng với phân tích các bước tạo từ. Việc xác định bậc ở một số trường hợp còn có cách giải thích khác nhau."
    },
    {
     "ten": "Sắc thái trong câu",
     "cot": [],
     "hang": [
      [
       "Mưa rơi tí tách."
      ],
      [
       "Ánh đèn lung linh."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Từ láy có thể gợi âm thanh, hình ảnh, nhịp điệu hoặc mức độ."
     ],
     "goiY": "Khám phá (4–5 phút). Đọc từng câu và cho học sinh mô phỏng tiếng mưa hoặc tả ánh đèn. So sánh “đỏ” và “đo đỏ” để thấy có trường hợp sắc thái nhẹ hơn."
    }
   ],
   "luyenTap": [
    {
     "hoi": "Tìm âm đầu lặp trong “lung linh”.",
     "dap": "Âm đầu l."
    },
    {
     "hoi": "Tìm vần lặp trong “lác đác”.",
     "dap": "Vần ac."
    },
    {
     "hoi": "Thêm từ láy vào câu “Gió thổi …”",
     "dap": "Ví dụ “Gió thổi vi vu.”"
    }
   ],
   "vanDung": "Viết hai câu tả thời tiết nơi em sống. Dùng hai từ láy rồi đọc cho cả lớp nghe."
  },
  {
   "so": 5,
   "chuong": "cau-tao-tu",
   "ten": "Ranh giới từ và sự biến đổi nghĩa",
   "cauHoi": "“Chân bàn” có liên quan gì đến “chân em”?",
   "mucTieu": "Dựa vào nghĩa và cách dùng để phân tích những trường hợp khó xếp nhóm.",
   "en": {
    "ten": "Word boundaries and changing meanings",
    "mucTieu": "Use meaning and usage to analyse words that are hard to sort into groups."
   },
   "anh": null,
   "trang": "tr. 75–77 (bản 2016)",
   "goiY": {
    "khoiDong": "Khởi động (5 phút). Đọc câu hỏi mở đầu. Cho các em suy nghĩ khoảng 20 giây rồi mời hai học sinh trả lời. Nếu có tranh, yêu cầu mỗi em nêu một điều quan sát được và liên hệ với câu hỏi.",
    "luyenTap": "Luyện tập (7 phút). Cho học sinh làm cá nhân trước. Yêu cầu các em đọc lại câu trả lời và giải thích từ hoặc dấu hiệu giúp các em lựa chọn.",
    "dapAn": "Chữa bài (4 phút). Cho học sinh tự đối chiếu từng câu. Với câu mở, chấp nhận các cách nói phù hợp, rồi mời một em giải thích vì sao cách dùng của mình tự nhiên.",
    "vanDung": "Vận dụng (5–8 phút). Cho học sinh chuẩn bị cá nhân hoặc theo cặp. Mời một hoặc hai em trình bày. Nhận xét theo yêu cầu trên slide, sau đó cho các em tự sửa một chỗ. Phần này cũng có thể giao về nhà."
   },
   "khamPha": [
    {
     "ten": "Hai cách nhìn một từ",
     "cot": [],
     "hang": [
      [
       "nhà cửa"
      ],
      [
       "cái cửa nhà em"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "“Nhà cửa” gọi chung chỗ ở.",
      "“Cửa nhà em” cho biết cái cửa thuộc về nhà em."
     ],
     "goiY": "Khám phá (4–5 phút). Cho học sinh thử giải thích mỗi kết hợp bằng lời khác. Dấu cách đánh dấu tiếng trong chính tả tiếng Việt, nên không đủ để xác định ranh giới từ."
    },
    {
     "ten": "Phần âm giống nhau",
     "cot": [],
     "hang": [
      [
       "cây cỏ"
      ],
      [
       "lấp lánh"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "“Cây cỏ” dựa vào quan hệ nghĩa.",
      "“Lấp lánh” có sự lặp âm đầu tạo hình ảnh."
     ],
     "goiY": "Khám phá (4–5 phút). Hai nhóm có thể giống nhau ở một vài dấu hiệu âm thanh. Giải thích đồng thời bằng quan hệ nghĩa và cấu tạo âm."
    },
    {
     "ten": "Di chuyển kiểu cấu tạo",
     "cot": [],
     "hang": [
      [
       "Ăn uống đủ chất."
      ],
      [
       "Bé ăn uống rất chậm."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "“Ăn uống” có thể bao quát cả ăn lẫn uống.",
      "Trong ngữ cảnh chỉ nói về bữa ăn, nét nghĩa “uống” có thể mờ đi."
     ],
     "goiY": "Khám phá (4–5 phút). Hỏi ở mỗi câu, người nói có đang nhắc riêng đến cả việc uống không. Sách dùng “ăn uống” để minh hoạ việc một từ có thể chuyển giữa các kiểu nhỏ của ghép đẳng lập tuỳ cách dùng."
    },
    {
     "ten": "Chuyển biến nghĩa",
     "cot": [],
     "hang": [
      [
       "chân người",
       "chân bàn",
       "chân núi"
      ]
     ],
     "dam": [
      [
       false,
       false,
       false
      ]
     ],
     "giai": [
      "Từ “chân” có thêm cách dùng dựa trên điểm giống nhau về vị trí hoặc chức năng."
     ],
     "goiY": "Khám phá (4–5 phút). Nêu chân là bộ phận nâng đỡ cơ thể. Chân bàn nâng đỡ mặt bàn. Chân núi là phần thấp dưới sườn núi. Phân biệt hiện tượng đổi nghĩa với phép láy hoặc ghép tạo từ."
    }
   ],
   "luyenTap": [
    {
     "hoi": "Hai tiếng trong “cây cỏ” giống nhau về âm đầu hay về nghĩa, hay có cả hai?",
     "dap": "Có cả hai dấu hiệu. Quan hệ nghĩa giúp nhận ra từ ghép."
    },
    {
     "hoi": "“Chân” trong “chân ghế” chỉ gì?",
     "dap": "Bộ phận đỡ ghế."
    },
    {
     "hoi": "Tìm thêm một cách dùng của “mắt”.",
     "dap": "Ví dụ “mắt lưới”, chỉ một ô của tấm lưới."
    }
   ],
   "vanDung": "Chọn “đầu”, “mũi” hoặc “chân”. Đặt hai câu dùng từ đó theo hai nghĩa."
  },
  {
   "so": 6,
   "chuong": "cau-tao-tu",
   "ten": "Từ vay mượn và dạng ghép",
   "cauHoi": "Em gặp từ “cà phê” ở những ngôn ngữ nào?",
   "mucTieu": "Nhận diện yếu tố gốc Hán, từ gốc châu Âu và hiểu hai cách tạo dạng ghép.",
   "en": {
    "ten": "Borrowed words and combined forms",
    "mucTieu": "Recognise Sino-Vietnamese elements and words from European languages, and two ways of making combined forms."
   },
   "anh": "bai-06",
   "trang": "tr. 78–83 (bản 2016)",
   "goiY": {
    "khoiDong": "Khởi động (5 phút). Đọc câu hỏi mở đầu. Cho các em suy nghĩ khoảng 20 giây rồi mời hai học sinh trả lời. Nếu có tranh, yêu cầu mỗi em nêu một điều quan sát được và liên hệ với câu hỏi.",
    "luyenTap": "Luyện tập (7 phút). Cho học sinh làm cá nhân trước. Yêu cầu các em đọc lại câu trả lời và giải thích từ hoặc dấu hiệu giúp các em lựa chọn.",
    "dapAn": "Chữa bài (4 phút). Cho học sinh tự đối chiếu từng câu. Với câu mở, chấp nhận các cách nói phù hợp, rồi mời một em giải thích vì sao cách dùng của mình tự nhiên.",
    "vanDung": "Vận dụng (5–8 phút). Cho học sinh chuẩn bị cá nhân hoặc theo cặp. Mời một hoặc hai em trình bày. Nhận xét theo yêu cầu trên slide, sau đó cho các em tự sửa một chỗ. Phần này cũng có thể giao về nhà."
   },
   "khamPha": [
    {
     "ten": "Yếu tố gốc Hán",
     "cot": [],
     "hang": [
      [
       "thuỷ sản",
       "hải sản",
       "sinh vật"
      ]
     ],
     "dam": [
      [
       false,
       false,
       false
      ]
     ],
     "giai": [
      "Một yếu tố như “thuỷ” có thể mang nghĩa liên quan đến nước và xuất hiện trong nhiều từ."
     ],
     "goiY": "Khám phá (4–5 phút). Cho lớp so sánh “thuỷ sản” và “hải sản”. Chú ý trật tự trong “thuỷ sản” khác cách nói “sản vật dưới nước”. Khuyến khích kiểm tra nghĩa theo cả từ khi gặp yếu tố đồng âm."
    },
    {
     "ten": "Từ gốc châu Âu",
     "cot": [],
     "hang": [
      [
       "cà phê",
       "búp bê",
       "ga"
      ]
     ],
     "dam": [
      [
       false,
       false,
       false
      ]
     ],
     "giai": [
      "Từ vay mượn có thể thay đổi âm, cách viết và cách phân chia tiếng khi đi vào tiếng Việt."
     ],
     "goiY": "Khám phá (4–5 phút). Nêu ví dụ từ tiếng Pháp. Hỏi học sinh nghe người ở nơi mình sống gọi “cà phê” như thế nào. “Cà” trong “cà phê” không nên được hiểu theo nghĩa của “cà” trong “cà chua”."
    },
    {
     "ten": "Dạng ghép nguyên",
     "cot": [],
     "hang": [
      [
       "Khai Trí Tiến Đức"
      ],
      [
       "một tên gọi"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Một chuỗi từ được dùng cùng nhau để làm thành một tên gọi cố định."
     ],
     "goiY": "Khám phá (4–5 phút). Đây là mục mở rộng theo cách gọi của giáo trình. Ví dụ là tên một hội. Cho lớp so sánh tên cố định với tổ hợp miêu tả tự do."
    },
    {
     "ten": "Dạng ghép rút",
     "cot": [],
     "hang": [
      [
       "Vinamilk"
      ],
      [
       "Việt Nam và milk (sữa)"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Tên có thể hình thành bằng cách lấy một phần của các tiếng hoặc từ rồi kết hợp lại."
     ],
     "goiY": "Khám phá (4–5 phút). Dùng Vinamilk (tên một hãng sữa) làm ví dụ minh hoạ kiểu rút gọn. Cùng lớp thử tạo tên hư cấu cho câu lạc bộ đọc sách và giải thích phần nào đã được rút."
    }
   ],
   "luyenTap": [
    {
     "hoi": "Từ nào có yếu tố chỉ nước, “thuỷ sản” hay “sinh vật”?",
     "dap": "“Thuỷ sản”."
    },
    {
     "hoi": "Trong “cà phê”, “cà” có nghĩa như “cà chua” không?",
     "dap": "Hai cách dùng của tiếng “cà” khác nhau."
    },
    {
     "hoi": "Nêu điểm khác giữa ghép nguyên và ghép rút.",
     "dap": "Ghép nguyên giữ chuỗi từ. Ghép rút lấy một phần để tạo tên."
    }
   ],
   "vanDung": "Hỏi một người thân về một từ vay mượn họ hay dùng. Ghi từ đó và đặt một câu tiếng Việt."
  },
  {
   "so": 7,
   "chuong": "tu-loai",
   "ten": "Ba căn cứ nhận diện từ loại",
   "cauHoi": "Từ “đọc” thuộc nhóm nào? Em biết bằng cách nào?",
   "mucTieu": "Dùng ý nghĩa khái quát, khả năng kết hợp và chức năng cú pháp để giải thích từ loại.",
   "en": {
    "ten": "Three clues for word classes",
    "mucTieu": "Use general meaning, which words it combines with, and its role in the sentence to explain a word's class."
   },
   "anh": null,
   "trang": "tr. 84–88 (bản 2016)",
   "goiY": {
    "khoiDong": "Khởi động (5 phút). Đọc câu hỏi mở đầu. Cho các em suy nghĩ khoảng 20 giây rồi mời hai học sinh trả lời. Nếu có tranh, yêu cầu mỗi em nêu một điều quan sát được và liên hệ với câu hỏi.",
    "luyenTap": "Luyện tập (7 phút). Cho học sinh làm cá nhân trước. Yêu cầu các em đọc lại câu trả lời và giải thích từ hoặc dấu hiệu giúp các em lựa chọn.",
    "dapAn": "Chữa bài (4 phút). Cho học sinh tự đối chiếu từng câu. Với câu mở, chấp nhận các cách nói phù hợp, rồi mời một em giải thích vì sao cách dùng của mình tự nhiên.",
    "vanDung": "Vận dụng (5–8 phút). Cho học sinh chuẩn bị cá nhân hoặc theo cặp. Mời một hoặc hai em trình bày. Nhận xét theo yêu cầu trên slide, sau đó cho các em tự sửa một chỗ. Phần này cũng có thể giao về nhà."
   },
   "khamPha": [
    {
     "ten": "Ý nghĩa khái quát",
     "cot": [],
     "hang": [
      [
       "truyện",
       "đọc",
       "hay"
      ]
     ],
     "dam": [
      [
       false,
       false,
       false
      ]
     ],
     "giai": [
      "“Truyện” gọi tên sự vật. “Đọc” chỉ hoạt động. “Hay” có thể chỉ đặc điểm trong “truyện hay”."
     ],
     "goiY": "Khám phá (4–5 phút). Hỏi mỗi từ diễn tả điều gì trong “Em đọc một truyện hay”. Nghĩa thường gợi ý từ loại, nhưng cần xét cách dùng."
    },
    {
     "ten": "Khả năng kết hợp",
     "cot": [],
     "hang": [
      [
       "một cuốn truyện",
       "đang đọc",
       "rất hay"
      ]
     ],
     "dam": [
      [
       false,
       false,
       false
      ]
     ],
     "giai": [
      "Thử ghép từ với những từ thường đứng kèm. Mỗi nhóm có những mẫu kết hợp quen thuộc."
     ],
     "goiY": "Khám phá (4–5 phút). Cho học sinh thay “truyện” bằng “sách”, “đọc” bằng “viết”, “hay” bằng “vui”. Các phép thử có ngoại lệ và cần xem cùng các căn cứ khác."
    },
    {
     "ten": "Chức năng trong câu",
     "cot": [],
     "hang": [
      [
       "Bạn Mai đọc sách."
      ],
      [
       "Cuốn truyện này hay."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "“Đọc” là trung tâm phần nêu hoạt động.",
      "“Hay” có thể trực tiếp nêu đặc điểm của cuốn truyện."
     ],
     "goiY": "Khám phá (4–5 phút). Đối chiếu “truyện hay” với “truyện này hay”. Cùng một tính từ có thể làm phần bổ sung cho danh từ hoặc làm vị ngữ."
    },
    {
     "ten": "Hai nhóm trong giáo trình",
     "cot": [],
     "hang": [
      [
       "Danh từ, động từ, tính từ…"
      ],
      [
       "Phụ từ, kết từ, tiểu từ"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Giáo trình xếp danh từ, động từ, tính từ, số từ, đại từ vào nhóm I.",
      "Nhóm II gồm phụ từ, kết từ, tiểu từ."
     ],
     "goiY": "Khám phá (4–5 phút). Giải thích đây là cách tổ chức của hai tác giả. Ở các bài sau, mỗi nhóm được luyện trong ngữ cảnh thật và bằng phép thử cụ thể."
    }
   ],
   "luyenTap": [
    {
     "hoi": "Từ nào kết hợp với “đang” trong “sách, đọc, đẹp”?",
     "dap": "“Đang đọc” là cách kết hợp tự nhiên trong ngữ cảnh thông thường."
    },
    {
     "hoi": "Trong “Chiếc áo này đẹp”, “đẹp” làm gì?",
     "dap": "Nêu đặc điểm của chiếc áo."
    },
    {
     "hoi": "Thử kết hợp “mũ” với một số từ.",
     "dap": "Ví dụ “hai cái mũ”."
    }
   ],
   "vanDung": "Viết một câu về buổi học. Chọn một từ rồi giải thích từ loại bằng hai căn cứ."
  },
  {
   "so": 8,
   "chuong": "tu-loai",
   "ten": "Danh từ và nhóm danh từ",
   "cauHoi": "Mai mang gì đến thư viện?",
   "mucTieu": "Phân biệt danh từ riêng và danh từ chung. Dùng đúng từ chỉ đơn vị quen thuộc.",
   "en": {
    "ten": "Nouns and kinds of nouns",
    "mucTieu": "Tell proper nouns from common nouns, and use familiar unit words (quyển, con, cái…) correctly."
   },
   "anh": "bai-08",
   "trang": "tr. 89–102 (bản 2016)",
   "goiY": {
    "khoiDong": "Khởi động (5 phút). Đọc câu hỏi mở đầu. Cho các em suy nghĩ khoảng 20 giây rồi mời hai học sinh trả lời. Nếu có tranh, yêu cầu mỗi em nêu một điều quan sát được và liên hệ với câu hỏi.",
    "luyenTap": "Luyện tập (7 phút). Cho học sinh làm cá nhân trước. Yêu cầu các em đọc lại câu trả lời và giải thích từ hoặc dấu hiệu giúp các em lựa chọn.",
    "dapAn": "Chữa bài (4 phút). Cho học sinh tự đối chiếu từng câu. Với câu mở, chấp nhận các cách nói phù hợp, rồi mời một em giải thích vì sao cách dùng của mình tự nhiên.",
    "vanDung": "Vận dụng (5–8 phút). Cho học sinh chuẩn bị cá nhân hoặc theo cặp. Mời một hoặc hai em trình bày. Nhận xét theo yêu cầu trên slide, sau đó cho các em tự sửa một chỗ. Phần này cũng có thể giao về nhà."
   },
   "khamPha": [
    {
     "ten": "Danh từ riêng và danh từ chung",
     "cot": [],
     "hang": [
      [
       "Mai",
       "thư viện",
       "sách"
      ]
     ],
     "dam": [
      [
       false,
       false,
       false
      ]
     ],
     "giai": [
      "“Mai” gọi tên một người cụ thể. “Thư viện” và “sách” gọi tên những loại sự vật."
     ],
     "goiY": "Khám phá (4–5 phút). Cho học sinh nói tên thành phố mình sống và một địa điểm trong thành phố. Nhắc viết hoa tên riêng theo quy tắc đang học."
    },
    {
     "ten": "Danh từ cụ thể và trừu tượng",
     "cot": [],
     "hang": [
      [
       "bàn",
       "áo",
       "niềm vui"
      ]
     ],
     "dam": [
      [
       false,
       false,
       false
      ]
     ],
     "giai": [
      "Danh từ có thể gọi tên vật nhìn thấy hoặc một điều được xem như đối tượng suy nghĩ."
     ],
     "goiY": "Khám phá (4–5 phút). Đặt “Niềm vui của em là gặp lại bà.” Hỏi học sinh có thể chạm vào “niềm vui” như chạm vào cái bàn không. Đặt tiếp “Em rất vui” để so sánh cách dùng."
    },
    {
     "ten": "Từ chỉ đơn vị",
     "cot": [],
     "hang": [
      [
       "ba quyển vở",
       "hai con mèo",
       "một ly nước"
      ]
     ],
     "dam": [
      [
       false,
       false,
       false
      ]
     ],
     "giai": [
      "“Quyển”, “con” và “ly” giúp đếm hoặc đo sự vật theo đơn vị phù hợp."
     ],
     "goiY": "Khám phá (4–5 phút). Đối chiếu từ chỉ đơn vị tự nhiên với vật đựng làm đơn vị. Nêu thêm “hai lít nước” và cho lớp nhận ra đơn vị đo quy ước."
    },
    {
     "ten": "Mô hình nhóm danh từ",
     "cot": [
      "Phần trước",
      "Trung tâm",
      "Phần sau"
     ],
     "hang": [
      [
       "hai",
       "quyển vở",
       "mới ấy"
      ]
     ],
     "dam": [
      [
       true,
       false,
       false
      ]
     ],
     "giai": [
      "Có thể bổ sung số lượng ở trước và đặc điểm hoặc chỉ định ở sau trung tâm."
     ],
     "goiY": "Khám phá (4–5 phút). Đọc trọn “hai quyển vở mới ấy”. Yêu cầu học sinh bỏ từng phần rồi nói thông tin nào mất. Phân tích trung tâm theo mức phù hợp với lớp."
    }
   ],
   "luyenTap": [
    {
     "hoi": "Tìm danh từ riêng trong “An sống ở Montréal”.",
     "dap": "“An” và “Montréal”."
    },
    {
     "hoi": "Chọn từ chỉ đơn vị cho “ba … sách”.",
     "dap": "“Ba quyển sách” hoặc “ba cuốn sách”."
    },
    {
     "hoi": "Tìm danh từ trừu tượng giữa “ghế” và “niềm tin”.",
     "dap": "“Niềm tin”."
    }
   ],
   "vanDung": "Giơ một vật trước camera. Nói tên, số lượng và một đặc điểm của vật đó."
  },
  {
   "so": 9,
   "chuong": "tu-loai",
   "ten": "Động từ và vị từ",
   "cauHoi": "Em “đọc”, “muốn đọc” hay “bắt đầu đọc”?",
   "mucTieu": "Dùng dấu hiệu kết hợp để nhận diện động từ và phân biệt các nhóm quen thuộc.",
   "en": {
    "ten": "Verbs and predicate words",
    "mucTieu": "Use combination clues to identify verbs and tell familiar verb groups apart."
   },
   "anh": null,
   "trang": "tr. 103–114 (bản 2016)",
   "goiY": {
    "khoiDong": "Khởi động (5 phút). Đọc câu hỏi mở đầu. Cho các em suy nghĩ khoảng 20 giây rồi mời hai học sinh trả lời. Nếu có tranh, yêu cầu mỗi em nêu một điều quan sát được và liên hệ với câu hỏi.",
    "luyenTap": "Luyện tập (7 phút). Cho học sinh làm cá nhân trước. Yêu cầu các em đọc lại câu trả lời và giải thích từ hoặc dấu hiệu giúp các em lựa chọn.",
    "dapAn": "Chữa bài (4 phút). Cho học sinh tự đối chiếu từng câu. Với câu mở, chấp nhận các cách nói phù hợp, rồi mời một em giải thích vì sao cách dùng của mình tự nhiên.",
    "vanDung": "Vận dụng (5–8 phút). Cho học sinh chuẩn bị cá nhân hoặc theo cặp. Mời một hoặc hai em trình bày. Nhận xét theo yêu cầu trên slide, sau đó cho các em tự sửa một chỗ. Phần này cũng có thể giao về nhà."
   },
   "khamPha": [
    {
     "ten": "Hoạt động và trạng thái",
     "cot": [],
     "hang": [
      [
       "đọc",
       "ngủ",
       "nhớ"
      ]
     ],
     "dam": [
      [
       false,
       false,
       false
      ]
     ],
     "giai": [
      "Động từ có thể chỉ hoạt động hoặc trạng thái. Có thể làm trung tâm của vị ngữ."
     ],
     "goiY": "Khám phá (4–5 phút). So sánh “Em đọc sách”, “Em đang ngủ” và “Em nhớ bà”. Hỏi các bạn từ nào còn tự nhiên khi đi với “đang”, “vẫn” hoặc “đã”."
    },
    {
     "ten": "Động từ độc lập",
     "cot": [],
     "hang": [
      [
       "Em cười."
      ],
      [
       "Em mở cửa."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "“Cười” biểu thị một hoạt động khá trọn.",
      "“Mở” trong ví dụ hướng vào đối tượng “cửa”."
     ],
     "goiY": "Khám phá (4–5 phút). Giới thiệu nội động và ngoại động bằng hai câu. Khi đối tượng đã rõ trong hội thoại, có thể lược bỏ đối tượng, như câu đáp “Em mở rồi”."
    },
    {
     "ten": "Động từ không độc lập",
     "cot": [],
     "hang": [
      [
       "muốn đọc",
       "phải về",
       "bắt đầu học"
      ]
     ],
     "dam": [
      [
       false,
       false,
       false
      ]
     ],
     "giai": [
      "“Muốn” và “phải” bổ sung tình thái. “Bắt đầu” nêu giai đoạn của hoạt động."
     ],
     "goiY": "Khám phá (4–5 phút). Che phần sau rồi hỏi “muốn gì?”, “phải làm gì?”, “bắt đầu việc gì?”. Với lớp khá, giới thiệu thêm động từ quan hệ qua ví dụ “Lan trở thành lớp trưởng”."
    },
    {
     "ten": "Vị từ",
     "cot": [],
     "hang": [
      [
       "Bé ngủ."
      ],
      [
       "Trời lạnh."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "“Ngủ” và “lạnh” đều trực tiếp làm vị ngữ.",
      "Hai từ thuộc hai từ loại khác nhau."
     ],
     "goiY": "Khám phá (4–5 phút). Giới thiệu “vị từ” như một cách nhìn theo đặc điểm chung của động từ và tính từ. Từ loại và chức năng trong câu là hai lớp phân tích."
    }
   ],
   "luyenTap": [
    {
     "hoi": "Tìm động từ trong “Nam muốn đọc truyện”.",
     "dap": "“Muốn” và “đọc”."
    },
    {
     "hoi": "Trong “Mai mở cửa”, việc mở hướng tới gì?",
     "dap": "“Cửa” là đối tượng được mở."
    },
    {
     "hoi": "Từ nào làm vị ngữ trong “Trời lạnh”?",
     "dap": "“Lạnh”."
    }
   ],
   "vanDung": "Kể hai việc em làm buổi sáng. Dùng “đang” trong một câu và “muốn” trong câu còn lại."
  },
  {
   "so": 10,
   "chuong": "tu-loai",
   "ten": "Tính từ và mức độ",
   "cauHoi": "Cùng tả một cái áo, “rất ấm” và “ấm áp” gợi cảm giác gì?",
   "mucTieu": "Nhận diện tính từ và thử cách biểu đạt mức độ trong từng ngữ cảnh.",
   "en": {
    "ten": "Adjectives and degree",
    "mucTieu": "Identify adjectives and try different ways of showing degree (very, a little…) in context."
   },
   "anh": "bai-10",
   "trang": "tr. 115–120 (bản 2016)",
   "goiY": {
    "khoiDong": "Khởi động (5 phút). Đọc câu hỏi mở đầu. Cho các em suy nghĩ khoảng 20 giây rồi mời hai học sinh trả lời. Nếu có tranh, yêu cầu mỗi em nêu một điều quan sát được và liên hệ với câu hỏi.",
    "luyenTap": "Luyện tập (7 phút). Cho học sinh làm cá nhân trước. Yêu cầu các em đọc lại câu trả lời và giải thích từ hoặc dấu hiệu giúp các em lựa chọn.",
    "dapAn": "Chữa bài (4 phút). Cho học sinh tự đối chiếu từng câu. Với câu mở, chấp nhận các cách nói phù hợp, rồi mời một em giải thích vì sao cách dùng của mình tự nhiên.",
    "vanDung": "Vận dụng (5–8 phút). Cho học sinh chuẩn bị cá nhân hoặc theo cặp. Mời một hoặc hai em trình bày. Nhận xét theo yêu cầu trên slide, sau đó cho các em tự sửa một chỗ. Phần này cũng có thể giao về nhà."
   },
   "khamPha": [
    {
     "ten": "Đặc điểm, tính chất",
     "cot": [],
     "hang": [
      [
       "ấm",
       "rộng",
       "chăm chỉ"
      ]
     ],
     "dam": [
      [
       false,
       false,
       false
      ]
     ],
     "giai": [
      "Tính từ nêu đặc điểm của sự vật, hoạt động hoặc trạng thái được nói tới trong câu."
     ],
     "goiY": "Khám phá (4–5 phút). So sánh “Áo này ấm” và “Căn phòng rộng”. Cho học sinh đổi chủ thể để thử cùng tính từ."
    },
    {
     "ten": "Đặc trưng có thể tăng giảm",
     "cot": [],
     "hang": [
      [
       "hơi lạnh",
       "lạnh",
       "rất lạnh"
      ]
     ],
     "dam": [
      [
       false,
       false,
       false
      ]
     ],
     "giai": [
      "Các từ “hơi”, “rất”, “quá” có thể làm rõ mức độ của nhiều tính từ."
     ],
     "goiY": "Khám phá (4–5 phút). Đặt ba ví dụ lên một thang cảm nhận. Gợi thêm “lạnh hơn” để so sánh trực tiếp hai nơi hoặc hai ngày."
    },
    {
     "ten": "Đặc trưng đã xác định mức độ",
     "cot": [],
     "hang": [
      [
       "đỏ au",
       "trắng xoá",
       "đen sì"
      ]
     ],
     "dam": [
      [
       false,
       false,
       false
      ]
     ],
     "giai": [
      "Những từ này đã gợi một sắc thái hoặc mức độ rõ. Thêm “rất” thường làm cách nói kém tự nhiên."
     ],
     "goiY": "Khám phá (4–5 phút). Dùng thuật ngữ của sách với lớp khá, “đặc trưng xác định thang độ”. Cho lớp đọc “rất đỏ” và “đỏ au” rồi so sánh. Đây là xu hướng dùng từ, không phải phép thử tuyệt đối."
    },
    {
     "ten": "Từ mô phỏng trong ngữ cảnh",
     "cot": [],
     "hang": [
      [
       "Ánh đèn lung linh."
      ],
      [
       "Tiếng mưa tí tách."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Từ gợi hình hoặc gợi âm có khả năng kết hợp riêng.",
      "Hãy xét toàn câu khi phân tích."
     ],
     "goiY": "Khám phá (4–5 phút). So sánh “đèn rất sáng” và “đèn lung linh”. Đừng yêu cầu mọi từ gợi âm, gợi hình phải đi được với “rất” để học sinh nhận diện."
    }
   ],
   "luyenTap": [
    {
     "hoi": "Tìm tính từ trong “Chiếc khăn này mềm”.",
     "dap": "“Mềm”."
    },
    {
     "hoi": "Thêm một từ chỉ mức độ trước “mềm”.",
     "dap": "Ví dụ “rất mềm”, “hơi mềm”."
    },
    {
     "hoi": "Cách nói nào tự nhiên hơn, “rất đỏ” hay “rất đỏ au”?",
     "dap": "“Rất đỏ”. Cũng có thể dùng “đỏ au”."
    }
   ],
   "vanDung": "Tả nơi em đang ở bằng hai tính từ. Dùng một từ chỉ mức độ."
  },
  {
   "so": 11,
   "chuong": "tu-loai",
   "ten": "Số từ, số lượng và thứ tự",
   "cauHoi": "“Ba nhóm” có giống “nhóm ba” không?",
   "mucTieu": "Phân biệt số xác định, số ước lượng và cách nói thứ tự.",
   "en": {
    "ten": "Numbers, quantity and order",
    "mucTieu": "Tell exact numbers, approximate numbers and ways of saying order (first, second…) apart."
   },
   "anh": "bai-11",
   "trang": "tr. 122–125 (bản 2016)",
   "goiY": {
    "khoiDong": "Khởi động (5 phút). Đọc câu hỏi mở đầu. Cho các em suy nghĩ khoảng 20 giây rồi mời hai học sinh trả lời. Nếu có tranh, yêu cầu mỗi em nêu một điều quan sát được và liên hệ với câu hỏi.",
    "luyenTap": "Luyện tập (7 phút). Cho học sinh làm cá nhân trước. Yêu cầu các em đọc lại câu trả lời và giải thích từ hoặc dấu hiệu giúp các em lựa chọn.",
    "dapAn": "Chữa bài (4 phút). Cho học sinh tự đối chiếu từng câu. Với câu mở, chấp nhận các cách nói phù hợp, rồi mời một em giải thích vì sao cách dùng của mình tự nhiên.",
    "vanDung": "Vận dụng (5–8 phút). Cho học sinh chuẩn bị cá nhân hoặc theo cặp. Mời một hoặc hai em trình bày. Nhận xét theo yêu cầu trên slide, sau đó cho các em tự sửa một chỗ. Phần này cũng có thể giao về nhà."
   },
   "khamPha": [
    {
     "ten": "Số lượng xác định",
     "cot": [],
     "hang": [
      [
       "hai quyển sách",
       "mười lăm phút",
       "hai phần ba"
      ]
     ],
     "dam": [
      [
       false,
       false,
       false
      ]
     ],
     "giai": [
      "Số từ có thể nêu số lượng chính xác, gồm số nguyên và phân số."
     ],
     "goiY": "Khám phá (4–5 phút). Cho học sinh đếm đồ vật trên bàn. Đọc “hai phần ba” như một số. Khi có danh từ đếm được, số từ thường đứng ở trước."
    },
    {
     "ten": "Số lượng ước chừng",
     "cot": [],
     "hang": [
      [
       "vài quyển sách",
       "dăm phút",
       "năm sáu bạn"
      ]
     ],
     "dam": [
      [
       false,
       false,
       false
      ]
     ],
     "giai": [
      "Những cách nói này cho biết một lượng ước chừng hoặc chưa xác định."
     ],
     "goiY": "Khám phá (4–5 phút). Hỏi “vài” có giúp biết chính xác bao nhiêu không. So sánh với “ba”. Cho học sinh dùng “khoảng” trước một số xác định để tạo cách nói ước lượng."
    },
    {
     "ten": "Vị trí và thứ tự",
     "cot": [
      "Số lượng",
      "Nhãn nhóm",
      "Thứ tự"
     ],
     "hang": [
      [
       "ba nhóm",
       "nhóm ba",
       "nhóm thứ ba"
      ]
     ],
     "dam": [
      [
       true,
       false,
       false
      ]
     ],
     "giai": [
      "Số đứng trước thường để đếm. Sau danh từ, số có thể dùng để đánh số hoặc nêu thứ tự."
     ],
     "goiY": "Khám phá (4–5 phút). “Nhóm ba” có thể là tên nhãn của nhóm. “Nhóm thứ ba” nêu thứ tự rõ ràng. Cho học sinh phân biệt nhãn “phòng hai” với hai căn phòng."
    },
    {
     "ten": "Số từ và định từ",
     "cot": [],
     "hang": [
      [
       "ba bạn",
       "vài bạn",
       "những bạn ấy"
      ]
     ],
     "dam": [
      [
       false,
       false,
       false
      ]
     ],
     "giai": [
      "“Ba” chỉ số chính xác, “vài” chỉ số ước chừng. “Những” đánh dấu số nhiều mà không cho biết con số."
     ],
     "goiY": "Khám phá (4–5 phút). Đưa “mấy” như mục mở rộng theo ngữ cảnh. “Mấy giờ rồi?” là câu hỏi. “Mấy hôm nay” cho khoảng thời gian chưa xác định trong cách nói thông thường."
    }
   ],
   "luyenTap": [
    {
     "hoi": "Cụm nào nêu số chính xác, “bốn bạn” hay “vài bạn”?",
     "dap": "“Bốn bạn”."
    },
    {
     "hoi": "Đổi “ba trang” thành cách nói thứ tự.",
     "dap": "Ví dụ “trang thứ ba”."
    },
    {
     "hoi": "Điền một số từ ước lượng vào “Em có … quyển vở”.",
     "dap": "Ví dụ “Em có vài quyển vở”."
    }
   ],
   "vanDung": "Chọn hai số để giới thiệu một đồ vật hoặc một hoạt động của em. Một số dùng để đếm, một số dùng để nêu thứ tự."
  },
  {
   "so": 12,
   "chuong": "tu-loai",
   "ten": "Đại từ và cách xưng hô",
   "cauHoi": "Khi nói với bà, với bạn và với thầy cô, em xưng thế nào?",
   "mucTieu": "Chọn cách xưng hô theo người nghe và dùng đại từ để chỉ trỏ hoặc thay thế.",
   "en": {
    "ten": "Pronouns and forms of address",
    "mucTieu": "Choose how to address someone based on who is listening, and use pronouns to point or to avoid repeating."
   },
   "anh": null,
   "trang": "tr. 126–136 (bản 2016)",
   "goiY": {
    "khoiDong": "Khởi động (5 phút). Đọc câu hỏi mở đầu. Cho các em suy nghĩ khoảng 20 giây rồi mời hai học sinh trả lời. Nếu có tranh, yêu cầu mỗi em nêu một điều quan sát được và liên hệ với câu hỏi.",
    "luyenTap": "Luyện tập (7 phút). Cho học sinh làm cá nhân trước. Yêu cầu các em đọc lại câu trả lời và giải thích từ hoặc dấu hiệu giúp các em lựa chọn.",
    "dapAn": "Chữa bài (4 phút). Cho học sinh tự đối chiếu từng câu. Với câu mở, chấp nhận các cách nói phù hợp, rồi mời một em giải thích vì sao cách dùng của mình tự nhiên.",
    "vanDung": "Vận dụng (5–8 phút). Cho học sinh chuẩn bị cá nhân hoặc theo cặp. Mời một hoặc hai em trình bày. Nhận xét theo yêu cầu trên slide, sau đó cho các em tự sửa một chỗ. Phần này cũng có thể giao về nhà."
   },
   "khamPha": [
    {
     "ten": "Người nói, người nghe, người được nhắc",
     "cot": [],
     "hang": [
      [
       "tôi",
       "bạn",
       "họ"
      ]
     ],
     "dam": [
      [
       false,
       false,
       false
      ]
     ],
     "giai": [
      "Đại từ xưng hô cho biết vai của người tham gia hoặc người được nói tới."
     ],
     "goiY": "Khám phá (4–5 phút). Mời hai em đổi vai khi nói. Đại từ thích hợp phụ thuộc tuổi, quan hệ, vùng miền và hoàn cảnh giao tiếp."
    },
    {
     "ten": "Xưng hô trong gia đình và lớp học",
     "cot": [],
     "hang": [
      [
       "cháu – bà",
       "em – cô",
       "mình – bạn"
      ]
     ],
     "dam": [
      [
       false,
       false,
       false
      ]
     ],
     "giai": [
      "Các từ chỉ quan hệ thân thuộc như “bà” hoặc “cháu” có thể được dùng để xưng hô."
     ],
     "goiY": "Khám phá (4–5 phút). Đóng vai gọi điện cho bà, hỏi cô giáo và nhắn bạn cùng lớp. Xem từ “cô” trong “cô của em” và “Cô ơi, em xin hỏi” để phân biệt cách dùng."
    },
    {
     "ten": "Chỉ trỏ theo ngữ cảnh",
     "cot": [],
     "hang": [
      [
       "đây",
       "đó",
       "kia"
      ]
     ],
     "dam": [
      [
       false,
       false,
       false
      ]
     ],
     "giai": [
      "Những từ này giúp xác định người, vật hoặc nơi dựa vào tình huống đang nói."
     ],
     "goiY": "Khám phá (4–5 phút). Chỉ hai vật gần và xa camera. Đọc “Đây là vở của em” và “Kia là cửa lớp”. Nêu “đó” cũng có thể nhắc lại điều vừa nói."
    },
    {
     "ten": "Thay thế và hỏi",
     "cot": [],
     "hang": [
      [
       "Lan thích vẽ. Em ấy vẽ mỗi ngày.",
       "Ai đang vẽ?",
       "Em vẽ ở đâu?"
      ]
     ],
     "dam": [
      [
       false,
       false,
       false
      ]
     ],
     "giai": [
      "“Em ấy” giúp tránh lặp tên. “Ai”, “đâu” dùng để hỏi người hoặc nơi trong các câu này."
     ],
     "goiY": "Khám phá (4–5 phút). Với lớp khá, giới thiệu nhóm xác chỉ và phiếm chỉ theo cách trình bày của sách. Cho học sinh thử “Em cũng nghĩ vậy”, trong đó “vậy” nhắc lại cả một ý."
    }
   ],
   "luyenTap": [
    {
     "hoi": "Em xưng thế nào khi nói với ông?",
     "dap": "Ví dụ xưng “cháu” hoặc “con”, tuỳ cách gọi trong gia đình."
    },
    {
     "hoi": "Thay “Lan” ở câu thứ hai trong “Lan đã về. Lan đang ăn cơm”.",
     "dap": "“Bạn ấy đang ăn cơm.”"
    },
    {
     "hoi": "Từ “đâu” hỏi gì trong “Em để vở ở đâu”?",
     "dap": "Hỏi nơi chốn."
    }
   ],
   "vanDung": "Viết một đoạn chat hai lượt với người thân ở Việt Nam. Gạch dưới những từ dùng để xưng hô."
  },
  {
   "so": 13,
   "chuong": "tu-loai",
   "ten": "Phụ từ, định từ và phó từ",
   "cauHoi": "“Các bạn đang học” cho em biết thêm gì?",
   "mucTieu": "Phân biệt từ đi cùng danh từ với từ đi cùng động từ hoặc tính từ.",
   "en": {
    "ten": "Determiners and adverbs",
    "mucTieu": "Tell words that go with nouns apart from words that go with verbs or adjectives."
   },
   "anh": null,
   "trang": "tr. 137–151 (bản 2016)",
   "goiY": {
    "khoiDong": "Khởi động (5 phút). Đọc câu hỏi mở đầu. Cho các em suy nghĩ khoảng 20 giây rồi mời hai học sinh trả lời. Nếu có tranh, yêu cầu mỗi em nêu một điều quan sát được và liên hệ với câu hỏi.",
    "luyenTap": "Luyện tập (7 phút). Cho học sinh làm cá nhân trước. Yêu cầu các em đọc lại câu trả lời và giải thích từ hoặc dấu hiệu giúp các em lựa chọn.",
    "dapAn": "Chữa bài (4 phút). Cho học sinh tự đối chiếu từng câu. Với câu mở, chấp nhận các cách nói phù hợp, rồi mời một em giải thích vì sao cách dùng của mình tự nhiên.",
    "vanDung": "Vận dụng (5–8 phút). Cho học sinh chuẩn bị cá nhân hoặc theo cặp. Mời một hoặc hai em trình bày. Nhận xét theo yêu cầu trên slide, sau đó cho các em tự sửa một chỗ. Phần này cũng có thể giao về nhà."
   },
   "khamPha": [
    {
     "ten": "Định từ",
     "cot": [],
     "hang": [
      [
       "những quyển sách",
       "các bạn",
       "mọi lớp"
      ]
     ],
     "dam": [
      [
       false,
       false,
       false
      ]
     ],
     "giai": [
      "Định từ thường đứng trước nhóm danh từ và góp phần biểu đạt lượng hoặc phạm vi."
     ],
     "goiY": "Khám phá (4–5 phút). So sánh “những bạn ấy” và “mọi bạn trong nhóm”. Với lớp khá, giới thiệu “cái” hoặc “mấy” có cách phân tích tuỳ vị trí và nghĩa."
    },
    {
     "ten": "Phó từ đứng trước",
     "cot": [],
     "hang": [
      [
       "đang học",
       "chưa về",
       "rất vui"
      ]
     ],
     "dam": [
      [
       false,
       false,
       false
      ]
     ],
     "giai": [
      "Phó từ có thể bổ sung thời gian, sự tiếp diễn, sự phủ định hoặc mức độ."
     ],
     "goiY": "Khám phá (4–5 phút). Phân biệt “đang”, “chưa”, “rất” theo thông tin chúng bổ sung. Mời học sinh thử “vẫn học”, “không về”, “hơi vui”."
    },
    {
     "ten": "Phó từ đứng sau",
     "cot": [],
     "hang": [
      [
       "đẹp lắm",
       "chạy nhanh quá",
       "tìm ra"
      ]
     ],
     "dam": [
      [
       false,
       false,
       false
      ]
     ],
     "giai": [
      "Vị trí sau động từ hoặc tính từ có thể biểu thị mức độ hoặc kết quả, tuỳ từ và nghĩa."
     ],
     "goiY": "Khám phá (4–5 phút). Tập trung vào “lắm” và “quá”. Với lớp khá, giải thích “ra” chỉ kết quả trong “tìm ra” nhưng là từ chỉ hướng trong một số kết hợp khác."
    },
    {
     "ten": "Mô hình kết hợp",
     "cot": [
      "Định từ + danh từ",
      "Phó từ + động từ",
      "Phó từ + tính từ"
     ],
     "hang": [
      [
       "các bạn",
       "đang học",
       "rất chăm"
      ]
     ],
     "dam": [
      [
       true,
       false,
       false
      ]
     ],
     "giai": [
      "“Các” đi cùng danh từ “bạn”. “Đang” đi cùng động từ “học”. “Rất” đi cùng tính từ “chăm”."
     ],
     "goiY": "Khám phá (4–5 phút). Cho mỗi nhóm thay một phụ từ sao cho câu vẫn tự nhiên. Ví dụ “những bạn ấy vẫn học rất chăm”. So sánh sự thay đổi về nghĩa."
    }
   ],
   "luyenTap": [
    {
     "hoi": "Tìm định từ trong “Những quyển vở này mới”.",
     "dap": "“Những”."
    },
    {
     "hoi": "Tìm phó từ trong “Mai chưa về”.",
     "dap": "“Chưa”."
    },
    {
     "hoi": "Đổi “Áo này đẹp” thành câu có phó từ chỉ mức độ.",
     "dap": "Ví dụ “Áo này đẹp lắm.”"
    }
   ],
   "vanDung": "Viết ba câu về buổi học. Lần lượt dùng “các”, “đang” và “rất”."
  },
  {
   "so": 14,
   "chuong": "tu-loai",
   "ten": "Kết từ và quan hệ giữa các ý",
   "cauHoi": "“Em mặc áo khoác vì trời lạnh.” Hai ý nối với nhau thế nào?",
   "mucTieu": "Nhận ra kết từ đẳng lập và chính phụ qua quan hệ giữa các phần được nối.",
   "en": {
    "ten": "Connectives and links between ideas",
    "mucTieu": "Recognise connectives (và, nhưng, vì, nếu…) by how they link the parts they join."
   },
   "anh": null,
   "trang": "tr. 152–165 (bản 2016)",
   "goiY": {
    "khoiDong": "Khởi động (5 phút). Đọc câu hỏi mở đầu. Cho các em suy nghĩ khoảng 20 giây rồi mời hai học sinh trả lời. Nếu có tranh, yêu cầu mỗi em nêu một điều quan sát được và liên hệ với câu hỏi.",
    "luyenTap": "Luyện tập (7 phút). Cho học sinh làm cá nhân trước. Yêu cầu các em đọc lại câu trả lời và giải thích từ hoặc dấu hiệu giúp các em lựa chọn.",
    "dapAn": "Chữa bài (4 phút). Cho học sinh tự đối chiếu từng câu. Với câu mở, chấp nhận các cách nói phù hợp, rồi mời một em giải thích vì sao cách dùng của mình tự nhiên.",
    "vanDung": "Vận dụng (5–8 phút). Cho học sinh chuẩn bị cá nhân hoặc theo cặp. Mời một hoặc hai em trình bày. Nhận xét theo yêu cầu trên slide, sau đó cho các em tự sửa một chỗ. Phần này cũng có thể giao về nhà."
   },
   "khamPha": [
    {
     "ten": "Kết từ đẳng lập",
     "cot": [],
     "hang": [
      [
       "bút và vở",
       "đọc hoặc vẽ",
       "mệt nhưng vui"
      ]
     ],
     "dam": [
      [
       false,
       false,
       false
      ]
     ],
     "giai": [
      "“Và” thêm ý. “Hoặc” nêu lựa chọn. “Nhưng” đặt hai ý tương phản cạnh nhau."
     ],
     "goiY": "Khám phá (4–5 phút). Cho học sinh thay “và” bằng “hoặc” trong “Em mang bút và vở” để nhận ra yêu cầu thay đổi."
    },
    {
     "ten": "Kết từ chính phụ",
     "cot": [],
     "hang": [
      [
       "món quà của bà"
      ],
      [
       "đi học bằng xe buýt"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "“Của” nêu quan hệ sở thuộc hoặc liên hệ.",
      "“Bằng” giới thiệu phương tiện."
     ],
     "goiY": "Khám phá (4–5 phút). Hỏi “của ai?” và “bằng gì?” để làm rõ quan hệ. Cùng học sinh thử “học với bạn” và “mua sách cho em”."
    },
    {
     "ten": "Nguyên nhân và điều kiện",
     "cot": [
      "Nguyên nhân / điều kiện",
      "Kết quả / việc dự kiến"
     ],
     "hang": [
      [
       "Vì trời lạnh",
       "em mặc áo khoác"
      ],
      [
       "Nếu trời mưa",
       "mình học trong nhà"
      ]
     ],
     "dam": [
      [
       true,
       false
      ],
      [
       true,
       false
      ]
     ],
     "giai": [
      "“Vì” dẫn nguyên nhân. “Nếu” dẫn điều kiện."
     ],
     "goiY": "Khám phá (4–5 phút). Giới thiệu các cặp “vì … nên …” và “nếu … thì …”. Đọc cả phiên bản có đủ cặp và phiên bản lược một tiếng khi quan hệ vẫn rõ."
    },
    {
     "ten": "Nhượng bộ và tương phản",
     "cot": [],
     "hang": [
      [
       "Tuy trời mưa, em vẫn đi học."
      ],
      [
       "Trời mưa nhưng em vẫn đi học."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "“Tuy” dẫn ý nhượng bộ.",
      "“Nhưng” đánh dấu ý trái với điều người nghe có thể chờ đợi."
     ],
     "goiY": "Khám phá (4–5 phút). Cho học sinh giải thích vì sao kết quả “vẫn đi học” có thể gây ngạc nhiên. Nêu “vẫn” bổ sung ý tiếp diễn trong câu."
    }
   ],
   "luyenTap": [
    {
     "hoi": "Điền “và” hoặc “hoặc” để nêu lựa chọn giữa vẽ và đọc.",
     "dap": "“Em có thể vẽ hoặc đọc.”"
    },
    {
     "hoi": "Tìm từ dẫn nguyên nhân trong “Vì tuyết rơi, em ở nhà”.",
     "dap": "“Vì”."
    },
    {
     "hoi": "Nối “Em mua sách” với “bà” để nói người nhận quà.",
     "dap": "“Em mua sách cho bà.”"
    }
   ],
   "vanDung": "Dùng “vì” để giải thích một thói quen. Dùng “nếu” để nêu một kế hoạch cuối tuần."
  },
  {
   "so": 15,
   "chuong": "tu-loai",
   "ten": "Tiểu từ, trợ từ và tình thái từ",
   "cauHoi": "“Cô đọc lại” nghe khác “Cô đọc lại ạ?” thế nào?",
   "mucTieu": "Nhận ra từ dùng để nhấn mạnh hoặc biểu thị thái độ trong hội thoại.",
   "en": {
    "ten": "Particles for emphasis and attitude",
    "mucTieu": "Recognise words (chính, ạ, nhé, à…) that add emphasis or show attitude in conversation."
   },
   "anh": "bai-15",
   "trang": "tr. 166–173 (bản 2016)",
   "goiY": {
    "khoiDong": "Khởi động (5 phút). Đọc câu hỏi mở đầu. Cho các em suy nghĩ khoảng 20 giây rồi mời hai học sinh trả lời. Nếu có tranh, yêu cầu mỗi em nêu một điều quan sát được và liên hệ với câu hỏi.",
    "luyenTap": "Luyện tập (7 phút). Cho học sinh làm cá nhân trước. Yêu cầu các em đọc lại câu trả lời và giải thích từ hoặc dấu hiệu giúp các em lựa chọn.",
    "dapAn": "Chữa bài (4 phút). Cho học sinh tự đối chiếu từng câu. Với câu mở, chấp nhận các cách nói phù hợp, rồi mời một em giải thích vì sao cách dùng của mình tự nhiên.",
    "vanDung": "Vận dụng (5–8 phút). Cho học sinh chuẩn bị cá nhân hoặc theo cặp. Mời một hoặc hai em trình bày. Nhận xét theo yêu cầu trên slide, sau đó cho các em tự sửa một chỗ. Phần này cũng có thể giao về nhà."
   },
   "khamPha": [
    {
     "ten": "Trợ từ nhấn mạnh",
     "cot": [],
     "hang": [
      [
       "Chính Lan tìm thấy sách."
      ],
      [
       "Lan đọc đến ba quyển."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "“Chính” nhấn vào người thực hiện.",
      "“Đến” cho thấy số lượng làm người nói chú ý."
     ],
     "goiY": "Khám phá (4–5 phút). Thử lược “chính” và “đến”. Nội dung chính vẫn nhận ra, nhưng trọng tâm hoặc cách đánh giá thay đổi."
    },
    {
     "ten": "Tình thái từ cuối câu",
     "cot": [],
     "hang": [
      [
       "Cô đọc lại ạ?",
       "Mình đọc cùng nhé.",
       "Bạn về rồi à?"
      ]
     ],
     "dam": [
      [
       false,
       false,
       false
      ]
     ],
     "giai": [
      "“Ạ” biểu thị sự lễ phép. “Nhé” tạo lời đề nghị thân thiện. “À” có thể dùng để hỏi hoặc xác nhận."
     ],
     "goiY": "Khám phá (4–5 phút). Đọc thành tiếng với ngữ điệu phù hợp. Cho lớp đóng vai hỏi cô, rủ bạn và xác nhận một điều vừa nghe."
    },
    {
     "ten": "Cùng từ, khác cách dùng",
     "cot": [],
     "hang": [
      [
       "Em đến trường."
      ],
      [
       "Em đọc đến ba quyển."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Ở câu đầu, “đến” nêu hoạt động di chuyển tới đích.",
      "Ở câu sau, “đến” nhấn vào số lượng."
     ],
     "goiY": "Khám phá (4–5 phút). Gọi hai học sinh đọc. Hỏi “đến đâu?” ở câu đầu và “bao nhiêu quyển?” ở câu sau, rồi đối chiếu vai trò."
    },
    {
     "ten": "Xưng hô và thái độ",
     "cot": [],
     "hang": [
      [
       "Bà ăn cơm chưa ạ?"
      ],
      [
       "Cậu ăn cơm chưa?"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Cách xưng hô và từ cuối câu cùng thể hiện quan hệ với người nghe."
     ],
     "goiY": "Khám phá (4–5 phút). Ghi nhận cách dùng khác nhau giữa vùng miền và gia đình. Có thể chấp nhận “dạ”, “ạ” hoặc cách nói lễ phép khác theo tình huống."
    }
   ],
   "luyenTap": [
    {
     "hoi": "Tìm từ nhấn mạnh trong “Chính Mai mở cửa”.",
     "dap": "“Chính”."
    },
    {
     "hoi": "Thêm một tiếng để hỏi cô giáo cho lễ phép.",
     "dap": "Ví dụ “Cô cho em hỏi ạ?”"
    },
    {
     "hoi": "Dùng “nhé” để rủ bạn học.",
     "dap": "Ví dụ “Chiều nay mình học cùng nhé.”"
    }
   ],
   "vanDung": "Viết hai lời đề nghị có cùng mục đích. Một lời nói với bạn, một lời nói với cô giáo."
  },
  {
   "so": 16,
   "chuong": "tu-loai",
   "ten": "Thực từ, hư từ và chuyển di từ loại",
   "cauHoi": "“Em suy nghĩ” và “một suy nghĩ” khác nhau ở đâu?",
   "mucTieu": "Giải thích cách dùng của từ theo ngữ cảnh và vận dụng kiến thức của Tập 1 vào đoạn ngắn.",
   "en": {
    "ten": "Content words, function words and changing word classes",
    "mucTieu": "Explain how a word is used in context, and apply everything from Part 1 to a short message."
   },
   "anh": null,
   "trang": "tr. 174–180 (bản 2016)",
   "goiY": {
    "khoiDong": "Khởi động (5 phút). Đọc câu hỏi mở đầu. Cho các em suy nghĩ khoảng 20 giây rồi mời hai học sinh trả lời. Nếu có tranh, yêu cầu mỗi em nêu một điều quan sát được và liên hệ với câu hỏi.",
    "luyenTap": "Luyện tập (7 phút). Cho học sinh làm cá nhân trước. Yêu cầu các em đọc lại câu trả lời và giải thích từ hoặc dấu hiệu giúp các em lựa chọn.",
    "dapAn": "Chữa bài (4 phút). Cho học sinh tự đối chiếu từng câu. Với câu mở, chấp nhận các cách nói phù hợp, rồi mời một em giải thích vì sao cách dùng của mình tự nhiên.",
    "vanDung": "Vận dụng (5–8 phút). Cho học sinh chuẩn bị cá nhân hoặc theo cặp. Mời một hoặc hai em trình bày. Nhận xét theo yêu cầu trên slide, sau đó cho các em tự sửa một chỗ. Phần này cũng có thể giao về nhà."
   },
   "khamPha": [
    {
     "ten": "Thực từ và hư từ",
     "cot": [],
     "hang": [
      [
       "Mai đọc sách."
      ],
      [
       "Mai đang đọc sách."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "“Đọc” và “sách” mang nội dung từ vựng.",
      "“Đang” góp thêm ý nghĩa thời gian và diễn tiến."
     ],
     "goiY": "Khám phá (4–5 phút). Dùng mô hình đối chiếu. Quan hệ thực từ và hư từ được giáo trình bàn riêng. Khi phân tích, xem mức độ mang nghĩa từ vựng và nhiệm vụ ngữ pháp của từ trong câu."
    },
    {
     "ten": "Chuyển di từ loại",
     "cot": [],
     "hang": [
      [
       "Em suy nghĩ về bài học."
      ],
      [
       "Em ghi lại một suy nghĩ."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Trong câu đầu, “suy nghĩ” nêu hoạt động.",
      "Trong câu sau, nó gọi tên một ý được ghi lại."
     ],
     "goiY": "Khám phá (4–5 phút). Thử “đang suy nghĩ” và “một suy nghĩ”. Gợi thêm “Em yêu làng quê” và “tình yêu quê hương” để thảo luận vai trò của kết hợp từ."
    },
    {
     "ten": "Từ loại theo cách dùng",
     "cot": [],
     "hang": [
      [
       "Cô ấy đang cân gạo."
      ],
      [
       "Cái cân ở trên bàn."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "“Cân” đi với “đang” khi nêu hoạt động.",
      "“Cân” đi với “cái” khi gọi tên dụng cụ."
     ],
     "goiY": "Khám phá (4–5 phút). Dùng hai hình ảnh hoặc động tác để diễn. Phép thử giúp nhận diện cách dùng trong từng câu. Để xác định quan hệ lịch sử giữa hai cách dùng cần thêm cứ liệu."
    },
    {
     "ten": "Đọc và phân tích một tin nhắn",
     "cot": [],
     "hang": [
      [
       "Bà ơi, con đang gói quà."
      ],
      [
       "Mai con sẽ gửi hai món quà ạ."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "“Đang” và “sẽ” bổ sung ý nghĩa thời gian.",
      "“Hai” chỉ số lượng. “Ạ” thể hiện sự lễ phép."
     ],
     "goiY": "Khám phá (4–5 phút). Mời các em giải thích xưng hô. Thử thay một từ để thay đổi thời gian hoặc số lượng, rồi đọc lại tin nhắn với giọng tự nhiên."
    }
   ],
   "luyenTap": [
    {
     "hoi": "Trong “Em nhớ bà”, tìm động từ.",
     "dap": "“Nhớ”."
    },
    {
     "hoi": "Trong “Những ngày ấy”, tìm định từ.",
     "dap": "“Những”."
    },
    {
     "hoi": "Đặt hai câu dùng “cân” theo hai cách đã học.",
     "dap": "Ví dụ “Em cân táo” và “Em đặt táo lên cân”."
    }
   ],
   "vanDung": "Viết tin nhắn 4 câu cho người thân. Dùng một từ ghép, một từ láy, một phó từ và một tiểu từ. Gạch dưới từng từ."
  },
  {
   "so": 17,
   "chuong": "cum-tu",
   "ten": "Từ và cụm từ",
   "cauHoi": "“Áo mưa” và “áo màu vàng” có gì khác nhau?",
   "mucTieu": "Phân biệt từ ghép, cụm từ tự do và ngữ cố định. Nhận ra ba kiểu quan hệ trong cụm từ.",
   "en": {
    "ten": "Words and phrases",
    "mucTieu": "Tell compound words, free phrases and fixed expressions apart. Recognise three kinds of relationships in phrases."
   },
   "anh": null,
   "trang": "tr. 5–17 (bản 1996)",
   "goiY": {
    "khoiDong": "Khởi động (5 phút). Đọc câu hỏi mở đầu. Cho các em suy nghĩ khoảng 20 giây rồi mời hai học sinh trả lời. Nếu có tranh, yêu cầu mỗi em nêu một điều quan sát được và liên hệ với câu hỏi.",
    "luyenTap": "Luyện tập (7 phút). Cho học sinh làm cá nhân trước. Yêu cầu các em đọc lại câu trả lời và giải thích từ hoặc dấu hiệu giúp các em lựa chọn.",
    "dapAn": "Chữa bài (4 phút). Cho học sinh tự đối chiếu từng câu. Với câu mở, chấp nhận các cách nói phù hợp, rồi mời một em giải thích vì sao cách dùng của mình tự nhiên.",
    "vanDung": "Vận dụng (5–8 phút). Cho học sinh chuẩn bị cá nhân hoặc theo cặp. Mời một hoặc hai em trình bày. Nhận xét theo yêu cầu trên slide, sau đó cho các em tự sửa một chỗ. Phần này cũng có thể giao về nhà."
   },
   "khamPha": [
    {
     "ten": "Từ ghép và cụm từ",
     "cot": [],
     "hang": [
      [
       "áo mưa"
      ],
      [
       "áo màu vàng"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "“Áo mưa” gọi tên một loại áo.",
      "Trong “áo màu vàng”, phần sau miêu tả chiếc áo đang nói đến."
     ],
     "goiY": "Khám phá (4–5 phút). Cho học sinh thay “màu vàng” bằng “màu xanh”. Thử thay “mưa” bằng “khoác” để thấy thay một tiếng có thể tạo tên loại áo khác. Dấu cách không đủ để phân biệt."
    },
    {
     "ten": "Ngữ cố định và ngữ nửa cố định",
     "cot": [],
     "hang": [
      [
       "nhanh như chớp"
      ],
      [
       "đi học / đi chơi"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Ngữ cố định có cách nói quen dùng.",
      "Với ngữ nửa cố định, một phần có sẵn và phần kia có thể thay đổi theo mẫu."
     ],
     "goiY": "Khám phá (4–5 phút). Nêu “nhanh như chớp” diễn tả rất nhanh. Trong cách phân tích của tác giả, “đi học”, “đi chơi” minh hoạ nhóm có một phần ổn định và một phần thay được. Giải thích đây là mục mở rộng."
    },
    {
     "ten": "Cụm từ chính phụ và đẳng lập",
     "cot": [],
     "hang": [
      [
       "đọc truyện"
      ],
      [
       "bút và vở"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "“Đọc” là thành tố chính, “truyện” bổ sung đối tượng.",
      "“Bút” và “vở” có vai trò ngang nhau trong phép nối."
     ],
     "goiY": "Khám phá (4–5 phút). Đặt hai cụm vào câu. “Em đọc truyện” và “Em mang bút và vở”. Hỏi mỗi phần đóng vai trò gì. Phân biệt chính về ngữ pháp với quan trọng về thông tin."
    },
    {
     "ten": "Quan hệ chủ – vị",
     "cot": [
      "Chủ ngữ",
      "Vị ngữ"
     ],
     "hang": [
      [
       "trời",
       "mưa"
      ]
     ],
     "dam": [
      [
       true,
       false
      ]
     ],
     "giai": [
      "“Trời” nêu đối tượng. “Mưa” nêu điều xảy ra. Cụm “trời mưa” có thể nằm trong một câu lớn hơn."
     ],
     "goiY": "Khám phá (4–5 phút). Viết ngoặc vuông quanh cụm nhỏ. Hỏi việc “thấy” bao trùm cả hai tiếng nào. Tạm dùng ví dụ này để nhận ra cụm chủ – vị, chưa cần đặt tên cho cấu tạo toàn câu."
    }
   ],
   "luyenTap": [
    {
     "hoi": "Trong “vở và bút”, hai phần có quan hệ gì?",
     "dap": "Quan hệ đẳng lập."
    },
    {
     "hoi": "Trong “đọc sách”, thành tố chính là từ nào?",
     "dap": "“Đọc”."
    },
    {
     "hoi": "Phần nào tạo cụm chủ – vị trong “Em thấy tuyết rơi”?",
     "dap": "“Tuyết rơi”. “Tuyết” là chủ ngữ, “rơi” là vị ngữ."
    }
   ],
   "vanDung": "Chọn một đồ vật trước camera. Nói tên loại đồ vật rồi dùng một cụm từ để tả đồ vật đó."
  },
  {
   "so": 18,
   "chuong": "cum-tu",
   "ten": "Cụm danh từ",
   "cauHoi": "Em muốn mượn “sách” hay “hai cuốn sách màu xanh ấy”?",
   "mucTieu": "Tách phần trước, trung tâm và phần sau. Dùng cụm danh từ để chỉ đúng đồ vật.",
   "en": {
    "ten": "Noun phrases",
    "mucTieu": "Split a noun phrase into the part before, the head and the part after. Use noun phrases to point to exactly the right thing."
   },
   "anh": "bai-18",
   "trang": "tr. 24–61 (bản 1996)",
   "goiY": {
    "khoiDong": "Khởi động (5 phút). Đọc câu hỏi mở đầu. Cho các em suy nghĩ khoảng 20 giây rồi mời hai học sinh trả lời. Nếu có tranh, yêu cầu mỗi em nêu một điều quan sát được và liên hệ với câu hỏi.",
    "luyenTap": "Luyện tập (7 phút). Cho học sinh làm cá nhân trước. Yêu cầu các em đọc lại câu trả lời và giải thích từ hoặc dấu hiệu giúp các em lựa chọn.",
    "dapAn": "Chữa bài (4 phút). Cho học sinh tự đối chiếu từng câu. Với câu mở, chấp nhận các cách nói phù hợp, rồi mời một em giải thích vì sao cách dùng của mình tự nhiên.",
    "vanDung": "Vận dụng (5–8 phút). Cho học sinh chuẩn bị cá nhân hoặc theo cặp. Mời một hoặc hai em trình bày. Nhận xét theo yêu cầu trên slide, sau đó cho các em tự sửa một chỗ. Phần này cũng có thể giao về nhà."
   },
   "khamPha": [
    {
     "ten": "Phần trung tâm",
     "cot": [],
     "hang": [
      [
       "hai cuốn sách"
      ],
      [
       "ba con mèo"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "“Cuốn sách” và “con mèo” là phần trung tâm trong các ví dụ này.",
      "“Cuốn”, “con” chỉ đơn vị dùng để đếm."
     ],
     "goiY": "Khám phá (4–5 phút). Hỏi học sinh đang đếm những gì. Giải thích một phần trung tâm có thể có từ chỉ đơn vị và danh từ chỉ loại sự vật. So sánh “sách mới” và “hai cuốn sách mới”."
    },
    {
     "ten": "Phần phụ trước",
     "cot": [],
     "hang": [
      [
       "những bức ảnh",
       "hai bức ảnh",
       "tất cả những bức ảnh"
      ]
     ],
     "dam": [
      [
       false,
       false,
       false
      ]
     ],
     "giai": [
      "Phần trước có thể nêu số lượng hoặc phạm vi. “Hai” nêu con số, “những” gợi số nhiều, “tất cả” bao quát toàn bộ."
     ],
     "goiY": "Khám phá (4–5 phút). Cho lớp nghe ba lời nhờ tìm ảnh. Hỏi lời nào yêu cầu đúng hai bức. Với lớp khá, phân biệt các vị trí của từ chỉ tổng lượng và từ chỉ số lượng."
    },
    {
     "ten": "Phần phụ sau",
     "cot": [],
     "hang": [
      [
       "tấm ảnh cũ",
       "tấm ảnh của bà",
       "tấm ảnh ấy"
      ]
     ],
     "dam": [
      [
       false,
       false,
       false
      ]
     ],
     "giai": [
      "Phần sau có thể miêu tả đặc điểm, nêu quan hệ hoặc giúp xác định sự vật đang được nhắc đến."
     ],
     "goiY": "Khám phá (4–5 phút). Yêu cầu học sinh thay “cũ” bằng “mới”, “của bà” bằng “của em”, “ấy” bằng “này”. Giải thích “ấy” thường đứng sau phần miêu tả trong ví dụ như “tấm ảnh cũ ấy”."
    },
    {
     "ten": "Mô hình ba phần",
     "cot": [
      "Phần phụ trước",
      "Trung tâm",
      "Phần phụ sau"
     ],
     "hang": [
      [
       "hai",
       "cuốn sách",
       "màu xanh ấy"
      ]
     ],
     "dam": [
      [
       false,
       true,
       false
      ]
     ],
     "giai": [
      "Một cụm danh từ có thể dùng đủ ba phần. Phần bổ sung giúp người nghe nhận ra đúng cuốn sách đang nói tới."
     ],
     "goiY": "Khám phá (4–5 phút). Cho học sinh ghép thẻ theo mô hình. Gợi ý khi chỉ một nhóm đã biết là “hai cuốn sách ấy”. So sánh với lời nói khi chưa biết cuốn sách nào."
    }
   ],
   "luyenTap": [
    {
     "hoi": "Trong “ba chiếc áo mới”, phần trước là gì?",
     "dap": "“Ba”."
    },
    {
     "hoi": "Trong “một bức ảnh của bà”, cụm nào nêu quan hệ?",
     "dap": "“Của bà”."
    },
    {
     "hoi": "Thêm từ chỉ định vào sau “hai cuốn truyện”.",
     "dap": "Ví dụ “hai cuốn truyện này” hoặc “hai cuốn truyện ấy”."
    }
   ],
   "vanDung": "Tìm hai đồ vật giống nhau. Dùng cụm danh từ để bạn nghe biết chính xác em đang chỉ vào vật nào."
  },
  {
   "so": 19,
   "chuong": "cum-tu",
   "ten": "Cụm động từ",
   "cauHoi": "“Đọc” có thể mở rộng thành “đang đọc truyện cho em” như thế nào?",
   "mucTieu": "Tìm động từ trung tâm và giải thích phần đi trước, đi sau động từ.",
   "en": {
    "ten": "Verb phrases",
    "mucTieu": "Find the head verb and explain the parts that come before and after it."
   },
   "anh": null,
   "trang": "tr. 62–99 (bản 1996)",
   "goiY": {
    "khoiDong": "Khởi động (5 phút). Đọc câu hỏi mở đầu. Cho các em suy nghĩ khoảng 20 giây rồi mời hai học sinh trả lời. Nếu có tranh, yêu cầu mỗi em nêu một điều quan sát được và liên hệ với câu hỏi.",
    "luyenTap": "Luyện tập (7 phút). Cho học sinh làm cá nhân trước. Yêu cầu các em đọc lại câu trả lời và giải thích từ hoặc dấu hiệu giúp các em lựa chọn.",
    "dapAn": "Chữa bài (4 phút). Cho học sinh tự đối chiếu từng câu. Với câu mở, chấp nhận các cách nói phù hợp, rồi mời một em giải thích vì sao cách dùng của mình tự nhiên.",
    "vanDung": "Vận dụng (5–8 phút). Cho học sinh chuẩn bị cá nhân hoặc theo cặp. Mời một hoặc hai em trình bày. Nhận xét theo yêu cầu trên slide, sau đó cho các em tự sửa một chỗ. Phần này cũng có thể giao về nhà."
   },
   "khamPha": [
    {
     "ten": "Động từ trung tâm",
     "cot": [],
     "hang": [
      [
       "đọc sách"
      ],
      [
       "gấp giấy"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "“Đọc” và “gấp” là trung tâm.",
      "“Sách” và “giấy” chỉ đối tượng của hoạt động."
     ],
     "goiY": "Khám phá (4–5 phút). Thử bỏ phần sau để nghe từ nào giữ hành động chính. Giải thích có động từ cần đối tượng trong nhiều ngữ cảnh, như “đặt” thường nêu cả vật được đặt lẫn nơi đặt."
    },
    {
     "ten": "Phụ trước động từ",
     "cot": [],
     "hang": [
      [
       "đã đọc",
       "vẫn đọc",
       "chưa đọc"
      ]
     ],
     "dam": [
      [
       false,
       false,
       false
      ]
     ],
     "giai": [
      "Phần trước có thể nêu thời gian, tiếp diễn hoặc sự việc chưa xảy ra tính đến một mốc."
     ],
     "goiY": "Khám phá (4–5 phút). Cho lớp làm động tác đang đọc rồi dừng. Hỏi lúc nào nói được “đang đọc”, “đã đọc”. So sánh “vẫn đọc” với “chưa đọc” theo ý nghĩa."
    },
    {
     "ten": "Phụ sau động từ",
     "cot": [],
     "hang": [
      [
       "gửi thư",
       "đi vào lớp",
       "đọc xong"
      ]
     ],
     "dam": [
      [
       false,
       false,
       false
      ]
     ],
     "giai": [
      "Phần sau có thể chỉ đối tượng, hướng hoặc kết quả. Vai trò của nó phụ thuộc vào nghĩa và cách kết hợp."
     ],
     "goiY": "Khám phá (4–5 phút). Lần lượt hỏi “gửi cái gì?”, “đi đâu?”, “đọc đến mức nào?”. Với lớp khá, đề nghị phân tích “gửi thư cho bà” theo đối tượng và người nhận."
    },
    {
     "ten": "Mô hình cụm động từ",
     "cot": [
      "Phần phụ trước",
      "Trung tâm",
      "Phần phụ sau"
     ],
     "hang": [
      [
       "đang",
       "gói",
       "quà cho bà"
      ]
     ],
     "dam": [
      [
       false,
       true,
       false
      ]
     ],
     "giai": [
      "“Đang” xác định diễn tiến. “Gói” nêu hoạt động. Phần sau cho biết vật được gói và người nhận."
     ],
     "goiY": "Khám phá (4–5 phút). Đặt cả cụm vào câu “Em đang gói quà cho bà”. Sau đó thêm “Em” ở trước trên bảng để tách chủ ngữ khỏi cụm động từ."
    }
   ],
   "luyenTap": [
    {
     "hoi": "Tìm động từ trung tâm trong “chưa đọc truyện”.",
     "dap": "“Đọc”."
    },
    {
     "hoi": "“Vào lớp” bổ sung gì trong “chạy vào lớp”?",
     "dap": "Cho biết hướng và đích của việc chạy."
    },
    {
     "hoi": "Thêm phần sau vào “đã gửi”.",
     "dap": "Ví dụ “đã gửi thư cho bà”."
    }
   ],
   "vanDung": "Nói về một việc em đang làm và một việc em đã làm xong. Chỉ phần trước, trung tâm và phần sau nếu có."
  },
  {
   "so": 20,
   "chuong": "cum-tu",
   "ten": "Cụm tính từ",
   "cauHoi": "“Lạnh”, “hơi lạnh” và “lạnh hơn hôm qua” khác nhau ở đâu?",
   "mucTieu": "Dùng cụm tính từ để chỉ mức độ, so sánh hoặc nêu phương diện của đặc điểm.",
   "en": {
    "ten": "Adjective phrases",
    "mucTieu": "Use adjective phrases to show degree, to compare, or to say in what way something has a quality."
   },
   "anh": null,
   "trang": "tr. 100–105 (bản 1996)",
   "goiY": {
    "khoiDong": "Khởi động (5 phút). Đọc câu hỏi mở đầu. Cho các em suy nghĩ khoảng 20 giây rồi mời hai học sinh trả lời. Nếu có tranh, yêu cầu mỗi em nêu một điều quan sát được và liên hệ với câu hỏi.",
    "luyenTap": "Luyện tập (7 phút). Cho học sinh làm cá nhân trước. Yêu cầu các em đọc lại câu trả lời và giải thích từ hoặc dấu hiệu giúp các em lựa chọn.",
    "dapAn": "Chữa bài (4 phút). Cho học sinh tự đối chiếu từng câu. Với câu mở, chấp nhận các cách nói phù hợp, rồi mời một em giải thích vì sao cách dùng của mình tự nhiên.",
    "vanDung": "Vận dụng (5–8 phút). Cho học sinh chuẩn bị cá nhân hoặc theo cặp. Mời một hoặc hai em trình bày. Nhận xét theo yêu cầu trên slide, sau đó cho các em tự sửa một chỗ. Phần này cũng có thể giao về nhà."
   },
   "khamPha": [
    {
     "ten": "Tính từ trung tâm",
     "cot": [],
     "hang": [
      [
       "rất lạnh"
      ],
      [
       "sáng hơn hôm qua"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "“Lạnh” và “sáng” là trung tâm.",
      "Các từ đi kèm cho biết mức độ hoặc mốc so sánh."
     ],
     "goiY": "Khám phá (4–5 phút). Cho học sinh bỏ phần đi kèm rồi hỏi thông tin nào biến mất. Đổi “sáng” thành “ấm” để luyện cùng một khuôn."
    },
    {
     "ten": "Phụ trước tính từ",
     "cot": [
      "Mức nhẹ",
      "Mức khá",
      "Mức cao"
     ],
     "hang": [
      [
       "hơi lạnh",
       "khá lạnh",
       "rất lạnh"
      ]
     ],
     "dam": [
      [
       true,
       false,
       false
      ]
     ],
     "giai": [
      "Thay thành tố đứng trước giúp người nghe hình dung mức độ của cùng một đặc điểm."
     ],
     "goiY": "Khám phá (4–5 phút). Mời các em đặt ba cụm trên một thang cảm nhận. Giải thích các mức độ do người nói đánh giá và có thể khác nhau tuỳ hoàn cảnh."
    },
    {
     "ten": "Phụ sau tính từ",
     "cot": [],
     "hang": [
      [
       "vui lắm",
       "rộng hơn phòng em",
       "cao hai mét"
      ]
     ],
     "dam": [
      [
       false,
       false,
       false
      ]
     ],
     "giai": [
      "Phần sau có thể nêu mức độ, đối tượng để so sánh hoặc số đo cụ thể."
     ],
     "goiY": "Khám phá (4–5 phút). Gọi học sinh chỉ ra thông tin ở sau mỗi tính từ. Hỏi “rộng hơn cái gì?” và “cao bao nhiêu?” để thấy sự khác nhau."
    },
    {
     "ten": "Cụm tính từ trong câu",
     "cot": [],
     "hang": [
      [
       "Chiếc khăn này rất mềm."
      ],
      [
       "Em chọn chiếc khăn mềm hơn."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Cụm tính từ có thể làm vị ngữ hoặc bổ sung đặc điểm cho danh từ."
     ],
     "goiY": "Khám phá (4–5 phút). Gạch dưới “rất mềm” và “mềm hơn”. Hỏi trong câu nào cụm tính từ nói điều được khẳng định về chiếc khăn, trong câu nào nó giúp chọn chiếc khăn."
    }
   ],
   "luyenTap": [
    {
     "hoi": "Tìm trung tâm trong “rất ấm”.",
     "dap": "“Ấm”."
    },
    {
     "hoi": "Thêm phần sau để so sánh chiều cao của hai cái bàn.",
     "dap": "Ví dụ “cao hơn chiếc bàn kia”."
    },
    {
     "hoi": "Tìm cụm tính từ trong “Căn phòng này rộng lắm”.",
     "dap": "“Rộng lắm”."
    }
   ],
   "vanDung": "Tả thời tiết nơi em sống. Dùng một cụm chỉ mức độ và một cụm so sánh với ngày hôm qua."
  },
  {
   "so": 21,
   "chuong": "cum-tu",
   "ten": "Phân tích câu thành cụm từ",
   "cauHoi": "Trong “Hai bạn nhỏ đang đọc truyện”, những từ nào đi chung với nhau?",
   "mucTieu": "Tách câu thành các nhóm từ rồi tìm trung tâm của từng nhóm.",
   "en": {
    "ten": "Breaking a sentence into phrases",
    "mucTieu": "Split a sentence into word groups, then find the head of each group."
   },
   "anh": null,
   "trang": "tr. 15–23 (bản 1996)",
   "goiY": {
    "khoiDong": "Khởi động (5 phút). Đọc câu hỏi mở đầu. Cho các em suy nghĩ khoảng 20 giây rồi mời hai học sinh trả lời. Nếu có tranh, yêu cầu mỗi em nêu một điều quan sát được và liên hệ với câu hỏi.",
    "luyenTap": "Luyện tập (7 phút). Cho học sinh làm cá nhân trước. Yêu cầu các em đọc lại câu trả lời và giải thích từ hoặc dấu hiệu giúp các em lựa chọn.",
    "dapAn": "Chữa bài (4 phút). Cho học sinh tự đối chiếu từng câu. Với câu mở, chấp nhận các cách nói phù hợp, rồi mời một em giải thích vì sao cách dùng của mình tự nhiên.",
    "vanDung": "Vận dụng (5–8 phút). Cho học sinh chuẩn bị cá nhân hoặc theo cặp. Mời một hoặc hai em trình bày. Nhận xét theo yêu cầu trên slide, sau đó cho các em tự sửa một chỗ. Phần này cũng có thể giao về nhà."
   },
   "khamPha": [
    {
     "ten": "Bước một · Tách nhóm lớn",
     "cot": [],
     "hang": [
      [
       "Hai bạn nhỏ"
      ],
      [
       "đang đọc truyện"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Nhóm thứ nhất nêu người được nói đến.",
      "Nhóm thứ hai nêu hoạt động của những người ấy."
     ],
     "goiY": "Khám phá (4–5 phút). Đọc câu thành hai nhịp, rồi yêu cầu học sinh khoanh từng nhóm lớn trên bảng. Từ “đang” đi với “đọc” nên được giữ trong nhóm thứ hai."
    },
    {
     "ten": "Bước hai · Tìm trung tâm",
     "cot": [
      "Phần trước",
      "Trung tâm",
      "Phần sau"
     ],
     "hang": [
      [
       "hai",
       "bạn",
       "nhỏ"
      ],
      [
       "đang",
       "đọc",
       "truyện"
      ]
     ],
     "dam": [
      [
       false,
       true,
       false
      ],
      [
       false,
       true,
       false
      ]
     ],
     "giai": [
      "“Bạn” là trung tâm nhóm danh từ. “Đọc” là trung tâm nhóm động từ."
     ],
     "goiY": "Khám phá (4–5 phút). Dùng hai màu. Cho học sinh đặt câu hỏi “bao nhiêu bạn?”, “bạn thế nào?”, “đọc gì?” để nhận ra thông tin phụ thuộc vào trung tâm nào."
    },
    {
     "ten": "Bước ba · Tìm cụm nằm trong cụm",
     "cot": [],
     "hang": [
      [
       "đang đọc [cuốn truyện mới]"
      ],
      [
       "cuốn truyện / mới"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "“Cuốn truyện mới” là một cụm danh từ nằm trong cụm động từ.",
      "Nó nêu đối tượng được đọc."
     ],
     "goiY": "Khám phá (4–5 phút). Dùng ngoặc vuông lồng nhau trên bảng. Cho lớp đổi đối tượng thành “hai cuốn truyện cũ” để thấy cả cụm bên trong có thể di chuyển hoặc thay thế như một khối."
    },
    {
     "ten": "Kiểm tra bằng thay thế",
     "cot": [],
     "hang": [
      [
       "Hai bạn nhỏ đang đọc truyện."
      ],
      [
       "Lan đang đọc truyện."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Thay cả nhóm “hai bạn nhỏ” bằng “Lan” vẫn giữ được mẫu câu.",
      "Hai phần thay cho nhau ở cùng vị trí."
     ],
     "goiY": "Khám phá (4–5 phút). Đổi tiếp “đang đọc truyện” thành “rất vui”. Hỏi phần nào được giữ nguyên và phần nào thay đổi. Phép thử giúp xác nhận ranh giới cụm."
    }
   ],
   "luyenTap": [
    {
     "hoi": "Tách hai nhóm lớn trong “Các bạn đang vẽ tranh”.",
     "dap": "“Các bạn” và “đang vẽ tranh”."
    },
    {
     "hoi": "Tìm động từ trung tâm trong câu đó.",
     "dap": "“Vẽ”."
    },
    {
     "hoi": "Trong “đang vẽ bức tranh mới”, cụm danh từ nào nằm bên trong?",
     "dap": "“Bức tranh mới”."
    }
   ],
   "vanDung": "Viết câu có người làm và việc làm. Dùng dấu ngoặc để đánh dấu hai nhóm lớn, rồi giải thích một cụm nhỏ nằm bên trong."
  },
  {
   "so": 22,
   "chuong": "cau-don",
   "ten": "Câu và nòng cốt chủ – vị",
   "cauHoi": "“Ba chậu hoa” và “Ba chậu hoa đã nở” khác nhau thế nào?",
   "mucTieu": "Phân biệt cụm từ với câu trong tình huống cụ thể. Tìm chủ ngữ và vị ngữ.",
   "en": {
    "ten": "Sentences and the subject–predicate core",
    "mucTieu": "Tell a phrase from a sentence in real situations. Find the subject and the predicate."
   },
   "anh": null,
   "trang": "tr. 106–152 (bản 1996)",
   "goiY": {
    "khoiDong": "Khởi động (5 phút). Đọc câu hỏi mở đầu. Cho các em suy nghĩ khoảng 20 giây rồi mời hai học sinh trả lời. Nếu có tranh, yêu cầu mỗi em nêu một điều quan sát được và liên hệ với câu hỏi.",
    "luyenTap": "Luyện tập (7 phút). Cho học sinh làm cá nhân trước. Yêu cầu các em đọc lại câu trả lời và giải thích từ hoặc dấu hiệu giúp các em lựa chọn.",
    "dapAn": "Chữa bài (4 phút). Cho học sinh tự đối chiếu từng câu. Với câu mở, chấp nhận các cách nói phù hợp, rồi mời một em giải thích vì sao cách dùng của mình tự nhiên.",
    "vanDung": "Vận dụng (5–8 phút). Cho học sinh chuẩn bị cá nhân hoặc theo cặp. Mời một hoặc hai em trình bày. Nhận xét theo yêu cầu trên slide, sau đó cho các em tự sửa một chỗ. Phần này cũng có thể giao về nhà."
   },
   "khamPha": [
    {
     "ten": "Từ cụm từ đến câu",
     "cot": [],
     "hang": [
      [
       "ba chậu hoa"
      ],
      [
       "Ba chậu hoa đã nở."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Cụm từ gọi tên một nhóm sự vật.",
      "Câu thứ hai thông báo một việc về nhóm sự vật ấy."
     ],
     "goiY": "Khám phá (4–5 phút). Đọc mỗi ví dụ với ngữ điệu phù hợp. Nêu trong hội thoại, một cụm từ có thể dùng như câu đáp khi ngữ cảnh đã rõ. Dặn học sinh xem cả mục đích và ngữ cảnh."
    },
    {
     "ten": "Chủ ngữ",
     "cot": [],
     "hang": [
      [
       "Bà em / kể chuyện."
      ],
      [
       "Mấy bông hoa / đã nở."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Chủ ngữ cho biết đối tượng mà vị ngữ nói tới.",
      "Chủ ngữ có thể là một từ hoặc một cụm từ."
     ],
     "goiY": "Khám phá (4–5 phút). Hỏi “Ai kể chuyện?” và “Cái gì đã nở?”. Cho lớp đổi “Bà em” thành “Người hàng xóm của em”. Độ dài của chủ ngữ thay đổi."
    },
    {
     "ten": "Vị ngữ",
     "cot": [],
     "hang": [
      [
       "Bà em / kể chuyện."
      ],
      [
       "Mấy bông hoa / đã nở."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Vị ngữ nói điều gì về chủ ngữ, chẳng hạn hoạt động, trạng thái hoặc đặc điểm."
     ],
     "goiY": "Khám phá (4–5 phút). Hỏi “Bà em làm gì?” và “Mấy bông hoa thế nào rồi?”. Tránh bắt học sinh hỏi “làm gì?” ở mọi câu, vì có vị ngữ miêu tả."
    },
    {
     "ten": "Nòng cốt câu đơn hai thành phần",
     "cot": [
      "Chủ ngữ",
      "Vị ngữ"
     ],
     "hang": [
      [
       "Con mèo",
       "đang ngủ"
      ]
     ],
     "dam": [
      [
       true,
       false
      ]
     ],
     "giai": [
      "Chủ ngữ và vị ngữ tạo nòng cốt của kiểu câu này. Ta có thể thêm thời gian, nơi chốn hoặc chi tiết khác."
     ],
     "goiY": "Khám phá (4–5 phút). Mở rộng thành “Lúc này, con mèo đang ngủ trên ghế”. Hỏi phần nào giúp nắm ý cơ bản trước khi xem chi tiết bổ sung."
    }
   ],
   "luyenTap": [
    {
     "hoi": "Tìm chủ ngữ trong “Em bé đang cười”.",
     "dap": "“Em bé”."
    },
    {
     "hoi": "Tìm vị ngữ trong “Các bạn lớp em vẽ rất đẹp”.",
     "dap": "“Vẽ rất đẹp”."
    },
    {
     "hoi": "Thêm vị ngữ để “Chiếc xe buýt” thành câu kể.",
     "dap": "Ví dụ “Chiếc xe buýt đã đến”."
    }
   ],
   "vanDung": "Nhìn quanh rồi đặt hai câu kể. Dùng một câu về người và một câu về đồ vật, sau đó chỉ ra chủ ngữ và vị ngữ."
  },
  {
   "so": 23,
   "chuong": "cau-don",
   "ten": "Các kiểu vị ngữ và câu bị động",
   "cauHoi": "Em chọn “Chị gói quà” hay “Món quà được chị gói”?",
   "mucTieu": "Phân tích vị ngữ theo kiểu kết hợp và nhận ra cách đổi trọng tâm trong câu bị động.",
   "en": {
    "ten": "Kinds of predicates and passive sentences",
    "mucTieu": "Analyse predicates by how they are built, and see how passive sentences move the focus."
   },
   "anh": "bai-23",
   "trang": "tr. 120–152 (bản 1996)",
   "goiY": {
    "khoiDong": "Khởi động (5 phút). Đọc câu hỏi mở đầu. Cho các em suy nghĩ khoảng 20 giây rồi mời hai học sinh trả lời. Nếu có tranh, yêu cầu mỗi em nêu một điều quan sát được và liên hệ với câu hỏi.",
    "luyenTap": "Luyện tập (7 phút). Cho học sinh làm cá nhân trước. Yêu cầu các em đọc lại câu trả lời và giải thích từ hoặc dấu hiệu giúp các em lựa chọn.",
    "dapAn": "Chữa bài (4 phút). Cho học sinh tự đối chiếu từng câu. Với câu mở, chấp nhận các cách nói phù hợp, rồi mời một em giải thích vì sao cách dùng của mình tự nhiên.",
    "vanDung": "Vận dụng (5–8 phút). Cho học sinh chuẩn bị cá nhân hoặc theo cặp. Mời một hoặc hai em trình bày. Nhận xét theo yêu cầu trên slide, sau đó cho các em tự sửa một chỗ. Phần này cũng có thể giao về nhà."
   },
   "khamPha": [
    {
     "ten": "Vị ngữ động từ và tính từ",
     "cot": [],
     "hang": [
      [
       "Bé đang ngủ."
      ],
      [
       "Bầu trời rất sáng."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "“Đang ngủ” nêu trạng thái của bé.",
      "“Rất sáng” miêu tả bầu trời."
     ],
     "goiY": "Khám phá (4–5 phút). Cho học sinh tìm trung tâm của từng vị ngữ rồi đặt một câu tương tự. Trong kiểu miêu tả, tiếng Việt có thể dùng trực tiếp tính từ làm vị ngữ."
    },
    {
     "ten": "Vị ngữ có “là”",
     "cot": [],
     "hang": [
      [
       "Chị em là sinh viên."
      ],
      [
       "Đây là món quà của bà."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Tổ hợp “là” và phần sau có thể giới thiệu, xác định hoặc xếp đối tượng vào một nhóm."
     ],
     "goiY": "Khám phá (4–5 phút). Cho học sinh giới thiệu một vật trước camera bằng “Đây là …”. So sánh với “Chiếc áo này rất ấm” để thấy mỗi kiểu vị ngữ có cách kết hợp riêng."
    },
    {
     "ten": "Chủ động và bị động",
     "cot": [
      "Chủ ngữ",
      "Vị ngữ"
     ],
     "hang": [
      [
       "Chị",
       "gói món quà"
      ],
      [
       "Món quà",
       "được chị gói"
      ]
     ],
     "dam": [
      [
       true,
       false
      ],
      [
       true,
       false
      ]
     ],
     "giai": [
      "Câu đầu lấy người thực hiện làm chủ ngữ. Câu sau lấy vật chịu tác động làm chủ ngữ."
     ],
     "goiY": "Khám phá (4–5 phút). Hỏi trường hợp nào thích hợp khi đoạn văn đang kể về món quà. Có thể nói “Món quà đã được gói” khi người gói đã rõ hoặc không cần nêu."
    },
    {
     "ten": "Ngữ cảnh của “bị” và “được”",
     "cot": [],
     "hang": [
      [
       "Quyển vở bị ai đó làm ướt."
      ],
      [
       "Em được phép vào lớp."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "“Bị” có thể đánh dấu cách nói bị động.",
      "Với “được”, cần đọc cả tổ hợp để hiểu vai trò trong câu."
     ],
     "goiY": "Khám phá (4–5 phút). Đối chiếu “Em được cô khen” với “Em được đi chơi” (được cho phép). Hướng dẫn học sinh tìm điều tác động đến chủ thể và diễn giải bằng câu chủ động khi phù hợp."
    }
   ],
   "luyenTap": [
    {
     "hoi": "Tìm vị ngữ trong “Mẹ em là y tá”.",
     "dap": "“Là y tá”."
    },
    {
     "hoi": "Câu nào lấy “món quà” làm chủ ngữ?",
     "dap": "“Món quà được chị gói”."
    },
    {
     "hoi": "Viết lại “Bạn làm rơi cuốn sách” với “cuốn sách” ở đầu.",
     "dap": "Ví dụ “Cuốn sách bị bạn làm rơi”."
    }
   ],
   "vanDung": "Kể hai câu về một món quà. Câu đầu tập trung vào người làm, câu sau tập trung vào món quà."
  },
  {
   "so": 24,
   "chuong": "cau-don",
   "ten": "Câu đơn đặc biệt và câu rút gọn",
   "cauHoi": "Khi vừa nhìn thấy đèn lồng, em kêu “Ôi!” hay kể “Đèn sáng lên rồi”?",
   "mucTieu": "Nhận biết cách dùng câu đặc biệt và khôi phục phần rút gọn khi ngữ cảnh cho phép.",
   "en": {
    "ten": "Special sentences and shortened sentences",
    "mucTieu": "Recognise one-part sentences and fill back in the missing part of a shortened sentence when the context allows."
   },
   "anh": null,
   "trang": "tr. 153–163 (bản 1996)",
   "goiY": {
    "khoiDong": "Khởi động (5 phút). Đọc câu hỏi mở đầu. Cho các em suy nghĩ khoảng 20 giây rồi mời hai học sinh trả lời. Nếu có tranh, yêu cầu mỗi em nêu một điều quan sát được và liên hệ với câu hỏi.",
    "luyenTap": "Luyện tập (7 phút). Cho học sinh làm cá nhân trước. Yêu cầu các em đọc lại câu trả lời và giải thích từ hoặc dấu hiệu giúp các em lựa chọn.",
    "dapAn": "Chữa bài (4 phút). Cho học sinh tự đối chiếu từng câu. Với câu mở, chấp nhận các cách nói phù hợp, rồi mời một em giải thích vì sao cách dùng của mình tự nhiên.",
    "vanDung": "Vận dụng (5–8 phút). Cho học sinh chuẩn bị cá nhân hoặc theo cặp. Mời một hoặc hai em trình bày. Nhận xét theo yêu cầu trên slide, sau đó cho các em tự sửa một chỗ. Phần này cũng có thể giao về nhà."
   },
   "khamPha": [
    {
     "ten": "Câu đặc biệt gọi tên sự vật",
     "cot": [],
     "hang": [
      [
       "Một đêm trăng."
      ],
      [
       "Tiếng trống dồn dập."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Một cụm danh từ có thể đứng độc lập để mở cảnh hoặc nêu một ấn tượng."
     ],
     "goiY": "Khám phá (4–5 phút). Đọc như lời dẫn của người kể. Đặt “Một đêm trăng.” ở đầu đoạn rồi hỏi nó đặt bối cảnh gì. Giải thích cách dùng và ngữ điệu góp phần xác định tư cách câu."
    },
    {
     "ten": "Câu đặc biệt nêu phát hiện",
     "cot": [],
     "hang": [
      [
       "Có khách!"
      ],
      [
       "Cháy!"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Câu đặc biệt có thể báo sự xuất hiện hoặc một sự việc cần chú ý ngay."
     ],
     "goiY": "Khám phá (4–5 phút). Cho lớp đặt vào tình huống. “Có khách!” báo người mới đến. “Cháy!” là lời báo khẩn. Xét cách nói trong tình huống, tránh tự thêm chủ ngữ tuỳ ý."
    },
    {
     "ten": "Câu rút gọn trong hội thoại",
     "cot": [],
     "hang": [
      [
       "Ai trực nhật hôm nay?"
      ],
      [
       "Em ạ."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "“Em ạ” dựa vào câu hỏi.",
      "Có thể khôi phục phần đã lược thành “Em trực nhật hôm nay ạ”."
     ],
     "goiY": "Khám phá (4–5 phút). Phân vai hỏi và đáp. Thử “Em đi đâu?” rồi “Ra thư viện ạ”. Hỏi phần bỏ đi là gì và người nghe lấy thông tin ấy từ đâu."
    },
    {
     "ten": "Hai cách hiểu câu ngắn",
     "cot": [],
     "hang": [
      [
       "Một buổi sáng mùa đông."
      ],
      [
       "Sáng mai ạ."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Lời đầu có thể mở cảnh.",
      "Lời sau có thể là câu đáp rút gọn cho câu hỏi về thời gian."
     ],
     "goiY": "Khám phá (4–5 phút). Cho hai ngữ cảnh tương ứng. Độ dài và dấu chấm không quyết định kiểu câu. Với lớp khá, so sánh câu đặc biệt với phần tách riêng trong văn bản ở bài sau."
    }
   ],
   "luyenTap": [
    {
     "hoi": "Khôi phục câu đáp “Ở nhà ạ” sau câu hỏi “Em học ở đâu?”.",
     "dap": "“Em học ở nhà ạ”."
    },
    {
     "hoi": "“Có khách!” báo điều gì?",
     "dap": "Báo sự xuất hiện của khách."
    },
    {
     "hoi": "Đặt một câu đặc biệt để mở cảnh.",
     "dap": "Ví dụ “Một chiều mưa.”"
    }
   ],
   "vanDung": "Kể lại một cảnh em từng thấy. Dùng một câu đặc biệt để mở đầu, rồi viết thêm một câu kể có chủ ngữ và vị ngữ."
  },
  {
   "so": 25,
   "chuong": "cau-don",
   "ten": "Mở rộng nòng cốt câu",
   "cauHoi": "Câu “Em nghe bà hát” có mấy lớp thông tin?",
   "mucTieu": "Nhận ra trạng ngữ, đề ngữ và trường hợp một cụm chủ – vị nằm trong câu.",
   "en": {
    "ten": "Expanding the sentence core",
    "mucTieu": "Recognise time/place phrases, topics, and a subject–predicate group sitting inside a sentence."
   },
   "anh": null,
   "trang": "tr. 164–176 (bản 1996)",
   "goiY": {
    "khoiDong": "Khởi động (5 phút). Đọc câu hỏi mở đầu. Cho các em suy nghĩ khoảng 20 giây rồi mời hai học sinh trả lời. Nếu có tranh, yêu cầu mỗi em nêu một điều quan sát được và liên hệ với câu hỏi.",
    "luyenTap": "Luyện tập (7 phút). Cho học sinh làm cá nhân trước. Yêu cầu các em đọc lại câu trả lời và giải thích từ hoặc dấu hiệu giúp các em lựa chọn.",
    "dapAn": "Chữa bài (4 phút). Cho học sinh tự đối chiếu từng câu. Với câu mở, chấp nhận các cách nói phù hợp, rồi mời một em giải thích vì sao cách dùng của mình tự nhiên.",
    "vanDung": "Vận dụng (5–8 phút). Cho học sinh chuẩn bị cá nhân hoặc theo cặp. Mời một hoặc hai em trình bày. Nhận xét theo yêu cầu trên slide, sau đó cho các em tự sửa một chỗ. Phần này cũng có thể giao về nhà."
   },
   "khamPha": [
    {
     "ten": "Trạng ngữ chỉ hoàn cảnh",
     "cot": [],
     "hang": [
      [
       "Sáng nay, em gọi cho bà."
      ],
      [
       "Vì cơn mưa lớn, lớp đổi lịch."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "“Sáng nay” nêu thời gian.",
      "“Vì cơn mưa lớn” nêu nguyên nhân của sự việc được nói tới."
     ],
     "goiY": "Khám phá (4–5 phút). Gạch chân nòng cốt rồi đặt câu hỏi “khi nào?” hoặc “vì sao?”. Cho học sinh thay trạng ngữ bằng cụm khác và đọc lại câu."
    },
    {
     "ten": "Đề ngữ nêu chủ đề",
     "cot": [],
     "hang": [
      [
       "Cuốn truyện này, em đọc rồi."
      ],
      [
       "Còn bài hát ấy, em chưa thuộc."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Phần đầu đưa đối tượng ra làm chủ đề.",
      "Nòng cốt tiếp theo nêu điều người nói muốn nói về chủ đề đó."
     ],
     "goiY": "Khám phá (4–5 phút). Trong “Cuốn truyện này, em đọc rồi”, chỉ ra chủ ngữ là “em”. Cho lớp đổi thành “Em đọc cuốn truyện này rồi” và nghe sự khác nhau về điểm nhấn."
    },
    {
     "ten": "Cụm chủ – vị làm chủ ngữ",
     "cot": [
      "Chủ ngữ chứa cụm chủ – vị",
      "Vị ngữ của câu lớn"
     ],
     "hang": [
      [
       "[Bà về]",
       "làm cả nhà vui"
      ]
     ],
     "dam": [
      [
       true,
       false
      ]
     ],
     "giai": [
      "Cả cụm trong ngoặc giữ một chức năng trong câu lớn. Bên trong cụm ấy vẫn có chủ ngữ và vị ngữ riêng."
     ],
     "goiY": "Khám phá (4–5 phút). Phân tích ở hai tầng. Trong câu đầu, tìm vị ngữ của câu lớn “làm cả nhà vui”, rồi phân tích “bà / về” bên trong chủ ngữ. Đây là phần mở rộng cho học sinh đã vững nòng cốt."
    },
    {
     "ten": "Cụm chủ – vị nằm trong vị ngữ",
     "cot": [],
     "hang": [
      [
       "Em nghe [bà hát]."
      ],
      [
       "Bạn thấy [tuyết rơi]."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "“Bà hát” và “tuyết rơi” cho biết nội dung được nghe hoặc được thấy.",
      "Mỗi cụm có cấu tạo chủ – vị."
     ],
     "goiY": "Khám phá (4–5 phút). Hỏi nếu lấy cụm ở trong ngoặc ra, câu lớn mất thông tin gì. Gợi thuật ngữ “câu phức thành phần” cho lớp khá khi bàn đến thành phần có cấu tạo chủ – vị."
    }
   ],
   "luyenTap": [
    {
     "hoi": "Tìm trạng ngữ trong “Chiều nay, em đọc sách”.",
     "dap": "“Chiều nay”."
    },
    {
     "hoi": "Chủ ngữ nòng cốt trong “Bức tranh ấy, em vẽ hôm qua” là gì?",
     "dap": "“Em”."
    },
    {
     "hoi": "Tìm cụm chủ – vị nhỏ trong “Mẹ thấy con cười”.",
     "dap": "“Con cười”."
    }
   ],
   "vanDung": "Viết một câu kể có trạng ngữ và một câu có mẫu “Em thấy …” với một cụm chủ – vị đi sau."
  },
  {
   "so": 26,
   "chuong": "cau-don",
   "ten": "Thành phần phụ của từ",
   "cauHoi": "Trong “Hai bạn nhỏ đã mang ba quyển vở mới”, mỗi chi tiết bổ sung cho từ nào?",
   "mucTieu": "Nhận diện định ngữ và bổ ngữ. Gắn từng chi tiết vào đúng từ hoặc cụm từ mà nó bổ sung.",
   "en": {
    "ten": "Modifiers and complements",
    "mucTieu": "Identify modifiers and complements, and attach each detail to the word or phrase it adds to."
   },
   "anh": null,
   "trang": "tr. 177–200 (bản 1996)",
   "goiY": {
    "khoiDong": "Khởi động (5 phút). Đọc câu hỏi mở đầu. Cho các em suy nghĩ khoảng 20 giây rồi mời hai học sinh trả lời. Nếu có tranh, yêu cầu mỗi em nêu một điều quan sát được và liên hệ với câu hỏi.",
    "luyenTap": "Luyện tập (7 phút). Cho học sinh làm cá nhân trước. Yêu cầu các em đọc lại câu trả lời và giải thích từ hoặc dấu hiệu giúp các em lựa chọn.",
    "dapAn": "Chữa bài (4 phút). Cho học sinh tự đối chiếu từng câu. Với câu mở, chấp nhận các cách nói phù hợp, rồi mời một em giải thích vì sao cách dùng của mình tự nhiên.",
    "vanDung": "Vận dụng (5–8 phút). Cho học sinh chuẩn bị cá nhân hoặc theo cặp. Mời một hoặc hai em trình bày. Nhận xét theo yêu cầu trên slide, sau đó cho các em tự sửa một chỗ. Phần này cũng có thể giao về nhà."
   },
   "khamPha": [
    {
     "ten": "Định ngữ miêu tả",
     "cot": [],
     "hang": [
      [
       "chiếc áo len màu đỏ"
      ],
      [
       "bài hát rất quen thuộc"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "“Màu đỏ” và “rất quen thuộc” bổ sung đặc điểm cho đối tượng được gọi tên."
     ],
     "goiY": "Khám phá (4–5 phút). Khoanh “chiếc áo len” rồi chỉ phần cho biết màu. Cho lớp chọn hai áo khác màu và viết định ngữ giúp phân biệt."
    },
    {
     "ten": "Định ngữ có cụm chủ – vị",
     "cot": [],
     "hang": [
      [
       "cuốn sách [bà tặng]"
      ],
      [
       "bức ảnh [em chụp]"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "“Bà tặng” cho biết cuốn sách nào.",
      "Bên trong định ngữ này có chủ ngữ “bà” và vị ngữ “tặng”."
     ],
     "goiY": "Khám phá (4–5 phút). Cho học sinh so sánh “cuốn sách mới” và “cuốn sách bà tặng”. Chỉ ra cả hai cùng bổ sung thông tin cho cuốn sách, dù cấu tạo khác nhau."
    },
    {
     "ten": "Bổ ngữ theo động từ",
     "cot": [],
     "hang": [
      [
       "đọc truyện"
      ],
      [
       "đặt vở lên bàn"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Bổ ngữ có thể nêu đối tượng hoặc vị trí mà hoạt động hướng tới.",
      "“Truyện” cho biết đọc gì, “lên bàn” cho biết đặt ở đâu."
     ],
     "goiY": "Khám phá (4–5 phút). Dùng động tác đặt vở để minh hoạ. Hỏi “đặt cái gì?” và “đặt ở đâu?”. Cho lớp thấy một động từ có thể có nhiều phần phụ sau."
    },
    {
     "ten": "Phạm vi của phần bổ sung",
     "cot": [],
     "hang": [
      [
       "Sáng nay, em mua sách mới."
      ],
      [
       "Em đặt sách mới lên bàn."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "“Sách mới” gắn với hoạt động mua hoặc đặt.",
      "“Sáng nay” nêu thời điểm cho cả sự việc mua sách."
     ],
     "goiY": "Khám phá (4–5 phút). Cho lớp lập sơ đồ bằng ngoặc. Phân biệt “mới” trong “sách mới” với “mới” trong “em mới mua sách”. Vị trí giúp nhận ra từ nào được bổ sung."
    }
   ],
   "luyenTap": [
    {
     "hoi": "Trong “bức ảnh cũ”, từ nào bổ sung đặc điểm?",
     "dap": "“Cũ”."
    },
    {
     "hoi": "Trong “em gửi thư cho bà”, phần nào chỉ người nhận?",
     "dap": "“Cho bà”."
    },
    {
     "hoi": "Chỉ định ngữ có chủ – vị trong “chiếc khăn mẹ đan”.",
     "dap": "“Mẹ đan”."
    }
   ],
   "vanDung": "Miêu tả một món đồ bằng cụm danh từ có định ngữ. Dùng cụm đó trong một câu kể có thêm phần nêu địa điểm hoặc người nhận."
  },
  {
   "so": 27,
   "chuong": "cau-don",
   "ten": "Câu trong văn bản",
   "cauHoi": "“Vì trời mưa.” Có thể hiểu trọn ý khi đứng sau câu nào?",
   "mucTieu": "Phân biệt câu độc lập, câu đáp rút gọn và phần câu được tách ra để nhấn.",
   "en": {
    "ten": "Sentences in a text",
    "mucTieu": "Tell independent sentences, short answers and parts split off for emphasis apart."
   },
   "anh": null,
   "trang": "tr. 164–200 (bản 1996)",
   "goiY": {
    "khoiDong": "Khởi động (5 phút). Đọc câu hỏi mở đầu. Cho các em suy nghĩ khoảng 20 giây rồi mời hai học sinh trả lời. Nếu có tranh, yêu cầu mỗi em nêu một điều quan sát được và liên hệ với câu hỏi.",
    "luyenTap": "Luyện tập (7 phút). Cho học sinh làm cá nhân trước. Yêu cầu các em đọc lại câu trả lời và giải thích từ hoặc dấu hiệu giúp các em lựa chọn.",
    "dapAn": "Chữa bài (4 phút). Cho học sinh tự đối chiếu từng câu. Với câu mở, chấp nhận các cách nói phù hợp, rồi mời một em giải thích vì sao cách dùng của mình tự nhiên.",
    "vanDung": "Vận dụng (5–8 phút). Cho học sinh chuẩn bị cá nhân hoặc theo cặp. Mời một hoặc hai em trình bày. Nhận xét theo yêu cầu trên slide, sau đó cho các em tự sửa một chỗ. Phần này cũng có thể giao về nhà."
   },
   "khamPha": [
    {
     "ten": "Mỗi câu một thông tin",
     "cot": [],
     "hang": [
      [
       "Em mở cửa sổ."
      ],
      [
       "Một luồng gió lạnh ùa vào."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Hai câu có thể đứng riêng.",
      "Đặt cạnh nhau, chúng tạo một trình tự sự việc cho người đọc."
     ],
     "goiY": "Khám phá (4–5 phút). Cho học sinh đảo thứ tự câu và so sánh góc nhìn. Hỏi từ nào hoặc nội dung nào làm người đọc hiểu hai sự việc có liên quan."
    },
    {
     "ten": "Câu dưới bậc và câu đứng trước",
     "cot": [],
     "hang": [
      [
       "Lớp chuyển lịch học."
      ],
      [
       "Vì cô bận họp."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Câu sau phụ thuộc vào câu trước để người đọc hiểu điều được giải thích. Khi tách, lý do được nhấn mạnh."
     ],
     "goiY": "Khám phá (4–5 phút). Giới thiệu “câu dưới bậc” hoặc “ngữ trực thuộc” theo lời nói đầu của sách. Ghép lại thành “Lớp chuyển lịch học vì cô bận họp”. Trong một văn bản trang trọng, dạng ghép lại thường rõ hơn."
    },
    {
     "ten": "Câu đáp rút gọn",
     "cot": [],
     "hang": [
      [
       "Vì sao em vào muộn?"
      ],
      [
       "Vì xe buýt đến trễ ạ."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Câu đáp dựa vào câu hỏi để người nghe hiểu phần đã lược “em vào muộn”."
     ],
     "goiY": "Khám phá (4–5 phút). So với ví dụ câu dưới bậc trong văn kể. Ở đây người nghe khôi phục nội dung từ lượt hỏi trước. Đóng vai cô giáo và học sinh."
    },
    {
     "ten": "Dấu câu và điểm nhấn",
     "cot": [],
     "hang": [
      [
       "Em sẽ về sớm để giúp mẹ."
      ],
      [
       "Em sẽ về sớm. Để giúp mẹ."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Khi tác giả tách mục đích thành một câu riêng, nhịp đọc thay đổi và phần mục đích được nhấn."
     ],
     "goiY": "Khám phá (4–5 phút). Đọc cả hai phiên bản. Hỏi ở câu nào dấu chấm tạo một khoảng ngừng rõ. Tách chỉ hiệu quả khi quan hệ giữa các phần vẫn dễ hiểu."
    }
   ],
   "luyenTap": [
    {
     "hoi": "Ghép “Mai nghỉ học. Vì Mai bị sốt.” thành một câu.",
     "dap": "“Mai nghỉ học vì Mai bị sốt”."
    },
    {
     "hoi": "Khôi phục “Ở thư viện ạ” sau câu hỏi “Em đọc ở đâu?”.",
     "dap": "“Em đọc ở thư viện ạ”."
    },
    {
     "hoi": "Tách phần chỉ mục đích trong “Em gọi điện để hỏi thăm bà”.",
     "dap": "“Em gọi điện. Để hỏi thăm bà.” Dùng trong văn kể khi muốn nhấn mục đích."
    }
   ],
   "vanDung": "Viết một đoạn ba câu về ngày cuối tuần. Thử ghép hai câu hoặc tách một phần để nhấn và đọc hai phiên bản."
  },
  {
   "so": 28,
   "chuong": "cau-ghep",
   "ten": "Câu ghép và các vế ngang hàng",
   "cauHoi": "“Bố nấu cơm, mẹ rửa rau.” Em thấy mấy nòng cốt?",
   "mucTieu": "Xác định các vế và phân biệt câu ghép với câu đơn có nhiều hoạt động được kể.",
   "en": {
    "ten": "Compound sentences with equal clauses",
    "mucTieu": "Find the clauses, and tell a compound sentence from a simple sentence that lists several actions."
   },
   "anh": null,
   "trang": "tr. 201–214 (bản 1996)",
   "goiY": {
    "khoiDong": "Khởi động (5 phút). Đọc câu hỏi mở đầu. Cho các em suy nghĩ khoảng 20 giây rồi mời hai học sinh trả lời. Nếu có tranh, yêu cầu mỗi em nêu một điều quan sát được và liên hệ với câu hỏi.",
    "luyenTap": "Luyện tập (7 phút). Cho học sinh làm cá nhân trước. Yêu cầu các em đọc lại câu trả lời và giải thích từ hoặc dấu hiệu giúp các em lựa chọn.",
    "dapAn": "Chữa bài (4 phút). Cho học sinh tự đối chiếu từng câu. Với câu mở, chấp nhận các cách nói phù hợp, rồi mời một em giải thích vì sao cách dùng của mình tự nhiên.",
    "vanDung": "Vận dụng (5–8 phút). Cho học sinh chuẩn bị cá nhân hoặc theo cặp. Mời một hoặc hai em trình bày. Nhận xét theo yêu cầu trên slide, sau đó cho các em tự sửa một chỗ. Phần này cũng có thể giao về nhà."
   },
   "khamPha": [
    {
     "ten": "Hai vế của câu ghép",
     "cot": [
      "Chủ ngữ của mỗi vế",
      "Vị ngữ của mỗi vế"
     ],
     "hang": [
      [
       "Bố",
       "nấu cơm"
      ],
      [
       "Mẹ",
       "rửa rau"
      ]
     ],
     "dam": [
      [
       true,
       false
      ],
      [
       true,
       false
      ]
     ],
     "giai": [
      "Ghép thành “Bố nấu cơm, mẹ rửa rau”. Mỗi vế có nòng cốt chủ – vị của mình."
     ],
     "goiY": "Khám phá (4–5 phút). Mời hai học sinh gạch chủ ngữ mỗi vế. Cho lớp đọc nối tiếp và nhận xét vì sao hai sự việc có thể kể trong cùng một câu."
    },
    {
     "ten": "Nối trực tiếp và nối bằng kết từ",
     "cot": [],
     "hang": [
      [
       "Trống vang, học sinh vào lớp."
      ],
      [
       "Bố nấu cơm còn mẹ rửa rau."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Vế có thể đặt cạnh nhau hoặc dùng từ nối.",
      "Cách nối giúp thể hiện quan hệ giữa các ý."
     ],
     "goiY": "Khám phá (4–5 phút). Hỏi “còn” gợi sự đối chiếu gì. Nhắc dấu phẩy hỗ trợ cách đọc nhưng mỗi dấu phẩy không đương nhiên đánh dấu một vế."
    },
    {
     "ten": "Một chủ ngữ, nhiều hoạt động",
     "cot": [],
     "hang": [
      [
       "Em mở vở rồi chép bài."
      ],
      [
       "Em mở vở, bạn chép bài."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Câu đầu nêu hai hoạt động của “em”.",
      "Câu sau có hai nòng cốt với hai chủ ngữ tách biệt."
     ],
     "goiY": "Khám phá (4–5 phút). Dùng hai tên khác nhau để minh hoạ. Nhắc trong ví dụ đời thực có vế lược chủ ngữ theo ngữ cảnh, nên cần xem thêm nghĩa và quan hệ cú pháp."
    },
    {
     "ten": "Sự đối chiếu và tương phản",
     "cot": [],
     "hang": [
      [
       "Lan thích vẽ, còn Nam thích hát."
      ],
      [
       "Trời lạnh nhưng em vẫn đi học."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "“Còn” chuyển sang ý đối chiếu.",
      "“Nhưng” nối ý trái với điều người nghe có thể chờ đợi."
     ],
     "goiY": "Khám phá (4–5 phút). Cho lớp đổi “nhưng” thành “và” rồi nghe khác biệt. Khi học sinh khoanh một vế, yêu cầu khoanh cả chủ ngữ và vị ngữ của vế ấy."
    }
   ],
   "luyenTap": [
    {
     "hoi": "Tách các vế trong “Lan vẽ tranh, Nam đọc sách”.",
     "dap": "“Lan vẽ tranh” và “Nam đọc sách”."
    },
    {
     "hoi": "Câu “Em cất sách rồi tắt đèn” có mấy chủ ngữ hiển hiện?",
     "dap": "Một chủ ngữ hiển hiện là “em”."
    },
    {
     "hoi": "Điền từ nối để đối chiếu “Em thích táo, … chị thích cam”.",
     "dap": "Ví dụ “còn”."
    }
   ],
   "vanDung": "Viết một câu ghép tả hai người đang làm hai việc khác nhau ở nhà hoặc ở lớp."
  },
  {
   "so": 29,
   "chuong": "cau-ghep",
   "ten": "Câu ghép có vế phụ",
   "cauHoi": "“Nếu trời mưa, lớp học trong nhà.” Vế nào nêu điều kiện?",
   "mucTieu": "Đọc sơ đồ quan hệ giữa các vế và dùng kết từ phù hợp với điều cần diễn đạt.",
   "en": {
    "ten": "Compound sentences with a dependent clause",
    "mucTieu": "Read diagrams of how clauses relate, and choose the connective that fits what you want to say."
   },
   "anh": "bai-29",
   "trang": "tr. 205–214 (bản 1996)",
   "goiY": {
    "khoiDong": "Khởi động (5 phút). Đọc câu hỏi mở đầu. Cho các em suy nghĩ khoảng 20 giây rồi mời hai học sinh trả lời. Nếu có tranh, yêu cầu mỗi em nêu một điều quan sát được và liên hệ với câu hỏi.",
    "luyenTap": "Luyện tập (7 phút). Cho học sinh làm cá nhân trước. Yêu cầu các em đọc lại câu trả lời và giải thích từ hoặc dấu hiệu giúp các em lựa chọn.",
    "dapAn": "Chữa bài (4 phút). Cho học sinh tự đối chiếu từng câu. Với câu mở, chấp nhận các cách nói phù hợp, rồi mời một em giải thích vì sao cách dùng của mình tự nhiên.",
    "vanDung": "Vận dụng (5–8 phút). Cho học sinh chuẩn bị cá nhân hoặc theo cặp. Mời một hoặc hai em trình bày. Nhận xét theo yêu cầu trên slide, sau đó cho các em tự sửa một chỗ. Phần này cũng có thể giao về nhà."
   },
   "khamPha": [
    {
     "ten": "Nguyên nhân và kết quả",
     "cot": [],
     "hang": [
      [
       "Vì tuyết rơi dày"
      ],
      [
       "nên xe đến muộn"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Vế đầu nêu nguyên nhân.",
      "Vế sau nêu điều xảy ra do nguyên nhân ấy."
     ],
     "goiY": "Khám phá (4–5 phút). Cho học sinh đọc trọn câu với dấu phẩy khi ngắt giữa các vế. Thử lược “nên” và hỏi quan hệ còn nhận ra nhờ đâu. Bổ sung “bởi vì”, “do” theo cách nói phù hợp."
    },
    {
     "ten": "Điều kiện và kết quả dự kiến",
     "cot": [
      "Điều kiện",
      "Kết quả dự kiến"
     ],
     "hang": [
      [
       "Nếu trời mưa",
       "thì lớp học trong nhà"
      ]
     ],
     "dam": [
      [
       true,
       false
      ]
     ],
     "giai": [
      "Vế điều kiện đặt ra tình huống mà trong đó điều nêu ở vế sau được dự kiến."
     ],
     "goiY": "Khám phá (4–5 phút). Mời lớp thay “trời mưa” bằng “trời nắng” rồi đổi vế sau. So sánh “vì” thường giới thiệu lý do đã được nêu với “nếu” giới thiệu điều kiện giả định ở đây."
    },
    {
     "ten": "Nhượng bộ và kết quả",
     "cot": [],
     "hang": [
      [
       "Tuy trời lạnh"
      ],
      [
       "nhưng em vẫn đi bộ"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Vế đầu nêu một trở ngại.",
      "Vế sau nêu điều xảy ra dù có trở ngại ấy."
     ],
     "goiY": "Khám phá (4–5 phút). Hỏi điều ta thường dự đoán khi trời lạnh. So sánh với điều thật sự xảy ra trong câu. Thử lược “nhưng” và giữ “tuy … vẫn …”."
    },
    {
     "ten": "Mục đích và hành động",
     "cot": [],
     "hang": [
      [
       "Để bà nghe rõ"
      ],
      [
       "em nói chậm hơn"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Vế đầu nêu mục đích.",
      "Vế sau nêu hành động được thực hiện nhằm đạt mục đích đó."
     ],
     "goiY": "Khám phá (4–5 phút). Nhận diện “bà / nghe rõ” và “em / nói chậm hơn”. Đối chiếu “Em nói chậm để nghe rõ” có cách hiểu khác vì người nghe có thể chính là người nói."
    }
   ],
   "luyenTap": [
    {
     "hoi": "Điền “vì” hay “nếu” vào “... tuyết rơi tối qua, đường hôm nay trơn”.",
     "dap": "“Vì”."
    },
    {
     "hoi": "Chỉ vế điều kiện trong “Nếu Nam đến, em sẽ mở cửa”.",
     "dap": "“Nếu Nam đến”."
    },
    {
     "hoi": "Ghép “trời lạnh” và “em vẫn đi bộ” bằng cặp từ phù hợp.",
     "dap": "“Tuy trời lạnh, em vẫn đi bộ” hoặc “Tuy trời lạnh nhưng em vẫn đi bộ”."
    }
   ],
   "vanDung": "Đặt một câu về kế hoạch ngày mai với “nếu … thì …” và một câu giải thích một sự việc với “vì … nên …”."
  },
  {
   "so": 30,
   "chuong": "cau-ghep",
   "ten": "Tách vế và câu ghép nhiều bậc",
   "cauHoi": "Nếu bỏ chữ “nhưng”, em còn nghe rõ sự tương phản giữa hai ý không?",
   "mucTieu": "Giữ mối liên hệ khi tách vế và nhận ra quan hệ lồng nhau trong câu có nhiều vế.",
   "en": {
    "ten": "Splitting clauses and multi-level compound sentences",
    "mucTieu": "Keep the link when you split clauses, and spot nested relationships in sentences with many clauses."
   },
   "anh": null,
   "trang": "tr. 215–223 (bản 1996)",
   "goiY": {
    "khoiDong": "Khởi động (5 phút). Đọc câu hỏi mở đầu. Cho các em suy nghĩ khoảng 20 giây rồi mời hai học sinh trả lời. Nếu có tranh, yêu cầu mỗi em nêu một điều quan sát được và liên hệ với câu hỏi.",
    "luyenTap": "Luyện tập (7 phút). Cho học sinh làm cá nhân trước. Yêu cầu các em đọc lại câu trả lời và giải thích từ hoặc dấu hiệu giúp các em lựa chọn.",
    "dapAn": "Chữa bài (4 phút). Cho học sinh tự đối chiếu từng câu. Với câu mở, chấp nhận các cách nói phù hợp, rồi mời một em giải thích vì sao cách dùng của mình tự nhiên.",
    "vanDung": "Vận dụng (5–8 phút). Cho học sinh chuẩn bị cá nhân hoặc theo cặp. Mời một hoặc hai em trình bày. Nhận xét theo yêu cầu trên slide, sau đó cho các em tự sửa một chỗ. Phần này cũng có thể giao về nhà."
   },
   "khamPha": [
    {
     "ten": "Tách các vế ngang hàng",
     "cot": [],
     "hang": [
      [
       "Mẹ chuẩn bị bữa tối, bố dọn bàn."
      ],
      [
       "Mẹ chuẩn bị bữa tối. Bố dọn bàn."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Tách vế có thể làm nhịp kể chậm hơn.",
      "Quan hệ giữa hai sự việc vẫn hiểu được trong đoạn."
     ],
     "goiY": "Khám phá (4–5 phút). Cho học sinh đọc hai cách, rồi hỏi khi nào muốn giữ nhịp ngắn. Thử thêm “Cùng lúc đó” ở câu sau để làm rõ sự đồng thời."
    },
    {
     "ten": "Tách vế có từ nối",
     "cot": [],
     "hang": [
      [
       "Trời đã tối nhưng đèn vẫn sáng."
      ],
      [
       "Trời đã tối. Nhưng đèn vẫn sáng."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Từ nối giúp giữ quan hệ tương phản qua ranh giới hai câu."
     ],
     "goiY": "Khám phá (4–5 phút). So sánh phiên bản bỏ “nhưng”. Khi tách vế phụ bắt đầu bằng “vì” hoặc “nếu”, chú ý câu còn lại có thể phụ thuộc vào văn cảnh."
    },
    {
     "ten": "Các quan hệ lồng nhau",
     "cot": [
      "Điều kiện",
      "Kết quả gồm hai vế"
     ],
     "hang": [
      [
       "Nếu trời tạnh",
       "em ra sân",
       "và",
       "chị em tưới cây"
      ]
     ],
     "dam": [
      [
       true,
       false,
       false,
       false
      ]
     ],
     "giai": [
      "Vế điều kiện chi phối cả hai việc ở phần sau. “Và” nối hai việc nằm trong cùng phần kết quả."
     ],
     "goiY": "Khám phá (4–5 phút). Viết lại với ngoặc “Nếu trời tạnh, thì [em ra sân và chị em tưới cây]”. Hỏi nếu trời chưa tạnh, theo câu này việc nào còn chưa có căn cứ để xảy ra.",
     "nhip": [
      1,
      3
     ]
    },
    {
     "ten": "Phân tích từ ngoài vào trong",
     "cot": [],
     "hang": [
      [
       "Nếu trời tạnh"
      ],
      [
       "[Em ra sân] và [chị em tưới cây]"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Tìm quan hệ bao trùm trước.",
      "Sau đó, tách các vế nhỏ và chỉ nòng cốt của từng vế."
     ],
     "goiY": "Khám phá (4–5 phút). Gợi cách dùng nét nối và ngoặc. Cho lớp khá so sánh với “Em ra sân, còn chị em tưới cây nếu trời tạnh”, nơi phạm vi điều kiện có thể được hiểu hẹp hơn."
    }
   ],
   "luyenTap": [
    {
     "hoi": "Tách “Gió mạnh nhưng cửa vẫn mở” thành hai câu có giữ từ nối.",
     "dap": "“Gió mạnh. Nhưng cửa vẫn mở.”"
    },
    {
     "hoi": "Trong “Nếu trời tạnh, thì em ra sân và chị em tưới cây”, vế điều kiện là gì?",
     "dap": "“Nếu trời tạnh”."
    },
    {
     "hoi": "Tìm hai chủ ngữ ở phần kết quả của ví dụ “Nếu trời tạnh…”.",
     "dap": "“Em” và “chị em”."
    }
   ],
   "vanDung": "Kể một kế hoạch có một điều kiện và hai việc sẽ làm. Dùng ngoặc để chỉ rõ điều kiện áp dụng cho những việc nào."
  },
  {
   "so": 31,
   "chuong": "muc-dich-noi",
   "ten": "Câu tường thuật và câu nghi vấn",
   "cauHoi": "“Em đã gửi ảnh.” Khi nào em nói “Em đã gửi ảnh chưa?”",
   "mucTieu": "Phân biệt việc kể với việc hỏi. Chọn đúng cách hỏi theo thông tin cần biết.",
   "en": {
    "ten": "Statements and questions",
    "mucTieu": "Tell telling apart from asking. Choose the right way to ask for the information you need."
   },
   "anh": null,
   "trang": "tr. 224–234 (bản 1996)",
   "goiY": {
    "khoiDong": "Khởi động (5 phút). Đọc câu hỏi mở đầu. Cho các em suy nghĩ khoảng 20 giây rồi mời hai học sinh trả lời. Nếu có tranh, yêu cầu mỗi em nêu một điều quan sát được và liên hệ với câu hỏi.",
    "luyenTap": "Luyện tập (7 phút). Cho học sinh làm cá nhân trước. Yêu cầu các em đọc lại câu trả lời và giải thích từ hoặc dấu hiệu giúp các em lựa chọn.",
    "dapAn": "Chữa bài (4 phút). Cho học sinh tự đối chiếu từng câu. Với câu mở, chấp nhận các cách nói phù hợp, rồi mời một em giải thích vì sao cách dùng của mình tự nhiên.",
    "vanDung": "Vận dụng (5–8 phút). Cho học sinh chuẩn bị cá nhân hoặc theo cặp. Mời một hoặc hai em trình bày. Nhận xét theo yêu cầu trên slide, sau đó cho các em tự sửa một chỗ. Phần này cũng có thể giao về nhà."
   },
   "khamPha": [
    {
     "ten": "Câu tường thuật",
     "cot": [],
     "hang": [
      [
       "Bà đã nhận được ảnh."
      ],
      [
       "Hôm nay lớp học sớm hơn."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Câu tường thuật có thể thông báo, kể lại hoặc miêu tả một sự việc."
     ],
     "goiY": "Khám phá (4–5 phút). Cho học sinh nhắn một tin cho người thân về giờ học. Dùng ngữ điệu kể và đặt dấu chấm khi viết."
    },
    {
     "ten": "Câu hỏi xác nhận",
     "cot": [],
     "hang": [
      [
       "Bà nhận được ảnh chưa?"
      ],
      [
       "Em có nghe rõ không?"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Các mẫu “đã … chưa?”, “có … không?” giúp người nói hỏi để xác nhận một việc."
     ],
     "goiY": "Khám phá (4–5 phút). Phân vai gọi video. Cho lớp trả lời trọn ý “Dạ, bà nhận được rồi” hoặc “Dạ, em chưa nghe rõ”. Thử bỏ “có” trong hội thoại rồi đọc lại."
    },
    {
     "ten": "Câu hỏi thông tin và lựa chọn",
     "cot": [],
     "hang": [
      [
       "Ai gửi ảnh?",
       "Em học ở đâu?",
       "Em chọn bút hay vở?"
      ]
     ],
     "dam": [
      [
       false,
       false,
       false
      ]
     ],
     "giai": [
      "“Ai” hỏi về người, “ở đâu” hỏi về nơi. “Hay” có thể nêu các lựa chọn trong câu hỏi."
     ],
     "goiY": "Khám phá (4–5 phút). Cho mỗi em viết một câu hỏi rồi mời bạn trả lời. Câu lựa chọn thường cần chọn một khả năng, không chỉ trả lời “có”."
    },
    {
     "ten": "Hình thức hỏi và mục đích thực tế",
     "cot": [],
     "hang": [
      [
       "Em có thể mở cửa giúp cô không?"
      ],
      [
       "Ai mà chẳng muốn về thăm nhà?"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Câu hỏi có thể dùng để nhờ hoặc để nhấn một ý.",
      "Ngữ cảnh giúp nhận ra mục đích nói."
     ],
     "goiY": "Khám phá (4–5 phút). Câu đầu thường là lời nhờ. Câu sau thường là câu hỏi tu từ, có ý mọi người đều muốn về thăm nhà. Cho lớp giải thích tại sao không cần một câu trả lời tên người."
    }
   ],
   "luyenTap": [
    {
     "hoi": "Viết câu hỏi xác nhận về việc gửi ảnh.",
     "dap": "Ví dụ “Em gửi ảnh chưa?”"
    },
    {
     "hoi": "Đặt câu hỏi để biết nơi bạn cất vở.",
     "dap": "Ví dụ “Bạn cất vở ở đâu?”"
    },
    {
     "hoi": "“Em có thể kéo rèm giúp cô không?” thường dùng để làm gì?",
     "dap": "Thường dùng để nhờ kéo rèm."
    }
   ],
   "vanDung": "Đóng vai gọi cho người thân. Nói một câu kể, đặt một câu hỏi xác nhận và một câu hỏi xin thông tin."
  },
  {
   "so": 32,
   "chuong": "muc-dich-noi",
   "ten": "Câu mệnh lệnh và câu cảm thán",
   "cauHoi": "“Cất vở giúp cô nhé!” và “Đẹp quá!” dùng để làm gì?",
   "mucTieu": "Nhận biết lời đề nghị, lời ngăn và lời bộc lộ cảm xúc theo tình huống.",
   "en": {
    "ten": "Requests and exclamations",
    "mucTieu": "Recognise requests, warnings and expressions of feeling in different situations."
   },
   "anh": "bai-32",
   "trang": "tr. 235–239 (bản 1996)",
   "goiY": {
    "khoiDong": "Khởi động (5 phút). Đọc câu hỏi mở đầu. Cho các em suy nghĩ khoảng 20 giây rồi mời hai học sinh trả lời. Nếu có tranh, yêu cầu mỗi em nêu một điều quan sát được và liên hệ với câu hỏi.",
    "luyenTap": "Luyện tập (7 phút). Cho học sinh làm cá nhân trước. Yêu cầu các em đọc lại câu trả lời và giải thích từ hoặc dấu hiệu giúp các em lựa chọn.",
    "dapAn": "Chữa bài (4 phút). Cho học sinh tự đối chiếu từng câu. Với câu mở, chấp nhận các cách nói phù hợp, rồi mời một em giải thích vì sao cách dùng của mình tự nhiên.",
    "vanDung": "Vận dụng (5–8 phút). Cho học sinh chuẩn bị cá nhân hoặc theo cặp. Mời một hoặc hai em trình bày. Nhận xét theo yêu cầu trên slide, sau đó cho các em tự sửa một chỗ. Phần này cũng có thể giao về nhà."
   },
   "khamPha": [
    {
     "ten": "Yêu cầu và đề nghị",
     "cot": [],
     "hang": [
      [
       "Hãy mở sách ra."
      ],
      [
       "Em mở sách giúp cô nhé."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Câu mệnh lệnh, còn gọi là câu cầu khiến, có thể yêu cầu, hướng dẫn hoặc đề nghị người khác làm một việc."
     ],
     "goiY": "Khám phá (4–5 phút). So sánh cách chỉ dẫn trước lớp với lời nhờ giữa hai người. Nêu vai trò của “hãy”, “giúp” và “nhé”. Chú ý mức độ trực tiếp tuỳ quan hệ."
    },
    {
     "ten": "Nhắc nhở và ngăn cản",
     "cot": [],
     "hang": [
      [
       "Đừng quên mang vở nhé."
      ],
      [
       "Xin giữ yên lặng."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "“Đừng” đề nghị tránh làm một việc.",
      "“Xin” có thể làm lời yêu cầu lịch sự hơn."
     ],
     "goiY": "Khám phá (4–5 phút). Cho lớp nghĩ tình huống cho từng câu. Đọc với giọng nhẹ và giọng gấp rồi hỏi khi nào hai giọng này phù hợp."
    },
    {
     "ten": "Bộc lộ cảm xúc",
     "cot": [],
     "hang": [
      [
       "Ôi, đèn lồng đẹp quá!"
      ],
      [
       "Chà, lớp mình đông vui thật!"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Câu cảm thán trực tiếp bộc lộ cảm xúc. “Ôi”, “chà”, “quá” hoặc “thật” có thể góp phần thể hiện cảm xúc."
     ],
     "goiY": "Khám phá (4–5 phút). Mời học sinh nói câu cảm thán về bức tranh. Cho các em thay đổi giọng để thể hiện ngạc nhiên hoặc vui mừng."
    },
    {
     "ten": "Dấu câu và ngữ cảnh",
     "cot": [],
     "hang": [
      [
       "Dừng lại!"
      ],
      [
       "Ôi, đẹp quá!"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Cả hai dùng dấu chấm than.",
      "Câu đầu yêu cầu hành động, câu sau bộc lộ cảm xúc."
     ],
     "goiY": "Khám phá (4–5 phút). Yêu cầu học sinh giải thích bằng điều người nói muốn đạt được. Đưa ví dụ cầu khiến nhẹ “Em vào lớp nhé.” để thấy dấu chấm cũng có thể xuất hiện."
    }
   ],
   "luyenTap": [
    {
     "hoi": "Viết lời rủ bạn đọc truyện có từ “nhé”.",
     "dap": "Ví dụ “Mình đọc truyện cùng nhau nhé.”"
    },
    {
     "hoi": "Viết lời nhắc bạn đừng quên vở.",
     "dap": "Ví dụ “Đừng quên mang vở nhé.”"
    },
    {
     "hoi": "“Ôi, tuyết trắng quá!” có mục đích gì?",
     "dap": "Bộc lộ cảm xúc trước cảnh tuyết trắng."
    }
   ],
   "vanDung": "Chọn một bức ảnh gia đình. Viết một lời đề nghị lịch sự và một câu cảm thán phù hợp với tình huống trong ảnh."
  },
  {
   "so": 33,
   "chuong": "muc-dich-noi",
   "ten": "Câu phủ định",
   "cauHoi": "“Em không đọc” khác “Em chưa đọc” ở điểm nào?",
   "mucTieu": "Dùng từ phủ định phù hợp và xác định phần thông tin được phủ định.",
   "en": {
    "ten": "Negative sentences",
    "mucTieu": "Use the right negative word (không, chưa…) and find which information is being negated."
   },
   "anh": null,
   "trang": "tr. 240–259 (bản 1996)",
   "goiY": {
    "khoiDong": "Khởi động (5 phút). Đọc câu hỏi mở đầu. Cho các em suy nghĩ khoảng 20 giây rồi mời hai học sinh trả lời. Nếu có tranh, yêu cầu mỗi em nêu một điều quan sát được và liên hệ với câu hỏi.",
    "luyenTap": "Luyện tập (7 phút). Cho học sinh làm cá nhân trước. Yêu cầu các em đọc lại câu trả lời và giải thích từ hoặc dấu hiệu giúp các em lựa chọn.",
    "dapAn": "Chữa bài (4 phút). Cho học sinh tự đối chiếu từng câu. Với câu mở, chấp nhận các cách nói phù hợp, rồi mời một em giải thích vì sao cách dùng của mình tự nhiên.",
    "vanDung": "Vận dụng (5–8 phút). Cho học sinh chuẩn bị cá nhân hoặc theo cặp. Mời một hoặc hai em trình bày. Nhận xét theo yêu cầu trên slide, sau đó cho các em tự sửa một chỗ. Phần này cũng có thể giao về nhà."
   },
   "khamPha": [
    {
     "ten": "“Không” và “chưa”",
     "cot": [],
     "hang": [
      [
       "Em không đọc truyện đó."
      ],
      [
       "Em chưa đọc truyện đó."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "“Không” phủ định việc đọc theo ngữ cảnh.",
      "“Chưa” cho biết tính đến một mốc, việc đọc vẫn chưa xảy ra."
     ],
     "goiY": "Khám phá (4–5 phút). Đặt mốc “tới lúc này”, sau đó cho học sinh chọn câu. Nêu “chưa” có thể để ngỏ việc đọc sau này. Giải thích “chẳng” là một cách phủ định thường gặp."
    },
    {
     "ten": "Phủ định nhận định",
     "cot": [],
     "hang": [
      [
       "Đây là vở của em."
      ],
      [
       "Đây không phải là vở của em."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Tổ hợp “không phải” bác bỏ điều vừa nêu hoặc điều người nghe có thể đang nghĩ."
     ],
     "goiY": "Khám phá (4–5 phút). Đóng vai trả lại đồ vật bị cầm nhầm. Cho học sinh nói “Đây không phải vở của em. Vở của em màu xanh”."
    },
    {
     "ten": "Phạm vi phủ định",
     "cot": [],
     "hang": [
      [
       "Em không mua vở đỏ."
      ],
      [
       "Không phải em mua vở đỏ."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Câu đầu phủ định việc em mua vở đỏ.",
      "Câu sau có thể bác bỏ việc gán người mua cho em."
     ],
     "goiY": "Khám phá (4–5 phút). Đặt hai ngữ cảnh. “Em mua vở xanh” và “Chị em mua vở đỏ”. Ngữ điệu cùng phần nói tiếp giúp người nghe hiểu trọng tâm."
    },
    {
     "ten": "Khuôn phủ định thường gặp",
     "cot": [],
     "hang": [
      [
       "Em chưa học xong."
      ],
      [
       "Em có thấy đâu."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "“Chưa … xong” nêu việc còn dang dở.",
      "“Có … đâu” có thể dùng để bác bỏ hoặc cải chính trong hội thoại."
     ],
     "goiY": "Khám phá (4–5 phút). Đối chiếu với câu hỏi “Em có thấy không?”. Cho lớp khá nhận ra “đâu” trong “Em để ở đâu?” dùng để hỏi nơi, khác “có thấy đâu” dùng để phủ định."
    }
   ],
   "luyenTap": [
    {
     "hoi": "Điền “không” hoặc “chưa” để diễn đạt “tính đến bây giờ em vẫn … làm xong”.",
     "dap": "“Chưa”."
    },
    {
     "hoi": "Bác bỏ “Quyển sách này là của em”.",
     "dap": "“Quyển sách này không phải của em”."
    },
    {
     "hoi": "Đặt một câu phủ định rồi nói rõ em phủ định điều gì.",
     "dap": "Ví dụ “Em không ăn cay”. Câu phủ định thói quen ăn cay của em."
    }
   ],
   "vanDung": "Viết một đoạn đối thoại ngắn có một câu hỏi và hai câu đáp, lần lượt dùng “không” và “chưa”."
  },
  {
   "so": 34,
   "chuong": "muc-dich-noi",
   "ten": "Ôn tập qua một cuộc gọi",
   "cauHoi": "Em sẽ nói gì khi gọi điện kể chuyện cuối tuần cho ông bà?",
   "mucTieu": "Vận dụng kiến thức về cụm từ, nòng cốt, câu ghép và mục đích nói trong một đoạn hội thoại.",
   "en": {
    "ten": "Review: a phone call",
    "mucTieu": "Use phrases, sentence cores, compound sentences and speech purposes in a short conversation."
   },
   "anh": "bai-34",
   "trang": null,
   "goiY": {
    "khoiDong": "Khởi động (5 phút). Đọc câu hỏi mở đầu. Cho các em suy nghĩ khoảng 20 giây rồi mời hai học sinh trả lời. Nếu có tranh, yêu cầu mỗi em nêu một điều quan sát được và liên hệ với câu hỏi.",
    "luyenTap": "Luyện tập (7 phút). Cho học sinh làm cá nhân trước. Yêu cầu các em đọc lại câu trả lời và giải thích từ hoặc dấu hiệu giúp các em lựa chọn.",
    "dapAn": "Chữa bài (4 phút). Cho học sinh tự đối chiếu từng câu. Với câu mở, chấp nhận các cách nói phù hợp, rồi mời một em giải thích vì sao cách dùng của mình tự nhiên.",
    "vanDung": "Vận dụng (5–8 phút). Cho học sinh chuẩn bị cá nhân hoặc theo cặp. Mời một hoặc hai em trình bày. Nhận xét theo yêu cầu trên slide, sau đó cho các em tự sửa một chỗ. Phần này cũng có thể giao về nhà."
   },
   "khamPha": [
    {
     "ten": "Câu kể có cụm danh từ",
     "cot": [],
     "hang": [
      [
       "Hai bạn nhỏ đã gói quà."
      ],
      [
       "hai / bạn / nhỏ"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "“Hai bạn nhỏ” là chủ ngữ.",
      "Bên trong cụm có số lượng, danh từ trung tâm và từ chỉ đặc điểm."
     ],
     "goiY": "Khám phá (4–5 phút). Yêu cầu học sinh tô màu cụm danh từ và cụm động từ. Hỏi thêm “đã” cho biết điều gì về việc gói quà."
    },
    {
     "ten": "Câu ghép giải thích",
     "cot": [
      "Nguyên nhân",
      "Kết quả"
     ],
     "hang": [
      [
       "Vì trời mưa",
       "nên chúng con gói quà trong nhà"
      ]
     ],
     "dam": [
      [
       true,
       false
      ]
     ],
     "giai": [
      "Hai vế lần lượt nêu lý do và sự việc. Mỗi vế có thể chỉ rõ một nòng cốt."
     ],
     "goiY": "Khám phá (4–5 phút). Mời một em đọc và một em đánh dấu hai nòng cốt. Hỏi “trong nhà” trong vế sau bổ sung thông tin gì."
    },
    {
     "ten": "Câu hỏi và câu đáp",
     "cot": [],
     "hang": [
      [
       "Bà nhận được quà chưa ạ?"
      ],
      [
       "Bà chưa nhận được, con ạ."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Câu đầu hỏi để xác nhận.",
      "Câu sau cho biết việc nhận quà chưa xảy ra tính đến lúc nói."
     ],
     "goiY": "Khám phá (4–5 phút). Cho hai học sinh đọc vai bà và cháu. Thử đổi “chưa” trong lời đáp thành “nhận được rồi” và quan sát sự thay đổi."
    },
    {
     "ten": "Lời đề nghị và cảm xúc",
     "cot": [],
     "hang": [
      [
       "Khi nhận được, bà mở cùng con nhé!"
      ],
      [
       "Ôi, đẹp quá!"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "“Nhé” góp phần tạo lời đề nghị thân mật.",
      "Câu cuối thể hiện niềm vui hoặc sự ngạc nhiên."
     ],
     "goiY": "Khám phá (4–5 phút). Cho học sinh thực hành ngữ điệu. Hỏi câu nào nhằm khiến người nghe làm một việc và câu nào bộc lộ cảm xúc."
    }
   ],
   "luyenTap": [
    {
     "hoi": "Tách nòng cốt trong “Hai bạn nhỏ đã gói quà”.",
     "dap": "Chủ ngữ “Hai bạn nhỏ”. Vị ngữ “đã gói quà”."
    },
    {
     "hoi": "Tìm hai vế trong “Vì trời mưa nên chúng con gói quà trong nhà”.",
     "dap": "“Vì trời mưa” và “nên chúng con gói quà trong nhà”."
    },
    {
     "hoi": "Đổi “Bà nhận được quà chưa ạ?” thành câu kể.",
     "dap": "Ví dụ “Bà đã nhận được quà rồi ạ.”"
    }
   ],
   "vanDung": "Đóng vai gọi cho ông bà. Soạn 5–6 lượt lời có câu kể, lời hỏi, câu ghép và một câu phủ định. Chọn một cụm từ để giải thích."
  },
  {
   "so": 35,
   "chuong": "hieu-y",
   "ten": "Câu nói trực tiếp điều gì?",
   "cauHoi": "“Chiều nay, Mai trả sách ở thư viện.” Em biết chắc những chi tiết nào?",
   "mucTieu": "Tìm thông tin có trong lời nói và chỉ ra điều câu còn để ngỏ.",
   "en": {
    "ten": "What does a sentence say directly?",
    "mucTieu": "Find the information a sentence gives, and point out what it leaves open."
   },
   "anh": "bai-35",
   "trang": null,
   "goiY": {
    "khoiDong": "Khởi động (5 phút). Đọc câu hỏi mở đầu. Cho các em suy nghĩ khoảng 20 giây rồi mời hai học sinh trả lời. Nếu có tranh, yêu cầu mỗi em nêu một điều quan sát được và liên hệ với câu hỏi.",
    "luyenTap": "Luyện tập (7 phút). Cho học sinh làm cá nhân trước. Yêu cầu các em đọc lại câu trả lời và giải thích từ hoặc dấu hiệu giúp các em lựa chọn.",
    "dapAn": "Chữa bài (4 phút). Cho học sinh tự đối chiếu từng câu. Với câu mở, chấp nhận các cách nói phù hợp, rồi mời một em giải thích vì sao cách dùng của mình tự nhiên.",
    "vanDung": "Vận dụng (5–8 phút). Cho học sinh chuẩn bị cá nhân hoặc theo cặp. Mời một hoặc hai em trình bày. Nhận xét theo yêu cầu trên slide, sau đó cho các em tự sửa một chỗ. Phần này cũng có thể giao về nhà."
   },
   "khamPha": [
    {
     "ten": "Ai làm gì, ở đâu, khi nào?",
     "cot": [
      "Khi nào?",
      "Ai làm gì?",
      "Ở đâu?"
     ],
     "hang": [
      [
       "Chiều nay",
       "Mai trả sách",
       "ở thư viện"
      ]
     ],
     "dam": [
      [
       false,
       true,
       false
      ]
     ],
     "giai": [
      "Câu cho biết thời gian, người thực hiện, việc làm và nơi chốn."
     ],
     "goiY": "Khám phá (4–5 phút). Khởi đầu bằng cách đọc chậm. Mời từng em trả lời một câu hỏi. “Chiều nay” cần thời điểm nói để xác định ngày. “Mai” là tên người trong câu này."
    },
    {
     "ten": "Chi tiết có trong câu",
     "cot": [],
     "hang": [
      [
       "Mai trả sách ở thư viện."
      ],
      [
       "Mai trả hai cuốn truyện ở thư viện."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Câu sau nói rõ số lượng và loại sách.",
      "Câu đầu chỉ cho biết Mai trả sách."
     ],
     "goiY": "Khám phá (4–5 phút). Cho học sinh làm người kiểm chứng. Mỗi em chỉ cụm từ làm căn cứ. Nếu một em nói Mai trả sách quá hạn, hỏi trong câu có chi tiết nào cho biết hạn trả."
    },
    {
     "ten": "Mỗi từ có thể đổi thông tin",
     "cot": [],
     "hang": [
      [
       "Mai đã trả sách."
      ],
      [
       "Mai chưa trả sách."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "“Đã” cho biết việc trả sách xảy ra.",
      "“Chưa” cho biết tính đến mốc đang nói, Mai vẫn chưa trả."
     ],
     "goiY": "Khám phá (4–5 phút). Đưa mốc “tính đến lúc cô hỏi”. Yêu cầu học sinh vẽ hai tình huống hoặc dùng thẻ ✓ và …, rồi giải thích tác dụng của mỗi từ."
    },
    {
     "ten": "Nói lại đúng ý",
     "cot": [],
     "hang": [
      [
       "Lan mượn hai cuốn truyện chiều nay."
      ],
      [
       "Chiều nay, Lan mượn hai cuốn truyện."
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Đưa cụm chỉ thời gian lên đầu câu vẫn có thể giữ nguyên thông tin chính."
     ],
     "goiY": "Khám phá (4–5 phút). Cho trẻ nói lại bằng lời mình. Chấp nhận trật tự khác nếu giữ người, việc, số lượng và thời gian. Gợi “mượn” và “trả” biểu thị hai việc khác nhau."
    }
   ],
   "luyenTap": [
    {
     "hoi": "Trong “Sáng nay, Minh mượn một quyển truyện”, ai mượn và mượn khi nào?",
     "dap": "Minh mượn vào sáng nay."
    },
    {
     "hoi": "Câu có cho biết tên truyện không?",
     "dap": "Câu cho biết đó là truyện, còn tên truyện chưa được nêu."
    },
    {
     "hoi": "Đổi một từ để nói Minh mượn hai quyển.",
     "dap": "“Sáng nay, Minh mượn hai quyển truyện.”"
    }
   ],
   "vanDung": "Viết một tin nhắn báo cho bạn về buổi học. Nhờ bạn nói lại thời gian, địa điểm và việc sẽ làm."
  },
  {
   "so": 36,
   "chuong": "hieu-y",
   "ten": "Người nghe còn hiểu thêm gì?",
   "cauHoi": "“Ở đây lạnh quá!” Người nghe có thể hiểu thêm điều gì?",
   "mucTieu": "Dựa vào tình huống để giải thích ý có thể được ngầm gửi gắm và biết hỏi lại khi chưa chắc.",
   "en": {
    "ten": "What else does the listener understand?",
    "mucTieu": "Use the situation to explain an unspoken meaning, and ask to check when you are not sure."
   },
   "anh": "bai-36",
   "trang": null,
   "goiY": {
    "khoiDong": "Khởi động (5 phút). Đọc câu hỏi mở đầu. Cho các em suy nghĩ khoảng 20 giây rồi mời hai học sinh trả lời. Nếu có tranh, yêu cầu mỗi em nêu một điều quan sát được và liên hệ với câu hỏi.",
    "luyenTap": "Luyện tập (7 phút). Cho học sinh làm cá nhân trước. Yêu cầu các em đọc lại câu trả lời và giải thích từ hoặc dấu hiệu giúp các em lựa chọn.",
    "dapAn": "Chữa bài (4 phút). Cho học sinh tự đối chiếu từng câu. Với câu mở, chấp nhận các cách nói phù hợp, rồi mời một em giải thích vì sao cách dùng của mình tự nhiên.",
    "vanDung": "Vận dụng (5–8 phút). Cho học sinh chuẩn bị cá nhân hoặc theo cặp. Mời một hoặc hai em trình bày. Nhận xét theo yêu cầu trên slide, sau đó cho các em tự sửa một chỗ. Phần này cũng có thể giao về nhà."
   },
   "khamPha": [
    {
     "ten": "Lời nói và tình huống",
     "cot": [],
     "hang": [
      [
       "Đứng ngoài sân"
      ],
      [
       "Cửa sổ đang mở"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Cùng câu “Ở đây lạnh quá!”, ở ngoài sân có thể là nhận xét.",
      "Trong phòng, câu có thể hàm ý nhờ đóng cửa sổ."
     ],
     "goiY": "Khám phá (4–5 phút). Đọc đúng cùng một câu hai lần. Lần hai, nhìn về phía cửa sổ. Hỏi học sinh đã nghe gì từ lời nói và đã thấy thêm chi tiết nào."
    },
    {
     "ten": "Từ dấu hiệu đến cách hiểu",
     "cot": [
      "Lời nói",
      "Dấu hiệu",
      "Điều người nghe suy ra"
     ],
     "hang": [
      [
       "“Ở đây lạnh quá!”",
       "Nhìn về cửa sổ",
       "Có thể muốn đóng cửa"
      ]
     ],
     "dam": [
      [
       true,
       false,
       false
      ]
     ],
     "giai": [
      "Lời nói, ánh mắt và cửa sổ đang mở là căn cứ để đoán ý. Cách hiểu ấy vẫn có thể thay đổi theo tình huống."
     ],
     "goiY": "Khám phá (4–5 phút). Yêu cầu mỗi em nêu căn cứ bằng mẫu “Em nghĩ bạn muốn … vì …”. Giới thiệu hàm ý như điều người nghe suy ra trong tình huống, có thể cần xác nhận."
    },
    {
     "ten": "Một câu, hai cách hiểu",
     "cot": [],
     "hang": [
      [
       "“Con chưa ăn tối ạ.”",
       "Bà hỏi giờ ăn.",
       "Cả nhà đang dọn cơm."
      ]
     ],
     "dam": [
      [
       false,
       false,
       false
      ]
     ],
     "giai": [
      "Con có thể chỉ trả lời câu hỏi. Nếu cả nhà đang dọn cơm, câu cũng có thể gợi rằng con muốn ăn cùng."
     ],
     "goiY": "Khám phá (4–5 phút). Dựng tình huống thứ nhất với câu hỏi “Con ăn tối chưa?”. Tình huống thứ hai cho thấy con ngồi cạnh bàn ăn và nhìn mâm cơm. Chấp nhận cách hiểu phù hợp với dấu hiệu mà học sinh nêu."
    },
    {
     "ten": "Hỏi lại khi chưa chắc",
     "cot": [],
     "hang": [
      [
       "“Cửa sổ vẫn mở kìa.”"
      ],
      [
       "“Bạn muốn mình đóng cửa sổ không?”"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Hỏi lại giúp kiểm tra điều mình vừa suy ra.",
      "Người nói có thể xác nhận hoặc giải thích thêm."
     ],
     "goiY": "Khám phá (4–5 phút). Đóng vai bạn A nhận xét, bạn B hỏi lại. Cho A thử hai lời đáp “Ừ, nhờ bạn nhé” và “Mình đang đợi cho phòng thoáng”."
    }
   ],
   "luyenTap": [
    {
     "hoi": "“Ở đây lạnh quá!” nói trực tiếp điều gì?",
     "dap": "Người nói thấy chỗ này rất lạnh."
    },
    {
     "hoi": "Nếu bạn nhìn cửa sổ đang mở, bạn có thể muốn gì?",
     "dap": "Có thể bạn muốn nhờ đóng cửa sổ. Ánh mắt và cửa đang mở là dấu hiệu."
    },
    {
     "hoi": "Em hỏi thế nào để kiểm tra cách hiểu đó?",
     "dap": "Ví dụ “Bạn muốn mình đóng cửa sổ không?”"
    }
   ],
   "vanDung": "Đóng vai hai người trong một căn phòng. Nói “Đèn vẫn sáng kìa” theo hai tình huống. Người nghe giải thích hoặc hỏi lại."
  },
  {
   "so": 37,
   "chuong": "hieu-y",
   "ten": "Cùng một ý, nói với ai?",
   "cauHoi": "Muốn nghe lại một câu, em nói thế nào với bạn, với cô giáo và với bà?",
   "mucTieu": "Giữ mục đích của lời nói khi thay đổi cách xưng hô và cách đề nghị theo người nghe.",
   "en": {
    "ten": "Same message, different listeners",
    "mucTieu": "Keep the purpose of what you say while changing forms of address and politeness for each listener."
   },
   "anh": "bai-37",
   "trang": null,
   "goiY": {
    "khoiDong": "Khởi động (5 phút). Đọc câu hỏi mở đầu. Cho các em suy nghĩ khoảng 20 giây rồi mời hai học sinh trả lời. Nếu có tranh, yêu cầu mỗi em nêu một điều quan sát được và liên hệ với câu hỏi.",
    "luyenTap": "Luyện tập (7 phút). Cho học sinh làm cá nhân trước. Yêu cầu các em đọc lại câu trả lời và giải thích từ hoặc dấu hiệu giúp các em lựa chọn.",
    "dapAn": "Chữa bài (4 phút). Cho học sinh tự đối chiếu từng câu. Với câu mở, chấp nhận các cách nói phù hợp, rồi mời một em giải thích vì sao cách dùng của mình tự nhiên.",
    "vanDung": "Vận dụng (5–8 phút). Cho học sinh chuẩn bị cá nhân hoặc theo cặp. Mời một hoặc hai em trình bày. Nhận xét theo yêu cầu trên slide, sau đó cho các em tự sửa một chỗ. Phần này cũng có thể giao về nhà."
   },
   "khamPha": [
    {
     "ten": "Nói với bạn",
     "cot": [],
     "hang": [
      [
       "Mình chưa nghe rõ."
      ],
      [
       "Bạn nói lại giúp mình nhé?"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "“Mình” và “bạn” phù hợp với nhiều cuộc trò chuyện giữa bạn bè.",
      "“Nhé” làm lời nhờ thân mật hơn."
     ],
     "goiY": "Khám phá (4–5 phút). Mời hai em đóng vai trong lớp trực tuyến. Chấp nhận cách xưng hô khác đang dùng trong nhóm, ví dụ “tớ” và “cậu”. Hỏi người nói cần bạn làm gì."
    },
    {
     "ten": "Nói với cô giáo",
     "cot": [],
     "hang": [
      [
       "Em chưa nghe rõ ạ."
      ],
      [
       "Cô nói lại giúp em được không ạ?"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "“Em” và “cô” cho biết cách xưng hô.",
      "“Được không ạ?” diễn đạt lời nhờ theo cách lịch sự."
     ],
     "goiY": "Khám phá (4–5 phút). Cho học sinh đọc với giọng vừa phải. Hỏi “ạ” làm thay đổi sắc thái như thế nào. Có thể thay “cô” bằng “thầy” khi đổi vai người nghe."
    },
    {
     "ten": "Nói với ông bà",
     "cot": [],
     "hang": [
      [
       "Con chưa nghe rõ ạ."
      ],
      [
       "Bà nói lại giúp con được không ạ?"
      ]
     ],
     "dam": [
      [
       false
      ],
      [
       false
      ]
     ],
     "giai": [
      "Trong gia đình, có em xưng “con”, có em xưng “cháu”",
      ". Em có thể dùng cách gọi quen thuộc với ông bà mình."
     ],
     "goiY": "Khám phá (4–5 phút). Dùng tranh gọi video để diễn. So sánh “Bà ơi, bà nói lại cho cháu nghe với ạ” và câu trên. Cả hai có cùng mục đích. Tôn trọng cách xưng hô vùng miền và gia đình."
    },
    {
     "ten": "Điều giữ nguyên và điều thay đổi",
     "cot": [
      "Nói với bạn",
      "Nói với cô",
      "Nói với bà"
     ],
     "hang": [
      [
       "Mình / bạn",
       "Em / cô",
       "Cháu / bà"
      ]
     ],
     "dam": [
      [
       true,
       false,
       false
      ]
     ],
     "giai": [
      "Cả ba đều nhờ người nghe nói lại. Từ xưng hô và cách diễn đạt lời nhờ thay đổi theo quan hệ giữa hai người."
     ],
     "goiY": "Khám phá (4–5 phút). Dùng ba màu để gạch phần xưng hô. Cho học sinh thử đổi người nghe mà vẫn giữ yêu cầu “nói lại”. Nêu cách gọi “cô” chỉ người dạy trong ví dụ này."
    }
   ],
   "luyenTap": [
    {
     "hoi": "Nhờ một bạn đọc lại trang sách.",
     "dap": "Ví dụ “Bạn đọc lại trang này giúp mình nhé?”"
    },
    {
     "hoi": "Nói lời nhờ ấy với cô giáo.",
     "dap": "Ví dụ “Cô đọc lại trang này giúp em được không ạ?”"
    },
    {
     "hoi": "Nhờ ông đọc lại. Em sẽ xưng thế nào trong gia đình mình?",
     "dap": "Ví dụ “Ông đọc lại trang này giúp cháu được không ạ?” Có thể xưng “con” theo cách gọi trong nhà."
    }
   ],
   "vanDung": "Đóng vai gọi video khi âm thanh bị ngắt. Chọn một người nghe và nhờ họ nói lại. Sau đó đổi người nghe và sửa cách nói."
  }
 ]
};
