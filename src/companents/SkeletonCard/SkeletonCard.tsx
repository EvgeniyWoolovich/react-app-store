import s from './SkeletonCard.module.css'

export const SkeletonCard = () => {
    return (
        <div className={s.skeletonCard}>
            <div className={s.skeletonCard__image}></div>
            <div className={s.skeletonCard__description}>
                <div className={s.skeletonCard__title}></div>
                <div className={s.skeletonCard__text}></div>
                <div className={s.skeletonCard__text}></div>
                <div className={s.skeletonCard__text_middle}></div>
            </div>
            <div className={s.skeletonCard__buttonWrapper}>
                <div className={s.skeletonCard__button}></div>
                <div className={s.skeletonCard__button_right}></div>
            </div>
        </div>
    )
}