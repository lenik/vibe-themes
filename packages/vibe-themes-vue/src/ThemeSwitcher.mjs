/**
 * Vue 3 ThemeSwitcher / ThemeList (render functions — no SFC build step).
 */

import { defineComponent, h, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { createThemeSwitcher } from "vibe-themes/web";

function useThemeControl(props, { forceInline = false } = {}) {
  const host = ref(null);
  /** @type {import("vue").ShallowRef<ReturnType<typeof createThemeSwitcher> | null>} */
  const api = ref(null);

  function mount() {
    api.value?.destroy();
    api.value = null;
    const el = host.value;
    if (!el) return;
    api.value = createThemeSwitcher({
      corner: props.corner,
      variant: forceInline ? "inline" : props.variant,
      outline: props.outline,
      icon: props.icon,
      size: props.size,
      storageKey: props.storageKey,
      defaultThemeId: props.defaultThemeId,
      stylesheetMode: props.stylesheetMode,
      onChange: props.onChange,
      mount: el,
      ...(props.options || {}),
    });
  }

  onMounted(mount);
  onBeforeUnmount(() => {
    api.value?.destroy();
    api.value = null;
  });

  watch(
    () => [
      props.corner,
      props.variant,
      props.outline,
      props.icon,
      props.size,
      props.storageKey,
      props.defaultThemeId,
      props.stylesheetMode,
      props.onChange,
      props.options,
    ],
    mount,
  );

  return { host, api };
}

const controlProps = {
  corner: { type: String, default: "bottom-right" },
  variant: { type: String, default: "fab" },
  outline: { type: String, default: "rounded" },
  icon: { type: String, default: "palette" },
  size: { type: String, default: "small" },
  storageKey: { type: String, default: undefined },
  defaultThemeId: { type: String, default: undefined },
  stylesheetMode: { type: Boolean, default: false },
  options: { type: Object, default: undefined },
  onChange: { type: Function, default: undefined },
};

export const ThemeSwitcher = defineComponent({
  name: "ThemeSwitcher",
  props: controlProps,
  setup(props) {
    const { host } = useThemeControl(props);
    return () =>
      h("div", {
        ref: host,
        style:
          props.variant === "inline"
            ? { position: "relative" }
            : { display: "contents" },
        "data-vibe-themes-vue": "switcher",
      });
  },
});

export const ThemeList = defineComponent({
  name: "ThemeList",
  props: controlProps,
  setup(props) {
    const { host } = useThemeControl(props, { forceInline: true });
    return () =>
      h("div", {
        ref: host,
        style: { position: "relative" },
        "data-vibe-themes-vue": "list",
      });
  },
});
