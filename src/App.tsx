import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";

// --- Types & Data ---

type Category = "All" | "Marvel_Avengers" | "Harry Potter" | "Money Heist" | "Stranger Things";

interface GalleryImage {
  id: number;
  url: string;
  category: Category;
  title: string;
  description: string;
}

const IMAGES: GalleryImage[] = [
  {
    id: 1,
    url: "https://i.pinimg.com/1200x/b2/f2/4b/b2f24bfd3d0fcc2622e3f25b7acae892.jpg",
    category: "Marvel_Avengers",
    title: "War for Infinity Stones",
    description: "The cosmic battle for the Infinity Stones, where heroes and villains collide in a struggle that spans the universe.",
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1551269901-5c5e14c25df7?q=80&w=1200&auto=format",
    category: "Harry Potter",
    title: "Gryffindor",
    description: "The house of courage and bravery.",
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1632037916378-d92ed2e15aaf?q=80&w=1752&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Money Heist",
    title: "The Mask",
    description: "The iconic Salvador Dalí mask, a symbol of rebellion and anonymity.",
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1559587393-cded28a4f78d?q=80&w=1674&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Stranger Things",
    title: "Eleven",
    description: "A young girl with telekinetic powers.",
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=1200&auto=format",
    category: "Marvel_Avengers",
    title: "Spider Man",
    description: "The friendly neighborhood hero swinging through the cityscape, embodying the spirit of youthful heroism and responsibility.",
  },
  {
    id: 6,
    url: "https://wallpapers.com/images/hd/harry-potter-burning-hogwarts-school-ywmmrzibetrz11r7.jpg",
    category: "Harry Potter",
    title: "Hogwards",
    description: "School of Witchcraft and Wizardry, the school of magic.",
  },
  {
    id: 7,
    url: "https://images.unsplash.com/photo-1572553043272-f96aca511736?q=80&w=1538&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Money Heist",
    title: "The Rebellion",
    description: "The spirit of resistance embodied in the iconic red jumpsuit and mask.",
  },
  {
    id: 8,
    url: "https://i.pinimg.com/1200x/af/a0/86/afa086bd0e756179fb59962f5e8e3d6b.jpg",
    category: "Stranger Things",
    title: "The Four Friends",
    description: "The heart of the series, a group of friends navigating the mysteries of Hawkins together.",
  },
  {
    id: 9,
    url: "https://images.unsplash.com/photo-1620336655055-088d06e36bf0?q=80&w=1200&auto=format",
    category: "Marvel_Avengers",
    title: "DoomsDay",
    description: "The cataclysmic battle against Thanos, where the fate of the universe hangs in the balance.",
  },
  {
    id: 10,
    url: "https://images.unsplash.com/photo-1653292744174-485adb532f61?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Harry Potter",
    title: "Deathly Hallows",
    description: "The elder wand, the resurrection stone, and the invisibility cloak in a single frame.",
  },
  {
    id: 11,
    url: "https://images.unsplash.com/photo-1617217139408-a7edcce70e3d?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Money Heist",
    title: "Bella ciao",
    description: "The anthem of resistance echoing through the streets, a call to fight for freedom.",
  },
  {
    id: 12,
    url: "https://i.pinimg.com/1200x/b7/79/2f/b7792f2ada39c055a5c289cf7e264906.jpg",
    category: "Stranger Things",
    title: "The Lights",
    description: "The mysterious Christmas lights that serve as a communication channel between the Upside Down and the real world.",
  },
  {
    id: 13,
    url:"https://images.unsplash.com/photo-1600189261867-30e5ffe7b8da?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "Harry Potter",
    title: "Chambers of Secrets",
    description: "The hidden depths beneath Hogwarts, where darkness and mystery intertwine.",
  },
  {
    id: 14,
    url:"https://i.pinimg.com/736x/7d/46/a4/7d46a42440bf63f886f48b0c96b698a4.jpg",
    category: "Stranger Things",
    title: "The Upside Down",
    description: "A dark parallel dimension that mirrors the real world, filled with danger and mystery.",
  },
  {
    id: 15,
    url: "https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?q=80&w=1200&auto=format",
    category: "Marvel_Avengers",
    title: "Comic",
    description: "Concrete structures meeting the clarity of a mid-day sky.",
  },
  {
    id: 16,
    url: "https://i.pinimg.com/736x/82/a9/be/82a9bedda02652e733af39891967d680.jpg",
    category: "Marvel_Avengers",
    title: "I Am Iron Man",
    description: "The iconic moment where Tony Stark sacrifices himself to save the universe, uttering the words 'I am Iron Man'.",
  },
  {
    id: 17,
    url: "https://i.pinimg.com/736x/38/00/f7/3800f71673b898e88bfeba6da7ba9b9f.jpg",
    category: "Marvel_Avengers",
    title: "Broken Weapons",
    description: "The shattered remnants of Mjolnir and Stormbreaker, symbolizing the loss and resilience of our heroes.",
  },
  {
    id: 18,
    url:"https://i.pinimg.com/736x/e9/c3/66/e9c36677c29daeb47c792a3bccbb2204.jpg",
    category: "Harry Potter",
    title: "The Golden Trio",
    description: "The inseparable bond between Harry, Ron, and Hermione, united by their shared adventures and trials.",
  },
  {
    id: 19,
    url:"https://i.pinimg.com/1200x/7b/a9/df/7ba9df958a2f6d830872c0de8894e942.jpg",
    category: "Harry Potter",
    title: "Voldemort",
    description: "The dark wizard who serves as the primary antagonist in the Harry Potter series.",
  },
  {
    id: 20,
    url:"https://i.pinimg.com/736x/0e/e2/c0/0ee2c0b866e1418193242060d11ea2ca.jpg",
    category: "Stranger Things",
    title: "Hawkin's Lab",
    description: "The secretive laboratory where the Upside Down was first discovered, a place of scientific curiosity and dark experiments.",
  },
  {
    id: 21,
    url:"https://i.pinimg.com/736x/34/09/2f/34092f24c68d00187344631e83bcae77.jpg",
    category: "Stranger Things",
    title: "Max Floating",
    description: "The haunting image of Max Mayfield floating in the void, a poignant moment that captures the emotional depth of the series.",
  },
  {
    id: 22,
    url:"https://i.pinimg.com/736x/53/03/62/5303620608824ef833d2064257e45a03.jpg",
    category: "Stranger Things",
    title: "Will the Sorcerer",
    description: "The enigmatic figure of Will Byers, whose connection to the Upside Down adds layers of mystery and intrigue to the story.",
  },
  {
    id: 23,
    url:"https://i.pinimg.com/736x/07/84/19/07841941232d0a9527baa6c583de32b0.jpg",
    category: "Money Heist",
    title: "The professor",
    description: "The charismatic and intelligent leader of the heist team, known for his strategic mind and ability to manipulate situations to his advantage.",
  },
  {
    id: 24,
    url:"https://i.pinimg.com/1200x/e6/2d/b9/e62db9a7484cd63da488d9b127562f81.jpg",
    category: "Money Heist",
    title: "Lacasa de Papel",
    description: "The iconic heist team's base of operations, a place of strategic planning and intense action.",
  },
  {
    id: 25,
    url:"https://i.pinimg.com/736x/10/cc/58/10cc58af53e020dae5a972b7deebcf50.jpg",
    category: "Money Heist",
    title: "The Lottery",
    description: "",
  },
];

const CATEGORIES: Category[] = ["All", "Marvel_Avengers", "Harry Potter", "Money Heist", "Stranger Things"];

// --- Components ---

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [selectedImageId, setSelectedImageId] = useState<number | null>(null);

  const filteredImages = useMemo(() => {
    return selectedCategory === "All"
      ? IMAGES
      : IMAGES.filter((img) => img.category === selectedCategory);
  }, [selectedCategory]);

  const currentImageIndex = useMemo(() => {
    if (selectedImageId === null) return -1;
    return filteredImages.findIndex((img) => img.id === selectedImageId);
  }, [selectedImageId, filteredImages]);

  const handleNext = useCallback(() => {
    if (currentImageIndex === -1) return;
    const nextIndex = (currentImageIndex + 1) % filteredImages.length;
    setSelectedImageId(filteredImages[nextIndex].id);
  }, [currentImageIndex, filteredImages]);

  const handlePrev = useCallback(() => {
    if (currentImageIndex === -1) return;
    const prevIndex = (currentImageIndex - 1 + filteredImages.length) % filteredImages.length;
    setSelectedImageId(filteredImages[prevIndex].id);
  }, [currentImageIndex, filteredImages]);

  const handleClose = useCallback(() => setSelectedImageId(null), []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImageId === null) return;
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImageId, handleNext, handlePrev, handleClose]);

  return (
    <div className="min-h-screen px-4 py-12 md:px-12 lg:px-24">
      {/* Header */}
      <header className="mb-12 text-center md:mb-20 md:text-left">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-serif text-5xl font-light tracking-tight md:text-7xl"
        >
          Movie <span className="italic">Gallery</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-4 max-w-xl text-lg text-neutral-500 font-sans font-light"
        >
          A curated collection of iconic moments from my favorite movies and series, brought to life with smooth animations and an immersive viewing experience.
        </motion.p>
      </header>

      {/* Category Filter */}
      <nav className="mb-12 flex flex-wrap justify-center gap-4 md:justify-start">
        {CATEGORIES.map((cat, i) => (
          <motion.button
            key={cat}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + i * 0.05 }}
            onClick={() => setSelectedCategory(cat)}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              selectedCategory === cat
                ? "bg-neutral-900 text-white"
                : "bg-neutral-100 text-neutral-500 hover:bg-neutral-200"
            }`}
          >
            {cat}
          </motion.button>
        ))}
      </nav>

      {/* Grid */}
      <motion.div 
        layout
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        <AnimatePresence mode="popLayout">
          {filteredImages.map((image) => (
            <motion.div
              layout
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="group relative cursor-zoom-in overflow-hidden rounded-lg bg-neutral-200 aspect-[3/4]"
              onClick={() => setSelectedImageId(image.id)}
            >
              <GalleryItemContent image={image} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {selectedImageId !== null && (
          <Lightbox
            images={filteredImages}
            activeIndex={currentImageIndex}
            onClose={handleClose}
            onNext={handleNext}
            onPrev={handlePrev}
          />
        )}
      </AnimatePresence>

      <footer className="mt-24 border-t border-neutral-200 py-12 text-center text-sm text-neutral-400">
        <p>© 2026 Kashish's Gallery — Fav movies.</p>
      </footer>
    </div>
  );
}

function GalleryItemContent({ image }: { image: GalleryImage }) {
  return (
    <>
      <motion.img
        src={image.url}
        alt={image.title}
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col justify-end p-6">
        <div className="translate-y-4 transition-transform duration-300 group-hover:translate-y-0">
          <p className="text-xs uppercase tracking-widest text-white/70 mb-1">{image.category}</p>
          <h3 className="font-serif text-xl text-white font-medium">{image.title}</h3>
        </div>
        <div className="absolute top-4 right-4 text-white hover:scale-110 transition-transform">
          <Maximize2 size={20} strokeWidth={1.5} />
        </div>
      </div>
    </>
  );
}

function Lightbox({
  images,
  activeIndex,
  onClose,
  onNext,
  onPrev,
}: {
  images: GalleryImage[];
  activeIndex: number;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}) {
  const currentImage = images[activeIndex];

  if (!currentImage) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 md:p-12 backdrop-blur-sm"
    >
      {/* Controls */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-50 text-white/50 hover:text-white transition-colors"
      >
        <X size={32} strokeWidth={1} />
      </button>

      <button
        onClick={onPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-50 text-white/30 hover:text-white transition-colors p-2"
      >
        <ChevronLeft size={48} strokeWidth={1} />
      </button>

      <button
        onClick={onNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-50 text-white/30 hover:text-white transition-colors p-2"
      >
        <ChevronRight size={48} strokeWidth={1} />
      </button>

      {/* Content */}
      <div className="relative flex h-full w-full flex-col items-center justify-center lg:flex-row lg:gap-12">
        <motion.div 
          key={currentImage.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="relative max-h-[70vh] lg:max-h-full lg:max-w-[60%] overflow-hidden rounded shadow-2xl"
        >
          <img
            src={currentImage.url}
            alt={currentImage.title}
            referrerPolicy="no-referrer"
            className="h-full w-full object-contain"
          />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8 text-center text-neutral-100 lg:mt-0 lg:max-w-sm lg:text-left"
        >
          <span className="text-xs uppercase tracking-[0.2em] text-neutral-500 font-medium">
            {currentImage.category} 
            <span className="ml-2 opacity-50">— {activeIndex + 1} / {images.length}</span>
          </span>
          <h2 className="mt-2 font-serif text-3xl font-light md:text-5xl lg:text-6xl text-white">
            {currentImage.title}
          </h2>
          <p className="mt-4 text-lg text-neutral-400 font-light leading-relaxed">
            {currentImage.description}
          </p>
          
          <div className="mt-12 hidden lg:block">
            <p className="text-[10px] uppercase tracking-widest text-neutral-600 mb-4">Navigation</p>
            <div className="flex gap-4 text-neutral-500 font-mono text-[10px]">
              <span className="bg-neutral-800/50 px-2 py-1 rounded border border-neutral-700/50">ESC to Close</span>
              <span className="bg-neutral-800/50 px-2 py-1 rounded border border-neutral-700/50">← Prev</span>
              <span className="bg-neutral-800/50 px-2 py-1 rounded border border-neutral-700/50">Next →</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Background click to close */}
      <div 
        className="absolute inset-0 -z-10" 
        onClick={onClose}
      />
    </motion.div>
  );
}

