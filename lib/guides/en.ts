import type { Guide, GuideChrome } from './types';

export const chromeEn: GuideChrome = {
  guidesTitle: 'Guides',
  guidesIntro: 'Step-by-step help to export, print and keep your WhatsApp chats.',
  related: 'More guides',
  toolTitle: 'Convert your chat now',
  breadcrumbHome: 'Home',
};

export const guidesEn: Guide[] = [
  {
    key: 'iphone',
    slug: 'export-whatsapp-chat-iphone',
    label: 'Export a WhatsApp chat on iPhone',
    metaTitle: 'Export a WhatsApp Chat to PDF on iPhone | ConversaPDF',
    metaDescription:
      'Export a WhatsApp conversation from your iPhone and turn it into a clean PDF with dates, times and photos. Step-by-step, nothing to install.',
    h1: 'How to export a WhatsApp chat to PDF on iPhone',
    intro:
      'WhatsApp has no “Save as PDF” button, but your iPhone can export any conversation as a .zip file. ConversaPDF turns that file into a tidy PDF in seconds, right in your browser.',
    sections: [
      {
        h: 'Export the chat from your iPhone',
        steps: [
          'Open WhatsApp and go into the chat you want to keep.',
          'Tap the contact or group name at the top.',
          'Scroll to the bottom and tap “Export Chat”.',
          'Choose “Attach Media” (to get photos in the PDF) or “Without Media” (text only, faster).',
          'In the share sheet, tap “Save to Files” and pick a folder.',
        ],
      },
      {
        h: 'Turn the file into a PDF',
        steps: [
          'Open conversapdf.com in Safari on the same iPhone.',
          'Tap “Choose file” and select the .zip you just saved in Files.',
          'Pick which participant is you so your messages appear on the right, and set dates if you only need part of it.',
          'Check the free preview, then download the full PDF.',
        ],
      },
      {
        h: 'Tips',
        bullets: [
          'The file is called “WhatsApp Chat - Name.zip” and holds a _chat.txt with the messages, plus the photos.',
          'Don’t rename or edit the .zip: the Evidence edition fingerprints the original file.',
          'For very long chats WhatsApp may only export the most recent messages (commonly reported as about 10,000 with media and 40,000 without).',
          'You can also email the .zip to yourself and open it on a computer.',
        ],
      },
    ],
    faqs: [
      { q: 'Where is “Export Chat” on iPhone?', a: 'In the chat info screen: tap the contact or group name at the top and scroll all the way down.' },
      { q: 'Do I need to install an app?', a: 'No. WhatsApp and Safari are all you need. ConversaPDF runs in your browser and never uploads your chat to a server.' },
      { q: 'Does the other person get notified?', a: 'No. Exporting a chat sends no notification to the other participants.' },
    ],
  },
  {
    key: 'android',
    slug: 'export-whatsapp-chat-android',
    label: 'Export a WhatsApp chat on Android',
    metaTitle: 'Export a WhatsApp Chat to PDF on Android | ConversaPDF',
    metaDescription:
      'Export a WhatsApp conversation from your Android phone and turn it into a PDF with names, dates, times and photos. Step-by-step, nothing to install.',
    h1: 'How to export a WhatsApp chat to PDF on Android',
    intro:
      'On Android, WhatsApp exports a chat as a text file (.txt), sometimes together with the photos. ConversaPDF turns those files into a clear, paginated PDF without your chat ever leaving your device.',
    sections: [
      {
        h: 'Export the chat from Android',
        steps: [
          'Open WhatsApp and go into the chat.',
          'Tap the three dots ⋮ in the top right.',
          'Tap “More”, then “Export chat”.',
          'Choose “Include media” to get photos in the PDF, or “Without media” for text only.',
          'Save the result to Google Drive or Files, or email it to yourself.',
        ],
      },
      {
        h: 'Turn the files into a PDF',
        steps: [
          'Open conversapdf.com in Chrome.',
          'Tap “Choose file” and select the .zip. If WhatsApp gave you the .txt and the photos as separate files, select them all at once.',
          'Pick which participant is you and, optionally, the date range you need.',
          'Check the free preview, then download the full PDF.',
        ],
      },
      {
        h: 'Tips',
        bullets: [
          'The text file is usually named “WhatsApp Chat with Name.txt”.',
          'Depending on your Android version, photos come inside a .zip or as loose files: ConversaPDF accepts both.',
          'Some email providers reject large attachments: Google Drive is usually more reliable.',
        ],
      },
    ],
    faqs: [
      { q: 'I can’t find “Export chat”. What now?', a: 'Update WhatsApp and look under ⋮ > More. In a few countries the export feature isn’t available.' },
      { q: 'Can I do everything on my phone?', a: 'Yes. ConversaPDF works in Chrome on Android. For very long chats with lots of photos, a computer will be faster.' },
      { q: 'Are my messages uploaded anywhere?', a: 'No. The files are read and the PDF is built inside your browser.' },
    ],
  },
  {
    key: 'photos',
    slug: 'export-whatsapp-chat-with-photos',
    label: 'Export a WhatsApp chat with photos',
    metaTitle: 'Export a WhatsApp Chat to PDF with Photos | ConversaPDF',
    metaDescription:
      'How to get a PDF of a WhatsApp conversation with every photo in place, next to the messages. Exporting with media on iPhone and Android.',
    h1: 'Export a WhatsApp chat to PDF with photos',
    intro:
      'A conversation without its photos loses its context: the flat you were renting, the damage to the car, the receipt… ConversaPDF puts every photo exactly where it was sent in the chat.',
    sections: [
      {
        h: 'The key step: export “with media”',
        p: [
          'Photos only reach the PDF if WhatsApp includes them in the export. When you tap “Export chat”, pick the media option (“Attach Media” on iPhone, “Include media” on Android).',
          'If you choose “Without media”, the PDF still shows where a photo was, just without the image.',
        ],
      },
      {
        h: 'Step by step',
        steps: [
          'Export the chat with media and keep the .zip (or the .txt and the photos).',
          'Open conversapdf.com and select the .zip, or all the files at once.',
          'Check the summary for the number of photos found.',
          'Open the free preview to see the photos in place.',
          'Download the “With photos” or “Evidence” edition.',
        ],
      },
      {
        h: 'Good to know',
        bullets: [
          'Photos are downscaled so the PDF stays light, while keeping good quality for reading and printing.',
          'Voice notes and videos can’t play inside a PDF: they’re listed by file name.',
          'With media, WhatsApp may only export the most recent messages (commonly reported as about 10,000).',
        ],
      },
    ],
    faqs: [
      { q: 'Why don’t my photos show in the PDF?', a: 'You probably exported “without media”, or selected only the .txt. Export again with media and select the whole .zip.' },
      { q: 'Are the photos good quality?', a: 'Yes, good enough to read, print or present. They’re only reduced to keep the PDF light.' },
      { q: 'Are stickers included?', a: 'Stickers appear as an attachment with their file name; regular photos are shown as images.' },
    ],
  },
  {
    key: 'evidence',
    slug: 'whatsapp-chat-as-evidence',
    label: 'Use a WhatsApp chat as evidence',
    updated: '2026-12-26',
    metaTitle: 'WhatsApp Chat as Evidence: PDF for Lawyers | ConversaPDF',
    metaDescription:
      'Turn a WhatsApp chat into a PDF your lawyer can read and cite: numbered messages, dates, times, photos and a file fingerprint. Nothing is uploaded.',
    h1: 'WhatsApp chat as evidence: a PDF your lawyer can read and cite',
    offer: {
      lead: 'Every message gets a number, a date and a time, in one document. The file is read on your device, so your private messages are never uploaded.',
      title: 'What the Evidence PDF contains',
      included: [
        'A number on every message, so your lawyer can write “see message 214”',
        'A cover page with the participants, the period and the number of messages',
        'Dates and times, to the second when your export has them',
        'Your photos, at the point in the chat where they were sent',
        'The SHA-256 fingerprint of your original export file',
        'An option to hide phone numbers',
      ],
      price: 'The Evidence PDF costs €4.99 per chat, paid once. You see the start of your own PDF before you pay, and you can ask for a refund within 14 days, whatever the reason. The text PDF of the whole chat is free.',
      cta: 'Choose my chat export',
    },
    intro:
      'Landlords, employers, ex-partners, insurers: many disputes come down to what was said on WhatsApp. A lawyer can work much faster from one complete, numbered document than from forty screenshots.',
    sections: [
      {
        h: 'Why screenshots cause problems',
        bullets: [
          'They leave out what came before and after, so the other side can say you picked the parts that suit you.',
          'The date is often missing, and the order gets lost.',
          'Nobody can point to a precise message in a pile of images.',
        ],
      },
      {
        h: 'How to prepare the document',
        steps: [
          'Export the whole conversation from WhatsApp, with media if the photos matter.',
          'Keep the exported file exactly as it is. Don’t rename, unzip or edit it. Keep the phone and the chat too.',
          'Choose that file on this page and pick the Evidence edition.',
          'Give your lawyer the PDF and the original export file, and tell them which message numbers matter.',
        ],
      },
      {
        h: 'What the fingerprint shows, and what it doesn’t',
        p: [
          'The SHA-256 fingerprint is a code calculated from your export file. Anyone can calculate it again: if the code matches the one on the cover page, the file is the same one the PDF was made from. Change one letter in the file and the code changes.',
          'It does not show who typed a message, or that nothing was changed before the export. That is why the phone matters: if the chat is disputed, an expert can examine it.',
        ],
      },
      {
        h: 'In the United States',
        p: [
          'In federal courts, Rule 902(14) of the Federal Rules of Evidence allows a qualified person to certify a copy of electronic data, usually by comparing fingerprints (hash values). It covers authenticity only: the other side can still object, for example on hearsay or relevance. The fingerprint on your PDF is not that certification. State courts have their own rules.',
        ],
        links: [{ label: 'Rule 902, Cornell Law School', href: 'https://www.law.cornell.edu/rules/fre/rule_902' }],
      },
      {
        h: 'In family courts in England and Wales',
        p: [
          'WhatsApp messages must not go in the court bundle unless the court directs otherwise, and an electronic bundle is limited to 350 pages without permission (Practice Direction 27A, paragraphs 5.2 and 11.2). Ask your solicitor or the court before adding a long chat, and use the date filter to keep the period that matters.',
        ],
        links: [{ label: 'Practice Direction 27A, Ministry of Justice', href: 'https://www.justice.gov.uk/courts/procedure-rules/family/practice_directions/pd_part_27a' }],
      },
      {
        h: 'What this PDF doesn’t replace',
        p: [
          'The court decides whether a chat is admitted and how much weight it carries. ConversaPDF is not a law firm, and the PDF is neither a certification nor legal advice: check with your lawyer what your court expects.',
        ],
      },
    ],
    faqs: [
      { q: 'Will a court accept this PDF?', a: 'No tool can promise that: the judge decides, and the rules depend on the country and the court. The PDF gives your lawyer a complete, numbered document, with a fingerprint to check the original file against.' },
      { q: 'Is my chat uploaded to a server?', a: 'No. The file is read and the PDF is made in your browser. Your messages and photos never leave your device.' },
      { q: 'What is the SHA-256 fingerprint?', a: 'A code calculated from the exported file. Change a single letter in the file and the code changes, so anyone can check that a file is the one the PDF was made from.' },
      { q: 'Can I keep only a date range?', a: 'Yes, you can set a start and end date. Keep the full export file as well, so your lawyer can check the context.' },
      { q: 'Will the other person know I exported the chat?', a: 'No, WhatsApp doesn’t notify participants.' },
      { q: 'I only have screenshots. Can I use them?', a: 'Yes. Choose your screenshots in the tool above: they are put in order in one PDF, and the Evidence edition adds a cover page and the fingerprint of each image.' },
    ],
  },
  {
    key: 'group',
    slug: 'export-whatsapp-group-chat',
    label: 'Export a WhatsApp group chat',
    metaTitle: 'Export a WhatsApp Group Chat to PDF | ConversaPDF',
    metaDescription:
      'Turn a WhatsApp group conversation into a readable PDF: each participant with their name and color, group notices, dates and photos.',
    h1: 'Export a WhatsApp group chat to PDF',
    intro:
      'Neighbors, school parents, work or family: a group chat piles up thousands of messages fast. ConversaPDF turns them into a clear document where you can see who said what, and when.',
    sections: [
      {
        h: 'Export the group',
        steps: [
          'Open the group in WhatsApp.',
          'On iPhone, tap the group name at the top; on Android, tap ⋮ then “More”.',
          'Tap “Export chat” and choose with or without media.',
          'Save the file and open it on conversapdf.com.',
        ],
      },
      {
        h: 'How a group looks in the PDF',
        bullets: [
          'Each participant appears with their name and their own color.',
          'Group notices (“X added Y”, subject changes…) are centered in grey.',
          'You can pick which participant is you so your messages sit on the right.',
          'A divider for each day makes it easy to find a specific date.',
        ],
      },
      {
        h: 'Tips for big groups',
        bullets: [
          'Use the “From” and “To” dates to keep only the period that matters.',
          'For groups with lots of photos, a computer will be faster than a phone.',
        ],
      },
    ],
    faqs: [
      { q: 'Can any member export the group?', a: 'Yes, any participant can export the history stored on their own phone.' },
      { q: 'Will it show names or phone numbers?', a: 'Whatever your phone shows: the name if the contact is saved, the number if not.' },
      { q: 'Is there a participant limit?', a: 'No. ConversaPDF works with groups of any size.' },
    ],
  },
  {
    key: 'print',
    slug: 'print-whatsapp-chat',
    label: 'Print a WhatsApp chat',
    metaTitle: 'How to Print a WhatsApp Chat | ConversaPDF',
    metaDescription:
      'The cleanest way to print a WhatsApp conversation: a paginated PDF with names, dates, times and photos, ready to print at home or at a print shop.',
    h1: 'How to print a WhatsApp chat',
    intro:
      'WhatsApp has no print button. Taking screenshots and pasting them into a document takes hours, and the result is hard to read. The quickest route is to turn the chat into a paginated PDF and print that.',
    sections: [
      {
        h: 'Step by step',
        steps: [
          'Export the chat from WhatsApp (“Export chat”).',
          'Open the file on conversapdf.com and pick the period you want to print.',
          'Download the PDF.',
          'Open it on your computer or phone and print it, or take it on a USB stick to a print shop.',
        ],
      },
      {
        h: 'For a clean print',
        bullets: [
          'The PDF uses A4 pages with margins and a page number on every sheet.',
          'Backgrounds are light so you don’t waste ink.',
          'If you only need a few pages, choose a shorter period before downloading.',
        ],
      },
    ],
    faqs: [
      { q: 'Can I print just part of a chat?', a: 'Yes. Set the “From” and “To” dates before generating the PDF.' },
      { q: 'Do the photos print too?', a: 'Yes, if you exported with media and chose the “With photos” or “Evidence” edition.' },
      { q: 'What if I don’t have a printer?', a: 'Email the PDF or take it on a USB stick to a print shop or library.' },
    ],
  },
  {
    key: 'txt',
    tool: 'viewer',
    updated: '2026-12-31',
    slug: 'open-whatsapp-chat-txt-file',
    label: 'Open a WhatsApp _chat.txt file',
    metaTitle: 'WhatsApp Chat Viewer: Open _chat.txt or .zip | ConversaPDF',
    metaDescription:
      'Open an exported WhatsApp chat in your browser and read it like a conversation: photos, voice notes, search by word or date. Free, nothing is uploaded.',
    h1: 'Open and read a WhatsApp _chat.txt file',
    intro:
      'When you export a chat, WhatsApp creates a text file: _chat.txt on iPhone or “WhatsApp Chat with Name.txt” on Android. Any text editor can open it, but it’s an endless wall of lines that’s hard to read.',
    sections: [
      {
        h: 'What’s inside the file',
        bullets: [
          'One line per message: date, time, sender name and text.',
          'References to photos and voice notes (“<attached: …jpg>” or “IMG-…jpg (file attached)”).',
          'System notices: encryption, group changes, deleted messages.',
        ],
      },
      {
        h: 'Open it in a readable way',
        steps: [
          'If you have a .zip, no need to unzip it: select it directly on conversapdf.com.',
          'If you only have the .txt, select it as is (and the photos at the same time, if they’re separate).',
          'ConversaPDF recognizes iPhone and Android formats in any language and shows it as a chat.',
          'Read it like a chat: photos and voice notes in place if they are in the export, search by word, jump to a date.',
          'To keep it, print it or send it, download it as a PDF.',
        ],
      },
      {
        h: 'What about a text editor?',
        p: [
          'On Windows, Notepad will open it; on Mac, TextEdit. That’s fine for searching for a phrase, but for reading, printing or sending to someone, a well-laid-out PDF is much easier.',
        ],
      },
    ],
    faqs: [
      { q: 'Can I read the chat without making a PDF?', a: 'Yes. The chat opens in the page, free and at any length, and nothing is uploaded. The PDF is there if you want to keep it.' },
      { q: 'The file shows strange characters. Is that normal?', a: 'Older editors sometimes misread accents and emoji. ConversaPDF reads the file correctly as UTF-8.' },
      { q: 'Can I convert a .txt without the photos?', a: 'Yes. The PDF shows where each photo was, with its file name.' },
      { q: 'Does it work with old exports?', a: 'Yes, as long as it’s the original file exported by WhatsApp.' },
    ],
  },
  {
    key: 'save',
    slug: 'save-whatsapp-chat',
    label: 'Save a WhatsApp chat forever',
    metaTitle: 'How to Save a WhatsApp Chat Forever | ConversaPDF',
    metaDescription:
      'Keep your important WhatsApp conversations as a PDF you can read on any device, photos included, even if you switch phones or delete the app.',
    h1: 'How to save a WhatsApp chat forever',
    intro:
      'WhatsApp backups (iCloud or Google Drive) only restore the app: you can’t read them like a document. To truly keep a conversation with someone who matters, the best option is to turn it into a PDF.',
    sections: [
      {
        h: 'Why a PDF',
        bullets: [
          'It opens on any computer, phone or tablet, today and decades from now.',
          'It doesn’t depend on WhatsApp or on your phone.',
          'You can print it, bind it or share it with family.',
        ],
      },
      {
        h: 'How to do it',
        steps: [
          'Export the chat with media so the photos are kept.',
          'Turn it into a PDF on conversapdf.com with the “With photos” edition.',
          'Store the PDF and the original .zip in two different places (for example your computer and a cloud drive).',
          'Repeat the export now and then if the conversation continues.',
        ],
      },
    ],
    faqs: [
      { q: 'Isn’t the WhatsApp backup enough?', a: 'It restores chats onto a phone, but it isn’t a readable file. If you ever stop using WhatsApp, you won’t be able to read it.' },
      { q: 'Can I print it like a book?', a: 'Yes. The PDF is A4 and paginated: you can print it and have it bound.' },
      { q: 'Does it work with chats from years ago?', a: 'Yes, as long as they’re still in your WhatsApp so you can export them.' },
    ],
  },
  {
    "key": "instagram",
    "slug": "instagram-dm-to-pdf",
    "label": "Instagram DMs to PDF",
    "metaTitle": "Instagram DMs to PDF: export and print a conversation",
    "metaDescription": "Export your Instagram direct messages and turn a conversation into a readable PDF with dates, times and photos. Everything runs in your browser.",
    "h1": "Instagram DMs to PDF: export and print a conversation",
    "intro": "Instagram has no \"export chat\" button. You have to download your information, which gives you files nobody can read. ConversaPDF turns them into a clean PDF that looks like the conversation on your phone.",
    "sections": [
      {
        "h": "1. Request your messages",
        "steps": [
          "In Instagram, open your profile, then the ☰ menu and Accounts Center.",
          "Go to \"Your information and permissions\", then \"Export your information\" and \"Create export\".",
          "Pick \"Export to device\", your account, then \"Customize information\": tick only \"Messages\".",
          "Format: JSON (this matters). Choose the date range and start the export.",
          "Instagram lets you know when the file is ready, usually within minutes to a few hours. Download the .zip."
        ]
      },
      {
        "h": "2. Turn it into a PDF",
        "steps": [
          "Drop the .zip as it is into the tool below, without unzipping it.",
          "Pick the conversation from the list: the export holds all your chats.",
          "Say who you are so your messages sit on the right, check the free preview and download the PDF."
        ]
      },
      {
        "h": "End-to-end encrypted chats",
        "p": [
          "End-to-end encrypted chats are not in the regular export. On a computer, Instagram lets you download them separately from \"Your activity\" › \"Download end-to-end encrypted data\", if secure storage is on. That file works in the tool too."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Are my messages uploaded to a server?",
        "a": "No. The file is read in your browser and nothing is sent to ConversaPDF, not even the conversation you pick."
      },
      {
        "q": "Why JSON?",
        "a": "It is the format the tool reads reliably, with accents, emojis and photos. The HTML export is not supported."
      },
      {
        "q": "Will the other person be notified?",
        "a": "No. The export only concerns your account and sends no notification."
      }
    ]
  },
  {
    "key": "messenger",
    "slug": "messenger-chat-to-pdf",
    "label": "Messenger chat to PDF",
    "metaTitle": "Messenger chat to PDF: export and print your messages",
    "metaDescription": "Export a Facebook Messenger conversation and turn it into a clear PDF with dates, times and photos. Private conversion, right in your browser.",
    "h1": "Messenger chat to PDF: export and print your messages",
    "intro": "When you export Facebook Messenger, your messages end up in technical files. ConversaPDF turns them into a readable, paginated document, for a case, a dispute or simply to keep a conversation that matters.",
    "sections": [
      {
        "h": "1. Encrypted chats (most private conversations)",
        "p": [
          "Since 2024, private Messenger conversations are end-to-end encrypted. They are downloaded separately, from a computer:"
        ],
        "steps": [
          "Open messenger.com and click your profile picture.",
          "Go to \"Privacy & safety\", then \"End-to-end encrypted chats\" and \"Message storage\".",
          "Choose to download your secure storage data, then save the file."
        ]
      },
      {
        "h": "2. Other conversations: Facebook export",
        "steps": [
          "In Facebook, open Accounts Center › \"Your information and permissions\" › \"Export your information\".",
          "Create an export to your device and tick only \"Messages\".",
          "Format: JSON. Start the export, then download the .zip when Facebook lets you know."
        ]
      },
      {
        "h": "3. Turn it into a PDF",
        "steps": [
          "Drop the file or the .zip as it is into the tool below.",
          "If the export holds several conversations, pick the one you need.",
          "Say who you are, check the free preview and download the PDF."
        ]
      }
    ],
    "faqs": [
      {
        "q": "My conversation is not in the Facebook export",
        "a": "It is most likely end-to-end encrypted. Download it from messenger.com, under \"Message storage\", as explained above."
      },
      {
        "q": "Are my messages uploaded to a server?",
        "a": "No. Everything is read and converted in your browser. ConversaPDF never sees your messages."
      },
      {
        "q": "Are photos included?",
        "a": "Yes, when they are in the export. Pick the \"With photos\" edition to see them in place in the conversation."
      }
    ]
  },
  {
    key: 'line',
    slug: 'export-line-chat-pdf',
    label: 'Export a LINE chat to PDF',
    updated: '2026-12-30',
    metaTitle: 'Export a LINE Chat to PDF (iPhone and Android) | ConversaPDF',
    metaDescription:
      'Save a LINE chat history as a text file and turn it into a clean PDF with names, dates and times. Step-by-step, nothing to install, your chat stays in your browser.',
    h1: 'How to export a LINE chat to PDF',
    intro:
      'LINE can save a chat history as a text file, one line per message with its time and sender. ConversaPDF sorts those lines into pages with a heading for each day, so months of conversation stay easy to follow.',
    sections: [
      {
        h: 'Export the chat from LINE',
        steps: [
          'Open LINE and go into the chat you want to keep.',
          'Tap the ≡ menu at the top right.',
          'Tap “Other settings”, then “Export chat history”.',
          'Choose to send it as text.',
          'In the share sheet, save the .txt file: “Save to Files” on iPhone, Google Drive or email on Android.',
        ],
      },
      {
        h: 'From the LINE history to the PDF',
        steps: [
          'Go to conversapdf.com on the phone or computer that holds the file.',
          'Load the file whose name starts with “[LINE]”.',
          'Select your own LINE display name: your bubbles move to the right side.',
          'Narrow the period if you need only some weeks, preview the pages, then save the PDF.',
        ],
      },
      {
        h: 'What is specific to LINE files',
        bullets: [
          'A title line names the chat and a second one gives the date you saved it.',
          'Messages that run over several lines arrive wrapped in quotation marks; they are put back together as one bubble.',
          'Thai exports count years in the Buddhist era (2569 for 2026). They are converted, so the PDF shows the usual year.',
          'Histories saved from LINE for PC or Mac use spaces where the phone app uses tabs; that layout is read too.',
          '“[Photo]” and “[Sticker]” mark where a picture was. LINE leaves the picture itself out of the file.',
        ],
      },
    ],
    faqs: [
      { q: 'Where is “Export chat history” in LINE?', a: 'Open the conversation, tap ≡, then “Other settings”. LINE moves and renames this entry from time to time.' },
      { q: 'Why does the date in my file look different from a friend’s?', a: 'LINE writes each day heading in its own display language, for example year first in Japanese and weekday first in English. The common layouts are recognised.' },
      { q: 'What happens to unsent messages?', a: 'LINE only keeps a note saying a message was unsent. The PDF cannot bring the original text back.' },
    ],
  },
  {
    key: 'kakao',
    slug: 'export-kakaotalk-chat-pdf',
    label: 'Export a KakaoTalk chat to PDF',
    updated: '2026-12-30',
    metaTitle: 'KakaoTalk Chat to PDF (iPhone & Android) | ConversaPDF',
    metaDescription:
      'Export a KakaoTalk chat as a text file and turn it into a clean PDF with names, dates and times. Step-by-step, nothing to install, your chat stays in your browser.',
    h1: 'How to export a KakaoTalk chat to PDF',
    intro:
      'KakaoTalk writes its export as plain text in which names and times sit in square brackets, with a dated divider between days. That is hard to read as it is: ConversaPDF turns it into chat bubbles on numbered pages.',
    sections: [
      {
        h: 'Export the chat from KakaoTalk',
        steps: [
          'Open KakaoTalk and go into the chat you want to keep.',
          'Tap the ≡ menu at the top right.',
          'Tap the settings gear, then “Export chat”.',
          'Choose to send text messages only.',
          'In the share sheet, save the .txt file: “Save to Files” on iPhone, Google Drive or email on Android.',
        ],
      },
      {
        h: 'Make the KakaoTalk file readable',
        steps: [
          'On conversapdf.com, choose the KakaoTalk export (.txt or .csv).',
          'Tell the tool which nickname is yours.',
          'Keep the whole history or set a first and last day.',
          'Look over the sample pages before you download.',
        ],
      },
      {
        h: 'Inside a KakaoTalk export',
        bullets: [
          'A phone export looks like “[Minsu] [오후 3:10] 안녕”. 오전 means morning and 오후 afternoon.',
          'The PC app and the iPhone app may put the full date in front of every message instead; both layouts work.',
          'A .csv file with Date, User and Message columns is accepted as well.',
          'Notices about someone joining or leaving a group chat stay apart from what people wrote.',
          'Korean nicknames and messages are printed as written. Nothing is translated.',
        ],
      },
    ],
    faqs: [
      { q: 'Where is “Export chat” in KakaoTalk?', a: 'Inside the chat room, open ≡ and then the gear icon. Korean phones label the option 대화 내용 내보내기.' },
      { q: 'Can I send KakaoTalk photos into the PDF?', a: 'Not from a text export: it only holds the word 사진 where a photo was. Screenshots are the way to keep the pictures, with the screenshot tool on this site.' },
      { q: 'Do deleted messages come back?', a: 'No. The export keeps the line 삭제된 메시지입니다 (deleted message) and nothing else.' },
    ],
  },
];
