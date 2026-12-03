import { defineConfig } from "vite";

export default defineConfig({
  build: {
    // Lightning CSS rejects the Runtime's ::picker(select):popover-open selector.
    cssMinify: false,
  },
});
