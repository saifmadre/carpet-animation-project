"use client";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const triggerRef = useRef(null);
  const carpetRef = useRef(null);
  const textRef = useRef(null);
  const colorRevealRef = useRef(null);
  const statCard1 = useRef(null);
  const statCard2 = useRef(null);
  const statCard3 = useRef(null);
  const statCard4 = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      if (!triggerRef.current) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
          invalidateOnRefresh: true,
        }
      });

      tl.to(carpetRef.current, { x: "85vw", ease: "none" }, 0)
        .to(textRef.current, { width: "100%", ease: "none" }, 0)
        .to(colorRevealRef.current, { width: "100%", ease: "none" }, 0);

      tl.fromTo([statCard1.current, statCard2.current], 
        { opacity: 0, y: 50 }, 
        { opacity: 1, y: 0, ease: "power2.out" }, 
        0.2
      );

      tl.fromTo([statCard3.current, statCard4.current], 
        { opacity: 0, y: 50 }, 
        { opacity: 1, y: 0, ease: "power2.out" }, 
        0.5
      );
      
    }, triggerRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={triggerRef} className="relative h-[400vh] bg-[#cccccc]">
      <section className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="relative w-full h-64 bg-[#4ade80] flex items-center shadow-inner overflow-hidden">
          <div 
            ref={colorRevealRef} 
            className="absolute left-0 top-0 h-full bg-[#900] z-0 w-0" 
          />

          <div
            ref={textRef}
            className="absolute left-24 overflow-hidden whitespace-nowrap w-0 z-20"
          >
            <h1 className="text-white text-9xl font-black uppercase tracking-tighter drop-shadow-2xl">
              WELCOME TO ITZFIZZ
            </h1>
          </div>

          <div
            ref={carpetRef}
            className="absolute left-0 w-40 h-[110%] z-50 flex items-center justify-start"
          >
            <div className="relative w-full h-full bg-gradient-to-r from-[#700] via-[#900] to-[#b00] rounded-[45%_15%_15%_45%] shadow-[25px_0_40px_rgba(0,0,0,0.6)] border-l border-white/20 flex flex-col justify-around py-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="w-full h-[2px] bg-white/5 shadow-sm" />
              ))}
              
              <div className="absolute top-0 left-0 w-full h-4 flex justify-around px-4">
                {[...Array(10)].map((_, i) => (
                  <div key={i} className="w-[2px] h-full bg-white/30" />
                ))}
              </div>
              <div className="absolute bottom-0 left-0 w-full h-4 flex justify-around px-4">
                {[...Array(10)].map((_, i) => (
                  <div key={i} className="w-[2px] h-full bg-white/30" />
                ))}
              </div>
            </div>
            <div className="absolute inset-0 bg-black/40 blur-3xl translate-x-8 translate-y-6 -z-10 rounded-full" />
          </div>
        </div>

        <div className="absolute top-16 right-16 flex gap-8">
          <div ref={statCard1} className="bg-[#daff50] p-10 rounded-2xl w-64 text-black shadow-2xl scale-110">
            <h3 className="text-6xl font-black tracking-tighter">57%</h3>
            <p className="text-base font-bold mt-2 uppercase opacity-80">Engagement</p>
          </div>
          <div ref={statCard2} className="bg-[#daff50] p-10 rounded-2xl w-64 text-black shadow-2xl scale-110">
            <h3 className="text-6xl font-black tracking-tighter">120K</h3>
            <p className="text-base font-bold mt-2 uppercase opacity-80">New Users</p>
          </div>
        </div>

        <div className="absolute bottom-16 right-16 flex gap-8">
          <div ref={statCard3} className="bg-[#daff50] p-10 rounded-2xl w-64 text-black shadow-2xl scale-110">
            <h3 className="text-6xl font-black tracking-tighter">85%</h3>
            <p className="text-base font-bold mt-2 uppercase opacity-80">Satisfaction</p>
          </div>
          <div ref={statCard4} className="bg-[#daff50] p-10 rounded-2xl w-64 text-black shadow-2xl scale-110">
            <h3 className="text-6xl font-black tracking-tighter">200+</h3>
            <p className="text-base font-bold mt-2 uppercase opacity-80">Projects</p>
          </div>
        </div>
      </section>
    </main>
  );
}