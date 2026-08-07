// Premade full-resume color schemes, grouped by mode.
//
// Every theme sets the same token set:
//   heroBg / ctaBg   - the dark "bookend" bands (header + closing statement)
//   pageBg           - the main content area background
//   accent           - headings underline, stat numbers, links, category labels
//   accentLight      - chip/tag text on the dark bands, subtle borders
//   ink              - heading + item-title color (section titles, role/edu/project titles)
//   text             - body/paragraph text color (summary, descriptions)
//   textMuted        - secondary meta text (dates, stat labels, captions)
//   border           - hairline borders (stat divider, skill-card outline)
//   chipBg / chipBorder - badge styling on the dark bands, tuned per band color
//
// Light themes: pageBg is near-white, bands stay dark for contrast.
// Dark themes: pageBg goes dark too, text tokens flip to light values.

export const LIGHT_THEMES = [
  {
    name: "Teal Professional",
    theme: {
      heroBg: "#17222B", ctaBg: "#17222B", accent: "#146C6A", accentLight: "#6ED2C9",
      pageBg: "#FDFCFA", ink: "#17222B", text: "#33393E", textMuted: "#5B6670", border: "#E7E2D5",
      chipBg: "#1E2C36", chipBorder: "#2E4650",
    },
  },
  {
    name: "Executive Navy",
    theme: {
      heroBg: "#16233F", ctaBg: "#16233F", accent: "#1D4ED8", accentLight: "#BFDBFE",
      pageBg: "#FAFAFB", ink: "#16233F", text: "#2A3550", textMuted: "#5B6B80", border: "#E1E6ED",
      chipBg: "#1E2C4A", chipBorder: "#2E4166",
    },
  },
  {
    name: "Modern Blue",
    theme: {
      heroBg: "#0F172A", ctaBg: "#0F172A", accent: "#2563EB", accentLight: "#93C5FD",
      pageBg: "#F8FAFC", ink: "#0F172A", text: "#1E293B", textMuted: "#64748B", border: "#E2E8F0",
      chipBg: "#182238", chipBorder: "#253253",
    },
  },
  {
    name: "Emerald",
    theme: {
      heroBg: "#10241D", ctaBg: "#10241D", accent: "#0F9D6B", accentLight: "#8CE6BC",
      pageBg: "#F8FDFA", ink: "#10241D", text: "#1B2E27", textMuted: "#5C7268", border: "#DCEAE2",
      chipBg: "#17332A", chipBorder: "#234A3C",
    },
  },
  {
    name: "Royal Purple",
    theme: {
      heroBg: "#1E1533", ctaBg: "#1E1533", accent: "#7C3AED", accentLight: "#C4B5FD",
      pageBg: "#FCFAFE", ink: "#1E1533", text: "#291F45", textMuted: "#6B637F", border: "#E7DFF2",
      chipBg: "#291F45", chipBorder: "#392C5E",
    },
  },
  {
    name: "Burgundy",
    theme: {
      heroBg: "#1F1316", ctaBg: "#1F1316", accent: "#9F1239", accentLight: "#FCA5B1",
      pageBg: "#FDFBFA", ink: "#1F1316", text: "#2C1A1E", textMuted: "#71585D", border: "#ECDEDF",
      chipBg: "#2E1A1F", chipBorder: "#45252C",
    },
  },
  {
    name: "Slate",
    theme: {
      heroBg: "#1E293B", ctaBg: "#1E293B", accent: "#475569", accentLight: "#B6C2D1",
      pageBg: "#FAFAFA", ink: "#1E293B", text: "#26303D", textMuted: "#64707D", border: "#E3E6EA",
      chipBg: "#26324A", chipBorder: "#3A4A66",
    },
  },
  {
    name: "Ocean",
    theme: {
      heroBg: "#0C2E38", ctaBg: "#0C2E38", accent: "#0891B2", accentLight: "#A5E7EF",
      pageBg: "#F7FCFD", ink: "#0C2E38", text: "#163842", textMuted: "#5A7680", border: "#DCEEF1",
      chipBg: "#123A46", chipBorder: "#1C4F5E",
    },
  },
  {
    name: "Warm Charcoal",
    theme: {
      heroBg: "#262220", ctaBg: "#262220", accent: "#B08D57", accentLight: "#E4CDA0",
      pageBg: "#FBFAF8", ink: "#262220", text: "#2E2A27", textMuted: "#6E655D", border: "#E8E1D8",
      chipBg: "#332E2A", chipBorder: "#4A423B",
    },
  },
  {
    name: "Minimal Monochrome",
    theme: {
      heroBg: "#18181B", ctaBg: "#18181B", accent: "#3F3F46", accentLight: "#A1A1AA",
      pageBg: "#FAFAFA", ink: "#18181B", text: "#27272A", textMuted: "#71717A", border: "#E4E4E7",
      chipBg: "#232327", chipBorder: "#34343A",
    },
  },
];

export const DARK_THEMES = [
  {
    name: "Midnight Teal",
    theme: {
      heroBg: "#0A1715", ctaBg: "#0A1715", accent: "#2DD4BF", accentLight: "#99F6E4",
      pageBg: "#0F1E1B", ink: "#ECFBF8", text: "#D7EAE5", textMuted: "#82A69D", border: "#1F3B35",
      chipBg: "#14332E", chipBorder: "#1E4A42",
    },
  },
  {
    name: "Deep Navy",
    theme: {
      heroBg: "#0A1220", ctaBg: "#0A1220", accent: "#3B82F6", accentLight: "#93C5FD",
      pageBg: "#0F1A2E", ink: "#EEF3FC", text: "#D6E1F0", textMuted: "#7C90AD", border: "#1E2C45",
      chipBg: "#14203A", chipBorder: "#1F2F52",
    },
  },
  {
    name: "Obsidian Blue",
    theme: {
      heroBg: "#060A12", ctaBg: "#060A12", accent: "#38BDF8", accentLight: "#BAE6FD",
      pageBg: "#0B121E", ink: "#EAF6FE", text: "#D3E3EE", textMuted: "#75899C", border: "#182437",
      chipBg: "#101B2E", chipBorder: "#1A2A47",
    },
  },
  {
    name: "Charcoal Cyan",
    theme: {
      heroBg: "#10161A", ctaBg: "#10161A", accent: "#22D3EE", accentLight: "#A5F3FC",
      pageBg: "#161E23", ink: "#EAFDFF", text: "#D2E7EB", textMuted: "#7B99A0", border: "#223138",
      chipBg: "#1B262C", chipBorder: "#283942",
    },
  },
  {
    name: "Black & Gold",
    theme: {
      heroBg: "#0C0B08", ctaBg: "#0C0B08", accent: "#D4AF37", accentLight: "#F0DFA0",
      pageBg: "#14120C", ink: "#FBF6E8", text: "#E9DFC4", textMuted: "#9C8F6C", border: "#2C2717",
      chipBg: "#221E12", chipBorder: "#382F1B",
    },
  },
  {
    name: "Graphite Green",
    theme: {
      heroBg: "#0D1512", ctaBg: "#0D1512", accent: "#34D399", accentLight: "#A7F3D0",
      pageBg: "#131E18", ink: "#ECFDF6", text: "#D2E9DC", textMuted: "#7BA091", border: "#1E332A",
      chipBg: "#17261F", chipBorder: "#22392E",
    },
  },
  {
    name: "Midnight Purple",
    theme: {
      heroBg: "#120A1E", ctaBg: "#120A1E", accent: "#A78BFA", accentLight: "#DDD6FE",
      pageBg: "#1A1030", ink: "#F5F1FE", text: "#DED7F0", textMuted: "#9086AC", border: "#2A2049",
      chipBg: "#22163A", chipBorder: "#332156",
    },
  },
  {
    name: "Dark Burgundy",
    theme: {
      heroBg: "#1A0A0F", ctaBg: "#1A0A0F", accent: "#FB7185", accentLight: "#FECDD3",
      pageBg: "#241014", ink: "#FEF1F2", text: "#EED4D7", textMuted: "#A48085", border: "#3A1B21",
      chipBg: "#2C1319", chipBorder: "#421D26",
    },
  },
  {
    name: "Slate Blue",
    theme: {
      heroBg: "#0E141C", ctaBg: "#0E141C", accent: "#60A5FA", accentLight: "#BFDBFE",
      pageBg: "#151D28", ink: "#EFF5FC", text: "#D6E0EC", textMuted: "#7C8CA0", border: "#223046",
      chipBg: "#1B2632", chipBorder: "#293A4C",
    },
  },
  {
    name: "Premium Monochrome",
    theme: {
      heroBg: "#0C0C0D", ctaBg: "#0C0C0D", accent: "#D4D4D8", accentLight: "#E4E4E7",
      pageBg: "#131314", ink: "#FAFAFA", text: "#D4D4D8", textMuted: "#8A8A8E", border: "#232326",
      chipBg: "#1E1E20", chipBorder: "#303032",
    },
  },
];

// Flat lookup, still exported for anything that wants every preset regardless of mode.
export const THEME_PRESETS = [...LIGHT_THEMES, ...DARK_THEMES];
