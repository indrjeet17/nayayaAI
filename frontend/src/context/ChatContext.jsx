import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNotification } from './NotificationContext';

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const { showToast } = useNotification();
  const [threads, setThreads] = useState([
    { id: '1', title: 'Consultation about property dispute', timestamp: '2 hours ago' },
    { id: '2', title: 'FIR process for cyber theft', timestamp: '1 day ago' },
    { id: '3', title: 'RTI filing procedure for local road construction', timestamp: '3 days ago' }
  ]);
  const [activeThreadId, setActiveThreadId] = useState('1');
  const [messagesByThread, setMessagesByThread] = useState({
    '1': [
      { id: 'm1', role: 'assistant', content: 'Hello! I am **NyayaAI**, your personal legal assistant. I can help you understand your legal rights, draft legal complaints, guide you through official procedures, and find legal services. How can I assist you today?', timestamp: '2 hours ago' },
      { id: 'm2', role: 'user', content: 'My neighbor is constructing a balcony that encroaches on my property line. What can I do under Indian property laws?', timestamp: '2 hours ago' },
      { id: 'm3', role: 'assistant', content: `Under Indian property laws, you have specific civil remedies against property encroachment:

1. **Law of Torts (Nuisance & Trespass)**: Encroachment constitutes civil trespass. You can file for an **injunction** to halt construction.
2. **Specific Relief Act, 1963**: Under **Section 5 and 6**, you can file a suit for recovery of possession of your immovable property.
3. **Civil Suit for Injunction**: You can request the court for:
   - **Temporary Injunction** (Order 39 Rule 1 & 2 of CPC) to stop the construction immediately while the case is pending.
   - **Mandatory Injunction** to order the demolition of the encroached structure.

**Recommended Steps:**
- **Survey the Land**: Gather property title deeds and survey reports.
- **Issue a Legal Notice**: Formally request the neighbor to halt encroachment.
- **Approach Local Authorities**: File a complaint with the municipal corporation.

Would you like me to draft a sample **Legal Notice** for this?`, timestamp: '2.01 hours ago' }
    ],
    '2': [
      { id: 'm4', role: 'assistant', content: 'Hello! How can I assist you with your FIR queries today?', timestamp: '1 day ago' },
      { id: 'm5', role: 'user', content: 'Someone stole money from my bank account through a phishing link. Can I file an FIR online?', timestamp: '1 day ago' },
      { id: 'm6', role: 'assistant', content: 'Yes, you can register a complaint online. For cyber financial frauds, it is crucial to report the incident within **2 hours** to the National Cyber Crime Reporting Portal (cybercrime.gov.in) or call the helpline **1930** to freeze the transaction. You can also file a Cyber FIR at your local cyber police station.', timestamp: '1 day ago' }
    ],
    '3': []
  });

  const [activeMessages, setActiveMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [abortController, setAbortController] = useState(null);

  useEffect(() => {
    if (activeThreadId) {
      setActiveMessages(messagesByThread[activeThreadId] || []);
    }
  }, [activeThreadId, messagesByThread]);

  const selectThread = (id) => {
    setActiveThreadId(id);
  };

  const createNewChat = () => {
    const newId = 'th_' + Math.random().toString(36).substring(2, 9);
    const newThread = {
      id: newId,
      title: 'New Legal Query',
      timestamp: 'Just now'
    };

    setThreads((prev) => [newThread, ...prev]);
    setMessagesByThread((prev) => ({
      ...prev,
      [newId]: [
        {
          id: 'welcome_' + Date.now(),
          role: 'assistant',
          content: 'Hello! I am **NyayaAI**, your personal legal assistant. I can help you understand your legal rights, draft legal complaints, guide you through official procedures, and find legal services. How can I assist you today?',
          timestamp: 'Just now'
        }
      ]
    }));
    setActiveThreadId(newId);
    showToast('Created new chat session', 'info');
  };

  const sendMessage = async (text) => {
    if (!text.trim()) return;

    // 1. Add user message
    const userMsgId = 'u_' + Date.now();
    const userMsg = {
      id: userMsgId,
      role: 'user',
      content: text,
      timestamp: 'Just now'
    };

    // Update active thread's title if it's currently generic
    const activeThread = threads.find((t) => t.id === activeThreadId);
    if (activeThread && activeThread.title === 'New Legal Query') {
      const shortTitle = text.length > 30 ? text.substring(0, 30) + '...' : text;
      setThreads((prev) =>
        prev.map((t) => (t.id === activeThreadId ? { ...t, title: shortTitle } : t))
      );
    }

    setMessagesByThread((prev) => ({
      ...prev,
      [activeThreadId]: [...(prev[activeThreadId] || []), userMsg]
    }));

    // 2. Set typing state & simulate AI response streaming
    setIsTyping(true);

    const controller = new AbortController();
    setAbortController(controller);

    try {
      // Simulate API lag
      await new Promise((resolve, reject) => {
        const timeout = setTimeout(resolve, 1000);
        controller.signal.addEventListener('abort', () => {
          clearTimeout(timeout);
          reject(new Error('aborted'));
        });
      });

      // Generate simulated response based on keywords
      let replyContent = "I understand your query. Let me review the relevant sections of the law. Under the legal framework, you have several options. Please consult a legal expert to obtain professional advice.";
      const queryLower = text.toLowerCase();

      if (queryLower.includes('fir')) {
        replyContent = `To register a **First Information Report (FIR)**, you must follow these steps:

1. **Visit the Police Station**: Go to the police station nearest to the place of crime occurrence.
2. **Inform the Officer**: Describe the incident to the officer-in-charge. They will write it down.
3. **Read and Verify**: Ensure the written description is read out to you and matches your statement.
4. **Sign the Document**: Sign the FIR copy.
5. **Get a Free Copy**: You are legally entitled to receive a copy of the FIR **free of cost** (under Section 154 of CrPC / Section 173 of BNSS).

**If Police Refuse to file the FIR:**
- Write a written complaint and send it to the **Superintendent of Police (SP)** via registered post.
- You can file an application before the Magistrate under **Section 156(3) CrPC / Section 175 BNSS**.`;
      } else if (queryLower.includes('consumer') || queryLower.includes('complaint')) {
        replyContent = `Under the **Consumer Protection Act, 2019**, you can file a complaint against defective goods or deficient services:

1. **Identify the Jurisdiction**:
   - **District Commission**: For claims up to ₹50 Lakhs.
   - **State Commission**: For claims between ₹50 Lakhs to ₹2 Crores.
   - **National Commission (NCDRC)**: For claims exceeding ₹2 Crores.
2. **Filing Process**:
   - You can file the complaint online through the **e-Daakhil Portal** (edaakhil.nic.in).
   - No lawyer is strictly required; you can represent yourself.
3. **Required Documents**: Invoice, proofs of payment, written correspondences, and a statement of facts.

Would you like me to guide you through drafting a Consumer Complaint letter?`;
      } else if (queryLower.includes('notice') || queryLower.includes('legal notice')) {
        replyContent = `A **Legal Notice** is a formal communication sent to an individual or entity before taking legal action. It must contain:

1. **Sender Info**: Name, address, and description of the sender.
2. **Cause of Action**: Clear details of the grievances or dispute.
3. **Relief Claimed**: The action or compensation requested from the recipient.
4. **Time Limit**: Typically, **15 to 30 days** are given to resolve the dispute or reply.

**Common Types:**
- Tenant-landlord disputes
- Breach of contract
- Cheque bounce (Section 138 Negotiable Instruments Act)
- Defamation or employment disputes

I can generate a customized **Legal Notice** in our **Smart Document Generator** page! Let me know if you'd like to jump there.`;
      }

      const assistantMsgId = 'a_' + Date.now();
      const assistantMsg = {
        id: assistantMsgId,
        role: 'assistant',
        content: '',
        timestamp: 'Just now'
      };

      // Simulate streaming chunks
      let currentLength = 0;
      const totalLength = replyContent.length;

      setMessagesByThread((prev) => ({
        ...prev,
        [activeThreadId]: [...(prev[activeThreadId] || []), assistantMsg]
      }));

      const streamPromise = new Promise((resolveStream, rejectStream) => {
        const interval = setInterval(() => {
          if (controller.signal.aborted) {
            clearInterval(interval);
            rejectStream(new Error('aborted'));
            return;
          }

          if (currentLength >= totalLength) {
            clearInterval(interval);
            resolveStream();
            return;
          }

          currentLength += Math.min(8, totalLength - currentLength);
          const chunk = replyContent.substring(0, currentLength);

          setMessagesByThread((prev) => {
            const threadMsgs = prev[activeThreadId] || [];
            const updated = [...threadMsgs];
            const lastIdx = updated.length - 1;
            if (lastIdx >= 0 && updated[lastIdx].role === 'assistant') {
              updated[lastIdx] = { ...updated[lastIdx], content: chunk };
            }
            return {
              ...prev,
              [activeThreadId]: updated
            };
          });
        }, 30);
      });

      await streamPromise;

    } catch (err) {
      if (err.message === 'aborted') {
        showToast('Generation stopped', 'warning');
      } else {
        showToast('Failed to generate response', 'danger');
      }
    } finally {
      setIsTyping(false);
      setAbortController(null);
    }
  };

  const stopGeneration = () => {
    if (abortController) {
      abortController.abort();
    }
  };

  const regenerateResponse = () => {
    const threadMsgs = messagesByThread[activeThreadId] || [];
    if (threadMsgs.length < 2) return;

    // Find the last user message
    const lastUserMsgIdx = [...threadMsgs]
      .reverse()
      .findIndex((m) => m.role === 'user');

    if (lastUserMsgIdx === -1) return;

    const actualIdx = threadMsgs.length - 1 - lastUserMsgIdx;
    const lastUserText = threadMsgs[actualIdx].content;

    // Remove everything from the last user message onwards
    setMessagesByThread((prev) => {
      const updated = (prev[activeThreadId] || []).slice(0, actualIdx);
      return {
        ...prev,
        [activeThreadId]: updated
      };
    });

    // Re-send the query
    sendMessage(lastUserText);
  };

  return (
    <ChatContext.Provider
      value={{
        threads,
        activeThreadId,
        activeMessages,
        isTyping,
        selectThread,
        createNewChat,
        sendMessage,
        stopGeneration,
        regenerateResponse,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};
