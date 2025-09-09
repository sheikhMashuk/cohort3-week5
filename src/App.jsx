import React, { useMemo } from "react";
import {
  ConnectionProvider,
  WalletProvider,
} from "@solana/wallet-adapter-react";
import { WalletAdapterNetwork } from "@solana/wallet-adapter-base";
import {
  WalletModalProvider,
  WalletDisconnectButton,
  WalletMultiButton,
} from "@solana/wallet-adapter-react-ui";
import "@solana/wallet-adapter-react-ui/styles.css";
import { RequestAirdrop } from "./Airdrop";
import { ShowSolBalance } from "./show";
import { SendTokens } from "./send";

function App() {
  const network = WalletAdapterNetwork.Devnet;

  const endpoint = "https://solana-devnet.g.alchemy.com/v2/1MBzLiT6yVdKxXTx9YSiqzcNoXQitPHH";

  return (
    <ConnectionProvider endpoint={endpoint}>
      <WalletProvider wallets={[]} autoConnect>
        <WalletModalProvider>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <WalletMultiButton />
            <WalletDisconnectButton />
          </div>
          <ShowSolBalance />
        </WalletModalProvider><RequestAirdrop
        />
        <SendTokens />
      </WalletProvider>
    </ConnectionProvider>
  );
}

export default App;