    const profiles = {
      DGA: {
        name: "ผู้ให้กำเนิดตัวละครและโลกที่ทุกคนหลงรัก",
        result: "ภาพวาดของเธอคือสีแรกที่ย้อมเมืองให้กลับมามีชีวิต ทุกคนเงยหน้ามองแล้วพูดตรงกันว่า “นี่แหละโลกที่เราเคยฝันถึง”",
        englishName: "Digital Art",
        thaiName: "ศิลปะดิจิทัล",
        tagline: "ผู้สร้างโลกแห่งจินตนาการ",
        department: "สาขา Digital Arts",
        description: "คุณมีความถนัดในการถ่ายทอดความคิดให้กลายเป็นตัวละคร ฉาก และโลกในจินตนาการที่ผู้คนอยากก้าวเข้าไปสำรวจ",
        careers: ["Illustrator", "Concept Artist", "Character Designer", "Webtoon / Comic Artist", "Storyboard Artist", "Background Artist", "Art Toy Designer", "Sticker / LINE Creator", "Children's Book Illustrator", "Visual Development Artist"],
        ratings: [["ความคิดสร้างสรรค์", 4], ["จินตนาการ", 5], ["การเล่าเรื่อง", 4], ["การทำงานเป็นทีม", 3]]
      },
      DGD: {
        name: "ผู้สร้างเอกลักษณ์และภาพจำของนคร",
        result: "ภาพลักษณ์ใหม่ที่เธอออกแบบทำให้ทั้งเมืองมีหน้าตาเป็นของตัวเอง ไม่มีใครสับสนอีกแล้วว่าที่นี่คือที่ไหน",
        englishName: "Digital Graphic Design",
        thaiName: "การออกแบบกราฟิกดิจิทัล",
        tagline: "ผู้สร้างอัตลักษณ์และภาพจำ",
        department: "สาขา Digital Graphic Design",
        description: "คุณมองเห็นรูปแบบ ตัวอักษร และรายละเอียด แล้วจัดวางให้กลายเป็นภาษาที่ชัดเจน พร้อมสร้างความทรงจำให้ผู้คน",
        careers: ["Graphic Designer", "Brand Identity Designer", "Art Director", "UI Designer", "Packaging Designer", "Editorial Designer", "Social Media Designer", "Motion Graphic Designer", "Poster / Key Visual Designer", "Creative Director"],
        ratings: [["ความคิดสร้างสรรค์", 4], ["จินตนาการ", 4], ["การเล่าเรื่อง", 4], ["การทำงานเป็นทีม", 4]]
      },
      IGD: {
        name: "ผู้ทำให้สิ่งที่เป็นไปไม่ได้เกิดขึ้นจริง",
        result: "ทั้งเมืองกลายเป็นสนามเล่นของเธอ ทุกคนหัวเราะ ตื่นเต้น และไม่มีใครอยากให้เกมจบ",
        englishName: "Interactive and Game Design",
        thaiName: "การออกแบบเกมอินเทอร์แอคทีฟ",
        tagline: "ผู้สร้างประสบการณ์ที่มีชีวิต",
        department: "สาขา Interactive and Game Design",
        description: "คุณชอบค้นหากติกาและความเป็นไปได้ แล้วเปลี่ยนให้อยู่ในรูปแบบกิจกรรม ระบบ หรือเกมที่ผู้คนได้ทดลองด้วยตัวเอง",
        careers: ["Game Designer", "Level Designer", "Game Artist", "UI/UX Designer for Games", "VR / AR Designer", "Game Producer", "Narrative Designer", "Technical Artist", "Playtest Designer", "Esports Content Producer"],
        ratings: [["ความคิดสร้างสรรค์", 5], ["จินตนาการ", 4], ["การเล่าเรื่อง", 4], ["การทำงานเป็นทีม", 4]]
      },
      AFX: {
        name: "ผู้สร้างโลกให้ทุกคนเข้ามาเล่นและมีส่วนร่วม",
        result: "ภาพเคลื่อนไหวของเธอทำให้ท้องฟ้าสว่างวาบ ไม่มีใครเชื่อว่าทั้งหมดนี้เป็นฝีมือคนคนเดียว",
        englishName: "Computer Animation and Visual Effects",
        thaiName: "แอนิเมชันและวิชวลเอฟเฟกต์",
        tagline: "ผู้ทำให้ภาพมีชีวิต",
        department: "สาขา Computer Animation and Visual Effects",
        description: "คุณมองเห็นจังหวะและการเคลื่อนไหว แล้วใช้เทคโนโลยีทำให้โลก ตัวละคร และเรื่องราวปรากฏขึ้นอย่างมีชีวิต",
        careers: ["3D Animator", "3D Modeler", "VFX Artist", "Compositor", "Rigging Artist", "Lighting Artist", "Texture Artist", "Motion Capture Artist", "Layout / Previs Artist", "Visual Effects Supervisor"],
        ratings: [["ความคิดสร้างสรรค์", 5], ["จินตนาการ", 5], ["การเล่าเรื่อง", 4], ["การทำงานเป็นทีม", 3]]
      },
      DEN: {
        name: "ผู้รวมใจให้เป็นหนึ่ง",
        result: "เธอไม่ได้ขึ้นเวทีคนเดียว เธอทำให้ทั้งเมืองได้ขึ้นเวทีไปพร้อมกัน",
        englishName: "Digital Event & Entertainment",
        thaiName: "อีเวนต์และความบันเทิงดิจิทัล",
        tagline: "ผู้เชื่อมโยงเรื่องราวและผู้คน",
        department: "สาขา Digital Entertainment",
        description: "คุณเชื่อว่างานสร้างสรรค์จะมีพลังมากขึ้นเมื่อผู้คนได้พบกัน แบ่งปัน และร่วมสร้างความทรงจำเดียวกัน",
        careers: ["Content Creator", "Event / Show Producer", "Streaming Producer", "VTuber / Virtual Talent Producer", "Entertainment Marketer", "Social Media Manager", "Video Producer", "Community Manager", "Scriptwriter", "Brand Experience Designer"],
        ratings: [["ความคิดสร้างสรรค์", 4], ["จินตนาการ", 4], ["การเล่าเรื่อง", 5], ["การทำงานเป็นทีม", 5]]
      }
    };

    const dualTaglines = {
      "AFX+DGA": "ผู้สร้างจินตนาการให้มีชีวิต",
      "AFX+DGD": "ผู้สร้างภาพที่มีชีวิต",
      "AFX+DEN": "ผู้สร้างความบันเทิงที่มีชีวิตชีวา",
      "AFX+IGD": "ผู้สร้างโลกแห่งการโต้ตอบที่มีชีวิต",
      "DGA+DGD": "ผู้สร้างโลกที่ผู้คนจดจำ",
      "DGA+DEN": "ผู้สร้างโลกแห่งความบันเทิง",
      "DGA+IGD": "ผู้สร้างโลกแห่งการผจญภัย",
      "DGD+DEN": "ผู้สร้างการสื่อสารที่สร้างแรงบันดาลใจ",
      "DGD+IGD": "ผู้สร้างประสบการณ์ที่มีเอกลักษณ์",
      "DEN+IGD": "ผู้สร้างประสบการณ์แห่งความสนุก"
    };

    const dualProfiles = {
      "DGA+DGD": {
        description: "คุณสามารถเปลี่ยนจินตนาการให้กลายเป็นผลงานที่มีเอกลักษณ์ ถ่ายทอดเรื่องราวผ่านภาพ สี ตัวอักษร และการออกแบบ จนเกิดเป็นโลกที่ผู้คนจดจำและอยากกลับมาสัมผัสอีกครั้ง\n\nคุณมีทั้งความคิดสร้างสรรค์แบบศิลปินและมุมมองของนักออกแบบ ทำให้สามารถสร้างทั้งตัวละคร แบรนด์ และภาพลักษณ์ที่มีเอกลักษณ์ได้อย่างลงตัว",
        careers: ["Graphic Designer", "Brand Designer", "Illustrator", "Character Designer", "Concept Artist", "Art Director", "Visual Designer", "UI Designer", "Packaging Designer", "Creative Designer"]
      },
      "DGA+IGD": {
        description: "คุณมีความสามารถในการสร้างโลกที่เต็มไปด้วยจินตนาการ พร้อมออกแบบประสบการณ์ให้ผู้คนได้มีส่วนร่วมและค้นพบสิ่งใหม่ผ่านการเล่น\n\nคุณมองเห็นทั้งภาพรวมของโลก เรื่องราว และระบบที่ทำให้ทุกการผจญภัยมีความหมายและน่าจดจำ",
        careers: ["Game Designer", "Level Designer", "World Designer", "Narrative Designer", "Character Designer", "Concept Artist", "Game Artist", "UX Designer (Game)", "Creative Designer", "Interactive Designer"]
      },
      "AFX+DGA": {
        description: "คุณสามารถเปลี่ยนความคิดและเรื่องราวให้เคลื่อนไหว ถ่ายทอดอารมณ์ผ่านภาพ ตัวละคร และเอฟเฟกต์ จนเกิดเป็นประสบการณ์ที่น่าประทับใจ\n\nคุณมีทั้งจินตนาการและทักษะในการทำให้ทุกสิ่งดูมีชีวิตชีวา",
        careers: []
      },
      "DGA+DEN": {
        description: "คุณโดดเด่นในการสร้างเรื่องราว ตัวละคร และประสบการณ์ที่สามารถสร้างความสุขและเชื่อมโยงผู้คนผ่านสื่อบันเทิงหลากหลายรูปแบบ\n\nคุณสามารถเปลี่ยนไอเดียให้กลายเป็นผลงานที่ผู้ชมรู้สึกมีส่วนร่วมและจดจำได้",
        careers: []
      },
      "DGD+IGD": {
        description: "คุณสามารถออกแบบทั้งภาพลักษณ์และประสบการณ์การใช้งาน ทำให้ผู้คนเข้าใจ สนุก และมีปฏิสัมพันธ์กับผลงานได้อย่างเป็นธรรมชาติ\n\nคุณใส่ใจทั้งความสวยงามและการใช้งาน เพื่อให้ทุกการออกแบบมีคุณค่าและน่าจดจำ",
        careers: []
      },
      "AFX+DGD": {
        description: "คุณสามารถสื่อสารผ่านงานออกแบบที่เคลื่อนไหวได้อย่างสร้างสรรค์ เปลี่ยนภาพนิ่งให้กลายเป็นเรื่องราวที่ดึงดูดสายตาและสร้างความประทับใจ\n\nคุณเชี่ยวชาญทั้งด้านองค์ประกอบภาพและการเคลื่อนไหว ทำให้ผลงานมีชีวิตชีวา",
        careers: []
      },
      "DGD+DEN": {
        description: "คุณมีความสามารถในการออกแบบสื่อที่เข้าถึงผู้คน ถ่ายทอดเรื่องราว และสร้างประสบการณ์ที่น่าประทับใจผ่านความคิดสร้างสรรค์\n\nคุณเข้าใจทั้งการสื่อสาร ภาพลักษณ์ และความรู้สึกของผู้ชม",
        careers: ["Creative Designer", "Brand Designer", "Content Designer", "Art Director", "Graphic Designer", "Event Designer", "Marketing Designer", "Media Designer", "Creative Producer", "Visual Designer"]
      },
      "AFX+IGD": {
        description: "คุณสามารถสร้างโลกที่ทั้งเคลื่อนไหวและตอบสนองต่อผู้เล่น ทำให้ทุกประสบการณ์เต็มไปด้วยความสนุก ความตื่นเต้น และการมีส่วนร่วม",
        careers: []
      },
      "DEN+IGD": {
        description: "คุณออกแบบกิจกรรมและสื่อที่ทำให้ผู้คนได้มีส่วนร่วม พร้อมสร้างความสุขผ่านการเล่น การแสดง และประสบการณ์รูปแบบใหม่",
        careers: []
      },
      "AFX+DEN": {
        description: "คุณสามารถผสมผสานภาพเคลื่อนไหว เอฟเฟกต์ และการเล่าเรื่องเข้าด้วยกัน เพื่อสร้างประสบการณ์ความบันเทิงที่ดึงดูดและสร้างความประทับใจแก่ผู้ชม",
        careers: []
      }
    };

    const colorStages = [
      { hex: "#9093a5", rgb: "144, 147, 165" },
      { hex: "#8757c7", rgb: "135, 87, 199" },
      { hex: "#7295d4", rgb: "114, 149, 212" },
      { hex: "#53b7af", rgb: "83, 183, 175" },
      { hex: "#e89b58", rgb: "232, 155, 88" }
    ];
    const artworkColors = ["#8757c7", "#7295d4", "#53b7af", "#ed83b0"];
    const scoreColors = { DGA: "#8757c7", DGD: "#7295d4", IGD: "#53b7af", AFX: "#e89b58", DEN: "#ed83b0" };
    const cityColors = { DGA: "#ed83b0", DGD: "#8757c7", IGD: "#53b7af", AFX: "#7295d4", DEN: "#f1a44e" };

    const choices = {
      create: [
        ["DGA", "หยิบพู่กันขึ้นมาวาดภาพจากสิ่งที่จินตนาการไว้"],
        ["DGD", "ออกแบบภาพและตัวอักษรให้สื่อสารเรื่องราวของนคร"],
        ["IGD", "ค้นหากติกาบางอย่างเพื่อให้ผืนผ้าใบโต้ตอบกับผู้ชมได้"],
        ["AFX", "ทดลองทำให้ภาพบนผืนผ้าใบเคลื่อนไหวและมีชีวิต"],
        ["DEN", "ชวนผู้คนรอบข้างมาร่วมกันสร้างผลงานชิ้นนี้"]
      ],
      tool: [
        ["DGA", "สมุดสเก็ตช์ที่สามารถวาดอะไรก็ได้ลงไป"],
        ["DGD", "ชุดตัวอักษรและรูปทรงสำหรับจัดวางเป็นงานออกแบบ"],
        ["IGD", "กล่องปริศนาที่มีกลไกและกติกาซ่อนอยู่"],
        ["AFX", "กล้องบันทึกภาพที่สามารถเก็บภาพเคลื่อนไหวได้"],
        ["DEN", "ไมโครโฟนที่ส่งเสียงไปถึงผู้ชมได้ทั่วนคร"]
      ],
      room: [
        ["DGA", "ห้องที่เต็มไปด้วยภาพวาด ตัวละคร และโลกเหนือจินตนาการ"],
        ["DGD", "ห้องที่เต็มไปด้วยโปสเตอร์ โลโก้ และงานจัดวางตัวอักษร"],
        ["IGD", "ห้องที่เต็มไปด้วยเกม ปริศนา และกลไกที่ทดลองเล่นได้"],
        ["AFX", "ห้องที่เต็มไปด้วยภาพยนตร์ ตัวละครเคลื่อนไหว และเอฟเฟกต์"],
        ["DEN", "ห้องที่เต็มไปด้วยเพลง เวที และการแสดงของผู้คน"]
      ],
      bridge: [
        ["DGA", "วาดสะพานขึ้นใหม่ด้วยรูปทรงและจินตนาการ"],
        ["DGD", "ออกแบบป้ายเตือนและเส้นทางใหม่ให้เข้าใจง่าย"],
        ["IGD", "ซ่อมกลไกของสะพานให้กลับมาใช้งานได้"],
        ["AFX", "สร้างภาพจำลองให้เห็นสะพานค่อย ๆ ประกอบตัวเองขึ้นใหม่"],
        ["DEN", "ชวนผู้ชมมาช่วยกันซ่อมและจัดกิจกรรมร่วมกัน"]
      ],
      character: [
        ["DGA", "วาดตัวละครตัวนั้นขึ้นมาใหม่"],
        ["DGD", "ออกแบบโปสเตอร์และสติกเกอร์ให้เด็กเก็บไว้"],
        ["IGD", "สร้างเกมเล็ก ๆ ให้เด็กออกตามหาตัวละคร"],
        ["AFX", "ทำให้ตัวละครกลับมามีชีวิตด้วยแอนิเมชันและวิชวลเอฟเฟกต์"],
        ["DEN", "ชวนเด็กคนอื่นมาฟังเรื่องราวและสร้างความทรงจำไปด้วยกัน"]
      ],
      shop: [
        ["DGA", "วาดภาพประกอบและสร้างเอกลักษณ์เฉพาะตัวให้ร้าน"],
        ["DGD", "ออกแบบแบรนด์ใหม่ ตั้งแต่โลโก้ ป้าย ไปจนถึงบรรจุภัณฑ์"],
        ["IGD", "เปลี่ยนการเข้าชมร้านให้กลายเป็นประสบการณ์แบบเกม"],
        ["AFX", "ทำวิดีโอแนะนำร้านด้วยภาพเคลื่อนไหวและเอฟเฟกต์"],
        ["DEN", "จัดกิจกรรมและประชาสัมพันธ์ให้ผู้คนกลับมาสนใจร้านอีกครั้ง"]
      ],
      team: [
        ["DGA", "ช่วยวาดภาพร่างให้ทุกคนเห็นภาพผลงานเดียวกัน"],
        ["DGD", "จัดทำแนวทาง สี และองค์ประกอบให้ทุกอย่างไปในทิศทางเดียวกัน"],
        ["IGD", "คิดกิจกรรมหรือระบบให้ทุกคนทำงานร่วมกันได้อย่างสนุก"],
        ["AFX", "สร้างตัวอย่างภาพเคลื่อนไหวสั้น ๆ ให้เห็นผลงานจริง"],
        ["DEN", "รับฟังทุกคนและช่วยให้ทีมทำงานร่วมกันได้อย่างราบรื่น"]
      ],
      finalWork: [
        ["DGA", "ภาพวาดขนาดใหญ่ที่ถ่ายทอดจินตนาการของนคร"],
        ["DGD", "ภาพลักษณ์และเอกลักษณ์ใหม่ของเมืองที่ทุกคนจดจำได้"],
        ["IGD", "ภาพเคลื่อนไหวและเอฟเฟกต์ที่ทำให้ผู้ชมตื่นตา"],
        ["AFX", "เกมที่ผู้คนทั้งนครสามารถเข้าร่วมเล่นกันได้"],
        ["DEN", "การแสดงสดที่ทุกคนสามารถมีส่วนร่วมได้"]
      ],
      legacy: [
        ["DGD", "คนที่สร้างเอกลักษณ์และทำให้นครมีภาพจำเป็นของตัวเอง"],
        ["DGA", "คนที่ให้กำเนิดตัวละครและโลกที่ทุกคนหลงรัก"],
        ["IGD", "คนที่ทำให้สิ่งที่เป็นไปไม่ได้กลายเป็นภาพที่เกิดขึ้นได้จริง"],
        ["AFX", "คนที่สร้างโลกให้ทุกคนเข้ามาเล่นและมีส่วนร่วม"],
        ["DEN", "คนที่ทำให้ผู้คนกลับมารวมตัวและมีความสุขร่วมกัน"]
      ]
    };

    const scenes = [
      { type: "cover", chapter: "บทนำ", title: "นิทรรศการ\nเที่ยวสุดท้าย", body: "นครศิลป์กำลังจะหลับใหล\nคุณมีเวลาเพียงหนึ่งคืนที่จะทำให้มันกลับมามีชีวิตอีกครั้ง", button: "ก้าวเข้านิทรรศการ" },
      { type: "story", chapter: "คำอธิบายเมือง", title: "ทุกอาคารมีเรื่องราว", body: "ณ เมืองนครศิลป์ เคยเป็นเมืองที่เต็มไปด้วยสีสัน ทุกอาคารมีเรื่องราว ทุกถนนมีเอกลักษณ์ และทุกคนต่างมีความคิดสร้างสรรค์\n\nแต่อยู่มาวันหนึ่ง สีสันของเมืองกลับเลือนหาย วิจิตรศิลป์หวนสู่ความเงียบงัน ไร้เสียงเพลงที่บรรเลง ผู้คนเริ่มลืมเลือนแม้แต่ความฝัน", button: "ไปเลือกคำตอบ", art: "city" },
      { type: "choice", chapter: "คำถาม 1", prompt: "ถ้าคุณสามารถเริ่มต้นสร้างบางสิ่งให้กับนครนี้ได้ คุณจะเริ่มจากอะไร?", options: choices.create },
      { type: "choice", chapter: "คำถาม 2", prompt: "สิ่งไหนที่คุณคิดว่ามีประโยชน์ที่สุดในการสร้างผลงานของตัวเอง?", options: choices.tool, keepsake: true },
      { type: "choice", chapter: "คำถาม 3", prompt: "ถ้าต้องเลือกเข้าชมห้องหนึ่งก่อน คุณจะเลือกห้องไหน?", options: choices.room },
      { type: "story", chapter: "หน้าคั่นเนื้อเรื่อง 1", title: "การเดินทางได้เริ่มต้นขึ้น", body: "ทุกการตัดสินใจของคุณกำลังค่อย ๆ เติมสีสันให้กับนครศิลป์ แม้ผลลัพธ์จะยังไม่ปรากฏชัด แต่ทุกการเลือกกำลังสร้างเส้นทางที่เป็นเอกลักษณ์ของคุณ", button: "ดำเนินการต่อ" },
      { type: "choice", chapter: "คำถาม 4", prompt: "คุณจะทำอย่างไรเพื่อให้ทุกคนกลับมาเข้าชมนิทรรศการได้?", options: choices.bridge },
      { type: "choice", chapter: "คำถาม 5", prompt: "คุณจะช่วยให้ตัวละครที่เขารักกลับมาได้อย่างไร?", options: choices.character },
      { type: "choice", chapter: "คำถาม 6", prompt: "ถ้ามีโอกาสช่วยให้ร้านนี้กลับมาเป็นที่จดจำอีกครั้ง คุณจะเสนออะไร?", options: choices.shop },
      { type: "story", chapter: "หน้าคั่นเนื้อเรื่อง 2", title: "ทุกการเลือกกำลังสร้างความเปลี่ยนแปลง", body: "สิ่งที่คุณเลือกไม่ได้เปลี่ยนแค่ผลงาน แต่กำลังส่งผลต่อผู้คนและบรรยากาศของนิทรรศการ เส้นทางของคุณเริ่มชัดเจนมากขึ้นทุกก้าว", button: "ดำเนินการต่อ" },
      { type: "choice", chapter: "คำถาม 7", prompt: "คุณคิดว่าตัวเองจะเป็นคนแบบไหนในทีมนี้?", options: choices.team },
      { type: "choice", chapter: "คำถาม 8", prompt: "คุณได้รับโอกาสให้นำเสนอผลงานต่อหน้าทุกคนในนคร คุณอยากนำเสนออะไรให้ทุกคนได้เห็นมากที่สุด?", options: choices.finalWork },
      { type: "choice", chapter: "คำถาม 9", prompt: "หากวันหนึ่งผู้คนพูดถึงคุณในฐานะคนที่ช่วยคืนสีสันให้นครนี้ คุณอยากให้พวกเขาจดจำคุณในแบบไหน?", options: choices.legacy },
      { type: "story", chapter: "หน้าคั่นเนื้อเรื่อง 3", title: "ถึงเวลาค้นหาคำตอบของคุณ", body: "การเดินทางของคุณได้สิ้นสุดลงแล้ว ทุกการตัดสินใจได้หล่อหลอมตัวตนและผลงานชิ้นสุดท้ายของคุณ พร้อมค้นหาว่าคุณเหมาะกับสายความคิดสร้างสรรค์ด้านใดมากที่สุด", button: "ดูผลลัพธ์" },
      { type: "city-revival", chapter: "นครศิลป์กลับมามีสีสัน" },
      { type: "result", chapter: "บทส่งท้าย" }
    ];

    const state = { index: 0, scores: { DGA: 0, DGD: 0, IGD: 0, AFX: 0, DEN: 0 }, answers: [], keepsake: "" };
    const main = document.querySelector("#main");
    const progressValue = document.querySelector("#progressValue");
    const keepsakeLabel = document.querySelector("#keepsake");
    const paperCity = document.querySelector("#paperCity");
    let changing = false;
    let cityAnimationFrame = 0;
    let cityAnimationProgress = 1;
    let cityRevivalProgress = -1;
    let choiceAudioContext = null;

    function escapeHtml(value) {
      return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" })[char]);
    }

    function playChoiceSound() {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      choiceAudioContext ||= new AudioContextClass();
      const context = choiceAudioContext;
      if (context.state === "suspended") context.resume();

      const oscillator = context.createOscillator();
      const volume = context.createGain();
      const now = context.currentTime;
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(620, now);
      oscillator.frequency.exponentialRampToValueAtTime(880, now + .07);
      volume.gain.setValueAtTime(.0001, now);
      volume.gain.exponentialRampToValueAtTime(.045, now + .012);
      volume.gain.exponentialRampToValueAtTime(.0001, now + .15);
      oscillator.connect(volume);
      volume.connect(context.destination);
      oscillator.start(now);
      oscillator.stop(now + .16);
    }

    function playSeparatorTone(complete = false) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      choiceAudioContext ||= new AudioContextClass();
      const context = choiceAudioContext;
      if (context.state === "suspended") context.resume();
      const now = context.currentTime;
      const tones = complete
        ? [[740, 0, .22, .018], [990, .09, .25, .012]]
        : [[1180, 0, .035, .006]];

      tones.forEach(([frequency, offset, duration, peak]) => {
        const oscillator = context.createOscillator();
        const volume = context.createGain();
        const start = now + offset;
        oscillator.type = complete ? "sine" : "triangle";
        oscillator.frequency.setValueAtTime(frequency, start);
        volume.gain.setValueAtTime(.0001, start);
        volume.gain.exponentialRampToValueAtTime(peak, start + .004);
        volume.gain.exponentialRampToValueAtTime(.0001, start + duration);
        oscillator.connect(volume);
        volume.connect(context.destination);
        oscillator.start(start);
        oscillator.stop(start + duration + .01);
      });
    }

    function playRevivalSparkle() {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      choiceAudioContext ||= new AudioContextClass();
      const context = choiceAudioContext;
      if (context.state === "suspended") context.resume();
      const now = context.currentTime;

      [[1320, 0, .28, .012], [1760, .055, .32, .009], [2200, .11, .38, .006]].forEach(([frequency, offset, duration, peak]) => {
        const oscillator = context.createOscillator();
        const volume = context.createGain();
        const start = now + offset;
        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(frequency, start);
        volume.gain.setValueAtTime(.0001, start);
        volume.gain.exponentialRampToValueAtTime(peak, start + .008);
        volume.gain.exponentialRampToValueAtTime(.0001, start + duration);
        oscillator.connect(volume);
        volume.connect(context.destination);
        oscillator.start(start);
        oscillator.stop(start + duration + .01);
      });
    }

    function typeText(element, text, interval = 24, withSound = false) {
      if (!element) return;
      element.textContent = "";
      let index = 0;
      let audibleCharacters = 0;
      const timer = window.setInterval(() => {
        const character = text[index] || "";
        element.textContent += character;
        if (withSound && character.trim()) {
          audibleCharacters += 1;
          if (audibleCharacters % 4 === 0) playSeparatorTone();
        }
        index += 1;
        if (index >= text.length) {
          window.clearInterval(timer);
          if (withSound) playSeparatorTone(true);
        }
      }, interval);
    }

    function artwork(seed, activeCode = "") {
      const codeOrder = ["DGA", "DGD", "IGD", "AFX", "DEN"];
      const pattern = codeOrder.indexOf(activeCode);
      const progress = (state?.index || 0) / (scenes.length - 1);
      return `<figure class="art-frame"><canvas data-seed="${seed}" data-pattern="${pattern}" data-progress="${progress}" aria-label="ภาพประกอบนิทรรศการที่ค่อย ๆ มีสีสัน"></canvas><figcaption class="art-caption"><span>นครศิลป์ / ภาพบันทึก</span><span>${String(seed + 1).padStart(2, "0")}</span></figcaption></figure>`;
    }

    function layout(copy, art, extraClass = "") {
      const noArtClass = art ? "" : " no-art";
      return `<section class="scene ${extraClass}" id="scene" aria-labelledby="scene-title"><div class="scene-layout${noArtClass}"><div class="scene-copy">${copy}</div>${art}</div></section>`;
    }

    function render() {
      const scene = scenes[state.index];
      document.body.classList.toggle("is-city-revival", scene.type === "city-revival");
      const currentAnswer = state.answers.at(-1);
      const colorProgress = state.index / (scenes.length - 1);
      const accentIndex = colorProgress === 0 ? 0 : Math.min(colorStages.length - 1, Math.ceil(colorProgress * (colorStages.length - 1)));
      const accent = colorStages[accentIndex];
      document.documentElement.style.setProperty("--accent", accent.hex);
      document.documentElement.style.setProperty("--accent-soft", `rgba(${accent.rgb}, ${.035 + colorProgress * .09})`);
      document.documentElement.style.setProperty("--ambient", `rgba(${accent.rgb}, ${.012 + colorProgress * .12})`);
      document.documentElement.style.setProperty("--city-life", state.answers.length === 9 ? "1" : "0");
      progressValue.style.width = `${(state.index / (scenes.length - 1)) * 100}%`;
      keepsakeLabel.hidden = !state.keepsake;
      keepsakeLabel.textContent = state.keepsake ? `สิ่งที่ติดตัว: ${state.keepsake}` : "";

      if (scene.type === "cover") {
        const titleLines = scene.title.split("\n").map(line => `<span>${escapeHtml(line)}</span>`).join("");
        const copy = `<h1 id="scene-title" class="cover-title">${titleLines}</h1><p class="lead">${escapeHtml(scene.body).replace("\n", "<br>")}</p><div class="action-row"><button class="primary-action" data-next>${escapeHtml(scene.button)}</button></div>`;
        main.innerHTML = layout(copy, "", "cover-scene");
      } else if (scene.type === "story") {
        if (scene.chapter === "คำอธิบายเมือง") {
          const copy = `<h2 id="scene-title">${escapeHtml(scene.title)}</h2><p class="narrative city-typewriter" aria-live="polite"></p><button class="primary-action city-next" data-next hidden>${escapeHtml(scene.button)}</button>`;
          main.innerHTML = layout(copy, "", "text-only-story");
        } else if (scene.chapter.startsWith("หน้าคั่นเนื้อเรื่อง")) {
          const copy = `<h1 id="scene-title" class="separator-heading">${escapeHtml(scene.title)}</h1><p class="separator-description separator-typewriter" aria-live="polite"></p><button class="primary-action separator-action" data-next hidden>${escapeHtml(scene.button)}</button>`;
          main.innerHTML = layout(copy, "", "text-only-story separator-story");
        } else {
          const copy = `<h2 id="scene-title">${escapeHtml(scene.title)}</h2><p class="narrative">${escapeHtml(scene.body)}</p><button class="primary-action" data-next>${escapeHtml(scene.button)}</button>`;
          main.innerHTML = layout(copy, "");
        }
      } else if (scene.type === "choice") {
        const options = scene.options.map(([, label], index) => `<li><button class="option" data-choice="${index}" type="button"><span class="option-label">${escapeHtml(label)}</span></button></li>`).join("");
        const copy = `<h2 id="scene-title">${escapeHtml(scene.prompt)}</h2><ol class="options">${options}</ol><p class="choice-hint">เลือกคำตอบที่ใกล้กับตัวคุณที่สุด</p>`;
        main.innerHTML = layout(copy, "", "choice-scene");
      } else if (scene.type === "echo") {
        const answer = currentAnswer;
        const descriptor = scene.body;
        const copy = `<h2 id="scene-title">${escapeHtml(scene.title)}</h2><p class="narrative">${escapeHtml(descriptor)}</p>`;
        main.innerHTML = layout(copy, "");
        window.setTimeout(() => transition(state.index + 1), 1500);
      } else if (scene.type === "city-revival") {
        cityRevivalProgress = 0;
        main.innerHTML = `<section class="scene city-revival-scene" id="scene" role="status" aria-label="สีสันกำลังกลับคืนสู่อาคารในนครศิลป์"></section>`;
      } else {
        cityRevivalProgress = -1;
        renderResult(scene);
      }

      drawCurrentArtwork();
      drawPaperCity(cityAnimationProgress);
      if (scene.type === "city-revival") {
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        animateCityRevival();
        window.setTimeout(() => transition(state.index + 1), reducedMotion ? 900 : 3350);
      } else if (scene.chapter === "คำอธิบายเมือง") {
        const typewriter = document.querySelector(".city-typewriter");
        const nextButton = document.querySelector(".city-next");
        typeText(typewriter, scene.body, 18, true);
        window.setTimeout(() => {
          if (nextButton) nextButton.hidden = false;
        }, Math.max(600, scene.body.length * 18));
      } else if (scene.chapter.startsWith("หน้าคั่นเนื้อเรื่อง")) {
        const typewriter = document.querySelector(".separator-typewriter");
        const nextButton = document.querySelector(".separator-action");
        typeText(typewriter, scene.body, 22, true);
        window.setTimeout(() => {
          if (nextButton) nextButton.hidden = false;
        }, Math.max(600, scene.body.length * 22));
      }
      const section = document.querySelector("#scene");
      requestAnimationFrame(() => section?.classList.add("is-visible"));
      section?.querySelector("h1, h2")?.setAttribute("tabindex", "-1");
    }

    function renderResult(scene) {
      const maximum = Math.max(...Object.values(state.scores));
      const leaders = Object.keys(state.scores).filter(code => state.scores[code] === maximum);
      const recentLeaders = state.answers.slice().reverse().map(answer => answer.code)
        .filter((code, index, answers) => leaders.includes(code) && answers.indexOf(code) === index);
      const orderedLeaders = [...recentLeaders, ...leaders.filter(code => !recentLeaders.includes(code))];
      const winner = orderedLeaders[0] || leaders[0];
      const profile = profiles[winner];
      const resultProfiles = (leaders.length > 1 ? orderedLeaders : [winner]).map(code => ({ code, profile: profiles[code] }));
      const standardStrengths = [
        ["ความคิดสร้างสรรค์", profile.ratings[0][1]],
        ["การแก้ปัญหา", Math.max(3, profile.ratings[0][1])],
        ["จินตนาการ", profile.ratings[1][1]],
        ["การสื่อสาร", Math.max(3, profile.ratings[2][1])],
        ["การทำงานร่วมกับผู้อื่น", profile.ratings[3][1]]
      ];
      const strengthCards = standardStrengths.map(([label, score], index) => {
        const percentage = score * 20;
        return `<article class="strength-card" style="--card-delay:${index * 70}ms"><div class="strength-card-top"><span>${escapeHtml(label)}</span><strong>${score}/5</strong></div><div class="strength-track" aria-label="${escapeHtml(label)} ${score} จาก 5"><span style="--strength:${percentage}%"></span></div></article>`;
      }).join("");
      const dualKey = resultProfiles.map(({ code }) => code).sort().join("+");
      const dualProfile = resultProfiles.length === 2 ? dualProfiles[dualKey] : null;
      const branchCharacters = {
        DEN: '<img class="branch-character" src="img/DEN.png" alt="ตัวละครสาขาดิจิทัลอีเวนต์และความบันเทิง">',
        DGA: '<img class="branch-character" src="img/DGA.png" alt="ตัวละครสาขาศิลปะดิจิทัล">',
        DGD: '<img class="branch-character" src="img/DGD.png" alt="ตัวละครสาขาการออกแบบกราฟิกดิจิทัล">',
        IGD: '<img class="branch-character" src="img/IGD.png" alt="ตัวละครสาขาการออกแบบเกมอินเทอร์แอคทีฟ">',
        AFX: '<img class="branch-character" src="img/AFX.png" alt="ตัวละครสาขาแอนิเมชันและวิชวลเอฟเฟกต์">'
      };
      const profileCards = resultProfiles.length === 2
        ? (() => {
            const combinedCareers = dualProfile?.careers?.length
              ? dualProfile.careers
              : [...new Map(resultProfiles.flatMap(({ profile: resultProfile }) => resultProfile.careers).map(career => [career, career])).values()];
            const careers = combinedCareers.map(career => `<li>${escapeHtml(career)}</li>`).join("");
            const departmentName = resultProfiles.map(({ profile: resultProfile }) => resultProfile.englishName).join(" + ");
            const descriptions = dualProfile?.description || resultProfiles.map(({ profile: resultProfile }) => resultProfile.description).join("\n\n");
            const learningBranches = resultProfiles.map(({ profile: resultProfile }) => `<p class="learn-at">เรียนได้ที่: ${escapeHtml(resultProfile.department)}</p>`).join("");
            const characterImages = resultProfiles.map(({ code }) => branchCharacters[code] || "").join("");
            const character = characterImages ? `<div class="branch-characters">${characterImages}</div>` : "";
            return `<article class="department-card result-profile">${character}<p class="department-label">${escapeHtml(dualKey)} · สาขารวมสองเส้นทาง</p><h2>${escapeHtml(departmentName)}</h2><p class="profile-story">${escapeHtml(dualTaglines[dualKey] || "")}</p><p>${escapeHtml(descriptions)}</p><details class="career-details"><summary>อาชีพที่เกี่ยวข้อง (${combinedCareers.length})</summary><ul class="career-list">${careers}</ul></details>${learningBranches}</article>`;
          })()
        : resultProfiles.map(({ code, profile: resultProfile }) => {
            const careers = resultProfile.careers.map(career => `<li>${escapeHtml(career)}</li>`).join("");
            const character = branchCharacters[code] || "";
            return `<article class="department-card result-profile">${character}<p class="department-label">${escapeHtml(code)} · ${escapeHtml(resultProfile.name)}</p><h2>${escapeHtml(resultProfile.department)}</h2><p class="profile-story">${escapeHtml(resultProfile.result)}</p><p>${escapeHtml(resultProfile.description)}</p><details class="career-details"><summary>อาชีพที่เกี่ยวข้อง (${resultProfile.careers.length})</summary><ul class="career-list">${careers}</ul></details><p class="learn-at">เรียนได้ที่: ${escapeHtml(resultProfile.department)}</p></article>`;
          }).join("");
      const resultTagline = resultProfiles.length === 2 && dualTaglines[dualKey]
        ? `“${dualTaglines[dualKey]}”`
        : resultProfiles.map(({ profile: resultProfile }) => `“${resultProfile.tagline}”`).join(" + ");
      const branchName = resultProfiles.length === 1
        ? profile.thaiName
        : resultProfiles.length === 2
          ? resultProfiles.map(result => result.profile.thaiName).join(" + ")
          : `ผลลัพธ์เสมอกัน ${resultProfiles.length} สาขา`;
      const shareBranchName = resultProfiles.map(result => result.profile.englishName).join(" + ");
      const shareBranchCodes = resultProfiles.map(({ code }) => code).join(",");
      const resultSummary = resultProfiles.length > 1
          ? "คุณมีจุดเด่นจากหลายเส้นทางพอ ๆ กัน นี่ไม่ใช่เรื่องแปลก ตอนจบจึงรวมเรื่องราวของทุกสายที่โดดเด่น พร้อมอาชีพจากแต่ละสาขาให้คุณเลือกดู"
          : "ทุกการตัดสินใจของคุณสะท้อนตัวตนและแนวทางความคิดสร้างสรรค์ของคุณ เรื่องราวและอาชีพที่เกี่ยวข้องด้านล่างจะช่วยให้เห็นเส้นทางของคุณชัดขึ้น";
      const copy = `<div class="result-hero"><h1 id="scene-title">ผลลัพธ์ของคุณ</h1><p class="result-tagline">${escapeHtml(resultTagline)}</p></div><div class="result-content"><div class="result-summary"><p>${escapeHtml(resultSummary)}</p></div><div class="result-profiles">${profileCards}</div><section class="strength-section"><div class="strength-heading"><p>จุดเด่นของคุณ</p><span>5 ความสามารถหลัก</span></div><div class="strength-grid">${strengthCards}</div></section><div class="result-actions"><button class="primary-action share-action" data-share-result data-winner="${winner}" data-branch="${escapeHtml(shareBranchName)}" data-branches="${shareBranchCodes}" type="button">แชร์ภาพผลลัพธ์</button><button class="secondary-action replay-action" data-restart type="button">เล่นอีกครั้ง <span aria-hidden="true">↻</span></button></div><p class="share-status" data-share-status role="status" aria-live="polite"></p></div><div class="floating-shapes" aria-hidden="true"><span></span><span></span><span></span></div>`;
      main.innerHTML = `<section class="scene result-layout" id="scene" aria-labelledby="scene-title">${copy}</section>`;
      requestAnimationFrame(() => document.querySelectorAll(".bar-fill").forEach(bar => {
        bar.style.width = `${(Number(bar.dataset.score) / Number(bar.dataset.total)) * 100}%`;
      }));
      document.querySelectorAll(".result-count").forEach((counter, index) => {
        const target = Number(counter.dataset.count);
        const start = performance.now() + index * 80;
        const animate = now => {
          const progress = Math.min(1, (now - start) / 650);
          counter.textContent = String(Math.round(target * Math.max(0, progress)));
          if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
      });
    }

    async function createResultImage(profile, branchName, winner, branchCodes) {
      const topStrengths = profile.ratings.slice().sort((first, second) => second[1] - first[1]).slice(0, 3);
      const characterImages = [];
      const characterSources = [
        ["DGA", "img/DGA.png"],
        ["DGD", "img/DGD.png"],
        ["IGD", "img/IGD.png"],
        ["AFX", "img/AFX.png"],
        ["DEN", "img/DEN.png"]
      ];
      for (const [code, source] of characterSources) {
        if (!branchCodes.includes(code)) continue;
        const characterImage = new Image();
        characterImage.src = source;
        await characterImage.decode();
        characterImages.push(characterImage);
      }

      return new Promise((resolve, reject) => {
        const canvas = document.createElement("canvas");
        canvas.width = 1080;
        canvas.height = 1920;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas is unavailable"));
          return;
        }

        const accent = "#B2D234";
        ctx.fillStyle = "#000000";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = accent;
        ctx.fillRect(0, 0, 20, canvas.height);
        ctx.globalAlpha = .08;
        ctx.beginPath();
        ctx.arc(1030, 30, 290, 0, Math.PI * 2);
        ctx.fillStyle = accent;
        ctx.fill();
        ctx.globalAlpha = 1;

        ctx.fillStyle = "#FFFFFF";
        ctx.font = "500 28px 'LINE Seed Sans TH', sans-serif";
        ctx.fillText("นิทรรศการเที่ยวสุดท้าย  /  นครศิลป์", 76, 112);
        ctx.fillStyle = "#FFFFFF";
        ctx.font = "700 32px 'LINE Seed Sans TH', sans-serif";
        ctx.fillText("ผลลัพธ์ของคุณ", 76, 202);

        ctx.font = "700 58px 'LINE Seed Sans TH', sans-serif";
        const titleLines = [];
        let line = "";
        for (const word of branchName.split(" ")) {
          const nextLine = line ? `${line} ${word}` : word;
          if (ctx.measureText(nextLine).width > 928 && line) {
            titleLines.push(line);
            line = word;
          } else {
            line = nextLine;
          }
        }
        if (line) titleLines.push(line);
        ctx.fillStyle = "#FFFFFF";
        const titleStartY = 318;
        const titleLineHeight = 72;
        titleLines.forEach((text, index) => ctx.fillText(text, 76, titleStartY + index * titleLineHeight));

        const taglineY = titleStartY + (titleLines.length - 1) * titleLineHeight + 112;
        ctx.fillStyle = "#FFFFFF";
        ctx.font = "500 34px 'LINE Seed Sans TH', sans-serif";
        ctx.fillText(profile.tagline, 76, taglineY, 928);
        ctx.fillStyle = "#FFFFFF";
        ctx.font = "400 26px 'LINE Seed Sans TH', sans-serif";
        const departmentY = taglineY + 56;
        ctx.fillText("เส้นทางความคิดสร้างสรรค์ที่เหมาะกับคุณ", 76, departmentY, 928);

        if (characterImages.length) {
          const artX = 76;
          const artY = departmentY + 86;
          const artWidth = 928;
          const artHeight = 720;
          const slotWidth = artWidth / characterImages.length;
          characterImages.forEach((characterImage, index) => {
            const scale = Math.min(slotWidth / characterImage.width, artHeight / characterImage.height);
            const imageWidth = characterImage.width * scale;
            const imageHeight = characterImage.height * scale;
            const slotX = artX + index * slotWidth;
            ctx.drawImage(characterImage, slotX + (slotWidth - imageWidth) / 2, artY + (artHeight - imageHeight) / 2, imageWidth, imageHeight);
          });
        }

        const strengthsY = departmentY + 86 + 720 + 48;
        ctx.fillStyle = "#FFFFFF";
        ctx.font = "700 30px 'LINE Seed Sans TH', sans-serif";
        ctx.fillText("จุดเด่นของคุณ", 76, strengthsY);
        topStrengths.forEach(([label, score], index) => {
          const rowY = strengthsY + 56 + index * 68;
          ctx.fillStyle = "#FFFFFF";
          ctx.font = "500 24px 'LINE Seed Sans TH', sans-serif";
          ctx.fillText(label, 76, rowY);
          ctx.fillStyle = "#FFFFFF";
          ctx.textAlign = "right";
          ctx.fillText(`${score}/5`, 1004, rowY);
          ctx.textAlign = "left";
          ctx.fillStyle = "rgba(255, 255, 255, .24)";
          ctx.fillRect(76, rowY + 14, 928, 8);
          ctx.fillStyle = accent;
          ctx.fillRect(76, rowY + 14, 928 * score / 5, 8);
        });

        ctx.fillStyle = "#FFFFFF";
        ctx.font = "400 24px 'LINE Seed Sans TH', sans-serif";
        ctx.fillText("ค้นหาเส้นทางความคิดสร้างสรรค์ของคุณ", 76, 1800);
        ctx.fillStyle = accent;
        ctx.fillRect(76, 1830, 92, 5);
        canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error("Could not create image")), "image/png");
      });
    }

    async function shareResultImage(button) {
      const profile = profiles[button.dataset.winner];
      const branchName = button.dataset.branch;
      const status = document.querySelector("[data-share-status]");
      button.disabled = true;
      status.textContent = "กำลังเตรียมภาพ...";
      try {
        await document.fonts.ready;
        const branchCodes = button.dataset.branches.split(",");
        const image = await createResultImage(profile, branchName, button.dataset.winner, branchCodes);
        const file = new File([image], "nakhonsil-result.png", { type: "image/png" });
        if (navigator.share && navigator.canShare?.({ files: [file] })) {
          await navigator.share({ files: [file], title: "ผลลัพธ์ของคุณ · นครศิลป์", text: `ฉันได้เส้นทาง ${branchName} จากนิทรรศการเที่ยวสุดท้าย` });
          status.textContent = "แชร์ภาพผลลัพธ์แล้ว";
        } else {
          const imageUrl = URL.createObjectURL(image);
          const download = document.createElement("a");
          download.href = imageUrl;
          download.download = "nakhonsil-result.png";
          download.click();
          window.setTimeout(() => URL.revokeObjectURL(imageUrl), 1000);
          status.textContent = "ดาวน์โหลดภาพแล้ว พร้อมแชร์ต่อได้เลย";
        }
      } catch (error) {
        status.textContent = error.name === "AbortError" ? "ยกเลิกการแชร์ภาพแล้ว" : "สร้างภาพไม่สำเร็จ กรุณาลองอีกครั้ง";
      } finally {
        button.disabled = false;
      }
    }

    function drawCurrentArtwork() {
      document.querySelectorAll("canvas[data-seed]").forEach(canvas => {
        const rect = canvas.getBoundingClientRect();
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        if (!rect.width || !rect.height) return;
        canvas.width = Math.round(rect.width * ratio);
        canvas.height = Math.round(rect.height * ratio);
        const ctx = canvas.getContext("2d");
        ctx.scale(ratio, ratio);
        const width = rect.width;
        const height = rect.height;
        const seed = Number(canvas.dataset.seed) + 1;
        const pattern = Number(canvas.dataset.pattern);
        const colorProgress = Number(canvas.dataset.progress);
        let value = seed * 7919 + Math.max(0, pattern + 1) * 104729;
        const random = () => { value = (value * 16807) % 2147483647; return (value - 1) / 2147483646; };
        ctx.fillStyle = "#fff";
        ctx.fillRect(0, 0, width, height);
        ctx.strokeStyle = "rgba(36,36,43,.07)";
        ctx.lineWidth = 1;
        for (let x = 28; x < width; x += 32) { ctx.beginPath(); ctx.moveTo(x, 20); ctx.lineTo(x, height - 20); ctx.stroke(); }
        for (let y = 28; y < height; y += 32) { ctx.beginPath(); ctx.moveTo(20, y); ctx.lineTo(width - 20, y); ctx.stroke(); }
        ctx.strokeStyle = "rgba(36,36,43,.72)";
        ctx.fillStyle = "rgba(36,36,43,.72)";
        ctx.lineWidth = 1.3;
        const cx = width * (.42 + random() * .18);
        const cy = height * (.38 + random() * .2);

        if (pattern === 2) {
          const points = Array.from({ length: 10 }, () => [width * (.15 + random() * .7), height * (.14 + random() * .68)]);
          ctx.globalAlpha = .68;
          for (let i = 0; i < points.length - 1; i++) { ctx.beginPath(); ctx.moveTo(...points[i]); ctx.lineTo(...points[(i + 1 + Math.floor(random() * 3)) % points.length]); ctx.stroke(); }
          ctx.globalAlpha = 1;
          points.forEach(([x, y], i) => { ctx.beginPath(); ctx.arc(x, y, i % 3 === 0 ? 5 : 2.5, 0, Math.PI * 2); ctx.fill(); });
        } else if (pattern === 3) {
          for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.arc(cx, cy, 15 + i * 18, -.4 + i * .35, 2.5 + i * .18); ctx.stroke(); }
          for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(cx + (random() - .5) * 95, cy + (random() - .5) * 95, 2 + i, 0, Math.PI * 2); ctx.fill(); }
        } else if (pattern === 1) {
          ctx.strokeRect(width * .2, height * .2, width * .6, height * .58);
          ctx.strokeRect(width * .27, height * .28, width * .42, height * .25);
          ctx.beginPath(); ctx.moveTo(width * .27, height * .62); ctx.lineTo(width * .7, height * .62); ctx.moveTo(width * .27, height * .68); ctx.lineTo(width * .56, height * .68); ctx.stroke();
          ctx.beginPath(); ctx.arc(width * .75, height * .3, 18, 0, Math.PI * 2); ctx.stroke();
        } else if (pattern === 4) {
          ctx.beginPath(); ctx.moveTo(width * .5, height * .22); ctx.lineTo(width * .5, height * .7); ctx.stroke();
          ctx.beginPath(); ctx.ellipse(width * .5, height * .72, width * .26, height * .07, 0, 0, Math.PI * 2); ctx.stroke();
          for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(width * (.27 + i * .115), height * (.49 + Math.sin(i * 1.3) * .06), 11 + (i % 2) * 5, 0, Math.PI * 2); ctx.stroke(); }
          for (let i = 0; i < 24; i++) { const x = width * (.16 + random() * .68); const y = height * (.76 + random() * .12); ctx.fillRect(x, y, 2, 2); }
        } else {
          for (let i = 0; i < 5; i++) {
            ctx.beginPath();
            ctx.moveTo(width * (.2 + random() * .5), height * (.18 + random() * .6));
            ctx.bezierCurveTo(width * random(), height * random(), width * random(), height * random(), width * (.25 + random() * .6), height * (.2 + random() * .62));
            ctx.stroke();
          }
          for (let i = 0; i < 7; i++) { const x = width * (.17 + random() * .66); const y = height * (.15 + random() * .68); ctx.beginPath(); ctx.arc(x, y, 2 + random() * 5, 0, Math.PI * 2); ctx.fill(); }
        }
        if (colorProgress > 0) {
          ctx.save();
          ctx.globalAlpha = Math.min(1, colorProgress * 1.3);
          const visibleColors = Math.max(1, Math.ceil(colorProgress * artworkColors.length));
          for (let index = 0; index < visibleColors; index++) {
            const angle = seed * .67 + index * Math.PI * .55;
            const orbit = Math.min(width, height) * (.13 + index * .035);
            const x = cx + Math.cos(angle) * orbit;
            const y = cy + Math.sin(angle) * orbit;
            ctx.strokeStyle = artworkColors[index];
            ctx.fillStyle = artworkColors[index];
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(x, y, 10 + index * 5, angle, angle + Math.PI * (1.05 + colorProgress * .35));
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(x, y, 2.5 + index, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
        ctx.fillStyle = "rgba(36,36,43,.62)";
        ctx.font = "10px 'LINE Seed Sans TH', sans-serif";
        ctx.fillText("ภาพ / 01", 22, height - 24);
      });
    }

    function drawPaperCity(animationProgress = 1) {
      const bounds = paperCity.getBoundingClientRect();
      const width = bounds.width;
      const height = bounds.height;
      if (!width || !height) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      const pixelWidth = Math.round(width * ratio);
      const pixelHeight = Math.round(height * ratio);
      if (paperCity.width !== pixelWidth || paperCity.height !== pixelHeight) {
        paperCity.width = pixelWidth;
        paperCity.height = pixelHeight;
      }

      const ctx = paperCity.getContext("2d");
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, width, height);
      const progress = Math.max(0, state.answers.length - 1 + animationProgress);
      const mix = (value, start, end) => {
        const t = Math.max(0, Math.min(1, (value - start) / (end - start)));
        return t * t * (3 - 2 * t);
      };
      const withAlpha = (hex, alpha) => `rgba(${parseInt(hex.slice(1, 3), 16)}, ${parseInt(hex.slice(3, 5), 16)}, ${parseInt(hex.slice(5, 7), 16)}, ${alpha})`;
      const cityBuildings = [
        [0, .51, .06, .37], [.06, .57, .06, .31], [.12, .48, .105, .4], [.225, .55, .11, .33],
        [.335, .4, .13, .48], [.465, .53, .1, .35], [.565, .35, .145, .53],
        [.71, .47, .12, .41], [.83, .55, .1, .33], [.93, .46, .09, .42]
      ];
      const exhibitionTower = { x: .43, y: .18, width: .13, height: .64 };
      const centralColor = mix(progress, 0, 1.8);
      const revivalMix = (start, end) => mix(cityRevivalProgress, start, end);
      const districtColor = cityRevivalProgress >= 0 ? revivalMix(.2, .78) : mix(progress, 1, 4);
      const architectureColor = cityRevivalProgress >= 0 ? revivalMix(.1, .94) : Math.sqrt(Math.min(1, progress / 9));
      const warmLight = cityRevivalProgress >= 0 ? revivalMix(.76, .96) : mix(progress, 6.8, 7.8);
      const finished = cityRevivalProgress >= 0 ? revivalMix(.9, 1) : mix(progress, 7.8, 8.8);

      const sky = ctx.createLinearGradient(0, 0, 0, height);
      sky.addColorStop(0, "#dce8ed");
      sky.addColorStop(.58, "#e8eef1");
      sky.addColorStop(1, "#f3f5f4");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height);
      const light = ctx.createRadialGradient(width * .5, height * .18, 0, width * .5, height * .18, height * .85);
      light.addColorStop(0, "rgba(255,255,255,.18)");
      light.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = light;
      ctx.fillRect(0, 0, width, height);

      if (progress > 0) {
        const answerColors = state.answers.map(answer => cityColors[answer.code] || "#ed785e");
        const backgroundWash = ctx.createLinearGradient(0, 0, width, height);
        const washAlpha = .24 * architectureColor;
        answerColors.forEach((color, index) => {
          const stop = answerColors.length === 1 ? index : index / (answerColors.length - 1);
          backgroundWash.addColorStop(stop, withAlpha(color, washAlpha));
        });
        ctx.fillStyle = backgroundWash;
        ctx.fillRect(0, 0, width, height);
      }

      const clockTower = { x: .045, y: .19, width: .105, height: .6 };
      const clockColor = cityRevivalProgress >= 0 ? revivalMix(.04, .24) : districtColor;
      const clockLeft = width * clockTower.x;
      const clockTop = height * clockTower.y;
      const clockWidth = width * clockTower.width;
      const clockHeight = height * clockTower.height;
      const clockTowerPath = () => {
        ctx.beginPath();
        ctx.moveTo(clockLeft, clockTop + clockHeight * .14);
        ctx.lineTo(clockLeft + clockWidth * .22, clockTop + clockHeight * .14);
        ctx.lineTo(clockLeft + clockWidth * .5, clockTop);
        ctx.lineTo(clockLeft + clockWidth * .78, clockTop + clockHeight * .14);
        ctx.lineTo(clockLeft + clockWidth, clockTop + clockHeight * .14);
        ctx.lineTo(clockLeft + clockWidth, clockTop + clockHeight);
        ctx.lineTo(clockLeft, clockTop + clockHeight);
        ctx.closePath();
      };
      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,.24)";
      ctx.shadowBlur = 12;
      ctx.shadowOffsetY = 7;
      ctx.fillStyle = "#eeeeec";
      clockTowerPath();
      ctx.fill();
      ctx.restore();
      const clockAnswer = state.answers[0];
      if (clockAnswer && clockColor > 0) {
        ctx.save();
        clockTowerPath();
        ctx.clip();
        ctx.fillStyle = withAlpha(cityColors[clockAnswer.code], .78 * clockColor);
        ctx.fillRect(clockLeft, clockTop, clockWidth, clockHeight);
        ctx.restore();
      }
      ctx.fillStyle = "rgba(115,115,113,.65)";
      ctx.fillRect(clockLeft + clockWidth * .18, clockTop + clockHeight * .45, clockWidth * .13, clockHeight * .07);
      ctx.fillRect(clockLeft + clockWidth * .69, clockTop + clockHeight * .45, clockWidth * .13, clockHeight * .07);
      ctx.fillRect(clockLeft + clockWidth * .18, clockTop + clockHeight * .59, clockWidth * .13, clockHeight * .07);
      ctx.fillRect(clockLeft + clockWidth * .69, clockTop + clockHeight * .59, clockWidth * .13, clockHeight * .07);
      const clockFaceX = clockLeft + clockWidth * .5;
      const clockFaceY = clockTop + clockHeight * .23;
      const clockRadius = Math.max(4, Math.min(clockWidth * .14, width * .009));
      ctx.fillStyle = "#f8f8f6";
      ctx.beginPath();
      ctx.arc(clockFaceX, clockFaceY, clockRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#777775";
      ctx.lineWidth = Math.max(1, width * .0014);
      ctx.stroke();
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(clockFaceX, clockFaceY);
      ctx.lineTo(clockFaceX, clockFaceY - clockRadius * .58);
      ctx.moveTo(clockFaceX, clockFaceY);
      ctx.lineTo(clockFaceX + clockRadius * .44, clockFaceY + clockRadius * .16);
      ctx.stroke();

      const towerLeft = width * exhibitionTower.x;
      const towerTop = height * exhibitionTower.y;
      const towerWidth = width * exhibitionTower.width;
      const towerHeight = height * exhibitionTower.height;
      const towerPath = () => {
        ctx.beginPath();
        ctx.moveTo(towerLeft, towerTop + towerHeight * .045);
        ctx.lineTo(towerLeft + towerWidth * .12, towerTop + towerHeight * .015);
        ctx.lineTo(towerLeft + towerWidth * .5, towerTop - towerHeight * .045);
        ctx.lineTo(towerLeft + towerWidth * .92, towerTop + towerHeight * .015);
        ctx.lineTo(towerLeft + towerWidth, towerTop + towerHeight * .035);
        ctx.lineTo(towerLeft + towerWidth, towerTop + towerHeight);
        ctx.lineTo(towerLeft, towerTop + towerHeight);
        ctx.closePath();
      };
      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,.24)";
      ctx.shadowBlur = 14;
      ctx.shadowOffsetY = 8;
      ctx.fillStyle = "#f1f1ef";
      towerPath();
      ctx.fill();
      ctx.restore();
      ctx.fillStyle = "#c9c9c7";
      ctx.beginPath();
      ctx.moveTo(towerLeft + towerWidth * .78, towerTop + towerHeight * .005);
      ctx.lineTo(towerLeft + towerWidth, towerTop + towerHeight * .035);
      ctx.lineTo(towerLeft + towerWidth, towerTop + towerHeight);
      ctx.lineTo(towerLeft + towerWidth * .78, towerTop + towerHeight * .93);
      ctx.closePath();
      ctx.fill();

      const towerAnswer = state.answers[0];
      const towerColor = cityRevivalProgress >= 0 ? revivalMix(.3, .56) : centralColor;
      if (towerAnswer && towerColor > 0) {
        ctx.save();
        towerPath();
        ctx.clip();
        ctx.fillStyle = withAlpha(cityColors[towerAnswer.code] || "#f95738", .82 * towerColor);
        ctx.fillRect(towerLeft, towerTop - towerHeight * .05, towerWidth, towerHeight * 1.1);
        ctx.restore();
      }

      ctx.strokeStyle = "rgba(115,115,113,.65)";
      ctx.lineWidth = Math.max(1, width * .0012);
      for (let rib = 1; rib < 7; rib++) {
        const ribX = towerLeft + towerWidth * (rib / 7);
        ctx.beginPath();
        ctx.moveTo(ribX, towerTop + towerHeight * .1);
        ctx.lineTo(ribX, towerTop + towerHeight * .88);
        ctx.stroke();
      }
      ctx.fillStyle = "rgba(104,104,102,.72)";
      for (let row = 0; row < 7; row++) {
        ctx.fillRect(towerLeft + towerWidth * .24, towerTop + towerHeight * (.16 + row * .085), towerWidth * .11, towerHeight * .045);
        ctx.fillRect(towerLeft + towerWidth * .53, towerTop + towerHeight * (.16 + row * .085), towerWidth * .11, towerHeight * .045);
      }
      ctx.strokeStyle = "rgba(255,255,255,.72)";
      ctx.beginPath();
      ctx.moveTo(towerLeft + towerWidth * .5, towerTop - towerHeight * .045);
      ctx.lineTo(towerLeft + towerWidth * .5, towerTop + towerHeight * .94);
      ctx.stroke();

      let galleryIndex = 0;
      const drawGallery = (gallery, signPosition = .2) => {
        const galleryColor = cityRevivalProgress >= 0
          ? revivalMix(.18 + galleryIndex * .3, .43 + galleryIndex * .3)
          : districtColor;
        galleryIndex += 1;
        const galleryLeft = width * gallery.x;
        const galleryTop = height * gallery.y;
        const galleryWidth = width * gallery.width;
        const galleryHeight = height * gallery.height;
        const galleryPath = () => {
          ctx.beginPath();
          ctx.moveTo(galleryLeft, galleryTop + galleryHeight * .14);
          ctx.lineTo(galleryLeft + galleryWidth * .18, galleryTop + galleryHeight * .025);
          ctx.lineTo(galleryLeft + galleryWidth * .82, galleryTop + galleryHeight * .025);
          ctx.lineTo(galleryLeft + galleryWidth, galleryTop + galleryHeight * .14);
          ctx.lineTo(galleryLeft + galleryWidth, galleryTop + galleryHeight);
          ctx.lineTo(galleryLeft, galleryTop + galleryHeight);
          ctx.closePath();
        };
        ctx.save();
        ctx.shadowColor = "rgba(0,0,0,.24)";
        ctx.shadowBlur = 14;
        ctx.shadowOffsetY = 8;
        ctx.fillStyle = "#eeeeec";
        galleryPath();
        ctx.fill();
        ctx.restore();
        ctx.fillStyle = "#c9c9c7";
        ctx.beginPath();
        ctx.moveTo(galleryLeft + galleryWidth * .82, galleryTop + galleryHeight * .025);
        ctx.lineTo(galleryLeft + galleryWidth, galleryTop + galleryHeight * .14);
        ctx.lineTo(galleryLeft + galleryWidth, galleryTop + galleryHeight);
        ctx.lineTo(galleryLeft + galleryWidth * .82, galleryTop + galleryHeight * .92);
        ctx.closePath();
        ctx.fill();
        const galleryAnswer = state.answers.at(-1);
        if (galleryAnswer && galleryColor > 0) {
          ctx.save();
          galleryPath();
          ctx.clip();
          ctx.fillStyle = withAlpha(cityColors[galleryAnswer.code], .78 * galleryColor);
          ctx.fillRect(galleryLeft, galleryTop, galleryWidth, galleryHeight);
          ctx.restore();
        }
        ctx.fillStyle = "rgba(87,87,85,.82)";
        ctx.font = `600 ${Math.max(8, width * .009)}px 'LINE Seed Sans TH', sans-serif`;
        ctx.textAlign = "center";
        ctx.fillText("ART EXHIBITION", galleryLeft + galleryWidth * .5, galleryTop + galleryHeight * signPosition, galleryWidth * .78);
        ctx.fillStyle = "#d2d2d0";
        for (let panel = 0; panel < 3; panel++) {
          const panelX = galleryLeft + galleryWidth * (.12 + panel * .27);
          const panelY = galleryTop + galleryHeight * .32;
          ctx.fillRect(panelX, panelY, galleryWidth * .19, galleryHeight * .26);
          ctx.strokeStyle = "rgba(90,90,88,.58)";
          ctx.lineWidth = Math.max(1, width * .001);
          ctx.strokeRect(panelX, panelY, galleryWidth * .19, galleryHeight * .26);
          const panelAnswer = state.answers[panel % Math.max(1, state.answers.length)];
          ctx.fillStyle = panelAnswer && galleryColor > 0
            ? withAlpha(cityColors[panelAnswer.code], .9 * galleryColor)
            : ["#bdbdbb", "#c8c8c6", "#aeaeac"][panel];
          ctx.fillRect(panelX + galleryWidth * .025, panelY + galleryHeight * .035, galleryWidth * .14, galleryHeight * .15);
          ctx.fillStyle = "#d2d2d0";
        }
      };
      drawGallery({ x: .285, y: .18, width: .145, height: .58 });
      drawGallery({ x: .84, y: .08, width: .21, height: .66 }, .12);

      cityBuildings.forEach(([x, y, w, h], index) => {
        const left = width * x;
        const top = height * y;
        const buildingWidth = width * w;
        const buildingHeight = height * h;
        ctx.save();
        ctx.shadowColor = "rgba(0,0,0,.24)";
        ctx.shadowBlur = 12;
        ctx.shadowOffsetY = 7;
        ctx.fillStyle = ["#efefed", "#dededc", "#cececc"][index % 3];
        ctx.beginPath();
        ctx.moveTo(left, top + 8);
        ctx.lineTo(left + 8, top);
        ctx.lineTo(left + buildingWidth, top);
        ctx.lineTo(left + buildingWidth, top + buildingHeight);
        ctx.lineTo(left, top + buildingHeight);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        const colorStage = cityRevivalProgress >= 0
          ? revivalMix(.1 + index * .075, .28 + index * .075)
          : index >= 4 && index <= 6
            ? centralColor
            : index >= 3 && index <= 7
              ? districtColor
              : architectureColor;
        const answer = state.answers[index % Math.max(1, state.answers.length)];
        if (answer && colorStage > 0) {
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(left, top + 8);
          ctx.lineTo(left + 8, top);
          ctx.lineTo(left + buildingWidth, top);
          ctx.lineTo(left + buildingWidth, top + buildingHeight);
          ctx.lineTo(left, top + buildingHeight);
          ctx.closePath();
          ctx.clip();
          ctx.fillStyle = withAlpha(cityColors[answer.code] || "#ed785e", .82 * colorStage);
          ctx.fillRect(left, top, buildingWidth, buildingHeight);
          ctx.restore();
        }

        ctx.fillStyle = "#929290";
        const columns = Math.max(2, Math.floor(buildingWidth / 18));
        const rows = Math.max(4, Math.floor(buildingHeight / 22));
        for (let row = 0; row < rows; row++) {
          for (let column = 0; column < columns; column++) {
            ctx.fillRect(left + buildingWidth * (.12 + column * .74 / columns), top + buildingHeight * (.1 + row * .78 / rows), Math.max(3, buildingWidth * .065), Math.max(4, buildingHeight * .025));
          }
        }
        ctx.fillStyle = "rgba(255,255,255,.46)";
        ctx.fillRect(left + 4, top + buildingHeight - 3, buildingWidth - 8, 2);
      });

      const peoplePositions = [.1, .9, .5, .25, .75, .16, .84, .38, .62, .04, .96, .31, .69, .2, .8, .44, .56, .05, .95, .35];
      const peopleCount = Math.min(peoplePositions.length, 2 + Math.floor(progress * 2));
      for (let index = 0; index < peopleCount; index++) {
        const x = width * peoplePositions[index];
        const depth = .72 + (index * 7 % 5) * .07;
        const personHeight = Math.max(34, Math.min(64, width * .048)) * depth;
        const groundY = height * (.9 + (index % 3) * .014);
        const answer = state.answers.length ? state.answers[index % state.answers.length] : null;
        const clothing = answer ? cityColors[answer.code] : ["#c8c8c6", "#e0e0de", "#b8b8b6"][index % 3];

        ctx.save();
        ctx.fillStyle = "rgba(0,0,0,.22)";
        ctx.beginPath();
        ctx.ellipse(x, groundY + 2, personHeight * .2, personHeight * .055, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#a5a5a3";
        ctx.lineWidth = Math.max(1.3, personHeight * .09);
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(x - personHeight * .07, groundY - personHeight * .25);
        ctx.lineTo(x - personHeight * .1, groundY - personHeight * .015);
        ctx.moveTo(x + personHeight * .07, groundY - personHeight * .25);
        ctx.lineTo(x + personHeight * .1, groundY - personHeight * .015);
        ctx.stroke();
        ctx.fillStyle = clothing;
        ctx.beginPath();
        ctx.moveTo(x - personHeight * .12, groundY - personHeight * .68);
        ctx.lineTo(x + personHeight * .12, groundY - personHeight * .68);
        ctx.lineTo(x + personHeight * .16, groundY - personHeight * .3);
        ctx.lineTo(x + personHeight * .1, groundY - personHeight * .24);
        ctx.lineTo(x - personHeight * .1, groundY - personHeight * .24);
        ctx.lineTo(x - personHeight * .16, groundY - personHeight * .3);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = clothing;
        ctx.lineWidth = Math.max(1.2, personHeight * .085);
        ctx.beginPath();
        ctx.moveTo(x - personHeight * .13, groundY - personHeight * .62);
        ctx.lineTo(x - personHeight * .23, groundY - personHeight * .39);
        ctx.moveTo(x + personHeight * .13, groundY - personHeight * .62);
        ctx.lineTo(x + personHeight * .23, groundY - personHeight * .39);
        ctx.stroke();
        ctx.fillStyle = "#e5e5e2";
        ctx.beginPath();
        ctx.arc(x, groundY - personHeight * .8, personHeight * .115, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (warmLight > 0) {
        const warm = ctx.createRadialGradient(width * .5, height * .48, 0, width * .5, height * .48, width * .65);
        warm.addColorStop(0, `rgba(255, 220, 158, ${.2 * warmLight})`);
        warm.addColorStop(1, "rgba(255, 220, 158, 0)");
        ctx.fillStyle = warm;
        ctx.fillRect(0, 0, width, height);
      }
      if (finished > 0) {
        const glow = ctx.createRadialGradient(width * .5, height * .65, 0, width * .5, height * .65, width * .55);
        glow.addColorStop(0, `rgba(255, 238, 193, ${.24 * finished})`);
        glow.addColorStop(1, "rgba(255, 238, 193, 0)");
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);
      }
    }

    function animateCityPaint() {
      window.cancelAnimationFrame(cityAnimationFrame);
      const started = performance.now();
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      cityAnimationProgress = 0;
      const animate = now => {
        const amount = reducedMotion ? 1 : Math.min(1, (now - started) / 760);
        cityAnimationProgress = 1 - (1 - amount) ** 3;
        drawPaperCity(cityAnimationProgress);
        if (amount < 1) cityAnimationFrame = window.requestAnimationFrame(animate);
      };
      cityAnimationFrame = window.requestAnimationFrame(animate);
    }

    function animateCityRevival() {
      window.cancelAnimationFrame(cityAnimationFrame);
      const started = performance.now();
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const duration = reducedMotion ? 1 : 3000;
      let sparklePlayed = false;
      const animate = now => {
        const amount = Math.min(1, (now - started) / duration);
        cityRevivalProgress = 1 - (1 - amount) ** 3;
        if (!sparklePlayed && amount >= .5) {
          playRevivalSparkle();
          sparklePlayed = true;
        }
        drawPaperCity(1);
        if (amount < 1) cityAnimationFrame = window.requestAnimationFrame(animate);
      };
      cityAnimationFrame = window.requestAnimationFrame(animate);
    }

    function transition(nextIndex) {
      if (changing || nextIndex < 0 || nextIndex >= scenes.length) return;
      while (scenes[nextIndex]?.type === "echo" && !["06 / ร่องรอยแรก", "18 / ความทรงจำ"].includes(scenes[nextIndex].chapter)) nextIndex += 1;
      if (nextIndex >= scenes.length) return;
      changing = true;
      const section = document.querySelector("#scene");
      section?.classList.remove("is-visible");
      section?.classList.add("is-leaving");
      main.setAttribute("aria-busy", "true");
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.setTimeout(() => {
        state.index = nextIndex;
        render();
      main.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" });
        main.setAttribute("aria-busy", "false");
        changing = false;
        document.querySelector("#scene-title")?.focus({ preventScroll: true });
      }, reducedMotion ? 1 : 380);
    }

    main.addEventListener("click", event => {
      const next = event.target.closest("[data-next]");
      const option = event.target.closest("[data-choice]");
      const details = event.target.closest("[data-details]");
      const restart = event.target.closest("[data-restart]");
      const shareResult = event.target.closest("[data-share-result]");
      if (next) transition(state.index + 1);
      if (shareResult) shareResultImage(shareResult);
      if (details) {
        const panel = document.querySelector("#branch-details");
        if (panel) {
          panel.hidden = !panel.hidden;
          details.setAttribute("aria-expanded", String(!panel.hidden));
        }
      }
      if (option) {
        if (option.disabled || changing) return;
        playChoiceSound();
        const optionList = option.closest(".options");
        optionList.classList.add("has-selection");
        option.classList.add("is-selected");
        option.setAttribute("aria-pressed", "true");
        optionList.querySelectorAll("button").forEach(button => { button.disabled = true; });
        const scene = scenes[state.index];
        const [code, label] = scene.options[Number(option.dataset.choice)];
        state.scores[code] += 1;
        state.answers.push({ code, label, chapter: scene.chapter });
        animateCityPaint();
        if (scene.keepsake) state.keepsake = label;
        window.setTimeout(() => transition(state.index + 1), 240);
      }
      if (restart) {
        state.index = 0;
        state.scores = { DGA: 0, DGD: 0, IGD: 0, AFX: 0, DEN: 0 };
        state.answers = [];
        state.keepsake = "";
        render();
        main.scrollTo({ top: 0, behavior: "smooth" });
        document.querySelector("#scene-title")?.focus({ preventScroll: true });
      }
    });

    let resizeTimer;
    window.addEventListener("resize", () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        drawCurrentArtwork();
        drawPaperCity();
      }, 100);
    });
    render();
