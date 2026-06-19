"use client";

import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import CustomEase from "gsap/CustomEase";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText,CustomEase);

CustomEase.create("hop", "0,0,.2,.65");
CustomEase.create("hop2", ".5,.35,.8,0");
CustomEase.create("hop3", ".8,.1,.8,1");
CustomEase.create("hop4", ".8, .2, .6, .4");

import "./Preloader.css";

const Preloader = () => {
    const preloaderRef = useRef(null);
    const wheelRef = useRef(null);
    const bgRef = useRef(null);

    useEffect(() => {
        const totalSlides = 16;
        const items = [];

        const waitForFonts = async () => {
            try {
                await document.fonts.ready;

                const customFonts = ["Aeonik"];

                const fontCheckPromises = customFonts.map((fontFamily) => {
                    return document.fonts.check(`16px ${fontFamily}`);
                });

                await Promise.all(fontCheckPromises);
                await new Promise((r) => setTimeout(r, 100));

                return true;
            } catch (e) {
                await new Promise((r) => setTimeout(r, 200));
                return true;
            }
        };

        function createThumbnailItems() {
            const thumbnailWheel = wheelRef.current;

            for (let i = 0; i < totalSlides; i++) {
                const angle = (i / totalSlides) * Math.PI * 2;

                const thumbnail = document.createElement("div");
                thumbnail.className = "thumbnail-item";

                const img = document.createElement("img");
                img.src = `/preloader/slide-${i + 1}.jpg`;

                thumbnail.appendChild(img);

                gsap.set(thumbnail, {
                    x: 0,
                    y: 0,
                    transformOrigin: "center center",
                    opacity: 0
                });

                thumbnailWheel.appendChild(thumbnail);

                items.push({
                    el: thumbnail,
                    angle
                });
            }
        }

        const initializeAnimation = async () => {
            await waitForFonts();
            createThumbnailItems();

            gsap.set(".preloader-header",{opacity:1})
            const split = SplitText.create(".preloader-header", {
                type: "chars",
            });

            const preloaderImages = gsap.utils.toArray(".thumbnail-item");

            const radiusObj = { r: 180 };
            const rotation = { value: 3.1 };

            const h = window.innerHeight / 4;
            const w = window.innerWidth / 3;
            const finalRadius = Math.min(h * 4, w * 3) / 2;

            // gsap.to(preloaderImages[0],{opacity:1,duration:.2})

            const svg = bgRef.current.querySelector("svg");
            gsap.set(svg, {scale:1.5,y: 150});
            gsap.to(svg, {x:200,y: -100,duration: 7,ease: "power2.inOut"});

            const tlText = gsap.timeline({delay:.5});
            tlText.to(radiusObj, {
                r: finalRadius,
                duration: 3,
                ease: "power2.inOut"
            })
            .to(".thumbnail-item", {
                scale:1,
                duration: 3,
                ease: "power2.inOut"
            },"<")
            .to(bgRef.current, {
                opacity:1,
                duration: .4,
                ease: "none"
            },"<")
            .to(split.chars, {
                opacity: 1,
                duration: 0.2,
                stagger: 0.05,
                ease: "none",
                delay:0,
            },"<")
            // .to(split.chars, {
            //     opacity: 0,
            //     duration: .2,
            //     ease: "none",
            // },"+=2");

            const tl = gsap.timeline({delay:.5});

            tl.to(preloaderImages, {
                opacity: 1,
                duration: .01,
                ease: "none",
                stagger: {
                    each: 0.08,
                    ease: "hop"
                }
            })
            .to(preloaderImages, {
                opacity: 1,
                duration: .01,
                ease: "none",
                stagger: {
                    each: 0.06,
                    ease: "hop2"
                }
            },"-=.01")
            .to(preloaderImages[0], {
                opacity:1,
                duration: .01,
                delay:.08,
                ease: "none"
            },">").to(preloaderImages[1], {
                opacity:1,
                duration: .01,
                delay:.16,
                ease: "none"
            },">")
            .to(preloaderImages, {
                opacity: 0,
                duration: .01,
                ease: "none",
                stagger: {
                    each: 0.08,
                    ease: "hop"
                }
            },"+.3")
            .to(preloaderImages[0], {
                opacity:0,
                duration: .01,
                ease: "none"
            },">").to(preloaderImages[1], {
                opacity:0,
                duration: .01,
                delay:.08,
                ease: "none"
            },">").to(preloaderRef.current,{opacity:0,delay:1,duration:.2,ease:"none"})
            // .to(radiusObj, {
            //     r: finalRadius*2,
            //     duration: 3,
            //     ease: "none"
            // },"<-=1")


                gsap.ticker.add(() => {
                    gsap.delayedCall(.5, () => {
                    rotation.value += 0.005;
                    });

                    items.forEach((item) => {
                        const angle = item.angle + rotation.value;

                        gsap.set(item.el, {
                            x: radiusObj.r * Math.cos(angle),
                            y: radiusObj.r * Math.sin(angle)
                        });
                    });
                });
        };

        initializeAnimation();
    }, []);

    return (
        <div className="preloader" ref={preloaderRef}>
            <div className="thumbnail-wheel" ref={wheelRef}></div>

            <h6 className="preloader-header">imagination makes radical future possible.</h6>
                {/* <img src="/preloader/bg.jpg" alt="bg" className="preloader-bg"/> */}

            <div className="preloader-bg" ref={bgRef}>
            <svg
                width="1920"
                height="1080"
                viewBox="0 0 1920 1080"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <g filter="url(#filter0_f_206_118)">
                <rect y={-94} width={1920} height={1269} fill="#916655" />

                <ellipse
                    opacity={0.8}
                    cx={935}
                    cy={1135}
                    rx={985}
                    ry={1098}
                    fill="#693A28"
                />

                <ellipse
                    cx={732}
                    cy={1319.5}
                    rx={740}
                    ry={818.5}
                    fill="#301C1D"
                    fillOpacity={0.85}
                />

                <ellipse
                    cx={731.5}
                    cy={1330.5}
                    rx={456.5}
                    ry={537.5}
                    fill="#110D0C"
                    fillOpacity={0.9}
                />
                </g>

                <defs>
                <filter
                    id="filter0_f_206_118"
                    x={-250}
                    y={-294}
                    width={2370}
                    height={2727}
                    filterUnits="userSpaceOnUse"
                    colorInterpolationFilters="sRGB"
                >
                    <feFlood floodOpacity={0} result="BackgroundImageFix" />
                    <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                    <feGaussianBlur stdDeviation={100} result="effect1_foregroundBlur_206_118" />
                </filter>
                </defs>
            </svg>
            </div>
                
        </div>
    );
};

export default Preloader;