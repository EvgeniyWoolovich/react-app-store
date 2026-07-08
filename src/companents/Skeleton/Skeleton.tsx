import s from './Skeleton.module.css'
import {SkeletonCard} from "../SkeletonCard/SkeletonCard";
import {useEffect, useState} from "react";

const useIsMobile = (breakpoint = 768) => {
    const [isMobile, setIsMobile] = useState(
        window.innerWidth < breakpoint
    );

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < breakpoint);
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [breakpoint]);

    return isMobile;
};

export const Skeleton = () => {
    const isDesktop: boolean = !useIsMobile()

    return (
        <div className={s.skeleton}>
            {isDesktop && <SkeletonCard/>}
            {isDesktop && <SkeletonCard/>}
            {isDesktop && <SkeletonCard/>}
            {isDesktop && <SkeletonCard/>}
            {isDesktop && <SkeletonCard/>}
            {isDesktop && <SkeletonCard/>}
            {isDesktop && <SkeletonCard/>}
            {isDesktop && <SkeletonCard/>}
            {isDesktop && <SkeletonCard/>}
            <SkeletonCard/>
            <SkeletonCard/>
            <SkeletonCard/>
            <SkeletonCard/>
        </div>
    )
}