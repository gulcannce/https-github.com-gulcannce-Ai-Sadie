/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import LandingPage from "./components/LandingPage";
import Workspace from "./components/Workspace";

export default function App() {
  const [screen, setScreen] = useState<"landing" | "workspace">("landing");
  const [initialPrompt, setInitialPrompt] = useState<string | undefined>(undefined);

  const handleEnterWorkspace = (prompt?: string) => {
    setInitialPrompt(prompt);
    setScreen("workspace");
  };

  const handleExitWorkspace = () => {
    setInitialPrompt(undefined);
    setScreen("landing");
  };

  if (screen === "workspace") {
    return (
      <Workspace 
        initialPrompt={initialPrompt} 
        onExitWorkspace={handleExitWorkspace} 
      />
    );
  }

  return (
    <LandingPage 
      onEnterWorkspace={handleEnterWorkspace} 
    />
  );
}
