import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";
import {
  dialogAnatomy,
  fieldAnatomy,
  menuAnatomy,
  progressAnatomy,
  selectAnatomy,
} from "@chakra-ui/react/anatomy";

const config = defineConfig({
  globalCss: {
    html: { colorPalette: "cobalt" },
  },
  theme: {
    tokens: {
      fonts: {
        body: { value: "var(--font-ui)" },
        heading: { value: "var(--font-ui)" },
      },
      radii: {
        panel: { value: "var(--radius-panel)" },
        control: { value: "var(--radius-control)" },
      },
      cursor: {
        button: { value: "pointer" },
      },
    },
    semanticTokens: {
      radii: {
        l2: { value: "{radii.control}" },
        l3: { value: "{radii.panel}" },
      },
      colors: {
        fg: {
          DEFAULT: { value: "var(--color-ink)" },
          muted: { value: "var(--color-muted)" },
          error: { value: "var(--color-danger)" },
        },
        bg: {
          DEFAULT: { value: "var(--color-surface)" },
          muted: { value: "var(--color-subtle)" },
          panel: { value: "var(--color-surface)" },
        },
        border: {
          DEFAULT: { value: "var(--color-control-border)" },
          error: { value: "var(--color-danger)" },
        },
        cobalt: {
          solid: { value: "var(--color-cobalt)" },
          contrast: { value: "var(--color-on-accent)" },
          fg: { value: "var(--color-cobalt)" },
          subtle: { value: "var(--color-subtle)" },
          muted: { value: "var(--color-line)" },
          focusRing: { value: "var(--color-cobalt)" },
        },
        ink: {
          solid: { value: "var(--color-accent-ink)" },
          contrast: { value: "var(--color-on-accent)" },
        },
        red: {
          solid: { value: "var(--color-danger-solid)" },
          contrast: { value: "var(--color-on-accent)" },
          fg: { value: "var(--color-danger)" },
          subtle: { value: "var(--color-subtle)" },
        },
        gray: {
          subtle: { value: "var(--color-subtle)" },
          muted: { value: "var(--color-line)" },
          fg: { value: "var(--color-ink)" },
        },
      },
    },
    layerStyles: {
      panel: {
        value: {
          padding: { base: "24px 20px", md: "32px" },
          borderRadius: "panel",
          background: "bg.panel",
          boxShadow: "var(--surface-shadow)",
          backdropFilter: "var(--surface-filter)",
        },
      },
    },
    recipes: {
      button: {
        base: { fontWeight: "600" },
        variants: {
          variant: {
            solid: {
              _disabled: { bg: "bg.muted", color: "var(--color-control-border)", opacity: 1 },
            },
          },
          size: {
            sm: { h: "42px", px: "14px", fontSize: "15px" },
            md: { h: "50px", px: "24px", fontSize: "16px" },
            lg: { h: "60px", px: "40px", fontSize: "18px" },
          },
        },
      },
      heading: {
        base: {
          fontWeight: "600",
          lineHeight: "1.2",
          letterSpacing: "-0.015em",
          textWrap: "balance",
        },
        variants: {
          size: {
            lg: { fontSize: "18px", lineHeight: "1.2" },
            xl: { fontSize: "22px", lineHeight: "1.2" },
            "3xl": { fontSize: "32px", lineHeight: "1.2" },
          },
        },
      },
      input: {
        variants: { size: { md: { "--input-height": "50px", px: "14px", fontSize: "16px" } } },
      },
      link: {
        variants: { variant: { underline: { textDecorationColor: "currentColor" } } },
      },
    },
    slotRecipes: {
      select: {
        slots: selectAnatomy.keys(),
        base: {
          label: { fontSize: "15px" },
          indicator: {
            transition: "transform 160ms ease-out",
            _open: { transform: "rotate(180deg)" },
          },
          content: {
            bg: "var(--color-popover)",
            backdropFilter: "var(--surface-filter)",
            borderWidth: "1px",
            borderColor: "cobalt.muted",
            boxShadow: "0 12px 32px color-mix(in srgb, var(--color-shadow) 14%, transparent)",
          },
          item: {
            cursor: "pointer",
            borderRadius: "8px",
            overflowWrap: "anywhere",
            _highlighted: { bg: "bg.muted" },
            _checked: { bg: "var(--color-marker)", fontWeight: "600" },
          },
          itemIndicator: { flexShrink: 0 },
        },
        variants: {
          variant: { outline: { trigger: { _expanded: { borderColor: "cobalt.solid" } } } },
          size: {
            md: {
              root: {
                "--select-trigger-height": "50px",
                "--select-trigger-padding-x": "14px",
              },
              trigger: { fontSize: "16px", cursor: "pointer" },
              content: {
                p: "6px",
                gap: "2px",
                maxH: "min(320px, var(--available-height))",
                fontSize: "16px",
              },
              item: { py: "10px", px: "10px" },
            },
          },
        },
      },
      menu: {
        slots: menuAnatomy.keys(),
        base: {
          content: {
            "--menu-bg": "var(--color-popover)",
            borderWidth: "1px",
            borderColor: "cobalt.muted",
            backdropFilter: "var(--surface-filter)",
          },
        },
      },
      field: {
        slots: fieldAnatomy.keys(),
        base: {
          label: { fontSize: "15px" },
          errorText: { fontSize: "16px", fontWeight: "normal" },
        },
      },
      progress: {
        slots: progressAnatomy.keys(),
        base: { range: { borderRadius: "full" } },
        variants: {
          variant: { outline: { track: { shadow: "none", bgColor: "var(--color-well)" } } },
        },
      },
      dialog: {
        slots: dialogAnatomy.keys(),
        base: {
          backdrop: { bg: "var(--color-backdrop)" },
          content: {
            bg: "var(--color-popover)",
            backdropFilter: "var(--surface-filter)",
            fontSize: "16px",
          },
          title: { fontSize: "22px", fontWeight: "600", lineHeight: "1.2" },
        },
      },
    },
  },
});

export const system = createSystem(defaultConfig, config);
