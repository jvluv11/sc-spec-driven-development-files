import type { FC, PropsWithChildren } from "hono/jsx";
import { picoStylesheetHref, stylesheetHref } from "../styles/stylesheet.js";
import { Footer } from "./Footer.js";
import { Header } from "./Header.js";
import { Main } from "./Main.js";

type LayoutProps = PropsWithChildren<{
  title?: string;
}>;

export const Layout: FC<LayoutProps> = ({ children, title = "AgentClinic" }) => (
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="color-scheme" content="light" />
      <title>{title}</title>
      <link rel="stylesheet" href={picoStylesheetHref} />
      <link rel="stylesheet" href={stylesheetHref} />
    </head>
    <body>
      <Header />
      <Main>{children}</Main>
      <Footer />
    </body>
  </html>
);
