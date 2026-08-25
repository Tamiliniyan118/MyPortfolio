import { LucideIcon, Code2, Database, Layout, Brain, Clock, Zap, GraduationCap, Briefcase, Mail, Github, Linkedin, Globe } from 'lucide-react';

export type Language = 'en' | 'jp';

export interface Project {
  title: Record<Language, string>;
  description: Record<Language, string>;
  problemSolved: Record<Language, string>;
  technicalHighlights: Record<Language, string>;
  coreFeatures: Record<Language, string[]>;
  demonstrates: Record<Language, string>;
  resumeSummary: Record<Language, string>;
  tags: string[];
  link?: string;
}

export interface Internship {
  company: string;
  role: Record<Language, string>;
  period: string;
  description: Record<Language, string>;
}

export interface Skill {
  name: string;
  icon: LucideIcon;
  category: 'frontend' | 'backend' | 'learning' | 'soft';
}

export interface Education {
  degree: Record<Language, string>;
  institution: string;
  period: string;
  score: string;
}

export const CONTENT = {
  hero: {
    name: "Tamiliniyan Chandrasekar",
    title: {
      en: "Full-Stack Developer in Progress | Japan-Ready Engineer",
      jp: "フルスタックエンジニア志望 | 日本就職準備中"
    },
    cta: {
      en: "View My Work",
      jp: "作品を見る"
    }
  },
  about: {
    title: { en: "About Me", jp: "自己紹介" },
    text: {
      en: "I am a Computer Science Engineering student (2023–2027) with a deep passion for full-stack development. I focus on building scalable web systems and am actively preparing for international opportunities, particularly in Japan. I hold a Japanese Language Proficiency Test (JLPT) N3 certification and am currently working towards N2.",
      jp: "私は2023年から2027年までコンピューターサイエンスを専攻している学生です。フルスタック開発に深い情熱を持っており、スケーラブルなウェブシステムの構築に注力しています。現在、日本での国際的な機会に向けて積極的に準備を進めており、日本語能力試験（JLPT）N3を取得済みで、現在はN2合格を目指して学習中です。"
    }
  },
  projects: {
    title: { en: "Featured Projects", jp: "主なプロジェクト" },
    items: [
      {
        title: { en: "Interactive WebGL Productivity Wallpaper", jp: "インタラクティブWebGL生産性壁紙" },
        description: { 
          en: "A cinematic, dark-themed interactive desktop wallpaper built using WebGL rendering with smooth mouse-reactive motion and a hidden glassmorphism task panel. Fully offline execution with optimized 60fps performance in embedded browser environments.",
          jp: "WebGLレンダリングを使用した、シネマティックでダークテーマのインタラクティブなデスクトップ壁紙です。スムーズなマウス反応型の動きと、隠しグラスモーフィズム・タスクパネルを備えています。埋め込みブラウザ環境で最適化された60fpsのパフォーマンスを実現し、完全にオフラインで実行可能です。"
        },
        problemSolved: {
          en: "Desktop environments often lack a balance between aesthetic immersion and immediate utility. Static wallpapers are passive, while productivity tools often feel disconnected from the workspace.",
          jp: "デスクトップ環境では、審美的な没入感と即時の実用性のバランスが欠けていることがよくあります。静的な壁紙は受動的であり、生産性ツールはワークスペースから切り離されていると感じられがちです。"
        },
        technicalHighlights: {
          en: "Custom WebGL shaders for fluid motion; optimized requestAnimationFrame loop; local storage persistence for tasks.",
          jp: "流動的な動きのためのカスタムWebGLシェーダー、最適化されたrequestAnimationFrameループ、タスクのためのローカルストレージ永続化。"
        },
        coreFeatures: {
          en: ["Real-time animated background", "Mouse-reactive distortion", "Persistent task storage", "Performance optimization", "Embedded browser compatibility"],
          jp: ["リアルタイム・アニメーション背景", "マウス反応型ディストーション", "永続的なタスクストレージ", "パフォーマンスの最適化", "埋め込みブラウザ互換性"]
        },
        demonstrates: {
          en: "Proficiency in low-level graphics rendering, performance optimization, and creative UI/UX design.",
          jp: "低レベルのグラフィックスレンダリング、パフォーマンスの最適化、およびクリエイティブなUI/UXデザインの習熟度。"
        },
        resumeSummary: {
          en: "Developed a high-performance WebGL interactive wallpaper with persistent productivity tools, achieving 60fps in embedded environments.",
          jp: "埋め込み環境で60fpsを達成し、永続的な生産性ツールを備えた高性能WebGLインタラクティブ壁紙を開発しました。"
        },
        tags: ["WebGL", "Three.js", "GLSL", "JavaScript"],
        link:"https://github.com/Tamiliniyan118/Interactive-Desktop-Background-for-Pesonal-Growth",
      },
      {
        title: { en: "Hades File Alchemy – Local Conversion Engine", jp: "Hades File Alchemy – ローカル変換エンジン" },
        description: { 
          en: "A locally deployed full-stack file conversion engine enabling secure, offline document and image transformations. Integrates system-level tools for high-performance processing without cloud dependency.",
          jp: "安全でオフラインなドキュメントおよび画像の変換を可能にする、ローカルにデプロイされたフルスタックのファイル変換エンジンです。クラウドに依存せず、高性能な処理のためにシステムレベルのツールを統合しています。"
        },
        problemSolved: {
          en: "Cloud-based file converters pose privacy risks for sensitive documents and often require subscriptions or internet access for simple tasks.",
          jp: "クラウドベースのファイルコンバーターは、機密文書のプライバシーリスクを伴い、単純なタスクでもサブスクリプションやインターネットアクセスを必要とすることがよくあります。"
        },
        technicalHighlights: {
          en: "Node.js child process orchestration; system-level library integration (ImageMagick/Pandoc); secure temporary file handling.",
          jp: "Node.jsの子プロセスオーケストレーション、システムレベルのライブラリ統合（ImageMagick/Pandoc）、安全な一時ファイル処理。"
        },
        coreFeatures: {
          en: ["Batch file conversion", "Multi-PDF merge", "Local-only execution", "Secure temp cleanup", "Backend process orchestration"],
          jp: ["一括ファイル変換", "マルチPDFマージ", "ローカルのみの実行", "安全な一時ファイルのクリーンアップ", "バックエンドプロセスのオーケストレーション"]
        },
        demonstrates: {
          en: "Backend architecture, system-level integration, and a security-first mindset.",
          jp: "バックエンドアーキテクチャ、システムレベルの統合、およびセキュリティ第一のマインドセット。"
        },
        resumeSummary: {
          en: "Built a secure, offline file conversion engine using Node.js, eliminating cloud dependency for sensitive document processing.",
          jp: "Node.jsを使用して安全でオフラインなファイル変換エンジンを構築し、機密文書処理におけるクラウド依存を排除しました。"
        },
        tags: ["Node.js", "Express", "Sharp", "PDF-Lib"],
      },
      {
        title: { en: "3D-Enhanced Civic Issue Reporting System", jp: "3D強化型市民問題報告システム" },
        description: { 
          en: "A spatially-aware civic reporting platform combining 2D mapping with selective 3D object interaction to reduce ambiguity in public infrastructure complaints.",
          jp: "2Dマッピングと選択的な3Dオブジェクトインタラクションを組み合わせ、公共インフラの苦情における曖昧さを軽減する、空間認識型の市民報告プラットフォームです。"
        },
        problemSolved: {
          en: "Traditional civic reporting apps often suffer from vague location data or unclear descriptions of specific infrastructure issues, leading to delayed repairs.",
          jp: "従来の市民報告アプリは、曖昧な位置データや特定のインフラ問題の不明確な説明に悩まされることが多く、修理の遅れにつながります。"
        },
        technicalHighlights: {
          en: "Integration of Mapbox/Leaflet with Three.js; spatial data structuring; user-centric reporting workflow.",
          jp: "Mapbox/LeafletとThree.jsの統合、空間データ構造化、ユーザー中心の報告ワークフロー。"
        },
        coreFeatures: {
          en: ["Hybrid 2D + 3D interface", "Object-level issue tagging", "GIS-based spatial structuring", "UX research-driven design decisions"],
          jp: ["ハイブリッド2D + 3Dインターフェース", "オブジェクトレベルの問題タグ付け", "GISベースの空間構造化", "UXリサーチに基づいた設計決定"]
        },
        demonstrates: {
          en: "Ability to solve complex real-world problems using advanced spatial visualization and GIS technologies.",
          jp: "高度な空間可視化とGIS技術を使用して、複雑な現実世界の問題を解決する能力。"
        },
        resumeSummary: {
          en: "Engineered a hybrid 2D/3D civic reporting platform that improved issue clarity through spatial object tagging and GIS integration.",
          jp: "空間オブジェクトのタグ付けとGIS統合を通じて問題の明確さを向上させた、ハイブリッド2D/3D市民報告プラットフォームを設計しました。"
        },
        tags: ["React", "Three.js", "Mapbox", "PostGIS"],
        link:"https://threedcivicproject.onrender.com/",
      },
      {
        title: { en: "Dental Clinic Management System", jp: "歯科医院管理システム" },
        description: { 
          en: "A production-ready web-based appointment and service management system for a single-doctor dental clinic. Includes patient interface, secure admin dashboard, scalable backend API, and relational database.",
          jp: "個人歯科医院向けの、本番環境に対応したウェブベースの予約およびサービス管理システムです。患者用インターフェース、安全な管理ダッシュボード、スケーラブルなバックエンドAPI、およびリレーショナルデータベースが含まれています。"
        },
        problemSolved: {
          en: "Small clinics often rely on manual scheduling or expensive, over-engineered software that doesn't fit their specific workflow.",
          jp: "小規模なクリニックは、手動のスケジューリングや、特定のワークフローに適合しない高価で過剰に設計されたソフトウェアに頼ることがよくあります。"
        },
        technicalHighlights: {
          en: "JWT-based authentication; RESTful API design with Express; relational schema optimization in PostgreSQL.",
          jp: "JWTベースの認証、ExpressによるRESTful API設計、PostgreSQLにおけるリレーショナルスキーマの最適化。"
        },
        coreFeatures: {
          en: ["Appointment booking workflow", "JWT authentication", "RESTful API design", "Role-based access control", "SEO-optimized frontend"],
          jp: ["予約受付ワークフロー", "JWT認証", "RESTful API設計", "ロールベースのアクセス制御", "SEO最適化されたフロントエンド"]
        },
        demonstrates: {
          en: "Full-stack development capabilities, database management, and building production-ready business solutions.",
          jp: "フルスタック開発能力、データベース管理、および本番環境に対応したビジネスソリューションの構築。"
        },
        resumeSummary: {
          en: "Developed a full-stack dental clinic management system with secure RBAC and automated appointment scheduling.",
          jp: "安全なRBACと自動予約スケジューリングを備えた、フルスタックの歯科医院管理システムを開発しました。"
        },
        tags: ["React", "Node.js", "PostgreSQL", "Express"],
        link: "https://www.srijaishakthi.in/",
      },
      {

        title: { en: "GaiaQuest – Gamified Eco-Learning Platform", jp: "GaiaQuest – ゲーム化された環境学習プラットフォーム" },

        description: { 
          en: "A full-stack eco-learning platform with quiz modules, XP-based progression, backend API integration, and persistent user tracking. Migrated from static data to scalable API architecture.",
          jp: "クイズモジュール、XPベースの進行、バックエンドAPI統合、および永続的なユーザー追跡を備えたフルスタックの環境学習プラットフォームです。静的データからスケーラブルなAPIアーキテクチャに移行しました。"
        },
        problemSolved: {
          en: "Environmental education often feels dry or non-interactive, leading to low engagement among younger learners.",
          jp: "環境教育は、退屈であったり非対話的であったりすることが多く、若い学習者のエンゲージメントが低くなる傾向があります。"
        },
        technicalHighlights: {
          en: "Gamification logic implementation; transition from monolithic to API-driven architecture; real-time state synchronization.",
          jp: "ゲーミフィケーション・ロジックの実装、モノリシックからAPI駆動型アーキテクチャへの移行、リアルタイムの状態同期。"
        },
        coreFeatures: {
          en: ["REST API architecture", "JWT authentication", "XP & leaderboard system", "Modular frontend structure", "Real-time data sync"],
          jp: ["REST APIアーキテクチャ", "JWT認証", "XPおよびリーダーボードシステム", "モジュール式フロントエンド構造", "リアルタイムデータ同期"]
        },
        demonstrates: {
          en: "Experience in gamification, API migration, and creating engaging user experiences.",
          jp: "ゲーミフィケーション、API移行、および魅力的なユーザーエクスペリエンスの作成における経験。"
        },
        resumeSummary: {
          en: "Built a gamified eco-learning platform using the MERN stack, featuring real-time leaderboards and XP-based progression.",
          jp: "MERNスタックを使用して、リアルタイムのリーダーボードとXPベースの進行を特徴とする、ゲーム化された環境学習プラットフォームを構築しました。"
        },
        tags: ["MongoDB", "Express", "React", "Node.js"],
      }
    ] as Project[]
  },
  internships: {
    title: { en: "Experience", jp: "職務経験" },
    items: [
      {
        company: "Leadup Private Limited",
        role: { en: "Junior Web Designer", jp: "ジュニアウェブデザイナー" },
        period: "2024-2025",
        description: {
          en: "Gained real-world experience in designing and developing responsive web interfaces, focusing on user-centric design principles.",
          jp: "ユーザー中心の設計原則に焦点を当て、レスポンシブなウェブインターフェースの設計と開発において実務経験を積みました。"
        }
      }
    ] as Internship[]
  },
  skills: {
    title: { en: "Skills", jp: "スキル" },
    categories: {
      frontend: { en: "Frontend", jp: "フロントエンド" },
      backend: { en: "Backend", jp: "バックエンド" },
      learning: { en: "Learning", jp: "学習中" },
      soft: { en: "Soft Skills", jp: "ソフトスキル" }
    }
  },
  education: {
    title: { en: "Education", jp: "学歴" },
    items: [
      {
        degree: { en: "Bachelor of Engineering (CSE)", jp: "工学士（コンピューターサイエンス）" },
        institution: "Anna University (Affiliated College)",
        period: "2023 - 2027",
        score: "CGPA: 6.9"
      }
    ] as Education[]
  },
  contact: {
    title: { en: "Get In Touch", jp: "お問い合わせ" },
    text: { en: "Open for collaborations and international opportunities.", jp: "コラボレーションや国際的な機会を歓迎します。" },
    email: "tamiliniyanchandru@gmail.com",
    linkedin: "https://www.linkedin.com/in/tamiliniyan-chandrasekar/",
    github: "https://github.com/Tamiliniyan118"
  }
};

export const SKILLS: Skill[] = [
  { name: "HTML", icon: Layout, category: 'frontend' },
  { name: "Java", icon: Code2, category: 'backend' },
  { name: "Python", icon: Database, category: 'backend' },
  { name: "MERN Stack", icon: Zap, category: 'learning' },
  { name: "Time Management", icon: Clock, category: 'soft' },
  { name: "Critical Thinking", icon: Brain, category: 'soft' },
  { name: "Adaptability", icon: Globe, category: 'soft' }
];
