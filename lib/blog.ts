type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  sections: { heading: string; paragraphs: string[] }[];
  sources: { label: string; url: string }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "bitcoin-quantum-risk",
    title: "Could quantum computers break Bitcoin?",
    description: "What a future quantum computer could threaten, why exposed public keys matter, and how Bitcoin might migrate.",
    date: "2026-12-09",
    sections: [
      {
        heading: "The immediate question is about signatures",
        paragraphs: [
          "Bitcoin uses digital signatures to prove that a transaction is authorized. Both ECDSA and the Schnorr signatures used by Taproot rely on the difficulty of recovering a private key from its public key. A sufficiently capable fault-tolerant quantum computer running Shor’s algorithm could undermine that assumption and forge signatures for an exposed key.",
          "The proposals linked below describe a future threat. They give no confirmed date when a machine will be able to recover Bitcoin keys in practice. Bitcoin mining uses SHA-256, which faces a different quantum threat from the one affecting these signatures.",
        ],
      },
      {
        heading: "When a public key becomes visible",
        paragraphs: [
          "Some outputs expose a public key for as long as the funds remain unspent. Taproot outputs expose a tweaked public key, and older pay-to-public-key outputs publish the key directly. Outputs that commit to a hash of the public key generally reveal the key when spent. Reusing a key after that reveal can leave other funds tied to an already public key.",
          "A hidden key narrows the attack window. For a typical spend that reveals it, a hypothetical attacker would need to recover the key and get a conflicting transaction confirmed before the legitimate spend. Standing exposure gives a future attacker much more time.",
        ],
      },
      {
        heading: "What the Bitcoin proposals would change",
        paragraphs: [
          "Draft BIP 360 proposes Pay-to-Merkle-Root, a Taproot-like output that removes the key-path spend. It addresses long-exposure risks for outputs that use it. Protection against quick key recovery during a spend may also require a post-quantum signature scheme.",
          "Draft BIP 361 sketches a phased migration away from legacy signatures. Bitcoin would need agreement on new rules, wallet support, and a migration path for funds already on-chain. Decisions about old or inaccessible coins could be as contentious as choosing the cryptography.",
        ],
      },
    ],
    sources: [
      { label: "BIP 360 · Pay-to-Merkle-Root (draft)", url: "https://bips.dev/360/" },
      { label: "BIP 361 · Post Quantum Migration and Legacy Signature Sunset (draft)", url: "https://bips.dev/361/" },
    ],
  },
  {
    slug: "mcp-and-agents-md",
    title: "What MCP and AGENTS.md do for coding agents",
    description: "How a tool protocol and repository instructions fit together, and where permissions and verification still matter.",
    date: "2026-12-09",
    sections: [
      {
        heading: "Tool access and project instructions",
        paragraphs: [
          "The Model Context Protocol (MCP) defines how an AI application connects to servers that expose tools, resources, and prompts. AGENTS.md is a place to document repository-specific instructions such as the build command, style conventions, and which files are generated.",
          "The Linux Foundation brought both projects into the Agentic AI Foundation. In practice, a repository might document how to build its static site in AGENTS.md while an MCP integration lets the agent read an issue or inspect a deployment status.",
        ],
      },
      {
        heading: "An example from a static portfolio",
        paragraphs: [
          "An agent asked to add a blog post needs to know that the site is deployed as static files. Repository instructions can point it to the framework’s static-route rules and tell it to run lint and the production build. A GitHub tool can then show which commit was deployed.",
          "Project instructions and tool access make the workflow easier to reproduce. Permissions should be enforced by the tool or service itself, especially for writes. Build output and a human review remain practical ways to check whether an agent completed the requested change.",
        ],
      },
    ],
    sources: [
      { label: "Linux Foundation · Launch of the Agentic AI Foundation", url: "https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation" },
      { label: "Model Context Protocol · Specification", url: "https://modelcontextprotocol.io/specification/2025-11-25" },
    ],
  },
  {
    slug: "kubernetes-user-namespaces",
    title: "Why Kubernetes user namespaces matter",
    description: "What it means to run as root inside a Pod without having the same identity on its host.",
    date: "2026-12-09",
    sections: [
      {
        heading: "Two views of the same process",
        paragraphs: [
          "Kubernetes 1.36 graduated Pod user namespaces to stable. With a separate user namespace, a process that sees UID 0 inside its Pod can map to an unprivileged UID on the host. This limits what that identity can do outside the namespace.",
          "This is useful for workloads that expect root inside their container. For workloads that can already run as a non-root user, that simpler configuration remains a good starting point. User namespaces are one layer alongside workload permissions, runtime isolation, and access controls.",
        ],
      },
      {
        heading: "What to check before a rollout",
        paragraphs: [
          "Check that the cluster’s container runtime, kernel, and storage support user namespaces. Test a representative workload with hostUsers set to false and verify what happens when it writes to attached volumes, restarts, or lands on a different node.",
          "A small rollout gives the platform team a chance to catch ownership and compatibility issues before the setting becomes a default. Record which workloads actually need container root so future permission changes have an explanation.",
        ],
      },
    ],
    sources: [
      { label: "Kubernetes · v1.36 release announcement", url: "https://kubernetes.io/blog/2026/04/22/kubernetes-v1-36-release/" },
      { label: "Kubernetes · Use a user namespace with a Pod", url: "https://kubernetes.io/docs/tasks/configure-pod-container/user-namespaces/" },
    ],
  },
];
