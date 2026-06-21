import s from './Footer.module.css'
import logo from '../../assets/site_logo.svg'
import facebook from '../../assets/facebook.svg'
import gitlab from '../../assets/gitlab.svg'
import github from '../../assets/github.svg'
import telegram from '../../assets/telegram.svg'
import instagram from '../../assets/instagram.svg'
import figma from '../../assets/figma.svg'


export const Footer = () => {
    const currentYear: number = new Date().getFullYear();

    return (
        <footer className={s.footer}>
            <div className={s.wrapper}>
                <div className={s.footer__info}>
                    <img className={s.footer__logo} src={logo} alt="Site Logo"/>
                    <p className={s.footer__subtitle}>React App Store</p>
                    <p className={s.footer__text}>
                        Hi! My name ia Eugene Woolovich. I&nbsp;make React App Store
                    </p>
                </div>
                <div className={s.footer__company}>
                    <p className={s.footer__title}>Company</p>
                    <nav className={s.footer__menu}>
                        <a className={s.footer__link} href="/">About Us</a>
                        <a className={s.footer__link} href="/">Careers</a>
                        <a className={s.footer__link} href="/">FAQs</a>
                        <a className={s.footer__link} href="/">Teams</a>
                        <a className={s.footer__link} href="/">Contact Us</a>
                    </nav>
                </div>
                <div className={s.footer__subscribe}>
                    <p className={s.footer__title}>Subscribe</p>
                    <p className={s.footer__text}>
                        Subscribe to stay tuned for new web design and latest updates.
                        Let's do it!
                    </p>
                    <form className={s.footer__form}>
                        <input
                            className={`${s.footer__input} ${s.footer__input_text}`}
                            placeholder="Enter your email Address"
                            type="text"
                        />
                        <input
                            className={`${s.footer__input} ${s.footer__input_button}`}
                            value="Subscribe"
                            type="button"
                        />
                    </form>
                </div>
                <div className={s.footer__social}>
                    <a className={s.footer__iconLink} href="/">
                        <img className={s.footer__icon} src={facebook} alt="Facebook"/>
                    </a>
                    <a className={s.footer__iconLink} href="/">
                        <img className={s.footer__icon} src={gitlab} alt="GitLab"/>
                    </a>
                    <a className={s.footer__iconLink} href="/">
                        <img className={s.footer__icon} src={github} alt="GitHub"/>
                    </a>
                    <a className={s.footer__iconLink} href="/">
                        <img className={s.footer__icon} src={telegram} alt="Telegram"/>
                    </a>
                    <a className={s.footer__iconLink} href="/">
                        <img className={s.footer__icon} src={instagram} alt="Instagram"/>
                    </a>
                    <a className={s.footer__iconLink} href="/">
                        <img className={s.footer__icon} src={figma} alt="Figma"/>
                    </a>
                </div>
                <p className={s.footer__copyright}>
                    © {currentYear} All Rights Reserved
                </p>
            </div>
        </footer>
    )
}