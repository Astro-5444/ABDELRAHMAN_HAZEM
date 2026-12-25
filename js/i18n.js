/* ============================================================
   A.H. KHALIL — ENGLISH / ARABIC
   Static, dependency-free translation layer.
   English source strings are the dictionary keys so the original
   HTML remains readable and the English version is lossless.
   ============================================================ */
(function () {
  'use strict';

  var doc = document.documentElement;
  var currentLanguage = 'en';
  var textNodes = [];
  var attributeElements = [];
  var originalMeta = {};

  var arabic = {
    /* Navigation and interface */
    "Skip to content": "انتقل إلى المحتوى",
    "About": "نبذة",
    "Experience": "الخبرة",
    "Projects": "المشاريع",
    "More projects": "مشاريع إضافية",
    "Documents": "الوثائق",
    "Let's talk": "لنتحدث",
    "Contact": "تواصل",
    "Selected projects": "المشاريع المختارة",
    "Light": "الفاتح",
    "Dark": "الداكن",
    "Open menu": "فتح القائمة",
    "Close menu": "إغلاق القائمة",
    "Site menu": "قائمة الموقع",
    "Primary navigation": "التنقل الرئيسي",
    "Mobile navigation": "التنقل على الهاتف",
    "Copy": "نسخ",
    "Copied": "تم النسخ",
    "→": "←",
    "↗": "↖",
    "Email copied to clipboard.": "تم نسخ البريد الإلكتروني إلى الحافظة.",
    "Select the email address to copy it manually.": "حدّد عنوان البريد الإلكتروني لنسخه يدويًا.",

    /* Identity and hero */
    "Abdelrahman Hazem Khalil": "عبدالرحمن حازم خليل",
    "Abdelrahman": "عبدالرحمن",
    "Hazem Khalil": "حازم خليل",
    "Mechatronics engineer": "مهندس ميكاترونكس",
    "Mechatronics engineer · Egypt · Open to relocation": "مهندس ميكاترونكس · مصر · منفتح على الانتقال",
    "Robotics, machine vision & intelligent automation": "الروبوتات ورؤية الآلة والأتمتة الذكية",
    "I connect software, sensors, and mechanical hardware to build systems that work beyond the demo.": "أجمع بين البرمجيات والمستشعرات والمكونات الميكانيكية لبناء أنظمة تعمل في الواقع، لا في العروض التجريبية فقط.",
    "View selected projects": "عرض المشاريع المختارة",
    "Download CV": "تحميل السيرة الذاتية",
    "Education": "التعليم",
    "BEng (Hons) Mechatronics Engineering": "بكالوريوس مع مرتبة الشرف في هندسة الميكاترونكس",
    "Core stack": "التقنيات الأساسية",
    "Engineering focus": "مجالات هندسية",
    "Perceive": "الإدراك",
    "Machine vision · OpenCV · MediaPipe": "رؤية الآلة · OpenCV · MediaPipe",
    "Integrate": "التكامل",
    "Build": "البناء",
    "SolidWorks · 3D printing · pneumatics": "SolidWorks · الطباعة ثلاثية الأبعاد · الأنظمة الهوائية",
    "Mechatronics engineer · Robotics, machine vision & intelligent automation": "مهندس ميكاترونكس · الروبوتات ورؤية الآلة والأتمتة الذكية",

    /* About and skills */
    "One engineer across the full system.": "مهندس واحد عبر المنظومة كاملة.",
    "I work across robotics, machine vision, and industrial automation—from camera calibration and control software to mechanical mounts and production-line integration.": "أعمل في الروبوتات ورؤية الآلة والأتمتة الصناعية—من معايرة الكاميرات وبرمجيات التحكم إلى القواعد الميكانيكية وتكامل خطوط الإنتاج.",
    "My focus is the connection between disciplines: making perception, decision, motion, and verification work together.": "يركز عملي على الترابط بين التخصصات: جعل الإدراك واتخاذ القرار والحركة والتحقق تعمل معًا.",
    "Technical skills": "المهارات التقنية",
    "Languages": "لغات البرمجة",
    "Robotics": "الروبوتات",
    "Vision & AI": "الرؤية والذكاء الاصطناعي",
    "Automation": "الأتمتة",
    "Mechanical": "الميكانيك",
    "Documentation": "التوثيق",
    "SolidWorks · AutoCAD · 3D printing · mechanism design": "SolidWorks · AutoCAD · الطباعة ثلاثية الأبعاد · تصميم الآليات",
    "Technical drawings · PDMs · single-line diagrams": "المخططات الفنية · PDMs · المخططات أحادية الخط",

    /* Experience */
    "Industry and engineering experience.": "الخبرة الصناعية والهندسية.",
    "Feb 2024": "فبراير 2024",
    "Jun 2024": "يونيو 2024",
    "Dec 2025": "ديسمبر 2025",
    "Jul 2026": "يوليو 2026",
    "Project Engineer Intern": "مهندس مشروع متدرب",
    "Control Easy Technology Sdn. Bhd. · Malaysia": "Control Easy Technology Sdn. Bhd. · ماليزيا",
    "Industrial automation": "الأتمتة الصناعية",
    "Designed and deployed Zebra VS40 and FS10 vision systems for quality control on active production lines.": "صممت ونشرت أنظمة رؤية Zebra VS40 وFS10 لمراقبة الجودة على خطوط إنتاج فعالة.",
    "Detected ECU pin deviations below 0.2 mm; improved lighting and thresholding to address false positives.": "اكتشفت انحرافات دبابيس ECU التي تقل عن 0.2 ملم؛ وطورت الإضاءة ومعالجة العتبة للحد من الإيجابيات الخاطئة.",
    "Built C# interfaces for real-time image processing, data collection, and equipment control.": "بنيت واجهات C# لمعالجة الصور لحظيًا وجمع البيانات والتحكم بالمعدات.",
    "Designed and tested five SolidWorks and 3D-printed camera mount iterations for high-vibration environments.": "صممت واختبرت خمس تكرارات لقواعد تثبيت الكاميرات باستخدام SolidWorks والطباعة ثلاثية الأبعاد للبيئات عالية الاهتزاز.",
    "Draftsman": "مصمم مخططات",
    "TERA · Remote, Saudi Arabia": "TERA · عن بعد، السعودية",
    "Applied AI & documentation": "الذكاء الاصطناعي التطبيقي والتوثيق",
    "Reviewed architectural layouts and designed low-current/ICT infrastructure and Project Design Matrices for hotels, hospitals, and residential developments.": "راجعت المخططات المعمارية وصممت البنية التحتية low-current/ICT ومصفوفات تصميم المشروع للفنادق والمستشفيات والمشاريع السكنية.",
    "Mapped multi-story network connectivity, rack placement, patch panels, data outlets, and single-line diagrams.": "حددت اتصالات الشبكة بين الطوابق وموضع الأرفق ولوحات التوصيل ومخارج البيانات والمخططات أحادية الخط.",
    "Built a VLM-based symbol-counting tool and automation scripts to support floor-plan drafting.": "بنيت أداة لعد الرموز باستخدام VLM وسكربتات أتمتة لدعم رسم المخططات المعمارية.",
    "Developed a RAG application to retrieve requirements from technical specification PDFs, including spare-capacity percentages and equipment allowances.": "طورت تطبيق RAG لاسترجاع المتطلبات من ملفات PDF الفنية، بما في ذلك نسب السعة الاحتياطية ومخصصات المعدات.",
    "Master of Mechatronics Engineering": "ماجستير هندسة الميكاترونكس",
    "Asia Pacific University of Technology & Innovation": "جامعة آسيا باسيفيك للتكنولوجيا والابتكار",
    "Kuala Lumpur, Malaysia · Graduated Oct 2025": "كوالالمبور، ماليزيا · التخرج في أكتوبر 2025",
    "De Montfort University": "جامعة دي مونتفورت",
    "United Kingdom · Collaborative programme with APU": "المملكة المتحدة · برنامج مشترك مع APU",

    /* Selected projects */
    "Selected engineering projects.": "مشاريع هندسية مختارة.",
    "Four projects across robotics, industrial vision, field automation, and applied AI. Open a project for its technical approach.": "أربعة مشاريع في الروبوتات والرؤية الصناعية والأتمتة الميدانية والذكاء الاصطناعي التطبيقي. افتح مشروعًا للاطلاع على نهجه التقني.",
    "Humanoid robotics · Final-year project · APU": "روبوتات الإنسان الآلي · مشروع التخرج · APU",
    "AI-powered humanoid": "إنسان آلي مدعوم بالذكاء الاصطناعي",
    "Integrated voice interaction, gesture recognition, autonomous navigation, and arm control into one ROS 2-based humanoid.": "دمجت التفاعل الصوتي وتعرّف الإيماءات والملاحة الذاتية والتحكم بالذراع في إنسان آلي واحد يعتمد على ROS 2.",
    "My contribution": "مساهمتي",
    "Integrated ROS 2, MediaPipe, and RViz; tested perception across variable lighting.": "دمجت ROS 2 وMediaPipe وRViz، واختبرت الإدراك في ظروف إضاءة متغيرة.",
    "Result": "النتيجة",
    "A working humanoid platform presented at the APU final-year review.": "منصة إنسان آلي عاملة عُرضت في تقييم مشروع التخرج بجامعة APU.",
    "Human input": "المدخلات البشرية",
    "Voice · gesture · goal": "الصوت · الإيماءة · الهدف",
    "Perception": "الإدراك",
    "MediaPipe · navigation sensors": "MediaPipe · مستشعرات الملاحة",
    "Interaction logic": "منطق التفاعل",
    "AI behaviour layer": "طبقة السلوك الذكي",
    "Nodes · topics · coordination": "العقد · الموضوعات · التنسيق",
    "Actuation": "التحريك",
    "Mobile base · arms": "القاعدة المتنقلة · الأذرع",
    "Computer vision": "الرؤية الحاسوبية",
    "Watch demo": "شاهد العرض",
    "Technical approach & challenges": "النهج التقني والتحديات",
    "Approach": "النهج",
    "Used ROS 2 to connect navigation, arm control, and interaction.": "استخدمت ROS 2 لربط الملاحة والتحكم بالذراع والتفاعل.",
    "Integrated voice interaction and MediaPipe gesture recognition; used RViz for arm tracking and control.": "دمجت التفاعل الصوتي وتعرّف الإيماءات بـ MediaPipe، واستخدمت RViz لتتبع الذراع والتحكم بها.",
    "Tested perception across variable lighting and brought the subsystems together on the physical humanoid.": "اختبرت الإدراك في الإضاءة المتغيرة ودمجت الأنظمة الفرعية على الإنسان الآلي الفعلي.",
    "Key challenges": "التحديات الرئيسية",
    "Isolated demos needed a shared communication layer.": "احتاجت العروض المنفصلة إلى طبقة اتصال مشتركة.",
    "Gesture recognition changed with room lighting.": "تغير تعرّف الإيماءات بتغير إضاءة الغرفة.",
    "Arm motion needed to remain observable during development.": "لزم أن تظل حركة الذراع قابلة للمراقبة أثناء التطوير.",

    /* Industrial vision project */
    "Industrial machine vision · Control Easy Technology · 2024": "رؤية الآلة الصناعية · Control Easy Technology · 2024",
    "Scratches & Bent Pins": "الخُدوش والدبابيس المنثنية",
    "ECU inspection": "فحص وحدات ECU",
    "Deployed smart-camera inspection for ECU scratches and bent pins on active production lines.": "نشرت فحصًا بالكاميرات الذكية لخدوش ECU والدبابيس المنثنية على خطوط إنتاج فعالة.",
    "sub-0.2": "أقل من 0.2",
    "mm": "ملم",
    "Pin deviation detection": "كشف انحراف الدبابيس",
    "Initial false positives": "الإيجابيات الخاطئة الأولية",
    "Mount iterations": "تكرارات تصميم القاعدة",
    "Selected cameras, built image-processing and C# interfaces, and iterated the mounting system.": "اخترت الكاميرات وبنيت واجهات معالجة الصور وC#، وطورت نظام التثبيت.",
    "Detected pin deviations below 0.2 mm; the redesigned pin-measurement approach was approved by the engineering team.": "اكتشفت انحرافات الدبابيس التي تقل عن 0.2 ملم؛ واعتمد الفريق الهندسي نهج قياس الدبابيس المعاد تصميمه.",
    "On line": "على خط الإنتاج",
    "Smart camera": "كاميرا ذكية",
    "Lighting + optics": "الإضاءة والبصريات",
    "Controlled capture": "التقاط مضبوط",
    "Processing": "المعالجة",
    "Thresholding · measurement": "معالجة العتبة · القياس",
    "C# control": "التحكم بـ C#",
    "Camera server · HMI": "خادم الكاميرا · HMI",
    "Decision": "اتخاذ القرار",
    "Pass / reject · data log": "قبول / رفض · سجل البيانات",
    "Image processing": "معالجة الصور",
    "Lighting / optics": "الإضاءة / البصريات",
    "3D printing": "الطباعة ثلاثية الأبعاد",
    "Watch inspection": "شاهد الفحص",
    "Deployed Zebra VS40 and FS10 cameras for tracking, edge detection, distance measurement, and barcode scanning.": "نشرت كاميرات Zebra VS40 وFS10 للتتبع وكشف الحواف وقياس المسافات ومسح الباركود.",
    "Changed from pin presence to inter-pin distance when the first approach missed the requirement.": "انتقلت من التحقق من وجود الدبوس إلى قياس المسافة بين الدبابيس عندما لم يلبي النهج الأول المتطلب.",
    "Adjusted lighting angle and thresholding to address shadows and vibration-related false positives.": "عدلت زاوية الإضاءة ومعالجة العتبة للحد من الظلال والإيجابيات الخاطئة المرتبطة بالاهتزاز.",
    "Programmed C# camera-server interfaces for real-time processing, data collection, and equipment control.": "برمجت واجهات خادم الكاميرا بـ C# للمعالجة لحظيًا وجمع البيانات والتحكم بالمعدات.",
    "Designed and tested five SolidWorks and 3D-printed universal camera mount iterations.": "صممت واختبرت خمس تكرارات عالمية لقواعد تثبيت الكاميرات باستخدام SolidWorks والطباعة ثلاثية الأبعاد.",
    "Initial deployment produced about 30% false positives.": "أنتج النشر الأول نحو 30% من الإيجابيات الخاطئة.",
    "Lab measurements did not hold up under factory vibration and changing light.": "لم تصمد قياسات المختبر أمام اهتزاز المصنع وتغير الإضاءة.",
    "Mount instability required five design iterations.": "تطلب عدم استقرار القاعدة خمس تكرارات في التصميم.",

    /* Smart AGV project */
    "Field robotics · Group design project · APU": "روبوتات ميدانية · مشروع تصميم جماعي · APU",
    "Smart AGV": "AGV الذكية",
    "Chili farm": "مزرعة الفلفل الحار",
    "A field-tested AGV prototype that detects diseased chili plants and triggers selective spraying.": "نموذج أولي للمركبة AGV تم اختباره ميدانيًا، يكشف نباتات الفلفل المصابة ويفعّل الرش الانتقائي.",
    "Led the machine-vision module and custom disease model; connected vision output to the AGV and spray mechanism.": "تولّيت وحدة رؤية الآلة والنموذج المخصص لكشف الأمراض، وربطت مخرجات الرؤية بالمركبة وآلية الرش.",
    "A field-tested prototype that treats the detected plant rather than the whole row.": "نموذج أولي مُختبر ميدانيًا يعالج النبتة المكتشفة بدلًا من الصف كاملًا.",
    "Camera": "الكاميرا",
    "Crop imagery": "صور المحاصيل",
    "Detection model": "نموذج الكشف",
    "Disease classification": "تصنيف الأمراض",
    "Spray or skip": "رش أو تجاوز",
    "Selective spray": "الرش الانتقائي",
    "Targeted treatment": "العلاج المستهدف",
    "AGV platform": "منصة AGV",
    "Navigation · drive · electronics": "الملاحة · القيادة · الإلكترونيات",
    "Machine vision": "رؤية الآلة",
    "Custom disease model": "نموذج مخصص لكشف الأمراض",
    "Selective spray mechanism": "آلية الرش الانتقائي",
    "AGV drive system": "نظام قيادة AGV",
    "Electronics integration": "تكامل الإلكترونيات",
    "Watch field test": "شاهد الاختبار الميداني",
    "Trained a custom model to detect disease on chili plants.": "درّبت نموذجًا مخصصًا لكشف الأمراض على نباتات الفلفل الحار.",
    "Designed a selective spraying mechanism to target affected plants instead of an entire row.": "صممت آلية رش انتقائي لاستهداف النباتات المصابة بدلًا من الصف كاملًا.",
    "Supported AGV navigation, drive-system, and electronics integration so detection could trigger treatment.": "دعمت ملاحة AGV ونظام القيادة وتكامل الإلكترونيات ليتمكن الكشف من تفعيل العلاج.",
    "Outdoor imagery introduced changing light, dense foliage, and uneven ground.": "أدخلت الصور الخارجية إضاءة متغيرة وأوراقًا كثيفة وأرضًا غير مستوية.",
    "The vision module had to coordinate with navigation, drive, and electronics as one system.": "لزم أن تنسق وحدة الرؤية مع الملاحة والقيادة والإلكترونيات كنظام واحد.",

    /* TERA drafting tools */
    "Floor plans": "المخططات المعمارية",
    "VLM symbol counting": "عدّ الرموز بنماذج VLM",
    "Draft counts → human review": "عدّادات أولية ← مراجعة بشرية",
    "Specification PDFs": "ملفات PDF للمواصفات",
    "RAG retrieval": "استرجاع RAG",
    "Source-backed requirements": "متطلبات مدعومة بالمصادر",
    "Applied AI · TERA · Remote, Saudi Arabia · 2025—2026": "الذكاء الاصطناعي التطبيقي · TERA · عن بعد، السعودية · 2025—2026",
    "Drafting Tools": "أدوات التخطيط",
    "VLM counting + RAG search": "عدّ VLM + بحث RAG",
    "Two internal AI tools for repetitive ICT drafting and technical-specification work.": "أداتا ذكاء اصطناعي داخليتان لتسريع الأعمال المتكررة في التخطيط المعماري وتقنيات المواصفات.",
    "Built VLM symbol counting and RAG PDF search; prototyped automated single-line-diagram generation.": "بنيت عدّ الرموز بـ VLM وبحث RAG في ملفات PDF، وطورت نموذجًا أوليًا لتوليد المخططات أحادية الخط آليًا.",
    "Status": "الحالة",
    "Symbol counting and specification search were working internal tools; diagram generation remained a prototype.": "تم بناء عدّ الرموز وبحث المواصفات كأداتين داخليتين؛ أما توليد المخططات فبقى نموذجًا أوليًا.",
    "Pipeline 01": "المسار 01",
    "Floor plan → VLM detection → draft counts": "مخطط معماري ← كشف VLM ← عدّادات أولية",
    "Human review remains required.": "تظل المراجعة البشرية ضرورية.",
    "Pipeline 02": "المسار 02",
    "Specification PDF → RAG retrieval → source-backed answer": "ملف PDF للمواصفات ← استرجاع RAG ← إجابة مدعومة بالمصادر",
    "Requirements returned from source documents.": "تُسترجع المتطلبات من الوثائق المصدرية.",
    "Vision-language models": "نماذج الرؤية واللغة",
    "PDF retrieval": "استرجاع ملفات PDF",
    "Automation scripts": "سكريبتات الأتمتة",
    "AutoCAD / ICT documentation": "AutoCAD / توثيق ICT",
    "Internal tooling": "أدوات داخلية",
    "Built a VLM-based symbol-counting tool with automated detection scripts.": "بنيت أداة لعد الرموز باستخدام VLM مع سكربتات كشف آلية.",
    "Developed a RAG application over technical specification PDFs to retrieve project requirements.": "طورت تطبيق RAG فوق ملفات PDF للمواصفات الفنية لاسترجاع متطلبات المشروع.",
    "Prototyped automated single-line-diagram generation for the engineering team.": "طورت نموذجًا أوليًا لتوليد المخططات أحادية الخط آليًا للفريق الهندسي.",
    "Counts needed to remain verifiable, so outputs were drafts for review.": "لزم أن يظل العد قابلًا للتحقق، لذلك كانت المخرجات مسودات للمراجعة.",
    "Specifications were unstructured; retrieval used source PDFs rather than model memory.": "كانت المواصفات غير منظمة؛ لذلك استخدم الاسترجاع ملفات PDF المصدرية بدلًا من ذاكرة النموذج.",

    /* Additional projects */
    "Additional projects": "مشاريع إضافية",
    "More Projects": "المشاريع الإضافية",
    "Mechanical design, PLC automation, simulation, and a local AI assistant.": "تصميم ميكانيكي وأتمتة بـ PLC والمحاكاة ومساعد ذكاء اصطناعي محلي.",
    "Local AI": "ذكاء اصطناعي محلي",
    "Eva AI Desktop Assistant": "مساعد Eva AI لسطح المكتب",
    "Natural-language desktop assistant built on local Mistral models for task automation, email processing, and system workflows.": "مساعد سطح مكتب باللغة الطبيعية مبني على نماذج Mistral المحلية لأتمتة المهام ومعالجة البريد وسير عمل النظام.",
    "Automatic Stamping System": "نظام الطبع التلقائي",
    "PLC-controlled stamping sequence designed and simulated for production-line integration.": "تسلسل طبع متحكم به بـ PLC، صُمم ونُفّذت محاكاته لتكامل خطوط الإنتاج.",
    "Pneumatics": "الأنظمة الهوائية",
    "Automated Storage Elevator": "مصعد التخزين الآلي",
    "Pneumatic cylinder-driven storage elevator with sequential motion control for compact automated handling.": "مصعد تخزين يعمل بالأسطوانات الهوائية مع تحكم تتابعي في الحركة للتعامل مع المواد في مساحات صغيرة.",
    "Sequential control": "التحكم التتابعي",
    "Mechanical design": "التصميم الميكانيكي",
    "Meat Blender Engineering": "هندسة خلاط اللحوم",
    "Mechanical design with torque, power, and material calculations for a complete blending mechanism.": "تصميم ميكانيكي مع حسابات للعزم والقدرة والمواد لآلية خلط كاملة.",
    "Mechanism design": "تصميم الآليات",
    "Analysis": "التحليل",
    "Watch": "شاهد",
    "Manufacturing": "التصنيع",
    "CNC Turning Simulation": "محاكاة التشغيل بـ CNC",
    "Tool selection, material setup, and G-code programming validated in CNC Simulator Pro.": "اختيار الأدوات وإعداد المواد وبرمجة G-code مع التحقق منها في CNC Simulator Pro.",
    "Simulation": "المحاكاة",

    /* Documents */
    "CV and professional records.": "السيرة الذاتية والوثائق المهنية.",
    "Start with the CV or one-page résumé. Relevant academic and professional files are available below.": "ابدأ بالسيرة الذاتية أو النسخة المختصرة في صفحة واحدة. الملفات الأكاديمية والمهنية ذات الصلة متاحة أدناه.",
    "PDF · Full record": "PDF · السجل الكامل",
    "Curriculum Vitae": "السيرة الذاتية",
    "Education, experience, projects, and technical skills in one document.": "التعليم والخبرة والمشاريع والمهارات التقنية في وثيقة واحدة.",
    "PDF · One page": "PDF · صفحة واحدة",
    "Résumé": "السيرة الذاتية المختصرة",
    "A condensed summary for a quick first pass.": "ملخص مختصر لنظرة سريعة أولًا.",
    "Download résumé": "تحميل السيرة المختصرة",
    "Academic & professional records": "السجلات الأكاديمية والمهنية",
    "6 PDF files": "6 ملفات PDF",
    "Completion Letter": "خطاب إتمام البرنامج",
    "Programme completion": "إتمام البرنامج",
    "DMU Certificate": "شهادة DMU",
    "Academic record": "سجل أكاديمي",
    "APU Certificate": "شهادة APU",
    "Board of Engineers Malaysia": "مجلس المهندسين في ماليزيا",
    "Professional document": "وثيقة مهنية",
    "Egyptian Equivalency Certificate": "شهادة المعادلة المصرية",
    "Official recognition": "اعتراف رسمي",
    "Military Service Final Exemption Certificate": "شهادة الإعفاء النهائي من الخدمة العسكرية",
    "Official record": "سجل رسمي",

    /* Contact and footer */
    "Let's discuss your next system.": "لنتحدث عن نظامك القادم.",
    "Based in Egypt and open to relocation. I’m interested in robotics, machine vision, and intelligent automation opportunities.": "مقيم في مصر ومنفتح على الانتقال. أنا مهتم بفرص في الروبوتات ورؤية الآلة والأتمتة الذكية.",
    "Email": "البريد الإلكتروني",
    "Phone": "الهاتف",
    "Location": "الموقع",
    "Egypt · Open to relocation": "مصر · منفتح على الانتقال",
    "Your name": "اسمك",
    "Subject": "الموضوع",
    "Message": "الرسالة",
    "Send message": "إرسال الرسالة",
    "Prefer email?": "تفضل البريد الإلكتروني؟",
    "Write directly": "راسلني مباشرة",
    "Back to top": "العودة إلى الأعلى",
    "Built with HTML, CSS & JavaScript.": "بُني باستخدام HTML وCSS وJavaScript.",

    /* 404 page */
    "Error 404": "خطأ 404",
    "Page not found": "الصفحة غير موجودة",
    "The link may be outdated or the page may have moved. Return to the portfolio to explore the engineering record.": "قد يكون الرابط قديمًا أو أن الصفحة انتقلت. عُد إلى الملف الشخصي لاستكشاف السجل الهندسي.",
    "Return to portfolio": "العودة إلى الملف الشخصي",
    "View projects": "عرض المشاريع"
  };

  var attributeArabic = {
    "Abdelrahman Hazem Khalil, back to top": "عبدالرحمن حازم خليل، العودة إلى الأعلى",
    "Abdelrahman Hazem Khalil, portfolio home": "عبدالرحمن حازم خليل، الصفحة الرئيسية للملف الشخصي",
    "Switch to light mode": "التبديل إلى الوضع الفاتح",
    "Switch to dark mode": "التبديل إلى الوضع الداكن",
    "Close menu": "إغلاق القائمة",
    "Site menu": "قائمة الموقع",
    "Primary navigation": "التنقل الرئيسي",
    "Mobile navigation": "التنقل على الهاتف",
    "Portrait of Abdelrahman Hazem Khalil": "صورة عبدالرحمن حازم خليل",
    "ELA 2.0 humanoid robot with Abdelrahman and the review panel at APU": "روبوت ELA 2.0 الإنسان الآلي مع عبدالرحمن ولوحة التقييم في APU",
    "ELA 2.0 system flow": "مخطط نظام ELA 2.0",
    "ELA 2.0 technologies": "تقنيات ELA 2.0",
    "Zebra VS40 smart camera mounted in an industrial inspection setup": "كاميرا Zebra VS40 الذكية مُركبة في إعداد فحص صناعي",
    "Inspection project results": "نتائج مشروع الفحص",
    "Inspection system flow": "مخطط نظام الفحص",
    "Inspection technologies": "تقنيات الفحص",
    "The Smart AGV between crop rows during field testing": "AGV الذكية بين صفوف المحاصيل أثناء الاختبار الميداني",
    "Smart AGV system flow": "مخطط نظام AGV الذكية",
    "Smart AGV technologies": "تقنيات AGV الذكية",
    "Two applied AI drafting pipelines": "مسارا ذكاء اصطناعي تطبيقي للتخطيط",
    "Drafting tool pipelines": "مسارا أدوات التخطيط",
    "Drafting tool technologies": "تقنيات أدوات التخطيط",
    "Eva AI desktop assistant illustration": "رسم توضيحي لمساعد Eva AI لسطح المكتب",
    "Automated stamping system test rig": "منصة اختبار نظام الطبع التلقائي",
    "Automated storage elevator with pneumatic cylinders": "مصعد تخزين آلي بأسطوانات هوائية",
    "Meat blender mechanism schematic": "مخطط آلية خلاط اللحوم",
    "CNC turning simulation screenshot": "لقطة شاشة لمحاكاة التشغيل بـ CNC",
    "Copy email address": "نسخ عنوان البريد الإلكتروني",
    "Leave this field empty": "اترك هذا الحقل فارغًا"
  };

  var pageContent = {
    "index.html": {
      title: "عبدالرحمن حازم خليل — مهندس ميكاترونكس",
      description: "مهندس ميكاترونكس متخصص في الروبوتات ورؤية الآلة والأتمتة الذكية. استكشف الأنظمة المختارة والمهارات التقنية والخبرة والمشاريع.",
      ogTitle: "عبدالرحمن حازم خليل — مهندس ميكاترونكس",
      twitterTitle: "عبدالرحمن حازم خليل — مهندس ميكاترونكس",
      ogDescription: "الروبوتات ورؤية الآلة والأتمتة الذكية. مشاريع هندسية مختارة وخبرة تقنية.",
      twitterDescription: "الروبوتات ورؤية الآلة والأتمتة الذكية.",
      ogImageAlt: "عبدالرحمن حازم خليل مع الروبوت ELA 2.0 في جامعة APU."
    },
    "404.html": {
      title: "الصفحة غير موجودة — عبدالرحمن حازم خليل"
    }
  };

  var metaFields = [
    { key: "description", attribute: "name", value: "description" },
    { key: "ogTitle", attribute: "property", value: "og:title" },
    { key: "twitterTitle", attribute: "name", value: "twitter:title" },
    { key: "ogDescription", attribute: "property", value: "og:description" },
    { key: "twitterDescription", attribute: "name", value: "twitter:description" },
    { key: "ogImageAlt", attribute: "property", value: "og:image:alt" }
  ];

  function normalize(value) {
    return value.replace(/\s+/g, ' ').trim();
  }

  function hasOwn(object, key) {
    return Object.prototype.hasOwnProperty.call(object, key);
  }

  function preserveWhitespace(original, translated) {
    var leading = original.match(/^\s*/)[0];
    var trailing = original.match(/\s*$/)[0];
    return leading + translated + trailing;
  }

  function pageKey() {
    var file = window.location.pathname.split('/').pop();
    return file === '404.html' ? '404.html' : 'index.html';
  }

  function metaElement(field) {
    return document.querySelector('meta[' + field.attribute + '="' + field.value + '"]');
  }

  function captureText() {
    var walker = document.createTreeWalker(document.body, 4);
    var node;
    while ((node = walker.nextNode())) {
      var parent = node.parentElement;
      if (!parent || parent.tagName === 'SCRIPT' || parent.tagName === 'STYLE') continue;
      if (parent.closest && parent.closest('[data-language-toggle], [data-year]')) continue;
      if (!normalize(node.nodeValue)) continue;
      node._portfolioOriginalText = node.nodeValue;
      textNodes.push(node);
    }
  }

  function captureAttributes() {
    attributeElements = Array.prototype.slice.call(document.querySelectorAll('[alt], [aria-label]'));
    attributeElements.forEach(function (element) {
      if (element.hasAttribute('data-language-toggle')) return;
      element._portfolioOriginalAttributes = {};
      ['alt', 'aria-label'].forEach(function (attribute) {
        if (element.hasAttribute(attribute)) {
          element._portfolioOriginalAttributes[attribute] = element.getAttribute(attribute);
        }
      });
    });
  }

  function captureMetadata() {
    originalMeta.title = document.title;
    metaFields.forEach(function (field) {
      var element = metaElement(field);
      originalMeta[field.key] = element ? element.getAttribute('content') : null;
    });
  }

  function applyText() {
    textNodes.forEach(function (node) {
      var original = node._portfolioOriginalText;
      if (currentLanguage !== 'ar') {
        node.nodeValue = original;
        return;
      }
      var key = normalize(original);
      node.nodeValue = hasOwn(arabic, key) ? preserveWhitespace(original, arabic[key]) : original;
    });
  }

  function applyAttributes() {
    attributeElements.forEach(function (element) {
      if (element.hasAttribute('data-language-toggle')) return;
      var originals = element._portfolioOriginalAttributes || {};
      Object.keys(originals).forEach(function (attribute) {
        var original = originals[attribute];
        var value = currentLanguage === 'ar' && hasOwn(attributeArabic, original) ? attributeArabic[original] : original;
        element.setAttribute(attribute, value);
      });
    });
  }

  function applyMetadata() {
    var content = currentLanguage === 'ar' ? pageContent[pageKey()] : null;
    document.title = content && content.title ? content.title : originalMeta.title;
    metaFields.forEach(function (field) {
      var element = metaElement(field);
      if (!element) return;
      var original = originalMeta[field.key];
      var value = content && content[field.key] ? content[field.key] : original;
      if (value !== null) element.setAttribute('content', value);
    });
  }

  function updateLanguageButtons() {
    var arabicActive = currentLanguage === 'ar';
    var label = arabicActive ? 'English' : 'العربية';
    var actionLabel = arabicActive ? 'التبديل إلى الإنجليزية' : 'Switch to Arabic';
    Array.prototype.forEach.call(document.querySelectorAll('[data-language-toggle]'), function (button) {
      button.setAttribute('aria-label', actionLabel);
      button.setAttribute('title', actionLabel);
      var labelElement = button.querySelector('[data-language-label]');
      if (labelElement) labelElement.textContent = label;
    });
  }

  function notifyLanguageChange() {
    var event;
    if (typeof CustomEvent === 'function') event = new CustomEvent('portfolio:languagechange', { detail: { language: currentLanguage } });
    else {
      event = document.createEvent('CustomEvent');
      event.initCustomEvent('portfolio:languagechange', false, false, { language: currentLanguage });
    }
    document.dispatchEvent(event);
  }

  function applyLanguage(language, persist) {
    currentLanguage = language === 'ar' ? 'ar' : 'en';
    doc.setAttribute('lang', currentLanguage);
    doc.setAttribute('dir', currentLanguage === 'ar' ? 'rtl' : 'ltr');
    doc.setAttribute('data-language', currentLanguage);
    applyText();
    applyAttributes();
    applyMetadata();
    updateLanguageButtons();
    if (persist) {
      try { localStorage.setItem('language', currentLanguage); } catch (e) {}
    }
    notifyLanguageChange();
  }

  function t(key) {
    if (currentLanguage === 'ar') {
      if (hasOwn(arabic, key)) return arabic[key];
      if (hasOwn(attributeArabic, key)) return attributeArabic[key];
    }
    return key;
  }

  function init() {
    captureText();
    captureAttributes();
    captureMetadata();
    var saved = null;
    try { saved = localStorage.getItem('language'); } catch (e) {}
    applyLanguage(saved === 'ar' ? 'ar' : 'en', false);
    Array.prototype.forEach.call(document.querySelectorAll('[data-language-toggle]'), function (button) {
      button.addEventListener('click', function () {
        applyLanguage(currentLanguage === 'ar' ? 'en' : 'ar', true);
      });
    });
  }

  window.PortfolioI18n = {
    t: t,
    getLanguage: function () { return currentLanguage; },
    setLanguage: function (language) { applyLanguage(language, true); }
  };

  if (document.body) init();
  else document.addEventListener('DOMContentLoaded', init);
})();
