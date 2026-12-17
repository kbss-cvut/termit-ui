declare module "easymde/node_modules/marked/lib/marked.cjs" {
  export const marked: {
    parse(markdown: string): string;
    setOptions(options: { breaks?: boolean }): void;
    use(...args: unknown[]): void;
  };
}
