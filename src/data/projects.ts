export interface Project {
  slug: string;
  story?: string;
  name: string;
  repo: string;
  kind: "Desktop" | "Web" | "Hobby";
  source?: string;
  stack: string[];
  description: string;
  problem: string;
  work: string;
  architecture: string;
  decision: string;
  performance: string;
  lesson: string;
  live?: string;
  release?: string;
  extra?: string;
  demo?: "metadata" | "compare" | "catalog";
  alt: string;
  icon?: string;
}
export const projects: Project[] = [
  {
    slug: "descify",
    story:
      "Writing titles and keywords for a whole folder of images gets repetitive. I built Descify to draft them in batches, then let me edit every result before it leaves my desktop.",
    icon: "/projects/descify-icon.webp",
    name: "Descify",
    repo: "Descify",
    kind: "Desktop",
    stack: ["React", "TypeScript", "Tauri", "Rust"],
    description: "Generate, edit and export image metadata in batches with AI.",
    problem:
      "A folder of stock images needs individual titles, descriptions and keywords. Different marketplaces expect different CSV columns.",
    work: "I built a batch workflow with searchable model selection, reusable prompts and an editor for reviewing each result before export.",
    architecture:
      "React keeps the selected image and its metadata together. Tauri connects the TypeScript interface to native file operations and ExifTool. The AI client supports Gemini, OpenRouter and local models through LM Studio.",
    decision:
      "A single category field cannot represent every marketplace. Separate CSV formats let the same batch produce an Adobe Stock file with one category and a Shutterstock file with two.",
    performance:
      "The thumbnail strip gives the batch a smaller preview surface. Local inference moves generation onto the computer, where throughput depends on the model and hardware.",
    lesson:
      "The useful boundary for automation is the editable draft. A person can correct one inaccurate keyword without regenerating the batch.",
    live: "https://descify-eta.vercel.app/",
    release: "app-v3.1.0",
    extra: "metadata",
    demo: "metadata",
    alt: "Image preview, editable keywords and a strip of batch thumbnails",
  },
  {
    slug: "tuxscale",
    story:
      "I wanted to see exactly what an upscaler changed in a moving image. In TuxScale, I can drag a divider across the video while both versions play in sync.",
    icon: "/projects/tuxscale-icon.webp",
    name: "TuxScale",
    repo: "TuxScale",
    kind: "Desktop",
    stack: ["Rust", "GPUI", "FFmpeg", "Vulkan"],
    description:
      "Upscale images and videos on Linux and compare the results in sync.",
    problem:
      "Comparing two videos in separate players makes it hard to check fine detail at the same instant.",
    work: "I built controls for model, scale, tile size and output quality alongside a draggable comparison view, seeking and cancellation.",
    architecture:
      "GPUI renders the controls. Rust coordinates jobs and reads progress from NCNN/Vulkan or Python and PyTorch CUDA workers. FFmpeg handles video processing.",
    decision:
      "A shared playback position keeps the original and the result aligned while the divider moves. Muted playback keeps the preview focused on the image.",
    performance:
      "Preview decoding is capped at 960 × 540. The exported file uses the selected resolution and keeps its own audio handling.",
    lesson:
      "Preview and export have different jobs. They can share timing without sharing the same resolution.",
    release: "v2.0.3",
    extra: "controls",
    demo: "compare",
    alt: "TuxScale processing dialog over a mountain preview",
  },
  {
    slug: "veyra",
    story:
      "I wanted a file manager that remembers where I left off. In Veyra, a move can finish halfway and the files that still need attention stay selected.",
    icon: "/projects/veyra-icon.webp",
    name: "Veyra",
    repo: "Veyra",
    kind: "Desktop",
    stack: ["Rust", "GPUI", "gpui-kit"],
    description:
      "A Linux file manager with tabbed navigation, multiple layouts and reversible file operations.",
    problem:
      "Moving files across folders is easy to interrupt. A skipped item should still be visible after a partial move.",
    work: "I worked on tab history, clickable breadcrumbs, file selection, copy and move operations, batch rename previews and Trash recovery.",
    architecture:
      "GPUI components render grid, list and column layouts. Selection, keyboard shortcuts and file services are separate modules so each view can work with the same operations.",
    decision:
      "Cut entries stay dimmed across tabs. A successful paste clears only the moved entries, leaving skipped files marked for another attempt.",
    performance:
      "Thumbnail workers run away from the render thread and use a cache, keeping image decoding out of layout work.",
    lesson:
      "Undo needs a precise boundary. Trash operations can be restored, while permanent deletion requires explicit confirmation.",
    release: "v0.1.13",
    alt: "Veyra folder grid and places sidebar",
  },
  {
    slug: "appvault",
    story:
      "My AppImages were scattered across folders. I wanted one place to find them, add them to the desktop menu and roll back an update if it broke something.",
    icon: "/projects/appvault-icon.webp",
    name: "AppVault",
    repo: "AppVault",
    kind: "Desktop",
    stack: ["Rust", "egui", "eframe", "Tokio"],
    description: "Manage, update and roll back Linux AppImages in one place.",
    problem:
      "Standalone AppImages can sit in different folders and use different update sources. Replacing a working binary also carries a risk.",
    work: "I brought scanning, launcher creation, update checks and backup restoration into one application library.",
    architecture:
      "The scanner builds local records. Provider modules resolve updates while the desktop module manages launcher entries. Rust and egui keep this interface native.",
    decision:
      "Keeping a backup before replacing a binary gives the user a way back if a new version fails.",
    performance:
      "A bounded disk cache stores the community catalog. A previously fetched catalog remains useful offline, while new downloads need a connection.",
    lesson:
      "Discovery and installation need separate boundaries. Catalog data can describe a file without permission to execute it.",
    release: "v0.1.4",
    demo: "catalog",
    alt: "AppVault library showing installed AppImages and update actions",
  },
  {
    slug: "descify-web",
    story:
      "I built Descify’s website with Next.js so people can see how batch editing works before they install the app. I designed the responsive pages and connected the downloads to GitHub releases.",
    icon: "/projects/descify-icon.webp",
    name: "Descify Website",
    repo: "Descify-wab",
    kind: "Web",
    stack: [
      "Next.js",
      "TypeScript",
      "shadcn/ui",
      "Motion",
      "Better Auth",
      "Drizzle ORM",
      "Neon PostgreSQL",
    ],
    description:
      "The responsive product website and download experience for Descify.",
    problem:
      "A visitor needs to see how metadata editing works before committing to a desktop download.",
    work: "I built the product introduction, feature sections, frequently asked questions and a dedicated download page.",
    architecture:
      "Next.js routes compose section components with shadcn/ui primitives. Motion animates the introduction, while the download view connects visitors to GitHub releases. I configured Better Auth to use Drizzle’s PostgreSQL adapter, with Drizzle connecting to Neon over HTTP.",
    decision:
      "The application preview appears alongside the explanation so visitors can inspect the editing workflow before choosing a package.",
    performance:
      "ImageKit handles image delivery. Responsive type and width utilities adapt the hero to narrow screens. Animation and media still add work to the first render.",
    lesson:
      "A screenshot answers a different question from a feature list. It shows where each step happens.",
    live: "https://descify-eta.vercel.app/",
    alt: "Descify landing page with product introduction and download links",
  },
  {
    slug: "hyprflow",
    name: "HyprFlow",
    repo: "HyprFlow-",
    kind: "Desktop",
    icon: "/projects/hyprflow-icon.webp",
    stack: ["Rust", "GPUI", "Lua", "Hyprland"],
    release: "v0.5.0",
    alt: "HyprFlow’s window spacing and border settings alongside a tiling preview",
    description: "A visual settings editor for the Hyprland desktop.",
    problem:
      "A desktop configuration can contain years of personal tweaks. A graphical editor needs to coexist with the parts people prefer to manage themselves.",
    work: "I built controls for gaps, borders, decoration, keybindings, input and monitor layout, along with a preview of tiled windows.",
    architecture:
      "Rust handles configuration files and communication with Hyprland through hyprctl. GPUI renders the settings and preview. HyprFlow keeps the settings it manages in separate Lua files.",
    decision:
      "Setup backs up the main Lua file if a backup does not exist. Each edit updates just the selected option so unrelated entries and external border colors survive.",
    performance:
      "Switches apply immediately. Text and number fields wait for Apply, avoiding intermediate writes as someone types a value.",
    lesson:
      "A settings editor needs a way to read changes made outside it. Refreshing from the running desktop keeps the controls useful alongside a text editor.",
  },
  {
    slug: "movie-search",
    name: "Movie Search",
    repo: "react-movie",
    kind: "Web",
    stack: ["React", "JavaScript", "Appwrite", "Vite"],
    description:
      "A React movie browser with debounced search, TMDB results and trending searches.",
    problem:
      "A search request on every keystroke wastes calls and exposes intermediate queries.",
    work: "I connected a controlled React input to TMDB and built loading, error and result views. Appwrite stores search counts for the trending list.",
    architecture:
      "Hooks keep the input separate from the debounced term. An effect selects popular movies or a search endpoint. Appwrite queries match normalized search terms.",
    decision:
      "A successful search uses the first result for poster information. Existing terms increment a counter instead of creating another record.",
    performance:
      "A 500 ms debounce delays searches while typing. The trending effect has no dependency array, so repeated reads remain a limitation.",
    lesson:
      "A debounce controls request frequency. It cannot prevent a separate effect from fetching again on every render.",
    alt: "Movie Search landing screen captured locally with API requests paused",
  },

  {
    slug: "media-player",
    name: "Media Player",
    repo: "mediaPlayer",
    source:
      "https://github.com/bernardopg/mediaPlayer/tree/56ec160ed3fe32ad55b920ff462727d918b6eb51",
    kind: "Hobby",
    stack: ["QML", "Qt Quick", "Quickshell", "MPRIS"],
    description:
      "A Dank Material Shell widget with spinning album art and playback controls.",
    problem:
      "I wanted to skip a track or move through a song without switching back to the app playing it.",
    work: "I created the original widget for Dank Material Shell. Bernardo Pinto Gomes now maintains the project. The source link and screenshot show my version.",
    architecture:
      "The QML interface uses Quickshell’s MPRIS service to read the active player’s track, artwork and playback position. The controls send commands back to that player.",
    decision:
      "When a song changes, the player can briefly report the previous song’s position. I reset the saved position and added a short delay before trusting new readings so the seek bar doesn’t jump ahead.",
    performance:
      "Album art rotates only during playback and only when rotation is enabled. Remote artwork is cached locally.",
    lesson:
      "The player can report a new title before it reports the new position. The seek bar needs to account for that gap.",
    alt: "Original Dank Material Shell widget with circular album art, playback buttons and a wave above the seek bar",
  },
  {
    slug: "systempulse",
    name: "SystemPulse",
    repo: "SystemPulse",
    kind: "Hobby",
    stack: ["Luau", "Noctalia", "Linux"],
    description:
      "A Noctalia Shell widget for checking system usage from the desktop bar.",
    problem:
      "CPU and memory usage fit in the bar. A graph for every device would leave little room for anything else.",
    work: "I built a configurable bar widget and a panel with CPU, memory, disk, network and GPU views. The panel opens with a click or a keyboard shortcut.",
    architecture:
      "Each Luau monitor module collects its own readings and supplies a small graph and a detailed view. The panel asks each module for an update once per second.",
    decision:
      "CPU and memory are visible by default. Disk, network and GPU readings can be added to the bar individually, while all five views stay available in the panel.",
    performance:
      "The CPU graph keeps the latest 60 samples. At one reading per second, it shows a minute of activity without keeping an ever-growing history.",
    lesson:
      "A percentage tells me what’s happening now. A short history tells me whether I caught a brief spike or a sustained load.",
    alt: "SystemPulse for Noctalia showing the CPU history graph and device sidebar",
  },
];

export const selectedWork = projects.filter((project) => project.story);
