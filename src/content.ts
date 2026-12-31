import { Language } from './types';

export interface SkillCopy {
  id: 'computer' | 'editing' | 'website' | 'business';
  title: string;
  summary: string;
}

export interface BilingualContent {
  brand: string;
  langSwitchLabel: string;
  langSwitchAria: string;
  nav: {
    about: string;
    education: string;
    skills: string;
    work: string;
    dream: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    kicker: string;
    name: string;
    subtitle: string;
    tagline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    photoEmptyTitle: string;
    photoEmptyHint: string;
    uploadPhoto: string;
    changePhoto: string;
    removePhoto: string;
    photoAlt: string;
    photoError: string;
  };
  about: {
    index: string;
    title: string;
    lead: string;
    paragraph: string;
    labels: {
      name: string;
      role: string;
      college: string;
      goal: string;
    };
    values: {
      name: string;
      role: string;
      college: string;
      goal: string;
    };
  };
  education: {
    index: string;
    title: string;
    institutionLabel: string;
    institutionName: string;
    courseLabel: string;
    yearLabel: string;
    notesLabel: string;
    emptyValue: string;
    editButton: string;
    modalTitle: string;
    coursePlaceholder: string;
    yearPlaceholder: string;
    notesPlaceholder: string;
    honestyNote: string;
    save: string;
    cancel: string;
  };
  skills: {
    index: string;
    title: string;
    subtitle: string;
    items: SkillCopy[];
  };
  work: {
    index: string;
    title: string;
    subtitle: string;
    filterAll: string;
    filterEditing: string;
    filterWebsite: string;
    addProject: string;
    emptyEditingTitle: string;
    emptyEditingText: string;
    emptyWebsiteTitle: string;
    emptyWebsiteText: string;
    emptySlotAction: string;
    categoryLabelEditing: string;
    categoryLabelWebsite: string;
    openLink: string;
    deleteProject: string;
    viewDetails: string;
    modalTitle: string;
    fieldTitle: string;
    fieldTitlePlaceholder: string;
    fieldCategory: string;
    fieldDescription: string;
    fieldDescriptionPlaceholder: string;
    fieldLink: string;
    fieldLinkPlaceholder: string;
    fieldImage: string;
    fieldImageHint: string;
    removeImage: string;
    titleRequiredError: string;
    linkInvalidError: string;
    saveProject: string;
    cancel: string;
    close: string;
  };
  dream: {
    index: string;
    title: string;
    headline: string;
    body: string;
    pillars: Array<{
      index: string;
      title: string;
      description: string;
    }>;
  };
  contact: {
    index: string;
    title: string;
    subtitle: string;
    editButton: string;
    emailLabel: string;
    whatsappLabel: string;
    emptySlot: string;
    copy: string;
    copied: string;
    openEmail: string;
    openWhatsapp: string;
    modalTitle: string;
    emailPlaceholder: string;
    whatsappPlaceholder: string;
    whatsappHint: string;
    emailInvalidError: string;
    save: string;
    cancel: string;
  };
  footer: {
    copyright: string;
    downloadHtml: string;
    downloadDone: string;
  };
}

export const CONTENT: Record<Language, BilingualContent> = {
  hi: {
    brand: 'VIJENDRA MY IDENTITY',
    langSwitchLabel: 'English',
    langSwitchAria: 'Switch language to English',
    nav: {
      about: 'परिचय',
      education: 'शिक्षा',
      skills: 'कौशल',
      work: 'काम',
      dream: 'सपना',
      contact: 'संपर्क',
      openMenu: 'मेनू खोलें',
      closeMenu: 'मेनू बंद करें',
    },
    hero: {
      kicker: 'Student · LPS Aonla',
      name: 'Vijendra',
      subtitle: 'My Identity',
      tagline:
        'Computer, Editing, Website Development और Business की skills के दम पर एक अच्छी private job और नए काम के अवसरों की ओर।',
      ctaPrimary: 'Contact Me',
      ctaSecondary: 'मेरा काम देखें',
      photoEmptyTitle: 'फ़ोटो की जगह',
      photoEmptyHint: 'अपनी असली फ़ोटो यहाँ जोड़ें',
      uploadPhoto: 'फ़ोटो जोड़ें',
      changePhoto: 'बदलें',
      removePhoto: 'हटाएँ',
      photoAlt: 'Vijendra की प्रोफ़ाइल फ़ोटो',
      photoError: 'कृपया एक सही इमेज फ़ाइल चुनें (अधिकतम 3 MB)।',
    },
    about: {
      index: '01',
      title: 'मेरे बारे में',
      lead: 'मैं Vijendra हूँ — LPS Aonla में एक student।',
      paragraph:
        'यह वेबसाइट मेरी पहचान और मेरी असली skills को साफ़ व ईमानदार रूप में दिखाने के लिए बनाई गई है। मेरा ध्यान Computer, Editing, Website Development और Business को गहराई से सीखने और सही काम करने पर है, ताकि मुझे अपनी योग्यता के आधार पर अच्छी private job और काम के अवसर मिल सकें।',
      labels: {
        name: 'नाम',
        role: 'परिचय',
        college: 'कॉलेज',
        goal: 'लक्ष्य',
      },
      values: {
        name: 'Vijendra',
        role: 'Student',
        college: 'LPS Aonla',
        goal: 'अच्छी Private Job',
      },
    },
    education: {
      index: '02',
      title: 'शिक्षा',
      institutionLabel: 'कॉलेज / संस्थान',
      institutionName: 'LPS Aonla',
      courseLabel: 'कोर्स / कक्षा',
      yearLabel: 'सत्र / वर्ष',
      notesLabel: 'अन्य जानकारी',
      emptyValue: 'खाली स्थान — बाद में जोड़ें',
      editButton: 'जानकारी अपडेट करें',
      modalTitle: 'शिक्षा विवरण जोड़ें',
      coursePlaceholder: 'जैसे: अपनी कक्षा या कोर्स लिखें',
      yearPlaceholder: 'जैसे: अपना सत्र लिखें',
      notesPlaceholder: 'कोई और सच्ची जानकारी (वैकल्पिक)',
      honestyNote: 'यहाँ केवल आपकी दी गई जानकारी दिखाई जाएगी। इसे खाली भी छोड़ सकते हैं।',
      save: 'सहेजें',
      cancel: 'रद्द करें',
    },
    skills: {
      index: '03',
      title: 'मेरी Skills',
      subtitle: 'वे चार मुख्य क्षेत्र जिन पर मैं काम कर रहा हूँ और सीख रहा हूँ।',
      items: [
        {
          id: 'computer',
          title: 'Computer',
          summary: 'कंप्यूटर के बुनियादी व व्यावहारिक कार्य, डिजिटल समझ और रोज़मर्रा के काम की दक्षता।',
        },
        {
          id: 'editing',
          title: 'Editing',
          summary: 'विज़ुअल और वीडियो/फ़ोटो एडिटिंग में साफ़ प्रस्तुति और रचनात्मक सुधार।',
        },
        {
          id: 'website',
          title: 'Website Development',
          summary: 'मोबाइल और कंप्यूटर पर साफ़ दिखने वाली आधुनिक वेबसाइटों की संरचना और निर्माण।',
        },
        {
          id: 'business',
          title: 'Business',
          summary: 'काम की बुनियादी समझ, ज़रूरतों की पहचान और व्यावहारिक निर्णय लेने की सोच।',
        },
      ],
    },
    work: {
      index: '04',
      title: 'मेरा काम',
      subtitle: 'यहाँ Editing और Website Development के अपने असली प्रोजेक्ट जोड़े जा सकते हैं।',
      filterAll: 'सभी',
      filterEditing: 'Editing',
      filterWebsite: 'Website',
      addProject: 'प्रोजेक्ट जोड़ें',
      emptyEditingTitle: 'Editing प्रोजेक्ट की जगह',
      emptyEditingText: 'अभी कोई प्रोजेक्ट नहीं जोड़ा गया है। अपना असली Editing काम यहाँ जोड़ें।',
      emptyWebsiteTitle: 'Website प्रोजेक्ट की जगह',
      emptyWebsiteText: 'अभी कोई प्रोजेक्ट नहीं जोड़ा गया है। अपनी बनाई हुई वेबसाइट यहाँ जोड़ें।',
      emptySlotAction: 'यहाँ जोड़ें',
      categoryLabelEditing: 'Editing',
      categoryLabelWebsite: 'Website',
      openLink: 'लिंक खोलें',
      deleteProject: 'हटाएँ',
      viewDetails: 'विवरण देखें',
      modalTitle: 'नया प्रोजेक्ट जोड़ें',
      fieldTitle: 'प्रोजेक्ट का नाम',
      fieldTitlePlaceholder: 'जैसे: अपने प्रोजेक्ट का शीर्षक लिखें',
      fieldCategory: 'श्रेणी',
      fieldDescription: 'संक्षिप्त विवरण',
      fieldDescriptionPlaceholder: 'आपने इस प्रोजेक्ट में क्या काम किया',
      fieldLink: 'प्रोजेक्ट लिंक (वैकल्पिक)',
      fieldLinkPlaceholder: 'https://...',
      fieldImage: 'स्क्रीनशॉट या फ़ोटो (वैकल्पिक)',
      fieldImageHint: 'कोई इमेज चुनें (अधिकतम 3 MB)',
      removeImage: 'इमेज हटाएँ',
      titleRequiredError: 'कृपया प्रोजेक्ट का नाम लिखें।',
      linkInvalidError: 'कृपया सही लिंक लिखें (https:// से शुरू)।',
      saveProject: 'प्रोजेक्ट सहेजें',
      cancel: 'रद्द करें',
      close: 'बंद करें',
    },
    dream: {
      index: '05',
      title: 'मेरा सपना',
      headline: 'अपनी skills के दम पर एक अच्छी private job पाना।',
      body: 'मैं किसी शॉर्टकट या दिखावे पर नहीं, बल्कि अपनी मेहनत, Computer, Editing, Website Development और Business की असली समझ के सहारे आगे बढ़ना चाहता हूँ।',
      pillars: [
        {
          index: '01',
          title: 'लगातार सीखना',
          description: 'हर दिन अपनी skills को बेहतर और काम के योग्य बनाना।',
        },
        {
          index: '02',
          title: 'साफ़ और ईमानदार काम',
          description: 'केवल असली प्रोजेक्ट और सच्ची जानकारी के साथ अपनी पहचान बनाना।',
        },
        {
          index: '03',
          title: 'सही अवसर की तैयारी',
          description: 'एक अच्छी private job और भरोसेमंद काम के मौकों के लिए खुद को तैयार रखना।',
        },
      ],
    },
    contact: {
      index: '06',
      title: 'संपर्क करें',
      subtitle:
        'काम या private job के अवसर के लिए नीचे ईमेल और WhatsApp की जगह रखी गई है। जब आप चाहें, अपनी जानकारी यहाँ जोड़ सकते हैं।',
      editButton: 'संपर्क जानकारी जोड़ें',
      emailLabel: 'ईमेल',
      whatsappLabel: 'WhatsApp',
      emptySlot: 'खाली स्थान — अभी नहीं जोड़ा गया',
      copy: 'कॉपी करें',
      copied: 'कॉपी हो गया',
      openEmail: 'ईमेल भेजें',
      openWhatsapp: 'WhatsApp खोलें',
      modalTitle: 'संपर्क विवरण अपडेट करें',
      emailPlaceholder: 'अपना ईमेल लिखें',
      whatsappPlaceholder: 'जैसे: +91XXXXXXXXXX',
      whatsappHint: 'देश कोड के साथ नंबर लिखने से सीधा WhatsApp लिंक काम करेगा।',
      emailInvalidError: 'कृपया सही ईमेल पता लिखें।',
      save: 'सहेजें',
      cancel: 'रद्द करें',
    },
    footer: {
      copyright: '© 2026 Vijendra · VIJENDRA MY IDENTITY',
      downloadHtml: 'एकल HTML फ़ाइल डाउनलोड करें',
      downloadDone: 'डाउनलोड शुरू हो गया',
    },
  },
  en: {
    brand: 'VIJENDRA MY IDENTITY',
    langSwitchLabel: 'हिन्दी',
    langSwitchAria: 'भाषा हिन्दी में बदलें',
    nav: {
      about: 'About',
      education: 'Education',
      skills: 'Skills',
      work: 'My Work',
      dream: 'Dream',
      contact: 'Contact',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      kicker: 'Student · LPS Aonla',
      name: 'Vijendra',
      subtitle: 'My Identity',
      tagline:
        'Building practical skills in Computer, Editing, Website Development, and Business to earn a good private job.',
      ctaPrimary: 'Contact Me',
      ctaSecondary: 'View My Work',
      photoEmptyTitle: 'Photo Space',
      photoEmptyHint: 'Add your real photo here',
      uploadPhoto: 'Add Photo',
      changePhoto: 'Change',
      removePhoto: 'Remove',
      photoAlt: 'Profile photo of Vijendra',
      photoError: 'Please choose a valid image file (max 3 MB).',
    },
    about: {
      index: '01',
      title: 'About Me',
      lead: 'I am Vijendra — a student at LPS Aonla.',
      paragraph:
        'This portfolio presents my identity and real skills in a clear, honest way. I am focused on improving in Computer, Editing, Website Development, and Business so I can earn a good private job and meaningful work opportunities on the strength of my own abilities.',
      labels: {
        name: 'Name',
        role: 'Introduction',
        college: 'College',
        goal: 'Goal',
      },
      values: {
        name: 'Vijendra',
        role: 'Student',
        college: 'LPS Aonla',
        goal: 'Good Private Job',
      },
    },
    education: {
      index: '02',
      title: 'Education',
      institutionLabel: 'College / Institution',
      institutionName: 'LPS Aonla',
      courseLabel: 'Course / Class',
      yearLabel: 'Session / Year',
      notesLabel: 'Additional Details',
      emptyValue: 'Empty slot — add later',
      editButton: 'Edit Details',
      modalTitle: 'Update Education Details',
      coursePlaceholder: 'Enter your class or course',
      yearPlaceholder: 'Enter your session or year',
      notesPlaceholder: 'Any verified extra detail (optional)',
      honestyNote: 'Only the details you enter are displayed here. You can leave fields blank.',
      save: 'Save',
      cancel: 'Cancel',
    },
    skills: {
      index: '03',
      title: 'Skills',
      subtitle: 'Four core areas I am actively focusing on and developing.',
      items: [
        {
          id: 'computer',
          title: 'Computer',
          summary: 'Essential and practical computer skills for everyday digital workflows and tasks.',
        },
        {
          id: 'editing',
          title: 'Editing',
          summary: 'Clean visual presentation and thoughtful editing for photos, videos, and content.',
        },
        {
          id: 'website',
          title: 'Website Development',
          summary: 'Structuring and building clean, mobile-friendly websites with modern web fundamentals.',
        },
        {
          id: 'business',
          title: 'Business',
          summary: 'Practical understanding of how work creates value, communicates clearly, and grows.',
        },
      ],
    },
    work: {
      index: '04',
      title: 'My Work',
      subtitle: 'Dedicated space to add your real Editing and Website Development projects.',
      filterAll: 'All',
      filterEditing: 'Editing',
      filterWebsite: 'Website',
      addProject: 'Add Project',
      emptyEditingTitle: 'Editing Project Slot',
      emptyEditingText: 'No project added yet. Add your real editing work whenever ready.',
      emptyWebsiteTitle: 'Website Project Slot',
      emptyWebsiteText: 'No project added yet. Add your real website project whenever ready.',
      emptySlotAction: 'Add here',
      categoryLabelEditing: 'Editing',
      categoryLabelWebsite: 'Website',
      openLink: 'Open Link',
      deleteProject: 'Delete',
      viewDetails: 'View Details',
      modalTitle: 'Add New Project',
      fieldTitle: 'Project Title',
      fieldTitlePlaceholder: 'Enter your project title',
      fieldCategory: 'Category',
      fieldDescription: 'Short Description',
      fieldDescriptionPlaceholder: 'Describe what you built or edited',
      fieldLink: 'Project Link (optional)',
      fieldLinkPlaceholder: 'https://...',
      fieldImage: 'Preview Image (optional)',
      fieldImageHint: 'Choose an image (max 3 MB)',
      removeImage: 'Remove image',
      titleRequiredError: 'Please enter a project title.',
      linkInvalidError: 'Please enter a valid URL starting with https:// or http://.',
      saveProject: 'Save Project',
      cancel: 'Cancel',
      close: 'Close',
    },
    dream: {
      index: '05',
      title: 'My Dream',
      headline: 'Earning a good private job through my own skills.',
      body: 'I want to move forward without shortcuts or exaggeration — relying on honest effort and practical strength in Computer, Editing, Website Development, and Business.',
      pillars: [
        {
          index: '01',
          title: 'Consistent Learning',
          description: 'Strengthening practical skills step by step every day.',
        },
        {
          index: '02',
          title: 'Honest Work',
          description: 'Building identity strictly with real projects and truthful information.',
        },
        {
          index: '03',
          title: 'Career Readiness',
          description: 'Preparing for a good private job and dependable work opportunities.',
        },
      ],
    },
    contact: {
      index: '06',
      title: 'Contact',
      subtitle:
        'Blank slots for Email and WhatsApp are kept ready below. Add your details anytime you want to share them.',
      editButton: 'Edit Contact Info',
      emailLabel: 'Email',
      whatsappLabel: 'WhatsApp',
      emptySlot: 'Empty slot — not added yet',
      copy: 'Copy',
      copied: 'Copied',
      openEmail: 'Send Email',
      openWhatsapp: 'Open WhatsApp',
      modalTitle: 'Update Contact Details',
      emailPlaceholder: 'Enter your email address',
      whatsappPlaceholder: 'e.g. +91XXXXXXXXXX',
      whatsappHint: 'Include your country code so the direct WhatsApp link works cleanly.',
      emailInvalidError: 'Please enter a valid email address.',
      save: 'Save',
      cancel: 'Cancel',
    },
    footer: {
      copyright: '© 2026 Vijendra · VIJENDRA MY IDENTITY',
      downloadHtml: 'Download Single HTML File',
      downloadDone: 'Download started',
    },
  },
};
