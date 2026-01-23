"use client";
import { CopilotKitChat, CopilotKitChatProvider, useCopilotAction, useCopilotReadable } from "@repo/copilot-kit-chat";
import { Button } from "@repo/ui/button";
import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import styles from "./page.module.css";

type Props = Omit<ImageProps, "src"> & {
  srcLight: string;
  srcDark: string;
};

const ThemeImage = (props: Props) => {
  const { srcLight, srcDark, ...rest } = props;

  return (
    <>
      <Image {...rest} src={srcLight} className="imgLight" />
      <Image {...rest} src={srcDark} className="imgDark" />
    </>
  );
};

function HomeContent() {
  const [cart, setCart] = useState([]);
  const [products] = useState([
    { id: "1", name: "Running Shoes", price: 80 },
    { id: "2", name: "T-Shirt", price: 25 }
  ]);

  // Tell AI about available products
  useCopilotReadable({
    description: "Available products in the store",
    value: products
  });

  // Tell AI about current cart
  useCopilotReadable({
    description: "Items currently in shopping cart",
    value: cart
  });

  // Let AI add items to cart
  useCopilotAction({
    name: "addToCart",
    description: "Add a product to the cart",
    parameters: [
      { name: "productId", type: "string", description: "ID of product" }
    ],
    handler: async ({ productId }) => {
      const product = products.find(p => p.id === productId);
    
      setCart([...cart, product] as never);
      return `Added ${product?.name} to cart`;
    }
  });

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <ThemeImage
          className={styles.logo}
          srcLight="turborepo-dark.svg"
          srcDark="turborepo-light.svg"
          alt="Turborepo logo"
          width={180}
          height={38}
          priority
        />
        <ol>
          <li>
            Get started by editing <code>apps/web/app/page.tsx</code>
          </li>
          <li>Save and see your changes instantly.</li>
          <li>
            <a href="/jsonforms" style={{ color: '#0070f3' }}>
              View JSONForms SDK Demo →
            </a>
          </li>
        </ol>

        <div className={styles.ctas}>
          <a
            className={styles.primary}
            href="https://vercel.com/new/clone?demo-description=Learn+to+implement+a+monorepo+with+a+two+Next.js+sites+that+has+installed+three+local+packages.&demo-image=%2F%2Fimages.ctfassets.net%2Fe5382hct74si%2F4K8ZISWAzJ8X1504ca0zmC%2F0b21a1c6246add355e55816278ef54bc%2FBasic.png&demo-title=Monorepo+with+Turborepo&demo-url=https%3A%2F%2Fexamples-basic-web.vercel.sh%2F&from=templates&project-name=Monorepo+with+Turborepo&repository-name=monorepo-turborepo&repository-url=https%3A%2F%2Fgithub.com%2Fvercel%2Fturborepo%2Ftree%2Fmain%2Fexamples%2Fbasic&root-directory=apps%2Fdocs&skippable-integrations=1&teamSlug=vercel&utm_source=create-turbo"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className={styles.logo}
              src="/vercel.svg"
              alt="Vercel logomark"
              width={20}
              height={20}
            />
            Deploy now
          </a>
          <a
            href="https://turborepo.dev/docs?utm_source"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.secondary}
          >
            Read our docs
          </a>
        </div>
        <Button appName="web" className={styles.secondary}>
          Open alert
        </Button>
      </main>
      <footer className={styles.footer}>
        <a
          href="https://vercel.com/templates?search=turborepo&utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/window.svg"
            alt="Window icon"
            width={16}
            height={16}
          />
          Examples
        </a>
        <a
          href="https://turborepo.dev?utm_source=create-turbo"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/globe.svg"
            alt="Globe icon"
            width={16}
            height={16}
          />
          Go to turborepo.dev →
        </a>
        
        <CopilotKitChat publicApiKey={process.env.COPILOT_PUBLIC_API_KEY as string} />
      </footer>
    </div>
  );
}

export default function Home() {
  return (
    <CopilotKitChatProvider publicApiKey={process.env.COPILOT_PUBLIC_API_KEY as string}>
      <HomeContent />
    </CopilotKitChatProvider>
  );
}
