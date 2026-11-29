# GraphLab — Explore. Visualize. Understand.

An interactive educational platform designed to help students learn, visualize, and understand graph algorithms in **Design and Analysis of Algorithms (DAA)**.

GraphLab makes complex graph concepts easier through step-by-step algorithm visualizations, interactive graph construction, algorithm comparisons, structured lessons, and practice quizzes.

## About the Project

GraphLab is a student-friendly learning tool that provides an interactive environment for exploring graph algorithms. Instead of only reading theoretical explanations, students can observe how algorithms process graphs, make decisions, and produce results.

## Features

### 1. Dashboard
- Overview of the GraphLab learning platform.
- Quick access to learning sections and tools.

### 2. Graph Algorithms
Learn and explore seven important graph algorithms:

| Algorithm | Purpose |
|---|---|
| Breadth-First Search (BFS) | Traverses a graph level by level |
| Depth-First Search (DFS) | Explores graph paths deeply |
| Dijkstra's Algorithm | Finds shortest paths with non-negative edge weights |
| Bellman-Ford Algorithm | Finds shortest paths and detects negative cycles |
| Floyd-Warshall Algorithm | Finds shortest paths between all pairs of vertices |
| Prim's Algorithm | Finds a Minimum Spanning Tree |
| Kruskal's Algorithm | Finds a Minimum Spanning Tree using sorted edges |

### 3. Interactive Graph Builder
- Create graph nodes and edges.
- Add edge weights.
- Explore graph structures.
- Use sample graphs for practice.

### 4. Algorithm Visualizer
- Observe algorithm execution step by step.
- Understand how graph states change.
- Follow algorithm decisions and results.

### 5. Algorithm Comparison
Compare graph algorithms based on their approaches, data structures, time complexity, space complexity, and applications.

### 6. Learning Center
Access structured educational content covering algorithm concepts, working principles, examples, pseudocode, and complexity analysis.

### 7. Practice Quiz
Test your understanding through multiple-choice questions and instant feedback.

## Technologies Used

- React
- TypeScript
- Vite
- Tailwind CSS
- Lucide React
- Motion

## Project Structure

```text
GraphLab/
│
├── src/
│   ├── algorithms/
│   │   └── engine.ts
│   │
│   ├── components/
│   │   ├── AlgorithmsView.tsx
│   │   ├── CompareView.tsx
│   │   ├── DashboardView.tsx
│   │   ├── GraphBuilderView.tsx
│   │   ├── GraphSvg.tsx
│   │   ├── LearningCenterView.tsx
│   │   ├── QuizView.tsx
│   │   ├── Sidebar.tsx
│   │   └── VisualizerView.tsx
│   │
│   ├── data/
│   │   ├── algorithmsData.ts
│   │   ├── quizData.ts
│   │   └── sampleGraphs.ts
│   │
│   ├── types/
│   │   └── graph.ts
│   │
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
│
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Getting Started

Follow these steps to run GraphLab on your computer.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Visual Studio Code (recommended)

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/kashafsarfrazcs-dev/GraphLab.git
```

**2. Open the project folder**

```bash
cd GraphLab
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the application**

Visit the local address displayed in your terminal, usually:

```text
http://localhost:3000
```

### Production Build

To generate the production version:

```bash
npm run build
```

The production files will be generated inside the `dist/` directory.

## Learning Objectives

GraphLab aims to help students:

- Understand fundamental graph concepts.
- Learn how graph algorithms work.
- Visualize algorithm execution.
- Understand time and space complexity.
- Compare different algorithmic approaches.
- Strengthen problem-solving skills through practice.

## Future Scope

Possible future improvements include additional graph algorithms, more practice problems, enhanced learning resources, and further visualization capabilities.

## Live Demo:   

https://graph-lab-navy.vercel.app/

## Author

**Kashaf Sarfraz**

Computer Science Student

## Repository

[GitHub — GraphLab](https://github.com/kashafsarfrazcs-dev/GraphLab)

---

**GraphLab — Explore. Visualize. Understand.**

*Making graph algorithms easier to learn, one step at a time.*
