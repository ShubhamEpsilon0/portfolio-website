'use client';

import { useState, useEffect } from 'react';
import styles from './AboutTerminal.module.css';

const AboutTerminal = () => {
  const [commandText, setCommandText] = useState('');
  const [showOutput, setShowOutput] = useState(false);
  const [outputText, setOutputText] = useState('');
  const [showNewPrompt, setShowNewPrompt] = useState(false);

  const command = "whoami";
  
  const fullOutput = `Name: Shubham Nigam
Role: Software Engineer

Summary:
I am a dedicated software engineer with 5+ years of experience spanning across Frontend, Backend, and Systems domains. 

My expertise lies in architecting robust systems, building scalable infrastructure, and crafting highly performant user interfaces. I bridge the gap between complex system architecture and intuitive front-end design to deliver high-quality digital products.

Technologies & Focus:
• Systems Architecture
• Distributed Systems
• Web Infrastructure
• React / Next.js
• High-performance UI

Status: Always ready to build the next big thing.`;

  useEffect(() => {
    // Step 1: Type the command
    let currentCommandLength = 0;
    const commandInterval = setInterval(() => {
      currentCommandLength++;
      setCommandText(command.slice(0, currentCommandLength));
      
      if (currentCommandLength >= command.length) {
        clearInterval(commandInterval);
        
        // Step 2: Pause before pressing Enter
        setTimeout(() => {
          setShowOutput(true);
          
          // Step 3: Stream the output
          let currentOutputLength = 0;
          const outputInterval = setInterval(() => {
            currentOutputLength++;
            setOutputText(fullOutput.slice(0, currentOutputLength));
            
            if (currentOutputLength >= fullOutput.length) {
              clearInterval(outputInterval);
              // Step 4: Show the final prompt line
              setTimeout(() => {
                setShowNewPrompt(true);
              }, 500);
            }
          }, 15); // the speed of output streaming
          
        }, 600);
      }
    }, 120); // typing speed of the command

    return () => clearInterval(commandInterval);
  }, []);

  return (
    <div className={styles.terminalContainer}>
      <div className={styles.terminalHeader}>
        <div className={styles.windowControls}>
          <div className={`${styles.controlButton} ${styles.close}`}></div>
          <div className={`${styles.controlButton} ${styles.minimize}`}></div>
          <div className={`${styles.controlButton} ${styles.maximize}`}></div>
        </div>
        <div className={styles.headerTitle}>shubham@portfolio: ~</div>
      </div>
      
      <div className={styles.terminalBody}>
        {/* First prompt line where the command is typed */}
        <div className={styles.promptLine}>
          <span className={styles.promptUser}>shubham@portfolio</span>
          <span className={styles.promptSymbol}>:</span>
          <span className={styles.promptPath}>~</span>
          <span className={styles.promptSymbol}>$</span>
          <span className={styles.command}>{commandText}</span>
          {!showOutput && <span className={styles.cursor}></span>}
        </div>

        {/* The streamed output */}
        {showOutput && (
          <div className={styles.output}>
            {outputText}
          </div>
        )}

        {/* The final prompt line resting at the end */}
        {showNewPrompt && (
          <div className={styles.promptLine}>
            <span className={styles.promptUser}>shubham@portfolio</span>
            <span className={styles.promptSymbol}>:</span>
            <span className={styles.promptPath}>~</span>
            <span className={styles.promptSymbol}>$</span>
            <span className={styles.cursor}></span>
          </div>
        )}
      </div>
    </div>
  );
};

export default AboutTerminal;
