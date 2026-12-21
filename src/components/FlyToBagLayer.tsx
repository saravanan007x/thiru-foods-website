import { AnimatePresence, motion } from 'framer-motion';
import { useShopStore } from '../store/useShopStore';

export function FlyToBagLayer() {
  const flyItems = useShopStore((s) => s.flyItems);
  const removeFlyItem = useShopStore((s) => s.removeFlyItem);

  const getBagCoords = () => {
    const el = document.getElementById('navbar-bag-icon');
    if (el) {
      const rect = el.getBoundingClientRect();
      return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    }
    return { x: window.innerWidth - 48, y: 36 };
  };

  return (
    <div className="fixed inset-0 z-[100] pointer-events-none overflow-hidden">
      <AnimatePresence>
        {flyItems.map((item) => {
          const target = getBagCoords();
          return (
            <motion.img
              key={item.id}
              src={item.image}
              alt=""
              initial={{
                x: item.startX - 32,
                y: item.startY - 32,
                scale: 1,
                opacity: 1,
                rotate: -6,
              }}
              animate={{
                x: target.x - 16,
                y: target.y - 16,
                scale: 0.25,
                opacity: 0.2,
                rotate: 14,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
              onAnimationComplete={() => removeFlyItem(item.id)}
              className="fixed top-0 left-0 w-16 h-16 object-contain rounded-xl bg-white/95 p-1 shadow-lg border border-[#DDE8DF]"
            />
          );
        })}
      </AnimatePresence>
    </div>
  );
}
