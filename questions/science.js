// Science Questions Database
const scienceQuestions = [
    {
        question: "สารประกอบใดที่เป็นองค์ประกอบหลักของอากาศ?",
        options: ["ไนโตรเจน", "ออกซิเจน", "คาร์บอนไดออกไซด์", "อาร์กอน"],
        correctAnswer: 0,
        difficulty: 1,
        gradeLevel: 1
    },
    {
        question: "พืชมีสีเขียวเนื่องจากมีสารใด?",
        options: ["คลอโรฟิลล์", "แคโรทีน", "แอนโธไซยานิน", "ฟลาวอนอยด์"],
        correctAnswer: 0,
        difficulty: 1,
        gradeLevel: 1
    },
    {
        question: "แหล่งกำเนิดไฟฟ้าแบบไหนใช้แม่เหล็ก?",
        options: ["ไดนามโม", "ถ่านไฟ", "แสงอาทิตย์", "ความร้อน"],
        correctAnswer: 0,
        difficulty: 2,
        gradeLevel: 2
    },
    {
        question: "กระบวนการสังเคราะห์แสงใช้พลังงานอะไร?",
        options: ["แสงอาทิตย์", "ความร้อน", "ไฟฟ้า", "เคมี"],
        correctAnswer: 0,
        difficulty: 1,
        gradeLevel: 1
    },
    {
        question: "สัตว์ที่มีกระดูกสันหลังเรียกว่าอะไร?",
        options: ["สัตว์มีกระดูกสันหลัง", "สัตว์ไม่มีกระดูกสันหลัง", "สัตว์เลี้ยงลูกด้วยนม", "สัตว์เลื้อยคลาน"],
        correctAnswer: 0,
        difficulty: 1,
        gradeLevel: 1
    },
    {
        question: "น้ำมีสูตรเคมีว่าอย่างไร?",
        options: ["H₂O", "CO₂", "NaCl", "O₂"],
        correctAnswer: 0,
        difficulty: 1,
        gradeLevel: 1
    },
    {
        question: "ดาวเคราะห์ที่ใกล้ดวงอาทิตย์ที่สุดคืออะไร?",
        options: ["ดาวพุธ", "ดาวศุกร์", "ดาวอังคาร", "ดาวพฤหัสบดี"],
        correctAnswer: 0,
        difficulty: 1,
        gradeLevel: 1
    },
    {
        question: "การเปลี่ยนสถานะจากของแข็งเป็นของเหลวเรียกว่าอะไร?",
        options: ["การหลอมเหลว", "การกลายเป็นไอ", "การควบแน่น", "การตกผลึก"],
        correctAnswer: 0,
        difficulty: 2,
        gradeLevel: 2
    },
    {
        question: "เซลล์พืชและสัตว์มีส่วนประกอบใดที่แตกต่างกัน?",
        options: ["ผนังเซลล์", "นิวเคลียส", "ไซโตพลาสซึม", "เยื่อหุ้มเซลล์"],
        correctAnswer: 0,
        difficulty: 2,
        gradeLevel: 2
    },
    {
        question: "การสลายตัวของนิวเคลียสเรียกว่าอะไร?",
        options: ["กัมมันตภาพรังสี", "ฟิวชัน", "ฟิชชัน", "การสลายตัวทางเคมี"],
        correctAnswer: 0,
        difficulty: 3,
        gradeLevel: 3
    },
    {
        question: "ธาตุที่มีสัญลักษณ์ Au คืออะไร?",
        options: ["ทองคำ", "เงิน", "ทองแดง", "เหล็ก"],
        correctAnswer: 0,
        difficulty: 1,
        gradeLevel: 1
    },
    {
        question: "การเคลื่อนที่ของวัตถุในแนวตรงเรียกว่าอะไร?",
        options: ["การเคลื่อนที่เชิงเส้น", "การเคลื่อนที่แบบวงกลม", "การสั่น", "การหมุน"],
        correctAnswer: 0,
        difficulty: 2,
        gradeLevel: 2
    },
    {
        question: "แรงที่ทำให้วัตถุลอยในของเหลวเรียกว่าอะไร?",
        options: ["แรงอัคคีมิดส์", "แรงโน้มถ่วง", "แรงเสียดทาน", "แรงดัน"],
        correctAnswer: 0,
        difficulty: 2,
        gradeLevel: 2
    },
    {
        question: "การแพร่กระจายของแสงในสุญญากาศมีความเร็วเท่าไร?",
        options: ["300,000 กม./วินาที", "150,000 กม./วินาที", "400,000 กม./วินาที", "200,000 กม./วินาที"],
        correctAnswer: 0,
        difficulty: 3,
        gradeLevel: 3
    },
    {
        question: "การกลายพันธุ์ของ DNA เกิดจากอะไร?",
        options: ["รังสี UV", "อุณหภูมิสูง", "ความดันสูง", "สารเคมี"],
        correctAnswer: 0,
        difficulty: 3,
        gradeLevel: 4
    },
    {
        question: "ปฏิกิริยาเคมีที่ดูดความร้อนเรียกว่าอะไร?",
        options: ["เอกซ์โซเทอร์มิก", "เอนโดเทอร์มิก", "ออกซิเดชัน", "รีดักชัน"],
        correctAnswer: 1,
        difficulty: 3,
        gradeLevel: 4
    },
    {
        question: "การสังเคราะห์โปรตีนในเซลล์เกิดที่ใด?",
        options: ["ไรโบโซม", "ไมโทคอนเดรีย", "นิวเคลียส", "เรติคูลัม"],
        correctAnswer: 0,
        difficulty: 3,
        gradeLevel: 3
    },
    {
        question: "ความดันบรรยากาศที่ระดับน้ำทะเลมาตรฐานคือเท่าไร?",
        options: ["1 บรรยากาศ", "2 บรรยากาศ", "0.5 บรรยากาศ", "1.5 บรรยากาศ"],
        correctAnswer: 0,
        difficulty: 2,
        gradeLevel: 2
    },
    {
        question: "การถ่ายทอดทางพันธุกรรมแบบใดที่เกี่ยวข้องกับโครโมโซม X?",
        options: ["การถ่ายทอดแบบลิงเกจ", "การถ่ายทอดแบบอัตโต้โซมอล", "การกลายพันธุ์", "การเลือกพันธุ์"],
        correctAnswer: 0,
        difficulty: 3,
        gradeLevel: 4
    },
    {
        question: "การเปลี่ยนแปลงสถานะจากของเหลวเป็นไอเรียกว่าอะไร?",
        options: ["การกลายเป็นไอ", "การควบแน่น", "การหลอมเหลว", "การตกผลึก"],
        correctAnswer: 0,
        difficulty: 1,
        gradeLevel: 1
    }
];