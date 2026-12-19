This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Fonts

The site uses [Inter](https://rsms.me/inter/) variable fonts, subset to Latin characters. To regenerate the subsets, install [fonttools](https://github.com/fonttools/fonttools) with `pip install "fonttools[woff]"`, put `InterVariable.woff2` and `InterVariable-Italic.woff2` in `app/fonts`, and run:

```sh
for font in InterVariable InterVariable-Italic; do
    pyftsubset "app/fonts/$font.woff2" \
        --output-file="app/fonts/$font.subset.woff2" \
        --flavor="woff2" \
        --layout-features="*" \
        --unicodes="U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD"
done
```
