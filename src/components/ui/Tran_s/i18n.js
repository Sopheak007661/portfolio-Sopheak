import i18n from "i18next";
import { initReactI18next } from "react-i18next";


const resources = {
  en: {
    translation: {
      // Head page
        "PSP DEV":"PSP DEV",
        "Home":"Home",
        "About":"About",
        "Project":"Project",
        "Service" :"Service",
        "Team":"Team",
        "Login":"Login",

      // Foot page
      "Phy Sopheak":"Phy Sopheak",
      "I am a developer. In my ":"I am a developer. In my ",
      "passion build real web system":"passion build real web system",
      "Copyright @2026 PSP DEV":"Copyright @2026 PSP DEV",
      "Follow me for more":"Follow me for more",  
      "Home":"Home",
      "About":"About",
      "Service" :"Service",
      "Team":"Team",

      // Home page
      "Hello, I'm":"Hello, I'm",
      "Phy Sopheak":"Phy Sopheak",
      "I am a Freelance UI/UX Designer and Developer based in Phnom Penh of Cambodia. I strives to build immersive and beautiful we applications through carefully crafted code and user-centric design."
        :"I am a Freelance UI/UX Designer and Developer based in Phnom Penh of Cambodia. I strives to build immersive and beautiful we applications through carefully crafted code and user-centric design.",
      "Say Hello":"Say Hello",
      "Experience":"Experience",
      "Completed Projects":"Completed Projects",
      "Happy Clients":"Happy Clients",
      "Tools":"Tools",
      "for use":"for use",
      "Create QRCode":"Create QRCode",
      "Scan QRCode":"Scan QRCode",
      "Convert Photo to PDF":"Convert Photo to PDF",
      "PDF to Word":"PDF to Word",
      "show more":"show more",
      "show less":"show less",
      "Our service":"Our service",
      "Hire me now":"Hire me now",
      "Hire me":"Hire me",
      "Website":"Website",
      "See More":"See More",
      "My Team":"My Team",
      "Khvea":"Khvea",
      "He is a developer":"He is a developer",
      "profile":"profile",
      "Let's discuss your project":"Let's discuss your project",
      "Contact us":"Contact us",
      "Address":"Address",
      "Phone Penh of Cambodia":"Phone Penh of Cambodia",
      "My Email":"My Email",
      "Call":"Call",
      "Send Email":"Send Email",
      "Name":"Name",
      "Email":"Email",
      "Location":"Location",
      "Message":"Message",
      "Send":"Send",
      "Technologies":"Technologies",

      // About page
      "My project":"My project",
      "Profile":"Profile",
      "Skill":"Skill",
      "Education":"Education",
      "Experience":"Experience",
      "Favorite":"Favorite",
      "Reference":"Reference",
      "Contact":"Contact",
      "Follow me":"Follow me",
      "Frontend Developer":"Frontend Developer",

      // Profile page(section)
      "I’m Phy Sopheak, a CS student at PSBU University with a strong focus on frontend engineering and UI/UX design. By blending my visual design skills with modern web development, I build intuitive cross-platform applications that make daily tasks easier for users.Right now, I'm developing an E-Commerce system designed to help Cambodian businesses thrive in the digital economy. I'm actively seeking opportunities to contribute to innovative dev teams and grow as a software engineer."
        :"I’m Phy Sopheak, a CS student at PSBU University with a strong focus on frontend engineering and UI/UX design. By blending my visual design skills with modern web development, I build intuitive cross-platform applications that make daily tasks easier for users.Right now, I'm developing an E-Commerce system designed to help Cambodian businesses thrive in the digital economy. I'm actively seeking opportunities to contribute to innovative dev teams and grow as a software engineer." ,
      
      // Favorite page(section)
      "Traveling":"Traveling",
      "Solve problem":"Solve problem",
      "Researching":"Researching",
      "Reading book":"Reading book",
      "Sharing knowledge":"Sharing knowledge",
      "Work by patiently":"Work by patiently",
      "Focusing on tech":"Focusing on tech",
      "Create new Production digital":"Create new Production digital",
      "Collaboration in team":"Collaboration in team",

      // Contact page(section)
      "Telegram":"Telegram",
      "Phone":"Phone",
      "Send a message":"Send a message",

      // Team page 
      "Kuv Chvea":"Kuv Chvea",
      "He is a developer in Phnom Penh . He have interested on build tool support people in studying working . Now he have a big project (Ecommerse Shop) .":"He is a developer in Phnom Penh . He have interested on build tool support people in studying working . Now he have a big project (Ecommerse Shop) .",
      

      // Project page
      "Latest Projects":"គម្រោងថ្មីៗ",

      // Service page
      "Our service":"សេវាកម្មរបស់យើង",
      "Design Graphic":"រចនាផ្នែកក្រាហ្វិក",
      "Build Website App":"បង្កើតកម្មវិធីវេបសាយ",


      // Qr page
      "Create QR CODE":"Create QR CODE",
      "Upload logo":"Upload logo",
      "Choose file type : ":"Choose file type : ",
      "Create":"Create",
      "Loading...":"Loading...",
      "Download":"Download",
      "Share":"Share",
      "Enter QrCode name":"Enter QrCode name",
      "Enter your link":"Enter your link",
      "Qr Code here...":"Qr Code here..."
    }

  },
  kh: {
    translation: {
      // Head page
        "PSP DEV":"ភីអេសភីឌីវ",
        "Home":"ទំព័រដើម",
        "About":"អំពីខ្ញុំ",
        "Project":"គម្រោង",
        "Service" :"សេវាកម្ម",
        "Team":"ក្រុម",

        "Login":"ចុះឈ្មោះ",
      
      // Foot page
      "Phy Sopheak":"ភី សុភ័ក្ត្រ",
      "I am a developer. In my ":"ខ្ញុំជាអ្នកអភិវឌ្ឍន៍។ ក្នុងការចូលចិត្តរបស់ខ្ញុំ",
      "passion build real web system":"ការបង្កើតប្រព័ន្ធវេបសាយពិត",
      "Copyright @2026 PSP DEV":"រក្សាសិទ្ធិ @2026 ភីអេសភីឌីវ",
      "Follow me for more":"តាមដានខ្ញុំសម្រាប់ព័ត៌មានបន្ថែម",
      "Home":"ទំព័រដើម",
      "About":"អំពីខ្ញុំ",
      "Project":"គម្រោង",
      "Service" :"សេវាកម្ម",
      "Team":"ក្រុម",

      // Home page
      "Hello, I'm":"សួស្តី ខ្ញុំគឺ",
      "Phy Sopheak":"ភី សុភ័ក្ត្រ",
      "I am a Freelance UI/UX Designer and Developer based in Phnom Penh of Cambodia. I strives to build immersive and beautiful we applications through carefully crafted code and user-centric design."
        :"ខ្ញុំជាអ្នករចនាផ្នែក UI/UX និងអ្នកអភិវឌ្ឍន៍ដោយឯករាជ្យដែលមានមូលដ្ឋាននៅរាជធានីភ្នំពេញ ប្រទេសកម្ពុជា។ ខ្ញុំខិតខំប្រឹងប្រែងក្នុងការបង្កើតកម្មវិធីបែបវេបសាយដែលមានភាពទាក់ទាញ និងស្រស់ស្អាតតាមរយៈកូដដែលបានបង្កើតយ៉ាងប្រុងប្រយ័ត្ន និងការរចនាដែលផ្តោតលើអ្នកប្រើប្រាស់។",
      "Say Hello":"សួរស្តី",
      "Experience":"បទពិសោធន៍",
      "Completed Projects":"គម្រោងដែលបានបញ្ចប់",
      "Happy Clients":"អតិថិជន",
      "Tools":"ឧបករណ៍",
      "for use":"សម្រាប់ប្រើប្រាស់",
      "Create QrCode":"បង្កើតកូដ QR",
      "Scan QrCode":"ស្កេនកូដ QR",
      "Picture to PDF":"រូបភាព ទៅ PDF",
      "PDF to Word":"PDF ទៅ Word",
      "show more":"បង្ហាញបន្ថែម",
      "show less":"បង្ហាញតិច",
      "Our service":"សេវាកម្មរបស់យើង",
      "Hire me now":"ជួលខ្ញុំឥឡូវនេះ",
      "Hire me":"ជួលខ្ញុំ",
      "Website":"គេហទំព័រ",
      "See more":"មើលបន្ថែម",
      "My Team":"ក្រុមរបស់ខ្ញុំ",
      "Khvea":"ជ្វា",
      "He is a developer":"គាត់គឺអ្នកអភិវឌ្ឍន៍",
      "profile":"ប្រវត្តិរូប",
      "Let's discuss your project":"ពិភាក្សាអំពីគម្រោងរបស់អ្នក",
      "Contact us":"ទំនាក់ទំនងមកយើងខ្ញុំ",
      "Address":"អាសយដ្ឋាន",
      "Phone Penh of Cambodia":"រាជធានីភ្នំពេញ ប្រទេសកម្ពុជា",
      "My Email":"អ៊ីមែលរបស់ខ្ញុំ",
      "Call":"ទូរស័ព្ទ",
      "Send Email":"ផ្ញើអ៊ីមែល",
      "Name":"ឈ្មោះ",
      "Email":"អ៊ីមែល",
      "Location":"អាសយដ្ឋាន",
      "Budget":"ថវិកា",
      "Subject":"ប្រធានបទ",
      "Message":"សារ",
      "Send":"ផ្ញើ",
      "Technologies":"ប្រើបច្ចេកវិទ្យា",

      // About page
      "My project":"គម្រោងរបស់ខ្ញុំ",
      "Profile":"ប្រវត្តិរូប",
      "Skill":"ជំនាញ",
      "Education":"ការអប់រំ",
      "Experience":"បទពិសោធន៍",
      "Favorite":"ចំណូលចិត្ត",
      "Reference":"យោង",
      "Contact":"ទំនាក់ទំនង",
      "Follow me":"តាមដានខ្ញុំ",
      "Frontend Developer":"អ្នកអភិវឌ្ឍន៍ ផ្នែកមុខកម្មវិធី",

      // Profile page(section)
      "I’m Phy Sopheak, a CS student at PSBU University with a strong focus on frontend engineering and UI/UX design. By blending my visual design skills with modern web development, I build intuitive cross-platform applications that make daily tasks easier for users.Right now, I'm developing an E-Commerce system designed to help Cambodian businesses thrive in the digital economy. I'm actively seeking opportunities to contribute to innovative dev teams and grow as a software engineer."
        :"ខ្ញុំគឺ ភី សុភ័ក្ត្រ ជានិស្សិតវិទ្យាសាស្ត្រកុំព្យូទ័រ នៅសាកលវិទ្យាល័យ PSBU ដែលផ្តោតលើវិស្វកម្មផ្នែកមុខកម្មវិធី និងការរចនាផ្នែក UI/UX។ ដោយបញ្ចូលជំនាញរចនាផ្ទៃខាងក្រៅរបស់ខ្ញុំជាមួយការអភិវឌ្ឍន៍វេបសាយទំនើប ខ្ញុំបានបង្កើតកម្មវិធីឆ្លាតវៃដែលអាចប្រើបានលើវេទិកាច្រើន ដែលធ្វើឱ្យការងារប្រចាំថ្ងៃកាន់តែងាយស្រួលសម្រាប់អ្នកប្រើ។ ឥឡូវនេះ ខ្ញុំកំពុងអភិវឌ្ឍប្រព័ន្ធ E-Commerce ដែលមានគោលបំណងជួយអាជីវកម្មកម្ពុជា ឱ្យរីកចម្រើនក្នុងសេដ្ឋកិច្ចឌីជីថល។ ខ្ញុំកំពុងស្វែងរកឱកាសក្នុងការរួមចំណែកជាមួយក្រុមអភិវឌ្ឍន៍ថ្មីៗ និងកែលម្អជំនាញរបស់ខ្ញុំជាអ្នកវិស្វកម្មកម្មវិធី។"  ,

      
      // Skill page(section)
      "Frontend development":"ការអភិវឌ្ឍន៍ផ្នែកមុខកម្មវិធី",
      "Backend development":"ការអភិវឌ្ឍន៍ផ្នែកខាងក្រោយ",
      "Languages":"ភាសា",
      "Libraries":"បណ្ណាល័យ",
      "Frameworks":"ស៊ុមរចនាសម្ព័ន្ធ",
      "Data base":"មូលដ្ឋានទិន្នន័យ",

      //Education page(section)
      "Education":"ការអប់រំ",
      "Present":"បច្ចុប្បន្ន",
      "Bachelor degree Computer science at PSBU":"បរិញ្ញាបត្រជំនាញវិទ្យាសាស្ត្រកុំព្យូទ័រ នៅសាកលវិទ្យាល័យ PSBU",
      "Preah Sihamoniraja Buddhist University":"ពុទ្ធិកសកលវិទ្យាល័យព្រះស៊ីហនុមុនីរាជា",
      "High school":"វិទ្យាល័យ",
       "at":"បានរៀននៅ",
      "Meanchey High school":"វិទ្យាល័យមានជ័យ",
      "Kittiprit Bandit BunranyHunsen Meanchey​ ​ High school":"វិទ្យាល័យកិត្តិព្រឹទ្ធបណ្ឌិតប៊ុនរ៉ានីហ៊ុនសែនមានជ័យ",
      "Primary/Secondary school":"សាលាបឋមសិក្សា និងអនុវិទ្យាល័យ",
      "Tompor Primary/Secondary school":"បឋមសិក្សា​ នឹងអនុវិទ្យាល័យទំពរ",
      

      // Favorite page(section)
      "Traveling":"ការធ្វើដំណើរ",
      "Solve problem":"ដោះស្រាយបញ្ហា",
      "Researching":"ស្រាវជ្រាវ",
      "Reading book":"អានសៀវភៅ",
      "Sharing knowledge":"ចែករំលែកចំណេះដឹង",
      "Work by patiently":"ធ្វើការដោយអត់ធ្មត់",
      "Focusing on tech":"ផ្តោតលើបច្ចេកវិទ្យា",
      "Create new Production digital":"បង្កើតផលិតផលឌីជីថលថ្មី",
      "Collaboration in team":"សហការជាក្រុម",

      // Telegram page(section)
      "Telegram":"តេលេក្រាម",
      "Phone":"ទូរស័ព្ទ",
      "Send a message":"ផ្ញើសារ",
      
      // Team page
      "Kuv Chvea":"ឃូវ ជ្វា",
      "He is a developer in Phnom Penh . He have interested on build tool support people in studying working . Now he have a big project (Ecommerse Shop) .":"គាត់គឺជាអ្នកអភិវឌ្ឍន៍នៅរាជធានីភ្នំពេញ។ គាត់មានចំណាប់អារម្មណ៍ក្នុងការបង្កើតឧបករណ៍ដែលគាំទ្រមនុស្សក្នុងការសិក្សា និងការងារ។ ឥឡូវនេះ គាត់មានគម្រោងធំមួយ (ហាងអេឡិចត្រូនិច)។",
      
      // Service page
      "Our service":"សេវាកម្មរបស់យើង",
      "Design Graphic":"រចនាផ្នែកក្រាហ្វិក",
      "Build Website App":"បង្កើតកម្មវិធីវេបសាយ",

      // Qr page
      "Create QR CODE":"បង្កើតកូដ QR CODE",
      "Upload logo":"បញ្ចូលរូបតំណាង",
      "Choose file type : ":"ជ្រើសប្រភេទឯកសារ : ",
      "Create":"បង្កើត",
      "Loading...":"កំពុងផ្ទុក...",
      "Download":"ទាញយក",
      "Share":"ចែករំលែក",
      "Enter QrCode name":"បញ្ចូលឈ្មោះកូដ QR",
      "Enter your link":"បញ្ចូលតំណរលីងបស់អ្នក",
      "Qr Code here...":"កូដ QR នៅទីនេះ..."
    }
  }
};

i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    resources,
    lng: "en", 

    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

  export default i18n;