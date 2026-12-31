export type Capture = {
  width: number;
  height: number;
  label: string;
  caption: string;
  notes?: { x: number; y: number; label: string; text: string }[];
};

type Workflow = {
  title: string;
  steps: { title: string; text: string }[];
  outputs?: { title: string; text: string }[];
};

export const caseDetails: Partial<
  Record<string, { capture: Capture; related: string; workflow?: Workflow }>
> = {
  descify: {
    capture: {
      width: 1779,
      height: 1090,
      label: "Batch editor",
      caption:
        "An image stays next to its metadata while the rest of the batch is visible below.",
      notes: [
        {
          x: 48,
          y: 83,
          label: "Batch strip",
          text: "Switch between images without leaving the editor.",
        },
        {
          x: 91,
          y: 21,
          label: "Editable draft",
          text: "Review the title, description and individual keywords against the image.",
        },
        {
          x: 93,
          y: 54,
          label: "Marketplace fields",
          text: "Adobe Stock and Shutterstock have separate category controls.",
        },
      ],
    },
    related: "descify-web",
    workflow: {
      title: "From image batch to marketplace CSV",
      steps: [
        {
          title: "Add the batch",
          text: "Load images and move among them in the thumbnail strip.",
        },
        {
          title: "Generate drafts",
          text: "Use the selected model and prompt to draft metadata for the batch.",
        },
        {
          title: "Review and edit",
          text: "Check each image’s title, description, keywords and categories before export.",
        },
      ],
      outputs: [
        { title: "Adobe Stock CSV", text: "One category field" },
        { title: "Shutterstock CSV", text: "Two category fields" },
      ],
    },
  },
  ordina: {
    capture: {
      width: 1600,
      height: 1000,
      label: "Workspace task board",
      caption:
        "The task board puts the Inbox, planned work, active work and completed tasks side by side.",
      notes: [
        {
          x: 12.5,
          y: 26,
          label: "Workspace navigation",
          text: "Open Notes, Today, Calendar or Bookmarks from the same sidebar.",
        },
        {
          x: 32,
          y: 20,
          label: "Inbox",
          text: "Capture tasks here before deciding when to work on them.",
        },
        {
          x: 72,
          y: 36,
          label: "Checklist progress",
          text: "See completed checklist items and progress on the task card.",
        },
      ],
    },
    related: "descify",
    workflow: {
      title: "From a note to the Inbox",
      steps: [
        {
          title: "Capture in Notes",
          text: "Write down action items as a checklist in a note.",
        },
        {
          title: "Send unchecked items",
          text: "Turn open checklist items into tasks without typing them again.",
        },
        {
          title: "Review in Inbox",
          text: "Find the new tasks on the board and decide what to plan next.",
        },
      ],
    },
  },
  tuxscale: {
    capture: {
      width: 1464,
      height: 1039,
      label: "Image comparison",
      caption:
        "An image upscaled at 3×, shown alongside the original in TuxScale’s comparison view.",
      notes: [
        {
          x: 20,
          y: 56,
          label: "Processing controls",
          text: "The model and scale are visible alongside the result.",
        },
        {
          x: 63,
          y: 43,
          label: "Comparison divider",
          text: "The divider reveals the original and upscaled versions in the same frame.",
        },
      ],
    },
    related: "appvault",
  },
  veyra: {
    capture: {
      width: 1559,
      height: 971,
      label: "Home folder",
      caption:
        "Veyra’s grid view shows file locations beside the contents of Home.",
      notes: [
        {
          x: 15,
          y: 18,
          label: "Places and history",
          text: "The sidebar keeps familiar locations within reach while browsing.",
        },
        {
          x: 68,
          y: 37,
          label: "Folder grid",
          text: "File and folder labels remain visible below their icons.",
        },
      ],
    },
    related: "hyprflow",
  },
  appvault: {
    capture: {
      width: 1343,
      height: 939,
      label: "AppImage library",
      caption:
        "Installed AppImages are listed with their version, update status and launch action.",
      notes: [
        {
          x: 82,
          y: 11,
          label: "Update checks",
          text: "Check for updates from the library toolbar.",
        },
        {
          x: 29,
          y: 33,
          label: "Installed app",
          text: "Each card keeps the app’s version and launch control together.",
        },
      ],
    },
    related: "tuxscale",
  },
  "descify-web": {
    capture: {
      width: 1440,
      height: 810,
      label: "Product landing page",
      caption:
        "The download entry point sits above an application preview on the product homepage.",
      notes: [
        {
          x: 39,
          y: 49,
          label: "Download",
          text: "Visitors can go directly from the introduction to the download page.",
        },
        {
          x: 64,
          y: 73,
          label: "Application preview",
          text: "The page shows the editor before visitors choose a package.",
        },
      ],
    },
    related: "descify",
  },
  hyprflow: {
    capture: {
      width: 1600,
      height: 878,
      label: "Window layout settings",
      caption:
        "Spacing and border settings appear beside the tiled window preview.",
    },
    related: "veyra",
  },
  "movie-search": {
    capture: {
      width: 1440,
      height: 810,
      label: "Search landing page",
      caption:
        "The Movie Search landing screen, captured locally with API requests paused.",
    },
    related: "descify-web",
  },
  "media-player": {
    capture: {
      width: 617,
      height: 344,
      label: "Original shell widget",
      caption:
        "The original Dank Material Shell widget places playback and seek controls beside circular album artwork.",
    },
    related: "hyprflow",
  },
  systempulse: {
    capture: {
      width: 960,
      height: 540,
      label: "CPU monitor view",
      caption:
        "The CPU history appears alongside the other device views in the Noctalia panel.",
    },
    related: "media-player",
  },
};

export const secondaryCaptures: Record<string, Capture> = {
  metadata: {
    width: 1600,
    height: 900,
    label: "Marketplace category controls",
    caption:
      "The two marketplace category selectors sit beside the image and its editable draft.",
  },
  controls: {
    width: 1600,
    height: 885,
    label: "Video upscaling controls",
    caption:
      "The video workspace starts with source, model, scale and output controls.",
  },
  "veyra-blue": {
    width: 1433,
    height: 887,
    label: "Blue desktop palette",
    caption: "Blue folders and a blue sidebar highlight.",
  },
  "veyra-peach": {
    width: 1417,
    height: 987,
    label: "Peach desktop palette",
    caption: "Peach folders and warm sidebar accents.",
  },
};
