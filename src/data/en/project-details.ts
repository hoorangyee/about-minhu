import type { ProjectDetail } from "@/types/portfolio";
import { automationDetails } from "./automation-projects";
import { internalAutomationDetail } from "./internal-automation";

export const projectDetails: Record<string, ProjectDetail> = {
  ...automationDetails,
  "deploy-notifier": internalAutomationDetail,
  lrage: {
    lead: "Changing the documents an AI system consults can change its answer to a legal question. At the University of Seoul, our team built a toolkit to study those differences. I implemented document retrieval and answer grading and built the interface researchers use to run experiments.",
    sections: [
      {
        heading: "Testing retrieval methods on the same questions",
        body: [
          "Our team designed the toolkit so researchers could vary the document collection, search method, ranking of results, language model, or grading criteria while keeping the questions fixed.",
          "I extended lm-evaluation-harness, an existing evaluation tool, to find documents with Pyserini and reorder the results with rerankers. I kept the two steps independent so researchers can swap either one without rewriting the rest of the evaluation.",
        ],
      },
      {
        heading: "Grading each answer against its own rubric",
        body: [
          "Free-form questions have different grading criteria. I made the grading step pass each question’s rubric to the model and save its reasoning alongside the answer. In the Gradio interface I built, researchers can choose a model and search settings and run an experiment.",
          "Our team ran experiments on KBL in Korean, LegalBench in English, and LawBench in Chinese. We published the code and prebuilt search indexes for the Pile-of-law collection. I was a co-first author of the paper reporting the results (arXiv:2504.01840).",
        ],
      },
      {
        heading: "Comparing runs and examining individual answers",
        body: [
          "In July 2026, I added a run history using FastAPI and React. Researchers can follow progress and logs while an evaluation runs in the background and look up the settings and results of earlier runs.",
          "Researchers can compare scores side by side, filter questions by score or incorrect answer, and inspect the documents, prompt, model answer, and grading rationale for a question.",
        ],
      },
    ],
    screenshot: {
      src: "/projects/lrage-web-ui.png",
      width: 1512,
      height: 844,
      alt: "LRAGE experiment settings for document retrieval, ranking, answer generation, and grading",
      caption: "An experiment configured with example data, from document retrieval to answer grading.",
    },
  },
  woodshed: {
    lead: "I wanted a way to save short guitar phrases I learned in practice and hear them in another key. I built and released Woodshed so I could enter tablature by hand or import an image, edit the notes, and play them back.",
    sections: [
      {
        heading: "Turning a tablature image into editable notes",
        body: [
          "The numbers in guitar tablature tell a player which string and fret to use. I used an OpenAI vision model to read each note’s string, fret, playing technique, and horizontal position from an image.",
          "The importer checks that strings and frets are in range and groups notes at similar horizontal positions to play together. Players can correct the transcription in the editor before saving it.",
        ],
      },
      {
        heading: "Keeping the score and playback in the same key",
        body: [
          "The editor, notation preview, plain-text tablature, and playback all use the same notes. Transposing a phrase up a semitone changes both the fret numbers on the score and the pitches the player hears.",
          "I used Web Audio to synthesize the guitar sound and displayed the tempo and playback position. Each column plays for an eighth note. Bends, slides, and vibrato change the pitch during playback.",
        ],
      },
      {
        heading: "Choosing who can see a score",
        body: [
          "Players can keep a score private, share it by link, or make it public. Others can search public scores, comment on them, or save them to collections. I added reporting and moderation, and excluded private and hidden scores from link previews.",
        ],
      },
    ],
    screenshot: {
      src: "/projects/woodshed-editor.png",
      width: 1280,
      height: 844,
      alt: "Woodshed editor for guitar strings, frets, and articulations alongside a notation preview",
      caption: "Selecting strings and frets in the editor updates the tablature preview.",
    },
  },
  "architecture-prediction-model": {
    lead: "An architecture student and I entered a competition with a question about how people might behave in spaces designed around AI predictions. I helped develop the argument that a prediction can influence the very behavior later used to confirm it.",
    sections: [
      {
        heading: "Imagining a system that can predict every action",
        body: [
          "We imagined a future in which AI could predict every human action. Our thought experiment asks what choices people would have once architects had designed their surroundings to fit those predictions.",
        ],
      },
      {
        heading: "How a space can reinforce a prediction",
        body: [
          "People go about their lives in a space already shaped by the prediction. Feeding their observed behavior back into the system can make the original prediction look increasingly accurate. Choices people might have made in another space never enter the data.",
        ],
      },
      {
        heading: "Bringing computing and architecture into the same argument",
        body: [
          "I worked with my teammate on how behavior feeds back into later predictions and reviewed how the written entry and presentation explained that argument. My teammate led the visual work and connected the question to architectural theory and history.",
        ],
      },
      {
        heading: "Competition result",
        body: [
          "Our project was a selected entry in the Young Architects Forum’s 2026 architecture competition in Korea.",
        ],
      },
    ],
  },
  "crm-web-migration": {
    lead: "Clinic staff needed to keep using SmartDoctor while we moved scheduling and clinical records to the web. I started with the monthly calendar, then built the clinical record and prescription workflows. For three more screens, I built both the web apps and their APIs.",
    sections: [
      {
        heading: "Opening new screens inside the desktop app",
        body: [
          "Starting in 2025, we introduced web screens into the C#/WPF application used by clinic reception and consultation staff. Embedding each screen with WebView2 let us release it as soon as it was ready.",
        ],
      },
      {
        heading: "Loading a month of appointments one week at a time",
        body: [
          "I designed the calendar grid and column widths and made the department list load more entries as staff scrolled. To reuse results the server cached by date range, I split the monthly request into parallel weekly requests. I ran both versions and confirmed that five seven-day requests returned the same appointments as one 35-day request.",
          "I added refresh-token authentication to keep staff signed in when they opened a web screen, and updated how the desktop and web apps exchanged settings changes. After recurring WebView2 errors on some clinic PCs, we shipped a fixed runtime version with the app.",
        ],
      },
      {
        heading: "Entering and saving a clinical record",
        body: [
          "The clinical record was the largest screen I built. It brought together diagnoses, prescriptions, fees, and treatment-pass usage in one save operation. I guarded against duplicate records on repeated saves and made the form retain the entries staff were editing when they used a popup.",
        ],
      },
      {
        heading: "Checking prescription safety before saving",
        body: [
          "I integrated Korea’s Health Insurance Review and Assessment Service drug safety checks (DUR) before prescription saving. I built the review popup and the server integration so the workflow could obtain a confirmation number, run the check, show the result, and save the prescription.",
          "To check the external service’s responses, I built a command-line tool called dur-conformance. After changing the review logic or message format, I ran it manually. It followed the same sequence of calls as the integration and checked the responses against expected values in YAML.",
        ],
      },
      {
        heading: "Moving three more screens to the web",
        body: [
          "I built standalone web apps for assignment lookup, the clinical status board, and the reception and waiting board. For each, I built the API first, connected the web app to it, and embedded the finished screen in the desktop program.",
        ],
      },
      {
        heading: "Spacing requests out during an outage",
        body: [
          "Screens that normally refresh every 60 seconds switch to a 300-second interval after three consecutive failures. Based on those configured intervals, a sustained outage reduces scheduled requests from 60 to 12 per hour, an 80% decrease.",
        ],
      },
    ],
  },

  "call-center-crm": {
    lead: "I built the screens and APIs clinic call centers use to assign and record inquiries from phone calls and spreadsheets. When staff open a new inquiry, they can see what the same customer discussed through other channels.",
    sections: [
      {
        heading: "Why staff split a spreadsheet into batches of 20",
        body: [
          "An Excel upload containing 126 inquiries caused an outage at a clinic. Staff then split their uploads into batches of 20 and asked for a way to register the entire file at once.",
          "The screen validated the file, then looked up customers again by phone number. I changed the validation response to include the matching customers. Staff can choose the right person when a number has several matches and correct any rows with errors.",
          "I deployed the fix the day after the request. File validation took 12 seconds with 338 actual consultation requests.",
        ],
      },
      {
        heading: "Keeping a consultation note after the call ends",
        body: [
          "I added an API that retrieves a customer’s history across intake channels. When a call comes in, the phone integration assigns the consultation to the signed-in staff member.",
          "I fixed two issues that affected calls. A single call could create two consultation records, and ending a call could erase an unfinished note. If the WebSocket connection to the phone integration drops, the client waits progressively longer between retries.",
        ],
      },
      {
        heading: "Measuring lookups and export time",
        body: [
          "I ran both versions of the code with 1,000 distinct phone numbers. Follow-up customer lookups after file validation fell from 1,000 to zero. The two versions also agreed on matches for repeated numbers, new customers, and numbers shared by several customers.",
          "I made the consultation list and Excel export use the same server-side filters and loaded the options for all intake channels together. Reproducing a 12-category setup we had seen in production reduced the initial requests for options from 12 to one.",
          "For Excel exports, I removed repeated checks on merged cells. I generated a 600-row workbook from 300 synthetic inquiries five times per version. Median file-generation time fell from 1.77 seconds to 19 ms, with identical cell values and merged ranges.",
        ],
      },
    ],
  },

  "payment-terminal": {
    lead: "I integrated Toss terminals with SmartDoctor’s desktop and web checkout screens for payments and refunds. I also traced a case where a connected terminal appeared offline and built a way for separate servers to exchange payment state.",
    sections: [
      {
        heading: "Combining points with terminal payments",
        body: [
          "Toss proposed a partnership to supply terminals to clinics and integrate MediCash, Chunneung IT’s points service. The backend already managed payment sessions. I worked on the .NET 6/WPF desktop app, web checkout, and server-side error handling. As of August 2026, the integration was still awaiting production rollout.",
        ],
      },
      {
        heading: "Payments, refunds, and terminal registration",
        body: [
          "I connected payment and refund handling to a single WebSocket connection per desktop app and added automatic reconnection. On the web, I used Zustand to track payment status from WebSocket updates and queued requests for retry.",
          "A failed or canceled payment could leave the terminal waiting for a transaction that had already ended. I made the server send an abort signal (session.abort) to the terminal plugin. I also updated connection monitoring and restored the security context for WebSocket requests.",
          "I fixed cases where applying MediCash points left the discount summary unchanged or left the value of the points outstanding after payment. I also fixed old balances reappearing when staff reopened a prescription and missing point usage on visits created without an appointment.",
          "When the integration moved from leader to client mode, I replaced the old terminal settings with a screen for issuing pairing codes, viewing registered devices, and deregistering them.",
        ],
      },
      {
        heading: "Why a connected terminal appeared offline",
        body: [
          "The payment plugin and CRM each opened a server connection. If different server instances (pods) accepted the two connections, one could not see the terminal information stored in the other’s memory. The CRM reported DEVICE_OFFLINE.",
          "I proposed and built a Kafka relay to distribute session updates among the pods. A checkout session can now reach its terminal even when different pods handle the two connections.",
        ],
      },
    ],
  },

  "desktop-x64": {
    lead: "I proposed and led the work to keep clinics’ phones and card terminals working as SmartDoctor moved to 64-bit. I put the 32-bit device software in a separate process that the new app could call.",
    sections: [
      {
        heading: "Why the device software still needed 32 bits",
        body: [
          "The KT, LG, and SK Smart Call telephone systems and the card terminal (VAN) provider supplied only 32-bit device libraries (DLLs). A 64-bit app cannot load those files directly. I worked on preserving both integrations from late July through September 2025.",
        ],
      },
      {
        heading: "Connecting the 64-bit app to the devices",
        body: [
          "I moved all three carrier integrations and card-terminal handling into a dedicated 32-bit process, Dll32Server. The 64-bit app sends phone and payment requests to it through inter-process communication.",
          "I made the host multithreaded and limited startup to the services it needed. I added error logging and automatic restarts for the device process.",
          "I shared the event sender across the integration to fix lost device notifications. The KT library opens its own window, so I ran it on the Windows thread type it required (STA).",
        ],
      },
      {
        heading: "Checking each carrier and the operating systems in use",
        body: [
          "I supported regression testing across all three carriers and the card-terminal functions and fixed the failures QA reported. That quarter I also added operating-system tracking in Sentry to see the proportions of 32-bit and 64-bit PCs in use.",
        ],
      },
    ],
  },

  "windows-code-signing": {
    lead: "Signing a Windows app required a physical USB token connected to the signing machine. I moved signing to the cloud and built a shared step that teams could add to their existing builds to sign and verify files.",
    sections: [
      {
        heading: "One signing step across Windows apps",
        body: [
          "I moved signing to DigiCert KeyLocker so the build no longer depended on a machine with the USB token attached. I wrote a shared GitHub Action for Windows apps built with .NET, Electron, or Tauri.",
          "Each team can call the action from its existing build and supply the paths to its EXE, DLL, or MSI files. I also provided a manual tool for signing local files and folders the same way and shared guidance on when a file needed signing.",
        ],
      },
    ],
  },

};
